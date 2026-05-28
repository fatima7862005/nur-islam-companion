import { useMemo } from "react";
import { motion } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { useWeekHabits } from "@/lib/services/api";
import type { PrayerKey } from "@/lib/utils/prayer-times";

const PRAYERS: { key: PrayerKey; label: string }[] = [
  { key: "fajr", label: "F" },
  { key: "dhuhr", label: "Ẓ" },
  { key: "asr", label: "ʿA" },
  { key: "maghrib", label: "M" },
  { key: "isha", label: "ʿI" },
];

function fmtDay(d: Date) {
  return d.toLocaleDateString(undefined, { weekday: "short" });
}
function fmtIso(d: Date) {
  return d.toISOString().slice(0, 10);
}

export function PrayerWeekLog() {
  const { data: habits } = useWeekHabits(7);

  const days = useMemo(() => {
    const today = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(today);
      d.setDate(d.getDate() - (6 - i));
      return d;
    });
  }, []);

  const byDate = useMemo(() => {
    const m = new Map<string, Record<PrayerKey, boolean>>();
    for (const h of habits ?? []) {
      m.set(h.habit_date, (h.salah_completed ?? {}) as Record<PrayerKey, boolean>);
    }
    return m;
  }, [habits]);

  const totalCompleted = useMemo(() => {
    let n = 0;
    for (const d of days) {
      const s = byDate.get(fmtIso(d));
      if (s) n += PRAYERS.filter((p) => s[p.key]).length;
    }
    return n;
  }, [days, byDate]);

  return (
    <div className="glass rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-gold" />
          <h3 className="font-display text-xl">Last 7 days</h3>
        </div>
        <p className="text-xs text-muted-foreground tabular-nums">
          {totalCompleted} / 35 prayers
        </p>
      </div>

      <div className="mt-5 grid grid-cols-7 gap-2">
        {days.map((d, i) => {
          const iso = fmtIso(d);
          const status = byDate.get(iso);
          const completed = status ? PRAYERS.filter((p) => status[p.key]).length : 0;
          const isToday = i === days.length - 1;
          return (
            <motion.div
              key={iso}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
              className={`rounded-2xl border p-2 text-center ${
                isToday ? "border-primary/40 bg-primary/5" : "border-border bg-background/40"
              }`}
            >
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {fmtDay(d)}
              </p>
              <p className="text-sm font-semibold tabular-nums text-foreground">
                {d.getDate()}
              </p>
              <div className="mt-2 flex justify-center gap-0.5">
                {PRAYERS.map((p) => {
                  const done = !!status?.[p.key];
                  return (
                    <span
                      key={p.key}
                      title={`${p.key} ${done ? "✓" : ""}`}
                      className={`h-1.5 w-1.5 rounded-full ${
                        done ? "bg-gradient-primary" : "bg-muted"
                      }`}
                    />
                  );
                })}
              </div>
              <p className="mt-1 text-[10px] tabular-nums text-muted-foreground">
                {completed}/5
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
