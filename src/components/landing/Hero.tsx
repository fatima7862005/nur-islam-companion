import { Link } from "@tanstack/react-router";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="bg-hero relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* floating decorative orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-32 h-72 w-72 rounded-full bg-primary/20 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-60 h-80 w-80 rounded-full bg-gold/20 blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <div
          className="glass mx-auto inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground animate-fade-up"
        >
          <Sparkles className="h-3.5 w-3.5 text-gold" />
          A new way to walk the path
        </div>

        <h1
          className="mt-6 font-display text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl md:text-8xl animate-fade-up"
          style={{ animationDelay: "0.1s" }}
        >
          Learn Islam
          <br />
          <span className="text-gradient-primary italic">beautifully</span>,
          <br />
          step by step.
        </h1>

        <p
          className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          Nūr is a peaceful learning companion — guiding you through the Qur'an,
          prayer, and timeless wisdom with the calm of a morning and the depth of
          a thousand years.
        </p>

        <div
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <Link to="/signup">
            <Button variant="hero" size="xl" className="group">
              Begin your journey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link to="/learn">
            <Button variant="outline" size="xl">
              Explore lessons
            </Button>
          </Link>
        </div>

        <p
          className="mt-6 text-xs text-muted-foreground animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          7-day free trial · No card required · Cancel anytime
        </p>

        {/* Preview card */}
        <div
          className="relative mx-auto mt-20 max-w-4xl animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          <div className="absolute -inset-4 rounded-3xl bg-gradient-primary opacity-20 blur-2xl" />
          <div className="glass-strong relative rounded-3xl p-3 shadow-glow">
            <div className="grid gap-3 rounded-2xl bg-background/60 p-6 sm:grid-cols-3 sm:p-8">
              {[
                { k: "Day 12", v: "Surah Al-Fātiḥah", d: "Reciting with meaning" },
                { k: "Habit", v: "Fajr · 6/7", d: "On a quiet streak" },
                { k: "Ask Nūr", v: "“Why pray?”", d: "Gentle answers, anytime" },
              ].map((c) => (
                <div
                  key={c.k}
                  className="rounded-xl border border-border/60 bg-card/60 p-5 text-left transition-all hover:-translate-y-1 hover:shadow-soft"
                >
                  <p className="text-xs font-medium uppercase tracking-wider text-gold">{c.k}</p>
                  <p className="mt-2 font-display text-xl">{c.v}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{c.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
