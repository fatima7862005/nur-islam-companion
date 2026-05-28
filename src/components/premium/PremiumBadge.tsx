import { Crown, Users, Heart } from "lucide-react";
import type { PlanId } from "@/lib/services/premium";
import { cn } from "@/lib/utils";

interface Props {
  plan: PlanId;
  size?: "sm" | "md";
  label?: boolean;
  className?: string;
}

const VARIANTS: Record<PlanId, { icon: typeof Crown; label: string; classes: string }> = {
  free: { icon: Heart, label: "Seeker", classes: "bg-muted text-muted-foreground" },
  premium: {
    icon: Crown,
    label: "Premium",
    classes: "bg-gradient-gold text-gold-foreground shadow-gold",
  },
  family: {
    icon: Users,
    label: "Family",
    classes: "bg-gradient-primary text-primary-foreground shadow-glow",
  },
};

export function PremiumBadge({ plan, size = "sm", label = true, className }: Props) {
  if (plan === "free") return null;
  const v = VARIANTS[plan];
  const Icon = v.icon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide",
        size === "sm" ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-xs",
        v.classes,
        className,
      )}
      title={`${v.label} member`}
    >
      <Icon className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      {label && <span className="uppercase">{v.label}</span>}
    </span>
  );
}
