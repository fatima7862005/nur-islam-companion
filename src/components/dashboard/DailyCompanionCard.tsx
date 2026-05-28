import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Sun, Moon, Sunrise, Sunset, Sparkles, BookOpen, ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useAuth } from "@/hooks/useAuth";
import { SURAHS } from "@/lib/data/quran";

function timeOfDay(): { key: string; label: string; greeting: string; Icon: typeof Sun } {
  const h = new Date().getHours();
  if (h < 5) return { key: "night", label: "Late night", greeting: "May the stillness of the night soften your heart.", Icon: Moon };
  if (h < 11) return { key: "morning", label: "Morning", greeting: "May your day begin with peace and remembrance.", Icon: Sunrise };
  if (h < 16) return { key: "midday", label: "Midday", greeting: "A small pause for Allah is the best part of any day.", Icon: Sun };
  if (h < 19) return { key: "evening", label: "Evening", greeting: "As the sun lowers, return to Him with gratitude.", Icon: Sunset };
  return { key: "night", label: "Evening", greeting: "End your day with light — a verse, a duʿāʾ, a breath.", Icon: Moon };
}

// Stable daily pick: same verse for a given (date, user) all day.
function dailyVerse(seed: string) {
  const all = SURAHS.flatMap((s) =>
    s.verses.map((v) => ({ surah: s, verse: v })),
  );
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  let hash = day;
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  return all[hash % all.length];
}

export function DailyCompanionCard() {
  const { user, profile } = useAuth();
  const tod = timeOfDay();
  const Icon = tod.Icon;
  const pick = useMemo(() => dailyVerse(user?.id ?? "guest"), [user?.id]);
  const name = (profile?.full_name ?? "")?.split(" ")[0] || "friend";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass relative overflow-hidden rounded-3xl p-6"
    >
      <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="absolute -left-16 -bottom-16 h-40 w-40 rounded-full bg-gradient-gold opacity-10 blur-3xl" />

      <div className="relative flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
          <Icon className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-wider text-primary">{tod.label} · As-salāmu ʿalaykum, {name}</p>
          <h2 className="mt-1 font-display text-xl leading-snug">{tod.greeting}</h2>
        </div>
      </div>

      <div className="relative mt-5 rounded-2xl border border-border/40 bg-background/40 p-4">
        <p className="text-[10px] uppercase tracking-wider text-gold">A verse for today</p>
        <p dir="rtl" lang="ar" className="mt-2 text-right font-arabic text-2xl leading-loose">
          {pick.verse.arabic}
        </p>
        <p className="mt-2 text-sm italic text-muted-foreground">"{pick.verse.translation}"</p>
        <p className="mt-2 text-xs text-muted-foreground">
          — Qurʾān, {pick.surah.name} {pick.surah.number}:{pick.verse.ayah}
        </p>
        <Link
          to="/quran"
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
        >
          <BookOpen className="h-3.5 w-3.5" /> Reflect in the Qurʾān
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="relative mt-4 flex items-center gap-2 text-xs text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-gold" />
        <span>One verse, one breath, one step — that is enough for today.</span>
      </div>
    </motion.div>
  );
}
