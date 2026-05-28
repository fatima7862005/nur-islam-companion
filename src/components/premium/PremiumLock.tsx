import { Lock, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import type { ReactNode } from "react";

interface Props {
  isPremium: boolean;
  title?: string;
  description?: string;
  children: ReactNode;
}

export function PremiumLock({ isPremium, title = "Premium content", description = "Unlock advanced lessons, unlimited AI teacher, and exclusive circles.", children }: Props) {
  if (isPremium) return <>{children}</>;
  return (
    <div className="relative overflow-hidden rounded-3xl">
      <div className="pointer-events-none select-none blur-md">{children}</div>
      <div className="absolute inset-0 grid place-items-center bg-background/60 backdrop-blur-sm">
        <div className="glass mx-4 max-w-md rounded-3xl p-6 text-center">
          <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-gradient-gold shadow-gold">
            <Lock className="h-5 w-5 text-gold-foreground" />
          </div>
          <h3 className="mt-4 font-display text-xl">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          <Button asChild className="mt-5 bg-gradient-primary shadow-glow">
            <Link to="/premium"><Sparkles className="h-4 w-4" /> Upgrade to Premium</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
