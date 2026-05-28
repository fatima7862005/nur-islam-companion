import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, CheckCircle2, Clock, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SURAH_LESSONS } from "@/lib/data/surahs-learn";
import { useContentProgress } from "@/hooks/useContentProgress";

export const Route = createFileRoute("/_authenticated/learn/surahs/")({
  head: () => ({
    meta: [
      { title: "Learn Surahs — Nūr" },
      { name: "description", content: "Learn the Surahs of the Qur'an — recitation, meaning, tafsir, reflection, and memorization, from the shortest to the longest." },
    ],
  }),
  component: SurahsHome,
});

function SurahsHome() {
  const { isCompleted, countCompleted } = useContentProgress();
  const done = countCompleted("surah");

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(60% 60% at 20% 0%, hsl(var(--primary)/0.15), transparent 60%), radial-gradient(50% 50% at 90% 20%, hsl(45 80% 60% / 0.10), transparent 60%)" }} />
        <div className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-8">
          <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Learn
          </Link>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/80 mb-3">
            <Sparkles className="h-3.5 w-3.5" /> Surahs · Shortest to Longest
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground">
            Learn the <span className="text-primary">Qur'an</span>, one Surah at a time.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">
            Recitation, transliteration, meaning, tafsir, reflection, and memorization — gently structured from the shortest Surahs to the deeper ones.
          </p>
          <div className="mt-4 text-sm text-muted-foreground">
            {done} of {SURAH_LESSONS.length} Surahs completed
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
        <div className="grid gap-4 sm:grid-cols-2">
          {SURAH_LESSONS.map((s, idx) => {
            const completed = isCompleted("surah", s.slug);
            return (
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.3) }}
              >
                <Link to="/learn/surahs/$slug" params={{ slug: s.slug }} className="block group">
                  <Card className="border-border/70 bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 group-hover:shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.35)] group-hover:-translate-y-0.5 h-full">
                    <CardContent className="p-5 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="text-xs uppercase tracking-wider text-muted-foreground">
                            Surah {s.number} · {s.ayahCount} ayāt
                          </div>
                          <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mt-1">
                            {s.name}
                          </h3>
                          <div className="text-sm text-muted-foreground italic">{s.meaning}</div>
                        </div>
                        <div className="text-2xl font-serif text-primary/80 leading-none mt-1" dir="rtl">{s.arabic}</div>
                      </div>
                      <p className="text-sm text-muted-foreground/90 leading-relaxed line-clamp-2">{s.description}</p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Badge variant="outline" className="capitalize">{s.difficulty}</Badge>
                        <Badge variant="secondary">{s.revealedIn}</Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3 w-3" /> {s.estMinutes} min
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-primary/80">
                          <BookOpen className="h-3 w-3" /> +{s.xpReward} XP
                        </span>
                        {completed && (
                          <span className="inline-flex items-center gap-1 text-xs text-emerald-400 ml-auto">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Completed
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
