import { Check, Sparkles, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSubscription } from "@/lib/services/api";

const PLANS = [
  {
    id: "free",
    name: "Seeker",
    price: "Free",
    period: "forever",
    description: "Begin your journey at your own pace.",
    features: [
      "Core lessons & Qur'an reader",
      "Prayer & dhikr tracking",
      "Daily missions & streaks",
      "Community feed access",
    ],
    icon: Sparkles,
    accent: "from-muted/40 to-accent/40",
  },
  {
    id: "premium",
    name: "Premium",
    price: "$8.99",
    period: "per month",
    description: "Deepen your knowledge with unlimited access.",
    features: [
      "Everything in Seeker",
      "Unlimited AI Teacher conversations",
      "Advanced learning paths",
      "Premium challenges & circles",
      "Downloadable lessons",
      "Premium profile badge",
    ],
    icon: Sparkles,
    accent: "from-primary/40 to-gold/30",
    highlighted: true,
  },
  {
    id: "family",
    name: "Family",
    price: "$16.99",
    period: "per month",
    description: "Walk the path together — up to 6 members.",
    features: [
      "Everything in Premium",
      "Up to 6 household members",
      "Family progress dashboard",
      "Shared circles & challenges",
      "Parental learning controls",
    ],
    icon: Users,
    accent: "from-gold/40 to-primary/30",
  },
];

export function PricingCards() {
  const { data: sub } = useSubscription();
  const current = sub?.plan_type ?? "free";

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {PLANS.map((plan) => {
        const isCurrent = current === plan.id;
        return (
          <div
            key={plan.id}
            className={`glass relative overflow-hidden rounded-3xl p-7 ${plan.highlighted ? "ring-2 ring-primary/50" : ""}`}
          >
            <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${plan.accent} opacity-50`} />
            {plan.highlighted && (
              <span className="absolute right-5 top-5 rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-foreground shadow-gold">
                Most loved
              </span>
            )}
            <plan.icon className="h-6 w-6 text-primary" />
            <h3 className="mt-4 font-display text-2xl">{plan.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-display text-4xl">{plan.price}</span>
              <span className="text-sm text-muted-foreground">{plan.period}</span>
            </div>
            <ul className="mt-5 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <Button
              disabled={isCurrent}
              className={`mt-6 w-full ${plan.highlighted ? "bg-gradient-primary shadow-glow" : ""}`}
              variant={plan.highlighted ? "default" : "outline"}
            >
              {isCurrent ? "Current plan" : plan.id === "free" ? "Start free" : "Upgrade"}
            </Button>
          </div>
        );
      })}
    </div>
  );
}
