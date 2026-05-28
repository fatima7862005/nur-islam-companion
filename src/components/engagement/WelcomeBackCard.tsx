import { motion } from "framer-motion";
import { Sparkles, ArrowRight, HeartHandshake } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

/**
 * Inactivity recovery — appears when last_active_date is 2+ days ago.
 * Warm, no guilt. "We saved your place."
 */
export function WelcomeBackCard() {
  const { profile } = useAuth();
  const lastActive = profile?.last_active_date;
  if (!lastActive) return null;

  const days = Math.floor((Date.now() - new Date(lastActive).getTime()) / 86400000);
  if (days < 2) return null;

  const message =
    days < 7
      ? "Your seat in the circle was kept warm."
      : days < 30
        ? "Welcome back — your journey is exactly where you left it."
        : "It's beautiful to see you again. No pressure, just one gentle step.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass relative overflow-hidden rounded-3xl p-6"
    >
      <div className="absolute inset-0 bg-gradient-primary opacity-[0.08]" />
      <div className="absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
            <HeartHandshake className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-wider text-primary">Welcome back</p>
            <h3 className="font-display text-xl">{message}</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Start with one small thing today — that's all it takes to begin again.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="outline" size="sm">
            <Link to="/dhikr">
              <Sparkles className="h-4 w-4" /> 1 minute dhikr
            </Link>
          </Button>
          <Button asChild size="sm" className="bg-gradient-primary">
            <Link to="/learn">
              Resume <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
