import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { progressInLevel } from "@/lib/gamification/levels";

interface Props {
  xp: number;
  compact?: boolean;
  className?: string;
}

export function XpBar({ xp, compact, className }: Props) {
  const { pct, gained, needed, info } = progressInLevel(xp);
  return (
    <div className={`rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-xl ${className ?? ""}`}>
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Level {info.level}</p>
          <p className="truncate text-base font-semibold text-foreground">{info.title}</p>
        </div>
        <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-primary">
          <Sparkles className="h-3.5 w-3.5" />
          <span className="text-sm font-semibold tabular-nums">{xp.toLocaleString()} XP</span>
        </div>
      </div>
      <div className="relative mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
        />
      </div>
      {!compact && (
        <p className="mt-2 text-xs text-muted-foreground tabular-nums">
          {gained.toLocaleString()} / {needed.toLocaleString()} XP to next level
        </p>
      )}
    </div>
  );
}
