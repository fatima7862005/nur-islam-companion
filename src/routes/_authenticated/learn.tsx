import { useMemo, useState } from "react";
import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Bookmark, Flame, Search, Sparkles, Star, Trophy, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { JOURNEY, getLesson, type Difficulty } from "@/lib/data/learn-journey";
import { useLearnProgress } from "@/hooks/useLearnProgress";
import { HomeContentStrip } from "@/components/learn/HomeContentStrip";

export const Route = createFileRoute("/_authenticated/learn")({
  head: () => ({
    meta: [
      { title: "Learn — Nūr | A Guided Islamic Journey" },
      {
        name: "description",
        content:
          "A complete journey through Islam — from the existence of Allah to the Day of Judgment. Beginner to advanced, audio-ready, beautifully designed.",
      },
    ],
  }),
  component: LearnRouteShell,
});

type ViewFilter = "all" | "bookmarked" | "in-progress" | "completed";

function LearnRouteShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return pathname === "/learn" ? <LearnHome /> : <Outlet />;
}

function LearnHome() {
  const { state, sectionProgress, overallProgress, isCompleted, isBookmarked } = useLearnProgress();
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty | "all">("all");
  const [view, setView] = useState<ViewFilter>("all");

  const overall = overallProgress();
  const resume = state.resume ? getLesson(state.resume.sectionId, state.resume.lessonId) : undefined;
  const bookmarkedCount = Object.keys(state.bookmarks).length;

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return JOURNEY.filter((s) => {
      if (difficulty !== "all" && s.difficulty !== difficulty) return false;
      if (view === "bookmarked" && !s.lessons.some((l) => isBookmarked(s.id, l.id))) return false;
      if (view === "completed") {
        const p = sectionProgress(s.id);
        if (p.done === 0 || p.done !== p.total) return false;
      }
      if (view === "in-progress") {
        const p = sectionProgress(s.id);
        if (p.done === 0 || p.done === p.total) return false;
      }
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.subtitle.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.lessons.some((l) => l.title.toLowerCase().includes(q) || l.intro.toLowerCase().includes(q))
      );
    });
  }, [query, difficulty, view, isBookmarked, sectionProgress]);

  const streakMessage = state.currentStreak === 0
    ? "Begin today. One lesson still matters."
    : state.currentStreak < 3
      ? "A spark of light. Keep it gentle."
      : state.currentStreak < 7
        ? "Consistency grows beautifully."
        : "May Allah preserve your resolve.";

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(60% 60% at 20% 0%, hsl(var(--primary)/0.15), transparent 60%), radial-gradient(50% 50% at 90% 20%, hsl(45 80% 60% / 0.10), transparent 60%)",
          }}
        />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/80 mb-4">
              <Sparkles className="h-3.5 w-3.5" />
              A guided journey
            </div>
            <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-foreground leading-tight">
              Learn Islam,
              <br className="hidden sm:block" />
              <span className="text-primary"> from the beginning of creation to the end of time.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg text-muted-foreground">
              Twelve chapters. Eighty-plus lessons. Authentic sources. Walk the timeline of Islamic
              knowledge — at your own pace, in your own heart.
            </p>
          </motion.div>

          {/* Streak */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8"
          >
            <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="relative h-14 w-14 grid place-items-center rounded-full bg-primary/10 text-primary">
                  <Flame className="h-7 w-7" />
                  {state.currentStreak > 0 && (
                    <div className="absolute inset-0 rounded-full ring-2 ring-primary/40 animate-pulse" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-2">
                    <div className="text-2xl font-semibold text-foreground tabular-nums">
                      {state.currentStreak}
                    </div>
                    <div className="text-sm text-muted-foreground">day streak</div>
                    {state.longestStreak > state.currentStreak && (
                      <div className="text-xs text-muted-foreground ml-2">
                        · best {state.longestStreak}
                      </div>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground italic">{streakMessage}</div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Stats */}
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <StatCard icon={<Trophy className="h-4 w-4" />} label="Lessons completed" value={`${overall.done} / ${overall.total}`} />
            <StatCard icon={<Star className="h-4 w-4" />} label="XP earned" value={`${state.xp}`} />
            <StatCard icon={<Bookmark className="h-4 w-4" />} label="Bookmarked" value={`${bookmarkedCount}`} />
          </div>

          <div className="mt-4">
            <Progress value={overall.pct} className="h-2" />
            <div className="mt-2 text-xs text-muted-foreground">{overall.pct}% of the journey complete</div>
          </div>

          {resume && (
            <Card className="mt-6 border-primary/30 bg-card/70 backdrop-blur">
              <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-primary/80">Resume your journey</div>
                  <div className="mt-1 font-medium text-foreground">{resume.lesson.title}</div>
                  <div className="text-sm text-muted-foreground">{resume.section.title}</div>
                </div>
                <Button asChild variant="hero" size="lg">
                  <Link to="/learn/$sectionId/$lessonId" params={{ sectionId: resume.section.id, lessonId: resume.lesson.id }}>
                    Continue
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Search + filters */}
          <div className="mt-6 space-y-3">
            <div className="relative max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search prophets, topics, lessons…"
                className="pl-9 h-11 bg-card/60 border-border/70"
              />
            </div>

            <div className="flex flex-wrap gap-2 text-xs">
              {(["all", "in-progress", "bookmarked", "completed"] as ViewFilter[]).map((v) => (
                <Button
                  key={v}
                  size="sm"
                  variant={view === v ? "secondary" : "outline"}
                  onClick={() => setView(v)}
                  className="h-8 capitalize"
                >
                  {v.replace("-", " ")}
                </Button>
              ))}
              <div className="mx-2 h-8 w-px bg-border/60" />
              {(["all", "beginner", "intermediate", "advanced"] as const).map((d) => (
                <Button
                  key={d}
                  size="sm"
                  variant={difficulty === d ? "secondary" : "outline"}
                  onClick={() => setDifficulty(d)}
                  className="h-8 capitalize"
                >
                  {d === "all" ? "Any level" : d}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NEW PILLARS */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-10">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { to: "/learn/surahs", title: "Surahs", desc: "Recite, reflect, memorize — shortest first.", arabic: "السور" },
            { to: "/learn/kalmas", title: "Six Kalmas", desc: "The foundational declarations of faith.", arabic: "الكلمات" },
            { to: "/learn/hadith", title: "Hadith", desc: "A guided journey into the Prophetic wisdom.", arabic: "الحديث" },
          ].map((p) => (
            <Link key={p.to} to={p.to} className="group">
              <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur transition-all group-hover:border-primary/50 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.35)] h-full">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="text-3xl font-serif text-primary/80" dir="rtl">{p.arabic}</div>
                  <div>
                    <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{p.title}</div>
                    <div className="text-sm text-muted-foreground">{p.desc}</div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <HomeContentStrip />

      {/* TIMELINE */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12">

        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-semibold text-foreground">The Timeline</h2>
            <p className="text-sm text-muted-foreground">Walk it in order, or jump to any chapter.</p>
          </div>
          <Badge variant="outline" className="hidden sm:inline-flex">
            {sections.length} of {JOURNEY.length} chapters
          </Badge>
        </div>

        {sections.length === 0 ? (
          <Card className="border-dashed border-border/60 bg-card/40">
            <CardContent className="p-10 text-center space-y-3">
              <div className="mx-auto h-12 w-12 grid place-items-center rounded-full bg-muted/40 text-muted-foreground">
                <X className="h-5 w-5" />
              </div>
              <div className="font-medium text-foreground">No chapters match these filters.</div>
              <div className="text-sm text-muted-foreground">Try clearing search or switching to "all".</div>
              <Button variant="outline" size="sm" onClick={() => { setQuery(""); setView("all"); setDifficulty("all"); }}>
                Reset filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <ol className="relative">
            <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-border to-transparent" />
            <div className="space-y-5">
              {sections.map((s, idx) => {
                const p = sectionProgress(s.id);
                const isDone = p.total > 0 && p.done === p.total;
                return (
                  <motion.li
                    key={s.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.4) }}
                    className="relative pl-12 sm:pl-16"
                  >
                    <div
                      className={`absolute left-0 top-3 grid place-items-center rounded-full border transition-all ${
                        isDone
                          ? "bg-primary/15 border-primary/60 text-primary shadow-[0_0_24px_hsl(var(--primary)/0.35)]"
                          : p.done > 0
                            ? "bg-card border-primary/40 text-primary shadow-[0_0_12px_hsl(var(--primary)/0.15)]"
                            : "bg-card border-border text-muted-foreground"
                      }`}
                      style={{ width: 36, height: 36 }}
                    >
                      {isDone ? <Trophy className="h-4 w-4" /> : <span className="text-sm font-semibold">{s.number}</span>}
                    </div>

                    <Link to="/learn/$sectionId" params={{ sectionId: s.id }} className="block group">
                      <Card className="border-border/70 bg-card/60 backdrop-blur transition-all group-hover:border-primary/40 group-hover:shadow-[0_10px_40px_-15px_hsl(var(--primary)/0.35)] group-hover:-translate-y-0.5">
                        <CardContent className="p-5 sm:p-6">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground mb-2">
                            <Badge variant="outline" className="border-primary/30 text-primary/90 bg-primary/5">
                              {s.era}
                            </Badge>
                            <Badge variant="secondary" className="capitalize">{s.difficulty}</Badge>
                            <span>·</span>
                            <span>{s.lessons.length} lessons</span>
                          </div>
                          <h3 className="text-lg sm:text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                            {s.title}
                          </h3>
                          <div className="text-sm text-muted-foreground italic mt-0.5">{s.subtitle}</div>
                          <p className="mt-3 text-sm text-muted-foreground/90 leading-relaxed line-clamp-2">{s.description}</p>

                          <div className="mt-4 flex items-center gap-3">
                            <Progress value={p.pct} className="h-1.5 flex-1" />
                            <span className="text-xs text-muted-foreground tabular-nums">
                              {p.done}/{p.total}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.li>
                );
              })}
            </div>
          </ol>
        )}

        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary/70">
            <BookOpen className="h-3.5 w-3.5" /> A note before you begin
          </div>
          <p className="mt-3 max-w-2xl mx-auto text-muted-foreground italic">
            "And We have certainly made the Qur'an easy for remembrance, so is there any who will remember?" — Al-Qamar 54:17
          </p>
        </div>
      </section>
    </div>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card className="border-border/60 bg-card/60 backdrop-blur">
      <CardContent className="p-4 flex items-center gap-3">
        <div className="h-9 w-9 grid place-items-center rounded-lg bg-primary/10 text-primary">{icon}</div>
        <div className="min-w-0">
          <div className="text-xs uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="text-lg font-semibold text-foreground truncate">{value}</div>
        </div>
      </CardContent>
    </Card>
  );
}
