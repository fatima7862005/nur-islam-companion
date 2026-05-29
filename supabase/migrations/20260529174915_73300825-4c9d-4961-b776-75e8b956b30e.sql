
alter table public.profiles
  add column if not exists community_visibility text default 'public';

alter table public.daily_habits
  add column if not exists quran_reading int default 0,
  add column if not exists dhikr_count int default 0;

alter table public.learning_paths
  add column if not exists category text default 'Foundations',
  add column if not exists difficulty_level text default 'beginner',
  add column if not exists estimated_duration int default 30,
  add column if not exists is_published bool default true;
