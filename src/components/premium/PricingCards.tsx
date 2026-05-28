import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PLAN_PRICING,
  type BillingCycle,
  type PlanId,
  useCurrentPlan,
} from "@/lib/services/premium";
import { CheckoutModal } from "./CheckoutModal";

interface PlanConfig {
  id: PlanId;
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

function priceFor(plan: PlanId, cycle: BillingCycle) {
  if (plan === "free") return { display: "Free", sub: "forever" };
  const p = PLAN_PRICING[plan];
  if (cycle === "yearly") {
    const monthly = p.yearly / 12;
    return { display: `$${monthly.toFixed(2)}`, sub: "per month, billed yearly" };
  }
  return { display: `$${p.monthly.toFixed(2)}`, sub: "per month" };
}

function savingsPct(plan: PlanId) {
  if (plan === "free") return 0;
  const p = PLAN_PRICING[plan];
  return Math.round((1 - p.yearly / (p.monthly * 12)) * 100);
}

export function PricingCards() {
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const [checkout, setCheckout] = useState<{
    plan: Exclude<PlanId, "free">;
    cycle: BillingCycle;
  } | null>(null);
  const { plan: current } = useCurrentPlan();

  return (
    <div className="space-y-8">
      {/* Billing toggle */}
      <div className="flex justify-center">
        <div className="glass inline-flex items-center gap-1 rounded-full p-1">
          {(["monthly", "yearly"] as BillingCycle[]).map((c) => (
            <button
              key={c}
              onClick={() => setCycle(c)}
              className={`relative rounded-full px-5 py-2 text-xs font-medium uppercase tracking-wider transition ${
                cycle === c ? "text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {cycle === c && (
                <motion.span
                  layoutId="cycle-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-gradient-primary shadow-glow"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              {c}
              {c === "yearly" && (
                <span className="ml-2 rounded-full bg-gold/30 px-1.5 py-0.5 text-[9px] font-semibold text-gold-foreground">
                  Save ~33%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {PLANS.map((plan, idx) => {
          const isCurrent = current === plan.id;
          const { display, sub } = priceFor(plan.id, cycle);
          const Icon = plan.icon;
          const save = cycle === "yearly" ? savingsPct(plan.id) : 0;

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
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-4xl">{display}</span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{sub}</p>
                {save > 0 && (
                  <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-gold">
                    Save {save}% vs. monthly
                  </p>
                )}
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
                  setCheckout({ plan: plan.id as "premium" | "family", cycle });
                }}
                className={`mt-6 w-full ${plan.highlighted ? "bg-gradient-primary shadow-glow" : ""}`}
                variant={plan.highlighted ? "default" : "outline"}
              >
                {isCurrent
                  ? "Current plan"
                  : plan.id === "free"
                  ? "Always available"
                  : "Choose plan"}
              </Button>
            </motion.div>
          );
        })}
      </div>

      {checkout && (
        <CheckoutModal
          open
          onClose={() => setCheckout(null)}
          plan={checkout.plan}
          cycle={checkout.cycle}
        />
      )}
    </div>
  );
}
