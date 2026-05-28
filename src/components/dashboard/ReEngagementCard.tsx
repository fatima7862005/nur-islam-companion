import { Flame, ArrowRight, Sparkles, Target } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function ReEngagementCard() {
  const { profile } = useAuth();
  const streak = profile?.streak_count ?? 0;
  const xp = profile?.xp_points ?? 0;
  const nextMilestone = Math.ceil((xp + 1) / 500) * 500;
  const xpAway = nextMilestone - xp;

  let title = "Continue your learning journey";
  let body = "A few minutes today plants light for tomorrow.";
  let icon = Sparkles;
  let href: "/learn" | "/prayer" | "/dhikr" = "/learn";

  if (streak > 0) {
    title = `Your ${streak}-day streak is waiting`;
    body = "Keep the lamp burning — one habit today is enough.";
    icon = Flame;
    href = "/prayer";
  } else if (xpAway <= 100) {
    title = `${xpAway} XP to your next milestone`;
    body = "You are so close — a single lesson will get you there.";
    icon = Target;
    href = "/learn";
  }

  const Icon = icon;

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6">
      <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
      <div className="relative flex items-center gap-5">
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
          <Icon className="h-6 w-6 text-primary-foreground" />
        </div>
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-wider text-gold">A gentle reminder</p>
          <h3 className="font-display text-xl">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{body}</p>
        </div>
        <Button asChild variant="ghost" size="sm">
          <Link to={href}>Open <ArrowRight className="h-4 w-4" /></Link>
        </Button>
      </div>
    </div>
  );
}
