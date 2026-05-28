-- user_memory: rolling personalization state
create table if not exists public.user_memory (
  user_id uuid primary key references auth.users(id) on delete cascade,
  preferred_language text default 'auto',
  learning_level text default 'beginner',
  tone text default 'gentle',
  favorite_topics text[] default '{}',
  struggles text[] default '{}',
  summary text default '',
  last_surah_id int,
  last_ayah int,
  playback_speed numeric default 1.0,
  preferred_reciter text,
  updated_at timestamptz default now()
);

grant select, insert, update on public.user_memory to authenticated;
grant all on public.user_memory to service_role;

alter table public.user_memory enable row level security;

create policy "memory_select_own" on public.user_memory
  for select to authenticated using (user_id = auth.uid());
create policy "memory_insert_own" on public.user_memory
  for insert to authenticated with check (user_id = auth.uid());
create policy "memory_update_own" on public.user_memory
  for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

-- user_events: lightweight activity log for recommendations
create table if not exists public.user_events (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null,
  payload jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists user_events_user_created_idx
  on public.user_events(user_id, created_at desc);

grant select, insert on public.user_events to authenticated;
grant all on public.user_events to service_role;

alter table public.user_events enable row level security;

create policy "events_select_own" on public.user_events
  for select to authenticated using (user_id = auth.uid());
create policy "events_insert_own" on public.user_events
  for insert to authenticated with check (user_id = auth.uid());
