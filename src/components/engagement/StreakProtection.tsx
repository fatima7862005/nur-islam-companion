import { motion } from "framer-motion";
import { Flame, Shield, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

/**
 * Gentle streak protection.
 * Shows a calm, non-judgmental reminder if the user hasn't logged activity today
 * and their streak is at risk. Avoids guilt — frames missing a day as recoverable.
 */
export function StreakProtection() {
  const { profile } = useAuth();
  const streak = profile?.streak_count ?? 0;
  const lastActive = profile?.last_active_date;

  if (streak < 1) return null;

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  // No data yet — don't show
  if (!lastActive) return null;
  // Active today — nothing at risk
  if (lastActive === today) return null;
  // More than a day gone — handled by WelcomeBack flow
  if (lastActive !== yesterday) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass relative overflow-hidden rounded-3xl p-6"
    >
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-gold opacity-15 blur-3xl" />
      <div className="relative flex items-center gap-5">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-gold shadow-gold">
          <Shield className="h-6 w-6 text-gold-foreground" />
        </div>
        <div className="flex-1">
          <p className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-gold">
            <Flame className="h-3 w-3" /> Protect your {streak}-day light
          </p>
          <h3 className="mt-1 font-display text-xl">A small act keeps the lamp lit</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Consistency matters more than perfection. One dhikr, one verse, one prayer logged is enough.
          </p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link to="/dhikr">
            Keep it lit <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    </motion.div>
  );
}
