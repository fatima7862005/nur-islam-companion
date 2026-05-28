import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronLeft, Heart, ShieldCheck } from "lucide-react";
import { PremiumLock } from "@/components/premium/PremiumLock";
import { FamilyMembers } from "@/components/premium/FamilyMembers";
import { useCurrentPlan } from "@/lib/services/premium";

export const Route = createFileRoute("/_authenticated/premium/family")({
  head: () => ({ meta: [{ title: "Family — Nūr" }] }),
  component: FamilyPage,
});

function FamilyPage() {
  const { plan } = useCurrentPlan();
  const hasFamily = plan === "family";

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6">
      <Link
        to="/premium"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back to Premium
      </Link>

      <header>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Family plan</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">Walk the path together</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Up to six household members, each with their own personalized journey,
          gathered around shared learning goals.
        </p>
      </header>

      <PremiumLock
        isPremium={hasFamily}
        title="Family plan required"
        description="Add household members, track shared progress, and enable parental learning controls."
      >
        <div className="space-y-8">
          <FamilyMembers />

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="glass rounded-3xl p-5">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h3 className="mt-3 font-display text-lg">Parental controls</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Curate age-appropriate lessons and review children's reflections.
                Configuration UI coming soon.
              </p>
            </div>
            <div className="glass rounded-3xl p-5">
              <Heart className="h-5 w-5 text-gold" />
              <h3 className="mt-3 font-display text-lg">Children's learning</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Gentle, story-led lessons for younger members. Profiles coming soon.
              </p>
            </div>
          </section>
        </div>
      </PremiumLock>
    </div>
  );
}
