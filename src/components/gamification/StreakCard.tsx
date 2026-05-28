import { motion } from "framer-motion";
import { Flame } from "lucide-react";

interface Props {
  streak: number;
  longest?: number;
  lastActive?: string | null;
  weekActivity?: boolean[]; // 7 booleans, today is last
}

const MESSAGES = [
  "Small daily actions build lasting growth.",
  "Consistency is more beloved than perfection.",
  "Every quiet return is a victory.",
  "A steady heart outlasts a hurried one.",
];

export function StreakCard({ streak, longest, weekActivity }: Props) {
  const days = weekActivity ?? Array.from({ length: 7 }, (_, i) => i === 6);
  const message = MESSAGES[streak % MESSAGES.length];

  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Streak</p>
          <div className="mt-1 flex items-baseline gap-2">
            <motion.span
              key={streak}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="text-4xl font-semibold tabular-nums text-foreground"
            >
              {streak}
            </motion.span>
            <span className="text-sm text-muted-foreground">days</span>
          </div>
          {longest !== undefined && longest > 0 && (
            <p className="mt-1 text-xs text-muted-foreground">Longest: {longest} days</p>
          )}
        </div>
        <motion.div
          animate={{ scale: [1, 1.08, 1], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-amber-500/20 to-orange-500/20 text-orange-500"
        >
          <Flame className="h-6 w-6" />
        </motion.div>
      </div>
      <div className="mt-4 grid grid-cols-7 gap-1.5">
        {days.map((active, i) => (
          <div
            key={i}
            className={`h-8 rounded-md transition-colors ${
              active
                ? "bg-gradient-to-b from-orange-500/80 to-amber-500/60 shadow-sm shadow-amber-500/30"
                : "bg-muted"
            }`}
            title={active ? "Active" : "Quiet"}
          />
        ))}
      </div>
      <p className="mt-3 text-xs italic text-muted-foreground">"{message}"</p>
    </div>
  );
}
