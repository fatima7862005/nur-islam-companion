
-- 1. Profile privacy + streak extras
DO $$ BEGIN
  CREATE TYPE public.leaderboard_visibility AS ENUM ('hidden', 'anonymous', 'public');
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS leaderboard_visibility public.leaderboard_visibility NOT NULL DEFAULT 'anonymous',
  ADD COLUMN IF NOT EXISTS longest_streak integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS last_active_date date;

-- 2. Challenges
CREATE TABLE IF NOT EXISTS public.challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text,
  category text NOT NULL DEFAULT 'consistency',
  icon text NOT NULL DEFAULT 'sparkles',
  duration_days integer NOT NULL DEFAULT 7,
  target_count integer NOT NULL DEFAULT 7,
  xp_reward integer NOT NULL DEFAULT 150,
  is_active boolean NOT NULL DEFAULT true,
  starts_at timestamptz NOT NULL DEFAULT now(),
  ends_at timestamptz,
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT SELECT ON public.challenges TO anon, authenticated;
GRANT ALL ON public.challenges TO service_role;

ALTER TABLE public.challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Challenges are public"
  ON public.challenges FOR SELECT TO public USING (true);

CREATE POLICY "Admins manage challenges"
  ON public.challenges FOR ALL TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 3. User challenge participation
CREATE TABLE IF NOT EXISTS public.user_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  challenge_id uuid NOT NULL REFERENCES public.challenges(id) ON DELETE CASCADE,
  progress integer NOT NULL DEFAULT 0,
  completed boolean NOT NULL DEFAULT false,
  joined_at timestamptz NOT NULL DEFAULT now(),
  completed_at timestamptz,
  last_tick_date date,
  UNIQUE (user_id, challenge_id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.user_challenges TO authenticated;
GRANT ALL ON public.user_challenges TO service_role;

ALTER TABLE public.user_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own challenge progress"
  ON public.user_challenges FOR SELECT TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users join challenges"
  ON public.user_challenges FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own challenge progress"
  ON public.user_challenges FOR UPDATE TO authenticated
  USING (auth.uid() = user_id);
CREATE POLICY "Users leave own challenges"
  ON public.user_challenges FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- 4. Privacy-aware leaderboard function
CREATE OR REPLACE FUNCTION public.get_leaderboard(_limit int DEFAULT 50)
RETURNS TABLE (
  user_id uuid,
  display_name text,
  avatar text,
  xp_points integer,
  current_level integer,
  streak_count integer,
  is_self boolean
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    p.id AS user_id,
    CASE
      WHEN p.id = auth.uid() THEN COALESCE(p.full_name, p.username, 'You')
      WHEN p.leaderboard_visibility = 'public' THEN COALESCE(p.full_name, p.username, 'Learner')
      ELSE 'Anonymous learner'
    END AS display_name,
    CASE
      WHEN p.id = auth.uid() THEN p.avatar
      WHEN p.leaderboard_visibility = 'public' THEN p.avatar
      ELSE NULL
    END AS avatar,
    p.xp_points,
    p.current_level,
    p.streak_count,
    (p.id = auth.uid()) AS is_self
  FROM public.profiles p
  WHERE p.leaderboard_visibility <> 'hidden' OR p.id = auth.uid()
  ORDER BY p.xp_points DESC NULLS LAST
  LIMIT GREATEST(1, LEAST(_limit, 100));
$$;

GRANT EXECUTE ON FUNCTION public.get_leaderboard(int) TO authenticated;

-- 5. Seed achievements (idempotent)
INSERT INTO public.achievements (title, description, badge_icon, xp_requirement) VALUES
  ('First Steps', 'You completed your first lesson — the path begins.', 'sparkles', 10),
  ('Knowledge Seeker', 'Reached 500 XP. Your curiosity is a light.', 'book', 500),
  ('Companion of Knowledge', 'Reached 2,000 XP. A steady learner.', 'graduation-cap', 2000),
  ('3 Day Streak', 'Three days of consistency.', 'flame', 30),
  ('7 Day Streak', 'A full week of returning to learn.', 'flame', 70),
  ('30 Day Streak', 'A month of quiet dedication.', 'flame', 300),
  ('Qur''an Beginner', 'Reflected on your first Surah.', 'book-marked', 20),
  ('Salah Companion', 'Tracked all five prayers in one day.', 'moon', 25),
  ('Reflective Heart', 'Saved your first verse to revisit.', 'heart', 15),
  ('Community Voice', 'Shared your first reflection with the community.', 'users', 25)
ON CONFLICT DO NOTHING;

-- 6. Seed starter challenges
INSERT INTO public.challenges (slug, title, description, category, icon, duration_days, target_count, xp_reward, order_index) VALUES
  ('7-day-salah', '7 Day Salah Challenge', 'Track all five prayers for seven days. Build a calm rhythm.', 'salah', 'moon', 7, 7, 200, 1),
  ('quran-reflection-week', 'Qur''an Reflection Week', 'Reflect on one verse each day for seven days.', 'quran', 'book-marked', 7, 7, 250, 2),
  ('daily-learning-7', 'Daily Learning Challenge', 'Complete one lesson every day for a week.', 'learning', 'book', 7, 7, 200, 3),
  ('habit-consistency-30', '30 Day Habit Consistency', 'Open the app and log one habit every day for a month.', 'consistency', 'flame', 30, 30, 500, 4)
ON CONFLICT (slug) DO NOTHING;
