
-- ============================================================
-- ENUMS
-- ============================================================
create type public.app_role as enum ('user', 'admin', 'scholar');

-- ============================================================
-- UPDATED_AT helper
-- ============================================================
create or replace function public.update_updated_at_column()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at = now(); return new; end; $$;

-- ============================================================
-- PROFILES
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  avatar_url text,
  username text unique,
  bio text,
  learning_level text,
  goals text[] default '{}',
  daily_commitment_minutes int,
  preferred_language text default 'en',
  onboarding_completed bool default false,
  onboarding_step int default 0,
  xp_points int not null default 0,
  current_level int not null default 1,
  streak_count int not null default 0,
  longest_streak int not null default 0,
  last_active_date date,
  leaderboard_visibility text default 'public',
  subscription_type text default 'free',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "Profiles viewable by all" on public.profiles for select using (true);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile" on public.profiles for insert with check (auth.uid() = id);
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.update_updated_at_column();

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email)
  on conflict (id) do nothing;
  return new;
end; $$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- USER ROLES + has_role
-- ============================================================
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create policy "Users read own roles" on public.user_roles for select using (auth.uid() = user_id);
create policy "Admins manage roles" on public.user_roles for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

-- ============================================================
-- LEARNING PATHS / LESSONS / PROGRESS / NOTES
-- ============================================================
create table public.learning_paths (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  slug text unique,
  icon text,
  color text,
  cover_url text,
  difficulty text,
  is_premium bool default false,
  total_lessons int default 0,
  order_index int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.learning_paths to anon, authenticated;
grant all on public.learning_paths to service_role;
alter table public.learning_paths enable row level security;
create policy "Paths public read" on public.learning_paths for select using (true);
create policy "Admins manage paths" on public.learning_paths for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  learning_path_id uuid not null references public.learning_paths(id) on delete cascade,
  title text not null,
  description text,
  body text[] not null default '{}',
  content jsonb,
  xp int not null default 10,
  xp_reward int default 10,
  order_index int not null default 0,
  is_premium bool default false,
  audio_url text,
  duration_seconds int,
  created_at timestamptz not null default now()
);
grant select on public.lessons to anon, authenticated;
grant all on public.lessons to service_role;
alter table public.lessons enable row level security;
create policy "Lessons public read" on public.lessons for select using (true);
create policy "Admins manage lessons" on public.lessons for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  completed bool not null default false,
  progress_percentage int default 0,
  completion_date timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);
grant select, insert, update, delete on public.lesson_progress to authenticated;
grant all on public.lesson_progress to service_role;
alter table public.lesson_progress enable row level security;
create policy "Users manage own progress" on public.lesson_progress for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger lesson_progress_updated_at before update on public.lesson_progress
  for each row execute function public.update_updated_at_column();

create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text,
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.notes to authenticated;
grant all on public.notes to service_role;
alter table public.notes enable row level security;
create policy "Users manage own notes" on public.notes for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger notes_updated_at before update on public.notes
  for each row execute function public.update_updated_at_column();

-- ============================================================
-- DAILY HABITS
-- ============================================================
create table public.daily_habits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  habit_date date not null,
  fajr bool default false,
  dhuhr bool default false,
  asr bool default false,
  maghrib bool default false,
  isha bool default false,
  salah_completed int generated always as (
    (fajr::int + dhuhr::int + asr::int + maghrib::int + isha::int)
  ) stored,
  fasting bool default false,
  quran_minutes int default 0,
  dhikr bool default false,
  created_at timestamptz not null default now(),
  unique (user_id, habit_date)
);
grant select, insert, update, delete on public.daily_habits to authenticated;
grant all on public.daily_habits to service_role;
alter table public.daily_habits enable row level security;
create policy "Users manage own habits" on public.daily_habits for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- ACHIEVEMENTS
-- ============================================================
create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  badge_icon text,
  xp_requirement int default 0,
  category text,
  created_at timestamptz not null default now()
);
grant select on public.achievements to anon, authenticated;
grant all on public.achievements to service_role;
alter table public.achievements enable row level security;
create policy "Achievements public read" on public.achievements for select using (true);
create policy "Admins manage achievements" on public.achievements for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create table public.user_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  unlocked_at timestamptz default now(),
  created_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);
grant select, insert on public.user_achievements to authenticated;
grant all on public.user_achievements to service_role;
alter table public.user_achievements enable row level security;
create policy "Users read own achievements" on public.user_achievements for select using (auth.uid() = user_id);
create policy "Users unlock own achievements" on public.user_achievements for insert with check (auth.uid() = user_id);

-- ============================================================
-- CHALLENGES
-- ============================================================
create table public.challenges (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text,
  category text not null default 'general',
  icon text not null default 'sparkles',
  duration_days int not null default 7,
  target_count int not null default 1,
  xp_reward int not null default 50,
  is_active bool not null default true,
  order_index int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.challenges to anon, authenticated;
grant all on public.challenges to service_role;
alter table public.challenges enable row level security;
create policy "Challenges public read" on public.challenges for select using (true);
create policy "Admins manage challenges" on public.challenges for all
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create table public.user_challenges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  challenge_id uuid not null references public.challenges(id) on delete cascade,
  progress int not null default 0,
  completed bool not null default false,
  joined_at timestamptz not null default now(),
  completed_at timestamptz,
  last_tick_date date,
  unique (user_id, challenge_id)
);
grant select, insert, update, delete on public.user_challenges to authenticated;
grant all on public.user_challenges to service_role;
alter table public.user_challenges enable row level security;
create policy "Users manage own challenges" on public.user_challenges for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- AI
-- ============================================================
create table public.ai_questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question text not null,
  answer text,
  topic text,
  created_at timestamptz not null default now()
);
grant select, insert on public.ai_questions to authenticated;
grant all on public.ai_questions to service_role;
alter table public.ai_questions enable row level security;
create policy "Users manage own ai_questions" on public.ai_questions for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'New conversation',
  bookmarked bool not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
grant select, insert, update, delete on public.ai_conversations to authenticated;
grant all on public.ai_conversations to service_role;
alter table public.ai_conversations enable row level security;
create policy "Users manage own conversations" on public.ai_conversations for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger ai_conversations_updated_at before update on public.ai_conversations
  for each row execute function public.update_updated_at_column();

create table public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null,
  content text not null,
  created_at timestamptz not null default now()
);
grant select, insert on public.ai_messages to authenticated;
grant all on public.ai_messages to service_role;
alter table public.ai_messages enable row level security;
create policy "Users manage own ai_messages" on public.ai_messages for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- SUBSCRIPTIONS
-- ============================================================
create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_type text not null default 'free',
  plan text,
  status text not null default 'active',
  billing_cycle text,
  renewal_date timestamptz,
  created_at timestamptz not null default now(),
  unique (user_id)
);
grant select, insert, update on public.subscriptions to authenticated;
grant all on public.subscriptions to service_role;
alter table public.subscriptions enable row level security;
create policy "Users read own subscription" on public.subscriptions for select
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));
create policy "Users upsert own subscription" on public.subscriptions for insert
  with check (auth.uid() = user_id);
create policy "Users update own subscription" on public.subscriptions for update
  using (auth.uid() = user_id);

-- ============================================================
-- COMMUNITY
-- ============================================================
create table public.community_posts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  kind text not null default 'reflection',
  tags text[] not null default '{}',
  pinned bool not null default false,
  reaction_count int not null default 0,
  reply_count int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.community_posts to anon, authenticated;
grant insert, update, delete on public.community_posts to authenticated;
grant all on public.community_posts to service_role;
alter table public.community_posts enable row level security;
create policy "Posts public read" on public.community_posts for select using (true);
create policy "Users create own posts" on public.community_posts for insert with check (auth.uid() = user_id);
create policy "Users update own posts" on public.community_posts for update using (auth.uid() = user_id);
create policy "Users delete own posts" on public.community_posts for delete
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));

create table public.post_reactions (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  reaction text not null,
  created_at timestamptz not null default now(),
  unique (post_id, user_id, reaction)
);
grant select on public.post_reactions to anon, authenticated;
grant insert, delete on public.post_reactions to authenticated;
grant all on public.post_reactions to service_role;
alter table public.post_reactions enable row level security;
create policy "Reactions public read" on public.post_reactions for select using (true);
create policy "Users add own reactions" on public.post_reactions for insert with check (auth.uid() = user_id);
create policy "Users remove own reactions" on public.post_reactions for delete using (auth.uid() = user_id);

create table public.post_saves (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (post_id, user_id)
);
grant select, insert, delete on public.post_saves to authenticated;
grant all on public.post_saves to service_role;
alter table public.post_saves enable row level security;
create policy "Users manage own saves" on public.post_saves for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

create table public.post_comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.community_posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);
grant select on public.post_comments to anon, authenticated;
grant insert, update, delete on public.post_comments to authenticated;
grant all on public.post_comments to service_role;
alter table public.post_comments enable row level security;
create policy "Comments public read" on public.post_comments for select using (true);
create policy "Users create own comments" on public.post_comments for insert with check (auth.uid() = user_id);
create policy "Users update own comments" on public.post_comments for update using (auth.uid() = user_id);
create policy "Users delete own comments" on public.post_comments for delete
  using (auth.uid() = user_id or public.has_role(auth.uid(), 'admin'));

create table public.study_circles (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique,
  title text not null,
  description text,
  category text not null default 'general',
  is_private bool not null default false,
  member_count int not null default 0,
  created_at timestamptz not null default now()
);
grant select on public.study_circles to anon, authenticated;
grant insert, update, delete on public.study_circles to authenticated;
grant all on public.study_circles to service_role;
alter table public.study_circles enable row level security;
create policy "Circles public read" on public.study_circles for select using (true);
create policy "Users create circles" on public.study_circles for insert with check (auth.uid() = owner_id);
create policy "Owners update circles" on public.study_circles for update using (auth.uid() = owner_id);
create policy "Owners delete circles" on public.study_circles for delete using (auth.uid() = owner_id);

create table public.circle_members (
  id uuid primary key default gen_random_uuid(),
  circle_id uuid not null references public.study_circles(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text default 'member',
  joined_at timestamptz not null default now(),
  unique (circle_id, user_id)
);
grant select on public.circle_members to authenticated;
grant insert, delete on public.circle_members to authenticated;
grant all on public.circle_members to service_role;
alter table public.circle_members enable row level security;
create policy "Members read circle members" on public.circle_members for select using (true);
create policy "Users join circles" on public.circle_members for insert with check (auth.uid() = user_id);
create policy "Users leave circles" on public.circle_members for delete using (auth.uid() = user_id);

create table public.follows (
  id uuid primary key default gen_random_uuid(),
  follower_id uuid not null references auth.users(id) on delete cascade,
  followee_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (follower_id, followee_id),
  check (follower_id <> followee_id)
);
grant select on public.follows to authenticated;
grant insert, delete on public.follows to authenticated;
grant all on public.follows to service_role;
alter table public.follows enable row level security;
create policy "Follows readable" on public.follows for select using (true);
create policy "Users follow" on public.follows for insert with check (auth.uid() = follower_id);
create policy "Users unfollow" on public.follows for delete using (auth.uid() = follower_id);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text default 'system',
  title text,
  body text,
  link text,
  read bool not null default false,
  created_at timestamptz not null default now()
);
grant select, update, delete on public.notifications to authenticated;
grant all on public.notifications to service_role;
alter table public.notifications enable row level security;
create policy "Users read own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users update own notifications" on public.notifications for update using (auth.uid() = user_id);
create policy "Users delete own notifications" on public.notifications for delete using (auth.uid() = user_id);

create table public.notification_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  prayer bool not null default true,
  lesson bool not null default true,
  streak bool not null default true,
  community bool not null default true,
  ai bool not null default true,
  unique (user_id)
);
grant select, insert, update on public.notification_preferences to authenticated;
grant all on public.notification_preferences to service_role;
alter table public.notification_preferences enable row level security;
create policy "Users manage own notif prefs" on public.notification_preferences for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- BOOKMARKS
-- ============================================================
create table public.bookmarks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  bookmark_type text not null,
  reference_id text not null,
  title text,
  meta jsonb,
  created_at timestamptz not null default now(),
  unique (user_id, bookmark_type, reference_id)
);
grant select, insert, delete on public.bookmarks to authenticated;
grant all on public.bookmarks to service_role;
alter table public.bookmarks enable row level security;
create policy "Users manage own bookmarks" on public.bookmarks for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- USER MEMORY / EVENTS
-- ============================================================
create table public.user_memory (
  user_id uuid primary key references auth.users(id) on delete cascade,
  preferred_language text not null default 'auto',
  learning_level text not null default 'beginner',
  tone text not null default 'gentle',
  favorite_topics text[] not null default '{}',
  struggles text[] not null default '{}',
  summary text not null default '',
  last_surah_id int,
  last_ayah int,
  playback_speed numeric not null default 1.0,
  preferred_reciter text,
  updated_at timestamptz not null default now()
);
grant select, insert, update on public.user_memory to authenticated;
grant all on public.user_memory to service_role;
alter table public.user_memory enable row level security;
create policy "Users manage own memory" on public.user_memory for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
create trigger user_memory_updated_at before update on public.user_memory
  for each row execute function public.update_updated_at_column();

create table public.user_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  payload jsonb not null default '{}',
  created_at timestamptz not null default now()
);
grant select, insert on public.user_events to authenticated;
grant all on public.user_events to service_role;
alter table public.user_events enable row level security;
create policy "Users manage own events" on public.user_events for all
  using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- RPC: get_leaderboard
-- ============================================================
create or replace function public.get_leaderboard(_limit int default 50)
returns table (
  user_id uuid,
  display_name text,
  avatar text,
  xp_points int,
  current_level int,
  streak_count int,
  is_self bool
)
language sql stable security definer set search_path = public as $$
  select
    p.id as user_id,
    case
      when p.leaderboard_visibility = 'anonymous' then 'Anonymous'
      else coalesce(p.full_name, p.username, 'Seeker')
    end as display_name,
    case when p.leaderboard_visibility = 'anonymous' then null else p.avatar_url end as avatar,
    p.xp_points,
    p.current_level,
    p.streak_count,
    (p.id = auth.uid()) as is_self
  from public.profiles p
  where coalesce(p.leaderboard_visibility, 'public') <> 'hidden'
  order by p.xp_points desc nulls last
  limit greatest(1, least(_limit, 200))
$$;
grant execute on function public.get_leaderboard(int) to anon, authenticated;
