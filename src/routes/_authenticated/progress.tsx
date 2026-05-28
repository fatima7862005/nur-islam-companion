import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, AreaChart, Area } from "recharts";
import { useAuth } from "@/hooks/useAuth";
import { useLessonProgress } from "@/lib/services/api";
import { XpBar, StreakCard } from "@/components/gamification";
import { BookOpen, Clock, Trophy, Flame } from "lucide-react";

export const Route = createFileRoute("/_authenticated/progress")({
  head: () => ({ meta: [{ title: "Progress — Nūr" }] }),
  component: ProgressPage,
});

function dayKey(d: Date) {
  return d.toISOString().slice(0, 10);
}

function ProgressPage() {
  const { profile } = useAuth();
  const { data: progress } = useLessonProgress();

  const { weekActivity, last30, totalLessons, estMinutes } = useMemo(() => {
    const completed = (progress ?? []).filter((p) => p.completed);
    const dates = new Set(completed.map((p) => (p.completion_date ?? p.updated_at)?.slice(0, 10)).filter(Boolean) as string[]);

    const today = new Date();
    const week: boolean[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      week.push(dates.has(dayKey(d)));
    }

    const buckets: { date: string; lessons: number }[] = [];
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today); d.setDate(today.getDate() - i);
      const k = dayKey(d);
      const count = completed.filter((p) => (p.completion_date ?? p.updated_at)?.slice(0, 10) === k).length;
      buckets.push({ date: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }), lessons: count });
    }

    return {
      weekActivity: week,
      last30: buckets,
      totalLessons: completed.length,
      estMinutes: completed.length * 8,
    };
  }, [progress]);

  const stats = [
    { label: "Lessons", value: totalLessons, icon: BookOpen },
    { label: "Minutes learned", value: estMinutes, icon: Clock },
    { label: "Level", value: profile?.current_level ?? 1, icon: Trophy },
    { label: "Streak", value: profile?.streak_count ?? 0, icon: Flame },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Your growth</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">Progress</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          A calm view of your last month — small steps that add up.
        </p>
      </motion.header>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-xl">
            <div className="flex items-center gap-2 text-muted-foreground">
              <s.icon className="h-4 w-4" />
              <p className="text-xs uppercase tracking-wide">{s.label}</p>
            </div>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <XpBar xp={profile?.xp_points ?? 0} className="md:col-span-2" />
        <StreakCard
          streak={profile?.streak_count ?? 0}
          longest={profile?.longest_streak ?? 0}
          weekActivity={weekActivity}
        />
      </div>

      <section className="mt-6 rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
        <h2 className="text-sm font-semibold text-foreground">Last 30 days · lessons completed</h2>
        <div className="mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={last30} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={4} stroke="hsl(var(--border))" />
              <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} stroke="hsl(var(--border))" />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
                labelStyle={{ color: "hsl(var(--muted-foreground))" }}
              />
              <Area type="monotone" dataKey="lessons" stroke="hsl(var(--primary))" strokeWidth={2} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
        <h2 className="text-sm font-semibold text-foreground">XP trend</h2>
        <div className="mt-4 h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={last30.map((d, i) => ({ ...d, xp: Math.round((profile?.xp_points ?? 0) * ((i + 1) / 30)) }))} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} interval={4} stroke="hsl(var(--border))" />
              <YAxis tick={{ fontSize: 10, fill: "hsl(var(--muted-foreground))" }} stroke="hsl(var(--border))" />
              <Tooltip
                contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 12, fontSize: 12 }}
              />
              <Line type="monotone" dataKey="xp" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
