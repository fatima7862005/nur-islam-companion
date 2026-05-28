import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { useIsPremium } from "@/lib/services/premium";

interface Props {
  /** A soft, motivational reason — e.g. "You're close to unlocking advanced paths." */
  message?: string;
  cta?: string;
  /** Hide entirely for premium users. */
  hideForPremium?: boolean;
}

/**
 * Quiet, single-line nudge. Never modal, never blocking — appears inline
 * where context is relevant.
 */
export function UpgradePrompt({
  message = "You're close to unlocking advanced learning paths.",
  cta = "Explore Premium",
  hideForPremium = true,
}: Props) {
  const isPremium = useIsPremium();
  if (isPremium && hideForPremium) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-gold shadow-gold">
          <Sparkles className="h-4 w-4 text-gold-foreground" />
        </div>
        <p className="text-sm leading-snug text-foreground">{message}</p>
      </div>
      <Link
        to="/premium"
        className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-gradient-primary px-4 py-2 text-xs font-medium text-primary-foreground shadow-glow transition hover:opacity-95 sm:self-auto"
      >
        {cta} <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </motion.div>
  );
}
