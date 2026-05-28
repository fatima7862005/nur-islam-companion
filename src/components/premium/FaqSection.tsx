import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel from your account in one tap. You'll keep Premium access until the end of your billing period — no questions, no friction.",
  },
  {
    q: "What's included on the free Seeker plan?",
    a: "Core lessons, the Qur'an reader, prayer & dhikr tracking, daily missions, streaks, and community access. Nūr stays meaningful and useful on the free plan — always.",
  },
  {
    q: "How is the Family plan shared?",
    a: "Up to 6 household members each get their own profile, progress, and personalized journey, with a shared family dashboard for parents.",
  },
  {
    q: "Do you offer student or hardship discounts?",
    a: "Yes. A portion of every subscription funds free access for students of knowledge in need. Reach out and we will quietly take care of it.",
  },
  {
    q: "Is my data private?",
    a: "Always. Your reflections, prayers, and progress are yours. We never sell data and we never show ads.",
  },
  {
    q: "Will you raise prices later?",
    a: "If you subscribe today, your price is locked for as long as your subscription remains active.",
  },
];

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {FAQS.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className="glass overflow-hidden rounded-2xl">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-muted/30"
              aria-expanded={isOpen}
            >
              <span className="font-display text-base">{item.q}</span>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"
              >
                <Plus className="h-3.5 w-3.5" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
