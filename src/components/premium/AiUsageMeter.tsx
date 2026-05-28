import { Link } from "@tanstack/react-router";
import { Sparkles, Infinity as InfinityIcon } from "lucide-react";
import { motion } from "framer-motion";
import { AI_FREE_DAILY_LIMIT, useAiUsageToday, useIsPremium } from "@/lib/services/premium";

interface Props {
  variant?: "card" | "inline";
}

export function AiUsageMeter({ variant = "card" }: Props) {
  const isPremium = useIsPremium();
  const { data: used = 0 } = useAiUsageToday();

  if (isPremium) {
    if (variant === "inline") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <InfinityIcon className="h-3.5 w-3.5 text-primary" /> Unlimited AI
        </span>
      );
    }
    return (
      <div className="glass flex items-center gap-3 rounded-2xl p-4">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary shadow-glow">
          <InfinityIcon className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <p className="text-sm font-medium">Unlimited AI Teacher</p>
          <p className="text-xs text-muted-foreground">A gift of your Premium plan.</p>
        </div>
      </div>
    );
  }

  const remaining = Math.max(0, AI_FREE_DAILY_LIMIT - used);
  const pct = Math.min(100, (used / AI_FREE_DAILY_LIMIT) * 100);
  const exhausted = remaining === 0;

  if (variant === "inline") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
        {remaining}/{AI_FREE_DAILY_LIMIT} questions left today
      </span>
    );
  }

  return (
    <div className="glass rounded-2xl p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">AI Teacher — today</p>
        <p className="text-xs text-muted-foreground">
          {remaining} of {AI_FREE_DAILY_LIMIT} left
        </p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className={`h-full rounded-full ${exhausted ? "bg-gradient-gold" : "bg-gradient-primary"}`}
        />
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        {exhausted
          ? "You've reached today's free questions."
          : "Resets at midnight, locally."}{" "}
        <Link
          to="/premium"
          className="font-medium text-primary underline-offset-2 hover:underline"
        >
          Go unlimited →
        </Link>
      </p>
    </div>
  );
}
