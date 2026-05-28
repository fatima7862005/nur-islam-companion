import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Flame } from "lucide-react";
import {
  HABITS,
  getHabitLog,
  toggleHabitToday,
  last7Days,
  isHabitDoneOn,
  habitStreak,
  type HabitKey,
} from "@/lib/growth/habits";

export function HabitTracker() {
  const [log, setLog] = useState(() => ({ learning: [], quran: [], reflection: [], dhikr: [] } as ReturnType<typeof getHabitLog>));

  useEffect(() => {
    setLog(getHabitLog());
  }, []);

  const days = last7Days();
  const today = days[days.length - 1];

  const toggle = (k: HabitKey) => setLog(toggleHabitToday(k));

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
      <header className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Spiritual habits</h2>
          <p className="text-xs text-muted-foreground">Gentle daily anchors — build them slowly.</p>
        </div>
      </header>

      <div className="space-y-3">
        {HABITS.map((h) => {
          const doneToday = isHabitDoneOn(log, h.key, today);
          const streak = habitStreak(log, h.key);
          return (
            <div key={h.key} className="rounded-xl border border-border/60 bg-background/40 p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">{h.label}</p>
                  <p className="truncate text-xs text-muted-foreground">{h.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  {streak > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-semibold text-gold">
                      <Flame className="h-3 w-3" /> {streak}
                    </span>
                  )}
                  <button
                    onClick={() => toggle(h.key)}
                    aria-pressed={doneToday}
                    className={`grid h-9 w-9 place-items-center rounded-lg transition ${
                      doneToday
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:bg-accent"
                    }`}
                  >
                    <Check className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between gap-1.5">
                {days.map((d) => {
                  const done = isHabitDoneOn(log, h.key, d);
                  const dt = new Date(d);
                  return (
                    <div key={d} className="flex flex-col items-center gap-1">
                      <motion.div
                        layout
                        className={`h-7 w-7 rounded-md ${
                          done ? "bg-gradient-to-br from-primary to-primary/70" : "bg-muted/60"
                        }`}
                      />
                      <span className="text-[10px] text-muted-foreground">
                        {dt.toLocaleDateString(undefined, { weekday: "narrow" })}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
