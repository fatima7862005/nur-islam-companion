import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, Star, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hijriParts, ISLAMIC_EVENTS, nextGregorianFor, daysUntil } from "@/lib/utils/hijri";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_authenticated/calendar")({
  head: () => ({ meta: [{ title: "Calendar — Nūr" }] }),
  component: CalendarPage,
});

function CalendarPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [cursor, setCursor] = useState(() => {
    const d = new Date(); d.setDate(1); return d;
  });

  const today = new Date();
  const hToday = hijriParts(today);

  // Build a month grid (Gregorian) annotated with Hijri day
  const grid = useMemo(() => buildMonth(cursor), [cursor]);
  const monthLabel = cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" });

  // Upcoming events
  const upcoming = useMemo(() => {
    return ISLAMIC_EVENTS.map((e) => {
      const g = nextGregorianFor(e.month, e.day, today);
      return { ...e, gregorian: g, daysUntil: daysUntil(new Date(g), new Date(today)) };
    }).sort((a, b) => a.daysUntil - b.daysUntil).slice(0, 6);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [today.toDateString()]);

  const ramadanStart = useMemo(() => nextGregorianFor(9, 1, today), [today.toDateString()]);
  const ramadanCountdown = daysUntil(new Date(ramadanStart), new Date(today));

  // Fasting tracker — pull this month from daily_habits
  const monthStart = new Date(cursor.getFullYear(), cursor.getMonth(), 1).toISOString().slice(0, 10);
  const monthEnd = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).toISOString().slice(0, 10);

  const { data: fasts } = useQuery({
    queryKey: ["fasts", user?.id, monthStart, monthEnd],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("daily_habits")
        .select("habit_date, fasting")
        .eq("user_id", user!.id)
        .gte("habit_date", monthStart)
        .lte("habit_date", monthEnd);
      if (error) throw error;
      const map = new Map<string, boolean>();
      (data ?? []).forEach((r) => map.set(r.habit_date, !!r.fasting));
      return map;
    },
  });

  const toggleFast = useMutation({
    mutationFn: async (date: string) => {
      const current = fasts?.get(date) ?? false;
      const { data: existing } = await supabase
        .from("daily_habits")
        .select("id")
        .eq("user_id", user!.id)
        .eq("habit_date", date)
        .maybeSingle();
      if (existing) {
        await supabase.from("daily_habits").update({ fasting: !current }).eq("id", existing.id);
      } else {
        await supabase.from("daily_habits").insert({ user_id: user!.id, habit_date: date, fasting: !current });
      }
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fasts"] }),
  });

  const fastingTotal = useMemo(
    () => Array.from(fasts?.values() ?? []).filter(Boolean).length,
    [fasts],
  );

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="glass relative overflow-hidden rounded-3xl p-8"
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-gold opacity-15 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">{hToday.weekday}</p>
              <h1 className="mt-2 font-display text-5xl text-right sm:text-left" dir="rtl" lang="ar">
                {hToday.day} {hToday.month}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{hToday.year} AH · {today.toLocaleDateString()}</p>
            </div>
            <div className="rounded-2xl bg-accent/40 px-5 py-4 text-sm">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Ramaḍān starts in</p>
              <p className="mt-1 font-display text-3xl">{ramadanCountdown}<span className="ml-2 text-sm text-muted-foreground">days</span></p>
              <p className="text-xs text-muted-foreground">{ramadanStart.toLocaleDateString()}</p>
            </div>
          </div>
        </motion.header>

        {/* Month grid + events */}
        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-3xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4 text-primary" />
                <h2 className="font-display text-xl">{monthLabel}</h2>
              </div>
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" onClick={() => shiftMonth(cursor, -1, setCursor)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="ghost" onClick={() => shiftMonth(cursor, 1, setCursor)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[10px] uppercase tracking-wider text-muted-foreground">
              {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => <div key={d}>{d}</div>)}
            </div>
            <div className="mt-1 grid grid-cols-7 gap-1">
              {grid.map((cell, idx) => {
                if (!cell) return <div key={idx} />;
                const iso = cell.date.toISOString().slice(0, 10);
                const isToday = sameDay(cell.date, today);
                const fasted = fasts?.get(iso);
                return (
                  <button
                    key={idx}
                    onClick={() => user && toggleFast.mutate(iso)}
                    className={`group relative grid aspect-square place-items-center rounded-xl border text-xs transition ${
                      isToday ? "border-primary/60 bg-primary/10" : "border-border/40 hover:border-primary/30"
                    }`}
                  >
                    <span className="font-medium">{cell.date.getDate()}</span>
                    <span className="absolute bottom-1 text-[9px] text-muted-foreground" dir="rtl">{cell.hijriDay}</span>
                    {fasted && (
                      <span className="absolute right-1 top-1 grid h-3.5 w-3.5 place-items-center rounded-full bg-gold text-[8px] text-gold-foreground">
                        <Check className="h-2 w-2" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Tap a day to mark fasting · {fastingTotal} fast{fastingTotal === 1 ? "" : "s"} this month.
            </p>
          </div>

          <div className="glass rounded-3xl p-6">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-gold" />
              <h2 className="font-display text-xl">Upcoming dates</h2>
            </div>
            <ul className="mt-4 space-y-3">
              {upcoming.map((e) => (
                <li key={e.name} className="rounded-xl bg-background/40 p-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium">{e.name}</p>
                      <p className="text-xs text-muted-foreground">{e.description}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                      {e.daysUntil === 0 ? "today" : `${e.daysUntil}d`}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{e.gregorian.toLocaleDateString()}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function shiftMonth(cur: Date, delta: number, set: (d: Date) => void) {
  const n = new Date(cur);
  n.setMonth(n.getMonth() + delta);
  set(n);
}

function sameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function buildMonth(cursor: Date): ({ date: Date; hijriDay: string } | null)[] {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const lastDay = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate();
  const leading = first.getDay();
  const cells: ({ date: Date; hijriDay: string } | null)[] = [];
  for (let i = 0; i < leading; i++) cells.push(null);
  const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", { day: "numeric" });
  for (let d = 1; d <= lastDay; d++) {
    const date = new Date(cursor.getFullYear(), cursor.getMonth(), d);
    cells.push({ date, hijriDay: fmt.format(date) });
  }
  return cells;
}
