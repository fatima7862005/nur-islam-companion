import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ChevronLeft, CreditCard, AlertTriangle, Calendar, ArrowDownToLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PremiumBadge } from "@/components/premium/PremiumBadge";
import { BillingHistory } from "@/components/premium/BillingHistory";
import { useCurrentPlan, useUpdatePlan } from "@/lib/services/premium";

export const Route = createFileRoute("/_authenticated/premium/manage")({
  head: () => ({ meta: [{ title: "Manage subscription — Nūr" }] }),
  component: ManagePage,
});

function ManagePage() {
  const { plan, status, renewalDate, loading } = useCurrentPlan();
  const { mutate: updatePlan, isPending } = useUpdatePlan();

  return (
    <div className="mx-auto max-w-3xl space-y-8 px-4 py-10 sm:px-6">
      <Link
        to="/premium"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft className="h-3.5 w-3.5" /> Back to Premium
      </Link>

      <header>
        <p className="text-xs uppercase tracking-[0.25em] text-gold">Your subscription</p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl">Manage plan</h1>
      </header>

      {/* Current plan card */}
      <motion.section
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
      >
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 to-gold/10" />
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-display text-2xl capitalize">{plan}</h2>
              <PremiumBadge plan={plan} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {loading
                ? "Loading…"
                : status === "active" && plan !== "free"
                ? "Active subscription"
                : status === "canceled"
                ? "Canceled — access until period ends"
                : status === "past_due"
                ? "Payment past due"
                : "Free plan"}
            </p>
          </div>
          {plan !== "free" && (
            <div className="text-right text-xs text-muted-foreground">
              <p className="flex items-center justify-end gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {renewalDate ? "Renews" : ""}
              </p>
              <p className="mt-0.5 text-sm font-medium text-foreground">
                {renewalDate
                  ? new Date(renewalDate).toLocaleDateString(undefined, {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })
                  : "—"}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {plan === "free" ? (
            <Button asChild className="bg-gradient-primary shadow-glow">
              <Link to="/premium">Upgrade plan</Link>
            </Button>
          ) : (
            <>
              <Button asChild variant="outline">
                <Link to="/premium">Change plan</Link>
              </Button>
              <Button
                variant="ghost"
                disabled={isPending}
                onClick={() => updatePlan({ plan: "free" })}
                className="text-muted-foreground hover:text-destructive"
              >
                Cancel subscription
              </Button>
            </>
          )}
        </div>
      </motion.section>

      {/* Payment method placeholder */}
      <section>
        <h3 className="font-display text-xl">Payment method</h3>
        <div className="glass mt-3 flex items-center gap-4 rounded-2xl p-4">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-muted">
            <CreditCard className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">
              {plan === "free" ? "No payment method on file" : "Card ending in 4242"}
            </p>
            <p className="text-xs text-muted-foreground">
              {plan === "free"
                ? "Add one when you upgrade."
                : "Stripe placeholder — connect a provider to manage cards."}
            </p>
          </div>
          <Button variant="outline" size="sm" disabled>
            Update
          </Button>
        </div>
      </section>

      {/* Billing history */}
      <section>
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl">Billing history</h3>
          {plan !== "free" && (
            <button className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground">
              <ArrowDownToLine className="h-3.5 w-3.5" /> Export
            </button>
          )}
        </div>
        <div className="mt-3">
          <BillingHistory />
        </div>
      </section>

      {plan !== "free" && (
        <div className="glass flex gap-3 rounded-2xl p-4 text-sm">
          <AlertTriangle className="h-4 w-4 shrink-0 text-gold" />
          <p className="text-muted-foreground">
            Need help with your subscription? Reach out — we respond personally and
            quietly take care of hardship discounts.
          </p>
        </div>
      )}
    </div>
  );
}
