import { useMemo } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookMarked, Quote, ScrollText, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SURAH_LESSONS } from "@/lib/data/surahs-learn";
import { KALMAS } from "@/lib/data/kalmas";
import { HADITH_CATEGORIES } from "@/lib/data/hadith";
import { useContentProgress } from "@/hooks/useContentProgress";

function dayOfYear(d = new Date()) {
  const start = new Date(d.getFullYear(), 0, 0);
  const diff = d.getTime() - start.getTime();
  return Math.floor(diff / 86400000);
}

export function HomeContentStrip() {
  const { isCompleted, countCompleted } = useContentProgress();

  const surahNext = useMemo(
    () => SURAH_LESSONS.find((s) => !isCompleted("surah", s.slug)) ?? SURAH_LESSONS[0],
    [isCompleted],
  );
  const surahDone = countCompleted("surah");
  const surahPct = Math.round((surahDone / SURAH_LESSONS.length) * 100);

  const kalmaNext = useMemo(
    () => KALMAS.find((k) => !isCompleted("kalma", k.slug)) ?? KALMAS[0],
    [isCompleted],
  );
  const kalmaDone = countCompleted("kalma");
  const kalmaPct = Math.round((kalmaDone / KALMAS.length) * 100);

  const allHadith = useMemo(
    () => HADITH_CATEGORIES.flatMap((c) => c.hadiths.map((h) => ({ cat: c, h }))),
    [],
  );
  const dailyHadith = allHadith[dayOfYear() % allHadith.length];
  const hadithNext = useMemo(
    () => allHadith.find(({ h }) => !isCompleted("hadith", h.id)) ?? allHadith[0],
    [allHadith, isCompleted],
  );
  const hadithDone = countCompleted("hadith");
  const hadithPct = Math.round((hadithDone / allHadith.length) * 100);

  return (
    <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10 space-y-6">
      {/* Daily Hadith */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="relative overflow-hidden border-primary/30 bg-gradient-to-br from-card/90 via-card/70 to-primary/10 backdrop-blur">
          <div
            aria-hidden
            className="absolute inset-0 opacity-50 pointer-events-none"
            style={{
              background:
                "radial-gradient(50% 60% at 90% 10%, hsl(45 80% 60% / 0.12), transparent 60%)",
            }}
          />
          <CardContent className="relative p-6 sm:p-7">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/80 mb-3">
              <Sparkles className="h-3.5 w-3.5" /> Daily Hadith
              <Badge variant="outline" className="ml-2 border-primary/30 text-primary/90 bg-primary/5">
                {dailyHadith.h.authenticity}
              </Badge>
            </div>
            <div
              dir="rtl"
              className="font-serif text-2xl sm:text-3xl leading-loose text-foreground/95 text-right"
            >
              {dailyHadith.h.arabic}
            </div>
            <p className="mt-4 text-base text-muted-foreground italic leading-relaxed">
              "{dailyHadith.h.translation}"
            </p>
            <div className="mt-3 text-xs text-muted-foreground/80">
              — {dailyHadith.h.narrator} · {dailyHadith.h.source}
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button asChild variant="hero" size="sm">
                <Link
                  to="/learn/hadith/$categoryId/$hadithId"
                  params={{ categoryId: dailyHadith.cat.id, hadithId: dailyHadith.h.id }}
                >
                  Reflect on this Hadith
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/learn/hadith">Browse all</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Continue cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <ContinueCard
          icon={<BookMarked className="h-4 w-4" />}
          eyebrow="Continue Surah"
          title={surahNext.name}
          arabic={surahNext.arabic}
          subtitle={`Memorization · ${surahDone} of ${SURAH_LESSONS.length} learned`}
          pct={surahPct}
          to="/learn/surahs/$slug"
          params={{ slug: surahNext.slug }}
          cta={isCompleted("surah", surahNext.slug) ? "Revisit" : "Continue"}
        />
        <ContinueCard
          icon={<Quote className="h-4 w-4" />}
          eyebrow="Continue Kalma"
          title={kalmaNext.name}
          arabic="الكلمة"
          subtitle={`${kalmaDone} of ${KALMAS.length} kalmas complete`}
          pct={kalmaPct}
          to="/learn/kalmas/$slug"
          params={{ slug: kalmaNext.slug }}
          cta={isCompleted("kalma", kalmaNext.slug) ? "Revisit" : "Continue"}
        />
        <ContinueCard
          icon={<ScrollText className="h-4 w-4" />}
          eyebrow="Continue Hadith"
          title={hadithNext.cat.title}
          arabic="الحديث"
          subtitle={`${hadithDone} of ${allHadith.length} hadith reflected`}
          pct={hadithPct}
          to="/learn/hadith/$categoryId/$hadithId"
          params={{ categoryId: hadithNext.cat.id, hadithId: hadithNext.h.id }}
          cta="Continue"
        />
      </div>
    </section>
  );
}

function ContinueCard({
  icon, eyebrow, title, arabic, subtitle, pct, to, params, cta,
}: {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  arabic: string;
  subtitle: string;
  pct: number;
  to: any;
  params: any;
  cta: string;
}) {
  return (
    <Link to={to} params={params} className="group block">
      <Card className="h-full border-border/70 bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.35)]">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-primary/80">
              {icon} {eyebrow}
            </div>
            <div className="text-xl font-serif text-primary/70" dir="rtl">{arabic}</div>
          </div>
          <div className="mt-3 font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {title}
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">{subtitle}</div>
          <div className="mt-4 flex items-center gap-3">
            <Progress value={pct} className="h-1.5 flex-1" />
            <span className="text-xs text-muted-foreground tabular-nums">{pct}%</span>
          </div>
          <div className="mt-4 text-xs font-medium text-primary/90 group-hover:text-primary">
            {cta} →
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
