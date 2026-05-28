import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle2, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { KALMAS } from "@/lib/data/kalmas";
import { useContentProgress } from "@/hooks/useContentProgress";

export const Route = createFileRoute("/_authenticated/learn/kalmas/")({
  head: () => ({
    meta: [
      { title: "Learn the Six Kalmas — Nūr" },
      { name: "description", content: "The six foundational declarations of Islam — Arabic, transliteration, translation, meaning and reflection." },
    ],
  }),
  component: KalmasHome,
});

function KalmasHome() {
  const { isCompleted, countCompleted } = useContentProgress();

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(60% 60% at 30% 0%, hsl(var(--primary)/0.15), transparent 60%)" }} />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-8">
          <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Learn
          </Link>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/80 mb-3">
            <Sparkles className="h-3.5 w-3.5" /> The Six Kalmas
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            The <span className="text-primary">foundations</span> of faith — in six declarations.
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Learn the words every Muslim has carried for centuries — what they mean, why they matter, and how to say them beautifully.
          </p>
          <div className="mt-4 text-sm text-muted-foreground">{countCompleted("kalma")} of {KALMAS.length} kalmas completed</div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {KALMAS.map((k, idx) => (
            <motion.div key={k.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.05, 0.3) }}
            >
              <Link to="/learn/kalmas/$slug" params={{ slug: k.slug }} className="block group">
                <Card className="border-border/70 bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 group-hover:shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.35)] h-full">
                  <CardContent className="p-5 space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-wider text-muted-foreground">Kalma {k.number}</div>
                        <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{k.name}</h3>
                      </div>
                      <div className="text-2xl font-serif text-primary/80" dir="rtl">{k.nameArabic}</div>
                    </div>
                    <div className="text-lg font-serif text-foreground/90 leading-loose text-right line-clamp-2" dir="rtl">{k.arabic}</div>
                    <div className="text-sm text-muted-foreground italic line-clamp-2">{k.translation}</div>
                    <div className="flex items-center gap-2 pt-1">
                      <Badge variant="secondary">+{k.xpReward} XP</Badge>
                      <Badge variant="outline">{k.estMinutes} min</Badge>
                      {isCompleted("kalma", k.slug) && (
                        <span className="inline-flex items-center gap-1 text-xs text-emerald-400 ml-auto">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                        </span>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
