import { motion } from "framer-motion";
import { Sparkles, Quote } from "lucide-react";

const REFLECTIONS = [
  { quote: "Verily, with hardship comes ease.", source: "Qurʾān 94:6", note: "Whatever you carry today, lightness is on its way." },
  { quote: "Allāh does not burden a soul beyond that it can bear.", source: "Qurʾān 2:286", note: "You were chosen for the path you walk. One step is enough." },
  { quote: "The most beloved deeds to Allāh are those done consistently, even if small.", source: "Bukhārī & Muslim", note: "Tiny, daily — that is the way of the heart." },
  { quote: "And remember Me — I will remember you.", source: "Qurʾān 2:152", note: "A single dhikr today is a thread back to the Source." },
  { quote: "Indeed, in the remembrance of Allāh do hearts find rest.", source: "Qurʾān 13:28", note: "Pause, breathe, and let your heart return home." },
];

export function DailyInsight() {
  const day = Math.floor(Date.now() / 86_400_000);
  const item = REFLECTIONS[day % REFLECTIONS.length];

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.05 }}
      className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
      aria-label="Today's reflection"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
      <div className="relative flex items-start gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/70 text-gold">
          <Sparkles className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Today's reflection</p>
          <blockquote className="mt-2 font-display text-xl leading-snug sm:text-2xl">
            <Quote className="mb-1 inline h-4 w-4 -translate-y-1 text-gold/70" aria-hidden />
            <span className="italic">{item.quote}</span>
          </blockquote>
          <p className="mt-1 text-xs text-muted-foreground">{item.source}</p>
          <p className="mt-3 text-sm text-foreground/80">{item.note}</p>
        </div>
      </div>
    </motion.section>
  );
}
