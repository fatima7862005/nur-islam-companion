import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles, BookOpen, HelpCircle, Heart } from "lucide-react";

const PROMPTS = [
  { icon: HelpCircle, label: "Explain Islam simply" },
  { icon: BookOpen, label: "Help me reflect on an āyah" },
  { icon: Heart, label: "I'm struggling — guide me gently" },
  { icon: Sparkles, label: "Quiz me on what I learned" },
];

export function AICompanionCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
      aria-label="AI companion"
    >
      <div className="pointer-events-none absolute -left-16 -bottom-16 h-56 w-56 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">AI study companion</p>
            <h3 className="mt-1 font-display text-2xl">Ask anything, gently</h3>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              A patient mentor that explains, reflects, and quizzes — at your pace, in your language.
            </p>
          </div>
          <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow sm:grid">
            <MessageCircle className="h-5 w-5" />
          </span>
        </div>

        <div className="mt-5 grid gap-2 sm:grid-cols-2">
          {PROMPTS.map(({ icon: Icon, label }) => (
            <Link
              key={label}
              to="/ai-teacher"
              search={{ q: label }}
              className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-3 py-2.5 text-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:bg-accent/40"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent/60 text-foreground/80 group-hover:text-gold">
                <Icon className="h-4 w-4" />
              </span>
              <span className="flex-1 truncate">{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
