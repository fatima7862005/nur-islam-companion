import { motion } from "framer-motion";
import { Check, Sparkles, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentPlan, useUpdatePlan } from "@/lib/services/premium";

interface PlanConfig {
  id: "free" | "premium" | "family";
  name: string;
  description: string;
  features: string[];
  icon: typeof Sparkles;
  accent: string;
  highlighted?: boolean;
}

const PLANS: PlanConfig[] = [
  {
    id: "free",
    name: "Seeker",
    description: "Begin your journey at your own pace.",
    icon: Heart,
    accent: "from-muted/40 to-accent/40",
    features: [
      "Core lessons & Qur'an reader",
      "Prayer, dhikr & duʿā tracking",
      "5 AI Teacher questions / day",
      "Community feed access",
      "Daily missions & streaks",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    description: "Deepen your knowledge with unlimited access.",
    icon: Sparkles,
    accent: "from-primary/40 to-gold/30",
    highlighted: true,
    features: [
      "Everything in Seeker",
      "Unlimited AI Teacher",
      "Advanced learning paths",
      "Premium circles & challenges",
      "Downloadable lessons",
      "Advanced analytics",
      "Premium profile badge",
    ],
  },
  {
    id: "family",
    name: "Family",
    description: "Walk the path together — up to 6 members.",
    icon: Users,
    accent: "from-gold/40 to-primary/30",
    features: [
      "Everything in Premium",
      "Up to 6 household members",
      "Family progress dashboard",
      "Shared learning goals",
      "Parental learning controls",
    ],
  },
];

export function PricingCards() {
  const { plan: current } = useCurrentPlan();
  const updatePlan = useUpdatePlan();

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan, idx) => {
          const isCurrent = current === plan.id;
          const Icon = plan.icon;

          return (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.5, ease: "easeOut" }}
              className={`glass relative flex flex-col overflow-hidden rounded-3xl p-7 ${
                plan.highlighted ? "ring-2 ring-primary/50 lg:scale-[1.02]" : ""
              }`}
            >
              <div
                className={`absolute inset-0 -z-10 bg-gradient-to-br ${plan.accent} opacity-50`}
              />
              {plan.highlighted && (
                <span className="absolute right-5 top-5 rounded-full bg-gradient-gold px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-gold-foreground shadow-gold">
                  Most loved
                </span>
              )}
              <Icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 font-display text-2xl">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-5">
                <span className="font-display text-4xl">Free</span>
                <p className="mt-1 text-xs text-muted-foreground">No cost — barakah-filled access</p>
              </div>

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                disabled={isCurrent}
                onClick={() => {
                  if (plan.id === "free" || isCurrent) return;
                  updatePlan.mutate({ plan: plan.id });
                }}
                className={`mt-6 w-full ${plan.highlighted ? "bg-gradient-primary shadow-glow" : ""}`}
                variant={plan.highlighted ? "default" : "outline"}
              >
                {isCurrent ? "Current plan" : "Activate"}
              </Button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
