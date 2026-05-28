import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Sunrise, Sun, Sunset, Moon, Check, MapPin, Bell, Sparkles,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useTodayHabit, useUpsertHabit } from "@/lib/services/api";
import { useLocation } from "@/hooks/useLocation";
import {
  computePrayerTimes, nextPrayer, formatTime, msUntil, formatCountdown,
  DEFAULT_LOCATION, type PrayerKey,
} from "@/lib/utils/prayer-times";
import { hijriDateLabel } from "@/lib/utils/hijri";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { QiblaCompass } from "@/components/companion/QiblaCompass";
import { PrayerWeekLog } from "@/components/companion/PrayerWeekLog";
import type { SalahStatus } from "@/lib/types/database";

export const Route = createFileRoute("/_authenticated/prayer")({
  head: () => ({ meta: [{ title: "Prayer — Nūr" }] }),
  component: PrayerPage,
});

const ICON: Record<PrayerKey, typeof Moon> = {
  fajr: Sunrise, dhuhr: Sun, asr: Sun, maghrib: Sunset, isha: Moon,
};

const REMINDER_KEY = "nur:prayer-reminders";

function PrayerPage() {
  const { profile } = useAuth();
  const { location, request, status } = useLocation();
  const coords = location ?? DEFAULT_LOCATION;

  const { data: habit } = useTodayHabit();
  const upsert = useUpsertHabit();

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const set = useMemo(
    () => computePrayerTimes(now, coords),
    [coords.lat, coords.lng, now.toDateString()],
  );
  const upcoming = useMemo(() => nextPrayer(set, now), [set, now]);

  const salah = (habit?.salah_completed ?? {
    fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false,
  }) as unknown as SalahStatus;
  const completed = Object.values(salah).filter(Boolean).length;

  const toggle = (k: PrayerKey) => {
    const next = { ...salah, [k]: !salah[k] };
    upsert.mutate({ salah_completed: next as never });
  };

  // Reminders (placeholder — client preference only)
  const [reminders, setReminders] = useState<Record<PrayerKey, boolean>>({
    fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true,
  });
  useEffect(() => {
    const raw = localStorage.getItem(REMINDER_KEY);
    if (raw) try { setReminders(JSON.parse(raw)); } catch { /* noop */ }
  }, []);
  useEffect(() => {
    localStorage.setItem(REMINDER_KEY, JSON.stringify(reminders));
  }, [reminders]);

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="glass relative overflow-hidden rounded-3xl p-8"
        >
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Today · {hijriDateLabel(now)}</p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl">{upcoming.name}</h1>
              <p className="mt-1 font-display text-2xl text-primary/80 text-right sm:text-left">{upcoming.arabic}</p>
              <p className="mt-4 text-sm text-muted-foreground">
                in <span className="font-mono text-foreground">{formatCountdown(msUntil(upcoming.date, now))}</span> · at {formatTime(upcoming.date)}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              <span>{coords.label}</span>
              {!location && (
                <Button variant="ghost" size="sm" onClick={request} disabled={status === "loading"}>
                  Use my location
                </Button>
              )}
            </div>
          </div>
        </motion.header>

        {/* Today's prayers */}
        <section className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl">Today's prayers</h2>
            <p className="text-sm text-muted-foreground">{completed} of 5 completed</p>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {set.entries.map((p) => {
              const Icon = ICON[p.key];
              const done = salah[p.key];
              const isNext = p.key === upcoming.key && p.date.getTime() > now.getTime();
              return (
                <motion.button
                  key={p.key}
                  onClick={() => toggle(p.key)}
                  whileHover={{ y: -2 }}
                  className={`glass relative overflow-hidden rounded-2xl p-5 text-left transition ${
                    isNext ? "ring-1 ring-primary/50 shadow-glow" : ""
                  } ${done ? "ring-1 ring-primary/30" : ""}`}
                >
                  {isNext && (
                    <span className="absolute right-3 top-3 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      Next
                    </span>
                  )}
                  <Icon className={`h-5 w-5 ${done ? "text-primary" : "text-muted-foreground"}`} />
                  <p className="mt-3 font-display text-xl">{p.name}</p>
                  <p className="text-sm text-muted-foreground tabular-nums">{formatTime(p.date)}</p>
                  <p className="mt-1 text-right font-display text-base text-primary/70">{p.arabic}</p>
                  {done && (
                    <span className="absolute bottom-3 right-3 grid h-6 w-6 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </section>

        {/* Qibla + reminders */}
        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <QiblaCompass />

          <div className="glass rounded-3xl p-6">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-gold" />
              <h3 className="font-display text-xl">Reminders</h3>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Choose which prayers to be gently reminded for. Notifications will be sent when enabled on your device.
            </p>
            <ul className="mt-5 space-y-3">
              {set.entries.map((p) => (
                <li key={p.key} className="flex items-center justify-between rounded-xl bg-background/40 px-4 py-3">
                  <div>
                    <p className="text-sm font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground tabular-nums">{formatTime(p.date)}</p>
                  </div>
                  <Switch
                    checked={reminders[p.key]}
                    onCheckedChange={(v) => setReminders((r) => ({ ...r, [p.key]: v }))}
                  />
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-center gap-2 rounded-xl bg-accent/40 p-3 text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              Streak: {profile?.streak_count ?? 0} day{profile?.streak_count === 1 ? "" : "s"} — keep the light burning.
            </div>
          </div>
        </section>

        <section className="mt-6">
          <PrayerWeekLog />
        </section>
      </div>
    </div>
  );
}
// trigger
