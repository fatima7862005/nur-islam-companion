import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Shield, Heart, Settings2, Users } from "lucide-react";
import { PricingCards } from "@/components/premium/PricingCards";
import { ComparisonTable } from "@/components/premium/ComparisonTable";
import { FaqSection } from "@/components/premium/FaqSection";
import { useCurrentPlan } from "@/lib/services/premium";
import { PremiumBadge } from "@/components/premium/PremiumBadge";

export const Route = createFileRoute("/_authenticated/premium")({
  head: () => ({
    meta: [
      { title: "Premium — Nūr" },
      {
        name: "description",
        content:
          "Honest, generous pricing for Nūr. Unlock unlimited AI Teacher, advanced learning paths, and exclusive circles.",
      },
    ],
  }),
  component: PremiumPage,
});

const PROMISES = [
  {
    icon: Sparkles,
    title: "Crafted with care",
    body: "Every feature deepens — not distracts from — your relationship with Allah.",
  },
  {
    icon: Shield,
    title: "No ads, ever",
    body: "Your subscription is what keeps Nūr a calm, ad-free space for learning.",
  },
  {
    icon: Heart,
    title: "Generous by design",
    body: "A portion of every subscription funds free access for students of knowledge in need.",
  },
];

function PremiumPage() {
  const { plan } = useCurrentPlan();
  const isMember = plan !== "free";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-10">
      <header className="text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Nūr Premium</p>
        <h1 className="mt-3 font-display text-4xl sm:text-5xl">
          Pricing that honors your time
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Simple, honest, barakah-filled. Cancel anytime — Nūr stays useful even on the
          free plan.
        </p>
        {isMember && (
          <div className="mt-5 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs">
            You're a member <PremiumBadge plan={plan} />
            <Link
              to="/premium/manage"
              className="ml-2 text-primary hover:underline"
            >
              Manage →
            </Link>
          </div>
        )}
      </header>

      <div className="mt-10">
        <PricingCards />
      </div>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        {PROMISES.map((p) => (
          <div key={p.title} className="glass rounded-3xl p-6">
            <p.icon className="h-5 w-5 text-primary" />
            <h3 className="mt-3 font-display text-lg">{p.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </section>

      <section className="mt-16">
        <div className="text-center">
          <h2 className="font-display text-3xl">Everything compared</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            No fine print. Just clarity.
          </p>
        </div>
        <div className="mt-6">
          <ComparisonTable />
        </div>
      </section>

      <section className="mt-16">
        <div className="text-center">
          <h2 className="font-display text-3xl">Common questions</h2>
        </div>
        <div className="mx-auto mt-6 max-w-2xl">
          <FaqSection />
        </div>
      </section>

      <section className="mt-16 grid gap-4 sm:grid-cols-2">
        <Link
          to="/premium/manage"
          className="glass group flex items-center gap-4 rounded-3xl p-5 transition hover:bg-muted/30"
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
            <Settings2 className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <p className="font-medium">Manage subscription</p>
            <p className="text-xs text-muted-foreground">
              Billing, invoices, plan changes.
            </p>
          </div>
          <span className="text-primary opacity-0 transition group-hover:opacity-100">
            →
          </span>
        </Link>
        <Link
          to="/premium/family"
          className="glass group flex items-center gap-4 rounded-3xl p-5 transition hover:bg-muted/30"
        >
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-gold text-gold-foreground">
            <Users className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <p className="font-medium">Family dashboard</p>
            <p className="text-xs text-muted-foreground">
              Household members, shared goals, parental controls.
            </p>
          </div>
          <span className="text-primary opacity-0 transition group-hover:opacity-100">
            →
          </span>
        </Link>
      </section>
    </div>
  );
}
