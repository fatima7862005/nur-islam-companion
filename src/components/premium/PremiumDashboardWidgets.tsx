import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Compass, BookOpen } from "lucide-react";
import { useIsPremium } from "@/lib/services/premium";
import { UpgradePrompt } from "./UpgradePrompt";

const INSIGHTS = [
  {
    icon: TrendingUp,
    title: "Best learning window",
    body: "You retain more between Maghrib and ʿIshāʾ. Schedule a lesson at sunset.",
  },
  {
    icon: Compass,
    title: "Suggested next step",
    body: "You're 2 lessons from completing 'Foundations of ʿAqīdah'.",
  },
  {
    icon: BookOpen,
    title: "Curated for you",
    body: "Three new circles match your recent reflections on patience.",
  },
];

export function PremiumDashboardWidgets() {
  const isPremium = useIsPremium();

  if (!isPremium) {
    return (
      <UpgradePrompt
        message="Unlock personalized AI insights, advanced analytics, and curated recommendations."
        cta="See Premium"
      />
    );
  }

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-gold" />
        <h2 className="font-display text-lg">For you</h2>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INSIGHTS.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="glass rounded-3xl p-5"
          >
            <it.icon className="h-5 w-5 text-primary" />
            <h3 className="mt-3 font-display text-base">{it.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{it.body}</p>
            <Link
              to="/learn"
              className="mt-3 inline-block text-xs font-medium text-primary hover:underline"
            >
              Explore →
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
