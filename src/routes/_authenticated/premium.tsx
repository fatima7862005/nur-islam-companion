import { createFileRoute } from "@tanstack/react-router";
import { PricingCards } from "@/components/premium/PricingCards";
import { Sparkles, Shield, Heart } from "lucide-react";

export const Route = createFileRoute("/_authenticated/premium")({
  head: () => ({ meta: [{ title: "Premium — Nūr" }] }),
  component: PremiumPage,
});

const PROMISES = [
  { icon: Sparkles, title: "Crafted with care", body: "Every feature is designed to deepen — not distract from — your relationship with Allah." },
  { icon: Shield, title: "No ads, ever", body: "A peaceful space for learning. Your subscription is what keeps Nūr free of advertising." },
  { icon: Heart, title: "Generous by design", body: "A portion of every subscription funds free access for students of knowledge in need." },
];

function PremiumPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Nūr Premium</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">Pricing that honors your time</h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Simple, honest, barakah-filled. Cancel anytime — Nūr stays useful even on the free plan.
        </p>
      </header>

      <div className="mt-10"><PricingCards /></div>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {PROMISES.map((p) => (
          <div key={p.title} className="glass rounded-3xl p-6">
            <p.icon className="h-5 w-5 text-primary" />
            <h3 className="mt-3 font-display text-lg">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
