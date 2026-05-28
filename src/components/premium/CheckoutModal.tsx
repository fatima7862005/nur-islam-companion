import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, CreditCard, Apple, Smartphone, ShieldCheck, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PLAN_PRICING,
  type BillingCycle,
  type PlanId,
  useUpdatePlan,
} from "@/lib/services/premium";

interface Props {
  open: boolean;
  onClose: () => void;
  plan: Exclude<PlanId, "free">;
  cycle: BillingCycle;
}

type Provider = "card" | "apple" | "google";

const PROVIDERS: { id: Provider; label: string; icon: typeof CreditCard; note: string }[] = [
  { id: "card", label: "Card", icon: CreditCard, note: "Stripe · Razorpay" },
  { id: "apple", label: "Apple Pay", icon: Apple, note: "iOS subscription" },
  { id: "google", label: "Google Pay", icon: Smartphone, note: "Android subscription" },
];

/**
 * Premium checkout placeholder. Wires to the existing `subscriptions` table so
 * the upgrade UX flows end-to-end. Replace the mutation in `useUpdatePlan`
 * with a real provider checkout session when ready.
 */
export function CheckoutModal({ open, onClose, plan, cycle }: Props) {
  const [provider, setProvider] = useState<Provider>("card");
  const [done, setDone] = useState(false);
  const { mutate, isPending } = useUpdatePlan();

  const price = PLAN_PRICING[plan][cycle];
  const label = cycle === "yearly" ? "per year" : "per month";

  const handleConfirm = () => {
    mutate(
      { plan, cycle },
      {
        onSuccess: () => {
          setDone(true);
          setTimeout(() => {
            setDone(false);
            onClose();
          }, 1800);
        },
      },
    );
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative w-full max-w-md rounded-3xl p-6 sm:p-8"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-1.5 text-muted-foreground transition hover:bg-muted"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            {done ? (
              <div className="py-8 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
                  <Check className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="mt-4 font-display text-2xl">Welcome to Nūr Premium</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  May your knowledge be a means of barakah.
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">Confirm</p>
                <h3 className="mt-1 font-display text-2xl capitalize">{plan} plan</h3>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-4xl">${price.toFixed(2)}</span>
                  <span className="text-sm text-muted-foreground">{label}</span>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Payment method
                  </p>
                  <div className="mt-2 grid gap-2">
                    {PROVIDERS.map((p) => {
                      const Icon = p.icon;
                      const active = provider === p.id;
                      return (
                        <button
                          key={p.id}
                          onClick={() => setProvider(p.id)}
                          className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-left transition ${
                            active
                              ? "border-primary/60 bg-primary/5"
                              : "border-border hover:border-primary/30"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <div className="flex-1">
                            <p className="text-sm font-medium">{p.label}</p>
                            <p className="text-[11px] text-muted-foreground">{p.note}</p>
                          </div>
                          {active && <Check className="h-4 w-4 text-primary" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Button
                  onClick={handleConfirm}
                  disabled={isPending}
                  className="mt-6 w-full bg-gradient-primary shadow-glow"
                >
                  <Lock className="h-4 w-4" />
                  {isPending ? "Activating…" : `Confirm — $${price.toFixed(2)}`}
                </Button>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
                  <ShieldCheck className="h-3 w-3" /> Cancel anytime · Secure checkout placeholder
                </p>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
