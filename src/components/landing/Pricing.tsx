import { Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

const PLANS = [
  {
    name: "Seeker",
    price: "Free",
    sub: "Begin the path",
    features: ["Core lessons", "Daily du'ā", "Prayer tracker", "Community access"],
    cta: "Start free",
    variant: "outline" as const,
  },
  {
    name: "Nūr Premium",
    price: "$9",
    period: "/mo",
    sub: "For the dedicated heart",
    features: ["Everything in Seeker", "Unlimited AI Teacher", "Full Qur'an journeys", "Offline lessons", "Live circles", "Verified scholar Q&A"],
    cta: "Begin trial",
    variant: "hero" as const,
    featured: true,
  },
  {
    name: "Family",
    price: "$19",
    period: "/mo",
    sub: "Up to 6 members",
    features: ["All Premium features", "Kids learning track", "Family prayer dashboard", "Shared progress"],
    cta: "Choose Family",
    variant: "outline" as const,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Pricing</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            Simple, honest,
            <span className="text-gradient-primary italic"> barakah-filled.</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            10% of every subscription goes to teachers and students who can't afford one.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`relative rounded-3xl p-8 transition-all hover:-translate-y-1 ${
                p.featured
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "border border-border bg-card"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-gold px-3 py-1 text-xs font-semibold text-gold-foreground shadow-gold">
                  Most loved
                </span>
              )}
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{p.sub}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl">{p.price}</span>
                {p.period && (
                  <span className={p.featured ? "text-primary-foreground/70" : "text-muted-foreground"}>{p.period}</span>
                )}
              </div>
              <Link to="/signup" className="mt-8 block">
                <Button variant={p.variant} size="lg" className="w-full">
                  {p.cta}
                </Button>
              </Link>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check className={`mt-0.5 h-4 w-4 shrink-0 ${p.featured ? "text-gold" : "text-primary"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
