import { Flame, BookOpen, Clock, Trophy } from "lucide-react";
import { useProfile, useLessonProgress, useLearningPaths, useLessons } from "@/lib/services/api";
import { useMemo } from "react";
import { progressInLevel } from "@/lib/gamification/levels";
import { Progress } from "@/components/ui/progress";

export function useLearningAnalytics() {
  const { data: profile } = useProfile();
  const { data: progress } = useLessonProgress();
  const { data: paths } = useLearningPaths();

  return useMemo(() => {
    const completed = (progress ?? []).filter((p) => p.completed);
    const lessonsCompleted = completed.length;
    // Approx hours: assume 6 minutes per completed lesson
    const minutes = lessonsCompleted * 6;
    const hours = Math.round((minutes / 60) * 10) / 10;
    const streak = profile?.streak_count ?? 0;
    const longest = profile?.longest_streak ?? 0;
    const xp = profile?.xp_points ?? 0;
    const level = profile?.current_level ?? 1;

    // pathsCompleted: a path is "complete" when all its lesson_ids are in completed set.
    // We don't have lessons preloaded — approximate via paths count vs completion. Caller can refine.
    const pathsCompleted = 0; // refined elsewhere if needed
    return {
      lessonsCompleted,
      pathsCompleted,
      hours,
      minutes,
      streak,
      longest,
      xp,
      level,
      totalPaths: paths?.length ?? 0,
    };
  }, [profile, progress, paths]);
}

export function LearningStatsCard({ className = "" }: { className?: string }) {
  const a = useLearningAnalytics();
  const lvl = progressInLevel(a.xp);

  return (
    <div className={`glass relative overflow-hidden rounded-3xl p-6 ${className}`}>
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-primary opacity-10 blur-3xl" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold">Your journey</p>
            <p className="mt-1 font-display text-2xl">{lvl.info.title}</p>
            <p className="text-xs text-muted-foreground">Level {a.level} · {a.xp.toLocaleString()} XP</p>
          </div>
          <Trophy className="h-6 w-6 text-gold" />
        </div>
        <div className="mt-4">
          <Progress value={lvl.pct} className="h-1.5" />
          <p className="mt-1 text-[11px] text-muted-foreground">
            {lvl.gained}/{lvl.needed} XP to {lvl.info.level + 1}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Stat icon={BookOpen} value={a.lessonsCompleted} label="Lessons" />
          <Stat icon={Clock} value={`${a.hours}h`} label="Time" />
          <Stat icon={Flame} value={a.streak} label="Streak" />
          <Stat icon={Trophy} value={a.longest} label="Longest" />
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, value, label }: { icon: typeof Flame; value: string | number; label: string }) {
  return (
    <div className="rounded-2xl bg-accent/40 p-3 text-center">
      <Icon className="mx-auto h-4 w-4 text-primary" />
      <p className="mt-1 font-display text-xl">{value}</p>
      <p className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
