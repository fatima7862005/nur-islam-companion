import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Search, Sparkles, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HADITH_CATEGORIES, getDailyHadith, type Authenticity } from "@/lib/data/hadith";
import { useContentProgress } from "@/hooks/useContentProgress";

export const Route = createFileRoute("/_authenticated/learn/hadith/")({
  head: () => ({
    meta: [
      { title: "Hadith — A Guided Journey | Nūr" },
      { name: "description", content: "A guided journey into the wisdom of the Prophet ﷺ — themed Hadith lessons with simple and deep explanations." },
    ],
  }),
  component: HadithHome,
});

const AUTH_FILTERS: ("all" | Authenticity)[] = ["all", "Sahih", "Hasan", "Daif"];

function HadithHome() {
  const [query, setQuery] = useState("");
  const [auth, setAuth] = useState<"all" | Authenticity>("all");
  const { countCompleted } = useContentProgress();
  const daily = useMemo(() => getDailyHadith(), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HADITH_CATEGORIES.map((c) => ({
      ...c,
      hadiths: c.hadiths.filter((h) => {
        if (auth !== "all" && h.authenticity !== auth) return false;
        if (!q) return true;
        return (
          h.translation.toLowerCase().includes(q) ||
          h.simpleExplanation.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q)
        );
      }),
    })).filter((c) => c.hadiths.length > 0);
  }, [query, auth]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      <section className="relative overflow-hidden border-b border-border/60">
        <div aria-hidden className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(60% 60% at 20% 0%, hsl(var(--primary)/0.15), transparent 60%), radial-gradient(50% 50% at 90% 20%, hsl(45 80% 60% / 0.10), transparent 60%)" }} />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-8">
          <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> Back to Learn
          </Link>
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/80 mb-3">
            <Sparkles className="h-3.5 w-3.5" /> A Guided Journey into the Sunnah
          </div>
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            The <span className="text-primary">wisdom</span> of the Prophet ﷺ.
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Themed Hadith lessons — Arabic, translation, simple and deep explanation, practical takeaways, and modern application. Not academic — alive.
          </p>
          <div className="mt-4 text-sm text-muted-foreground">{countCompleted("hadith")} Hadith lessons completed</div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-10">
        {/* Daily Hadith */}
        <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <div className="text-xs uppercase tracking-[0.2em] text-primary/80 flex items-center gap-2">
              <Star className="h-3.5 w-3.5" /> Daily Hadith
            </div>
            <div className="text-2xl font-serif text-foreground/95 leading-loose text-right" dir="rtl">{daily.hadith.arabic}</div>
            <div className="text-foreground/90 italic">"{daily.hadith.translation}"</div>
            <div className="text-xs text-muted-foreground">{daily.hadith.source} · narrated by {daily.hadith.narrator}</div>
            <Button asChild size="sm" variant="hero" className="w-fit">
              <Link to="/learn/hadith/$categoryId/$hadithId" params={{ categoryId: daily.category.id, hadithId: daily.hadith.id }}>
                Read full lesson
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Search + filter */}
        <div className="space-y-3">
          <div className="relative max-w-xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search hadith, theme, or words…" className="pl-9 h-11 bg-card/60 border-border/70" />
          </div>
          <div className="flex flex-wrap gap-2">
            {AUTH_FILTERS.map((a) => (
              <Button key={a} size="sm" variant={auth === a ? "secondary" : "outline"} onClick={() => setAuth(a)} className="h-8 capitalize">
                {a === "all" ? "Any grade" : a}
              </Button>
            ))}
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-8">
          {filtered.map((c, idx) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: Math.min(idx * 0.04, 0.3) }}
            >
              <div className="flex items-end justify-between mb-3">
                <div>
                  <h2 className="text-xl font-semibold text-foreground">{c.title}</h2>
                  <p className="text-sm text-muted-foreground">{c.subtitle}</p>
                </div>
                <Badge variant="outline">{c.hadiths.length} lessons</Badge>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {c.hadiths.map((h) => (
                  <Link key={h.id} to="/learn/hadith/$categoryId/$hadithId" params={{ categoryId: c.id, hadithId: h.id }} className="block group">
                    <Card className="border-border/70 bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 group-hover:-translate-y-0.5 h-full">
                      <CardContent className="p-5 space-y-2">
                        <div className="flex items-center gap-2">
                          <AuthenticityBadge a={h.authenticity} />
                          <span className="text-xs text-muted-foreground">{h.source}</span>
                        </div>
                        <div className="text-lg font-serif text-foreground/90 leading-loose text-right line-clamp-2" dir="rtl">{h.arabic}</div>
                        <div className="text-sm text-foreground/90 italic line-clamp-2">"{h.translation}"</div>
                        <div className="text-xs text-muted-foreground">— {h.narrator}</div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

function AuthenticityBadge({ a }: { a: Authenticity }) {
  const cls = a === "Sahih" ? "border-emerald-500/50 text-emerald-300 bg-emerald-500/10"
    : a === "Hasan" ? "border-amber-500/50 text-amber-300 bg-amber-500/10"
    : "border-muted text-muted-foreground bg-muted/20";
  return <Badge variant="outline" className={cls}>{a}</Badge>;
}
