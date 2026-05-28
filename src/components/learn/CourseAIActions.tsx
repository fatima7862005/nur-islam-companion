import { Link } from "@tanstack/react-router";
import { Sparkles, HelpCircle, Languages, Lightbulb, MessageCircle } from "lucide-react";

const ACTIONS = [
  { icon: HelpCircle, label: "Explain this course simply" },
  { icon: Languages, label: "Explain in Hindi" },
  { icon: Lightbulb, label: "Give practical examples" },
  { icon: Sparkles, label: "Quiz me on this course" },
];

export function CourseAIActions({ pathTitle }: { pathTitle: string }) {
  return (
    <section className="glass relative overflow-hidden rounded-3xl p-5 sm:p-6">
      <div className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
      <div className="relative">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
            <MessageCircle className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">AI mentor</p>
            <h3 className="font-display text-lg leading-tight">Ask about “{pathTitle}”</h3>
          </div>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {ACTIONS.map(({ icon: Icon, label }) => (
            <Link
              key={label}
              to="/ai-teacher"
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
    </section>
  );
}
