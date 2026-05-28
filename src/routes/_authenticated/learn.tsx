import { createFileRoute, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { Search, BookOpen, Clock, TrendingUp, Sparkles, Filter, ArrowRight, Bookmark } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { useLearningPaths, useLessonProgress, useBookmarks, useProfile, useAllLessons } from "@/lib/services/api";
import { useContinueLearning } from "@/hooks/useContinueLearning";
import { useRecommendedPaths } from "@/hooks/useRecommendedPaths";
import { seedLearnIfEmpty } from "@/lib/learn.functions";
import { LearningStatsCard } from "@/components/learn/LearningStats";
import { BadgeRail } from "@/components/learn/BadgeRail";
import { ContinueListeningCard } from "@/components/audio/ContinueListeningCard";
import type { LearningPath, Lesson } from "@/lib/types/database";

export const Route = createFileRoute("/_authenticated/learn")({
  head: () => ({ meta: [{ title: "Learn — Nūr" }] }),
  component: LearnPage,
});

const TABS = [
  { id: "all", label: "All paths" },
  { id: "continue", label: "Continue" },
  { id: "recommended", label: "Recommended" },
  { id: "beginner", label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced", label: "Advanced" },
  { id: "saved", label: "Saved" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function LearnPage() {
  const matchRoute = useMatchRoute();
  const { data: paths, isLoading, refetch } = useLearningPaths();
  const { data: progress } = useLessonProgress();
  const { data: allLessons } = useAllLessons();
  const { data: bookmarks } = useBookmarks();
  const { data: profile } = useProfile();
  const { pointer } = useContinueLearning();
  const recommended = useRecommendedPaths(6);
  const seed = useServerFn(seedLearnIfEmpty);
  const qc = useQueryClient();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<TabId>("all");
  const [category, setCategory] = useState<string>("all");

  // One-shot seed when DB has no paths yet
  useEffect(() => {
    if (!isLoading && (paths?.length ?? 0) === 0) {
      seed().then((r) => {
        if (r?.seeded) {
          qc.invalidateQueries({ queryKey: ["learning_paths"] });
          refetch();
        }
      }).catch(() => undefined);
    }
  }, [isLoading, paths, seed, qc, refetch]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    paths?.forEach((p) => p.category && set.add(p.category));
    return ["all", ...Array.from(set)];
  }, [paths]);

  const completedLessonIds = useMemo(
    () => new Set(progress?.filter((p) => p.completed).map((p) => p.lesson_id) ?? []),
    [progress],
  );

  const savedPathIds = useMemo(
    () =>
      new Set(
        (bookmarks ?? [])
          .filter((b) => b.bookmark_type === "path")
          .map((b) => b.reference_id),
      ),
    [bookmarks],
  );

  // Aggregate per-path stats: lesson count, % complete, in-progress flag
  const pathStats = useMemo(() => {
    const map = new Map<string, { total: number; done: number; pct: number; started: boolean }>();
    (allLessons ?? []).forEach((l) => {
      const key = l.learning_path_id;
      if (!key) return;
      const cur = map.get(key) ?? { total: 0, done: 0, pct: 0, started: false };
      cur.total += 1;
      if (completedLessonIds.has(l.id)) {
        cur.done += 1;
        cur.started = true;
      }
      map.set(key, cur);
    });
    map.forEach((v) => {
      v.pct = v.total ? Math.round((v.done / v.total) * 100) : 0;
    });
    return map;
  }, [allLessons, completedLessonIds]);

  const filtered = useMemo(() => {
    let list = paths ?? [];
    if (category !== "all") list = list.filter((p) => p.category === category);
    if (query) list = list.filter((p) => p.title.toLowerCase().includes(query.toLowerCase()));

    switch (tab) {
      case "beginner":
        list = list.filter((p) => p.difficulty_level === "beginner");
        break;
      case "intermediate":
        list = list.filter((p) => p.difficulty_level === "intermediate");
        break;
      case "advanced":
        list = list.filter((p) => p.difficulty_level === "advanced");
        break;
      case "saved":
        list = list.filter((p) => savedPathIds.has(p.id));
        break;
      case "continue":
        list = list.filter((p) => {
          const s = pathStats.get(p.id);
          return s && s.started && s.pct < 100;
        });
        break;
      case "recommended":
        list = recommended.length
          ? recommended.filter((p) =>
              category === "all" ? true : p.category === category,
            )
          : [...list]
              .sort((a, b) => {
                const ai = a.difficulty_level === "beginner" ? 0 : 1;
                const bi = b.difficulty_level === "beginner" ? 0 : 1;
                return ai - bi;
              })
              .slice(0, 6);
        break;
    }
    return list;
  }, [paths, query, tab, category, savedPathIds, pathStats, recommended]);


  const continueLearning = pointer
    ? paths?.find((p) => p.id === pointer.pathId)
    : paths?.[0];

  if (matchRoute({ to: "/learn/$pathId", fuzzy: true })) {
    return <Outlet />;
  }

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-10">
        <motion.header initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold">Library</p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl">Knowledge, gently guided.</h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">
              Curated paths in Qur'an, fiqh, seerah, and adhkār — each step calm, each lesson beautifully built.
            </p>
          </div>
          <Link
            to="/growth"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm text-foreground transition hover:border-primary/60 hover:bg-primary/10"
          >
            <Sparkles className="h-4 w-4 text-primary" /> Spiritual growth
            <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
          </Link>
        </motion.header>

        {/* Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                tab === t.id
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "bg-accent/60 text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Search + category */}
        <div className="mt-4 glass rounded-3xl p-4 sm:p-5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search lessons, topics, courses…"
              className="h-12 rounded-2xl border-0 bg-accent/40 pl-11"
            />
          </div>
          {categories.length > 1 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />
              {categories.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-3 py-1 text-xs transition-colors ${
                    category === c ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {c === "all" ? "All categories" : c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Continue learning hero — only on All / Continue tabs */}
        {(tab === "all" || tab === "continue") && continueLearning && (
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-8"
          >
            <h2 className="font-display text-2xl">Continue where you left off</h2>
            {pointer && pointer.pathId === continueLearning.id ? (
              <Link
                to="/learn/$pathId/$lessonId"
                params={{ pathId: pointer.pathId, lessonId: pointer.lessonId }}
                className="mt-4 glass group relative block overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-soft sm:p-8"
              >
                <div className="absolute inset-0 bg-gradient-primary opacity-[0.08]" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-gradient-primary shadow-glow">
                    <BookOpen className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-wider text-primary">{continueLearning.title}</p>
                    <p className="mt-1 font-display text-2xl">{pointer.lessonTitle ?? "Resume lesson"}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Pick up right where you left off.</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ) : (
              <Link
                to="/learn/$pathId"
                params={{ pathId: continueLearning.id }}
                className="mt-4 glass group relative block overflow-hidden rounded-3xl p-6 transition-shadow hover:shadow-soft sm:p-8"
              >
                <div className="absolute inset-0 bg-gradient-primary opacity-[0.08]" />
                <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center">
                  <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-gradient-primary shadow-glow">
                    <BookOpen className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="mt-1 font-display text-2xl">{continueLearning.title}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{continueLearning.description}</p>
                    <div className="mt-3">
                      <Progress value={pathStats.get(continueLearning.id)?.pct ?? 0} className="h-1.5" />
                      <p className="mt-1 text-xs text-muted-foreground">
                        {(pathStats.get(continueLearning.id)?.done ?? 0)} of {(pathStats.get(continueLearning.id)?.total ?? 0)} lessons · {pathStats.get(continueLearning.id)?.pct ?? 0}%
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            )}
          </motion.section>
        )}

        {/* Stats + Milestones — only on All tab */}
        {tab === "all" && (profile?.xp_points ?? 0) >= 0 && (
          <section className="mt-8 grid gap-4 lg:grid-cols-2">
            <LearningStatsCard />
            <BadgeRail
              lessonsCompleted={completedLessonIds.size}
              pathsCompleted={0}
              streak={profile?.streak_count ?? 0}
              xp={profile?.xp_points ?? 0}
            />
          </section>
        )}

        {/* Continue listening — resumes the last audio session in one tap */}
        {(tab === "all" || tab === "continue") && (
          <section className="mt-6">
            <ContinueListeningCard />
          </section>
        )}

        {/* Grid */}
        <section className="mt-10">

          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl">
              {TABS.find((t) => t.id === tab)?.label}
            </h2>
            <p className="text-sm text-muted-foreground">
              {filtered.length} {filtered.length === 1 ? "course" : "courses"}
            </p>
          </div>
          {isLoading ? (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-64 rounded-3xl" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <EmptyState tab={tab} />
          ) : (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p, i) => (
                <PathCard key={p.id} path={p} index={i} saved={savedPathIds.has(p.id)} stats={pathStats.get(p.id)} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function PathCard({
  path, index, saved, stats,
}: {
  path: LearningPath;
  index: number;
  saved?: boolean;
  stats?: { total: number; done: number; pct: number; started: boolean };
}) {
  const total = stats?.total ?? 0;
  const pct = stats?.pct ?? 0;
  const done = stats?.done ?? 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 * index }}
    >
      <Link
        to="/learn/$pathId"
        params={{ pathId: path.id }}
        className="glass group relative block h-full overflow-hidden rounded-3xl p-5 transition-all hover:-translate-y-1 hover:shadow-soft"
      >
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-primary opacity-10" />
        <div className="relative">
          <div className="flex items-start justify-between">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
              <BookOpen className="h-7 w-7 text-primary-foreground" />
            </span>
            <div className="flex items-center gap-2">
              {saved && <Bookmark className="h-4 w-4 fill-gold text-gold" />}
              <span className="rounded-full bg-accent/60 px-2.5 py-1 text-[11px] font-medium capitalize text-muted-foreground">
                {path.difficulty_level}
              </span>
            </div>
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-wider text-gold">{path.category}</p>
          <p className="mt-1 font-display text-xl">{path.title}</p>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{path.description}</p>
          <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{total} lessons</span>
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{path.estimated_duration ?? 30}m</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5" />{pct}%</span>
          </div>
          {stats?.started && (
            <div className="mt-3">
              <Progress value={pct} className="h-1" />
              <p className="mt-1 text-[11px] text-muted-foreground">{done} of {total} complete</p>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}

function EmptyState({ tab }: { tab: TabId }) {
  const messages: Record<TabId, { title: string; sub: string }> = {
    all: { title: "No courses match your filters", sub: "Try a different level or category." },
    continue: { title: "Nothing in progress yet", sub: "Open any course to begin — your progress will appear here." },
    recommended: { title: "Recommendations are warming up", sub: "Complete a lesson and we'll suggest your next steps." },
    beginner: { title: "No beginner paths here yet", sub: "More gentle introductions are on the way." },
    intermediate: { title: "No intermediate paths yet", sub: "Build a base first — they'll appear soon." },
    advanced: { title: "No advanced paths yet", sub: "Deepen the basics — advanced studies coming soon." },
    saved: { title: "No saved lessons yet", sub: "Bookmark a lesson and it will appear here for easy return." },
  };
  const m = messages[tab];
  return (
    <div className="glass mt-6 grid place-items-center rounded-3xl p-12 text-center">
      <Sparkles className="h-8 w-8 text-gold" />
      <p className="mt-4 font-display text-xl">{m.title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{m.sub}</p>
    </div>
  );
}
