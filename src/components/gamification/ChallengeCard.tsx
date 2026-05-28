import { motion } from "framer-motion";
import { Moon, BookMarked, Book, Flame, Sparkles, Check, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Challenge, UserChallenge } from "@/lib/services/gamification";

const ICONS: Record<string, LucideIcon> = {
  moon: Moon, "book-marked": BookMarked, book: Book, flame: Flame, sparkles: Sparkles,
};

interface Props {
  challenge: Challenge;
  user?: UserChallenge;
  onJoin: () => void;
  onTick: () => void;
  busy?: boolean;
}

export function ChallengeCard({ challenge, user, onJoin, onTick, busy }: Props) {
  const Icon = ICONS[challenge.icon] ?? Sparkles;
  const progress = user?.progress ?? 0;
  const pct = Math.round((progress / challenge.target_count) * 100);
  const today = new Date().toISOString().slice(0, 10);
  const tickedToday = user?.last_tick_date === today;

  return (
    <motion.article
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 240, damping: 20 }}
      className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card/80 to-card/40 p-5 backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
      <div className="relative flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary/80 to-primary/40 text-primary-foreground shadow-sm">
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-foreground">{challenge.title}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{challenge.duration_days} days · +{challenge.xp_reward} XP</p>
            </div>
            {user?.completed && (
              <span className="flex items-center gap-1 rounded-full bg-primary/15 px-2 py-1 text-[10px] font-semibold text-primary">
                <Check className="h-3 w-3" /> Completed
              </span>
            )}
          </div>
          {challenge.description && (
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{challenge.description}</p>
          )}

          {user ? (
            <>
              <div className="mt-4 flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium tabular-nums text-foreground">
                  {progress} / {challenge.target_count}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
                />
              </div>
              {!user.completed && (
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-4 w-full"
                  disabled={busy || tickedToday}
                  onClick={onTick}
                >
                  {tickedToday ? "Logged for today" : "Log today's day"}
                </Button>
              )}
            </>
          ) : (
            <Button size="sm" className="mt-4" disabled={busy} onClick={onJoin}>
              Join challenge
            </Button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
