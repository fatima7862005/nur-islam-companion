import { motion } from "framer-motion";
import { Sparkles, Flame, Sprout, Heart } from "lucide-react";
import { pickMotivation, type MotivationContext } from "@/lib/growth/habits";

const ICONS = {
  welcome: Heart,
  growth: Sprout,
  milestone: Flame,
  gentle: Sparkles,
} as const;

export function MotivationHero(ctx: MotivationContext) {
  const m = pickMotivation(ctx);
  const Icon = ICONS[m.tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass relative overflow-hidden rounded-3xl p-6"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-48 w-48 rounded-full bg-gradient-gold opacity-10 blur-3xl" />
      <div className="relative flex items-center gap-4">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] uppercase tracking-[0.22em] text-gold">Spiritual growth</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl">{m.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{m.body}</p>
        </div>
      </div>
    </motion.div>
  );
}
