import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo } from "react";
import { ArrowLeft, BookOpen, Sparkles, TrendingUp } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useLessonProgress } from "@/lib/services/api";
import { XpBar, StreakCard } from "@/components/gamification";
import { MotivationHero } from "@/components/growth/MotivationHero";
import { DailyGoals } from "@/components/growth/DailyGoals";
import { HabitTracker } from "@/components/growth/HabitTracker";
import { DailyReflection } from "@/components/growth/DailyReflection";
import { MotivationCard } from "@/components/engagement/MotivationCard";
import { getHabitLog, habitStreak } from "@/lib/growth/habits";

export const Route = createFileRoute("/_authenticated/growth")({
  head: () => ({
    meta: [
      { title: "Spiritual growth — Nūr" },
      { name: "description", content: "Your gentle daily companion: goals, habits, reflections, and growth." },
    ],
  }),
  component: GrowthPage,
});

function dayKey(d: Date) { return d.toISOString().slice(0, 10); }

function GrowthPage() {
  const { profile } = useAuth();
  const { data: progress } = useLessonProgress();

  const { weekActivity, lessonsCompleted, daysSinceActive, habitSum } = useMemo(() => {
    const completed = (progress ?? []).filter((p) => p.completed);
    const dates = new Set(
      completed
        .map((p) => (p.completion_date ?? p.updated_at)?.slice(0, 10))
        .filter(Boolean) as string[],
    );
    const today = new Date();
    const week: boolean[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      week.push(dates.has(dayKey(d)));
    }
    let since = Infinity;
    for (let i = 0; i < 90; i++) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      if (dates.has(dayKey(d))) { since = i; break; }
    }
    const log = typeof window !== "undefined" ? getHabitLog() : { learning: [], quran: [], reflection: [], dhikr: [] };
    const sum = (["learning", "quran", "reflection", "dhikr"] as const)
      .reduce((acc, k) => acc + habitStreak(log, k), 0);
    return {
      weekActivity: week,
      lessonsCompleted: completed.length,
      daysSinceActive: since === Infinity ? 7 : since,
      habitSum: sum,
    };
  }, [progress]);

  const xp = profile?.xp_points ?? 0;
  const streak = profile?.streak_count ?? 0;
  const longest = profile?.longest_streak ?? 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <Link to="/learn" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-3 w-3" /> Back to Learn
      </Link>

      <div className="mt-3">
        <MotivationHero
          xp={xp}
          streak={streak}
          lessonsCompleted={lessonsCompleted}
          habitStreaks={habitSum}
          daysSinceActive={daysSinceActive}
        />
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <XpBar xp={xp} className="md:col-span-2" />
        <StreakCard streak={streak} longest={longest} weekActivity={weekActivity} />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <DailyGoals />
        <HabitTracker />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DailyReflection />
        </div>
        <div className="space-y-4">
          <MotivationCard />
          <div className="glass rounded-3xl p-5">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              <p className="text-sm font-semibold text-foreground">Keep flowing</p>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              A few minutes anywhere — a lesson, a verse, a breath of dhikr.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to="/learn"
                className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2 text-sm transition hover:border-primary/40 hover:bg-accent/40"
              >
                <BookOpen className="h-4 w-4 text-primary" /> Learn
              </Link>
              <Link
                to="/dhikr"
                className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/40 px-3 py-2 text-sm transition hover:border-primary/40 hover:bg-accent/40"
              >
                <Sparkles className="h-4 w-4 text-primary" /> Dhikr
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
