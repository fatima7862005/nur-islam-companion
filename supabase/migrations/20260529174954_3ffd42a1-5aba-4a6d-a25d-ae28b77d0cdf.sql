
alter table public.daily_habits
  alter column habit_date set default current_date;

alter table public.daily_habits drop column if exists salah_completed;
alter table public.daily_habits add column salah_completed int default 0;
