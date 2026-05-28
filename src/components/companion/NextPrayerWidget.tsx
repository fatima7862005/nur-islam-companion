import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sunrise, Sun, Sunset, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  computePrayerTimes, nextPrayer, formatTime, msUntil, formatCountdown,
  DEFAULT_LOCATION,
} from "@/lib/utils/prayer-times";
import { useLocation } from "@/hooks/useLocation";

const ICON: Record<string, typeof Moon> = {
  Fajr: Sunrise, Dhuhr: Sun, Asr: Sun, Maghrib: Sunset, Isha: Moon,
};

export function NextPrayerWidget() {
  const { location } = useLocation();
  const coords = location ?? DEFAULT_LOCATION;

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const set = useMemo(() => computePrayerTimes(now, coords), [coords, now.toDateString()]);
  const upcoming = useMemo(() => nextPrayer(set, now), [set, now]);
  const Icon = ICON[upcoming.name] ?? Moon;

  return (
    <Link
      to="/prayer"
      className="glass relative block overflow-hidden rounded-3xl p-6 transition hover:shadow-soft"
    >
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Next prayer</p>
          <h3 className="mt-1 font-display text-3xl">{upcoming.name}</h3>
          <p className="mt-0.5 text-2xl text-right font-display text-primary/80">{upcoming.arabic}</p>
        </div>
        <motion.div
          animate={{ rotate: [0, 6, 0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow"
        >
          <Icon className="h-5 w-5" />
        </motion.div>
      </div>
      <div className="relative mt-5 flex items-end justify-between">
        <div>
          <p className="font-display text-2xl tabular-nums">{formatTime(upcoming.date)}</p>
          <p className="text-xs text-muted-foreground">in {formatCountdown(msUntil(upcoming.date, now))}</p>
        </div>
        <span className="flex items-center gap-1 text-xs text-primary">
          View all prayers <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </div>
    </Link>
  );
}
