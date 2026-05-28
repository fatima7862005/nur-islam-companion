import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useMemo, useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import {
  BookOpen, Compass, Sparkles, Headphones, Heart, ArrowRight,
  Flame, Star, GraduationCap,
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useLearningPaths, useAllLessons, useLessonProgress, useProfile,
} from "@/lib/services/api";
import { useUserMemory } from "@/hooks/useUserMemory";
import { useAuth } from "@/hooks/useAuth";
import { seedLearnIfEmpty } from "@/lib/learn.functions";
import { PathCard } from "@/components/learn/PathCard";
import { ContinueLearningCard } from "@/components/learn/ContinueLearningCard";
import { ContinueListeningCard } from "@/components/audio/ContinueListeningCard";
import { DailyInsight } from "@/components/learn/DailyInsight";
import { AICompanionCard } from "@/components/learn/AICompanionCard";
import { QuranHubCard } from "@/components/learn/QuranHubCard";
import { AudioDiscoveryRow } from "@/components/learn/AudioDiscoveryRow";
import type { LearningPath, Lesson } from "@/lib/types/database";

const CATEGORY_GROUPS: { label: string; tagline: string; match: (c: string) => boolean }[] = [
  { label: "Beginner journeys", tagline: "Start gently — every step counts.", match: (c) => /begin|foundation|basic|salah|wudu|habit/i.test(c) },
  { label: "Growth & character", tagline: "Soften the heart, strengthen the soul.", match: (c) => /character|akhlaq|emotion|product|consist|gratitude|patience|growth/i.test(c) },
  { label: "Qurʾān journeys", tagline: "Read, reflect, remember.", match: (c) => /qur|ayah|memori|tafs/i.test(c) },
  { label: "Advanced studies", tagline: "Go deeper, with care.", match: (c) => /aqeed|tafsir|history|arabic|advanced/i.test(c) },
];

export const Route = createFileRoute("/_authenticated/learn")({
  head: () => ({
    meta: [
      { title: "Learn — Nūr" },
      { name: "description", content: "Guided Islamic learning paths, audio-first lessons, and AI mentorship." },
    ],
  }),
  component: LearnHome,
});

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "As-salāmu ʿalaykum, night reader";
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  if (h < 21) return "Good evening";
  return "Peaceful night";
}

function rankPaths(
  paths: LearningPath[],
  lessons: Lesson[],
  completedIds: Set<string>,
  level: string,
  favs: Set<string>,
): LearningPath[] {
  const lessonsByPath = new Map<string, Lesson[]>();
  for (const l of lessons) {
    const arr = lessonsByPath.get(l.learning_path_id) ?? [];
    arr.push(l);
    lessonsByPath.set(l.learning_path_id, arr);
  }
  const score = (p: LearningPath) => {
    let s = 0;
    if (p.difficulty_level === level) s += 30;
    const cat = (p.category ?? "").toLowerCase();
    const title = (p.title ?? "").toLowerCase();
    if (favs.has(cat)) s += 25;
    favs.forEach((t) => { if (cat.includes(t) || title.includes(t)) s += 8; });
    const ls = lessonsByPath.get(p.id) ?? [];
    const done = ls.filter((l) => completedIds.has(l.id)).length;
    if (ls.length > 0) {
      const ratio = done / ls.length;
      if (ratio > 0 && ratio < 1) s += 40; // in progress = top priority
      if (ratio === 1) s -= 50; // already finished
    }
    return s;
  };
  return [...paths].sort((a, b) => score(b) - score(a));
}

function LearnHome() {
  const { user } = useAuth();
  const { data: paths, isLoading: pathsLoading, refetch } = useLearningPaths();
  const { data: lessons } = useAllLessons();
  const { data: progress } = useLessonProgress();
  const { data: profile } = useProfile();
  const { data: memory } = useUserMemory();
  const seed = useServerFn(seedLearnIfEmpty);
  const qc = useQueryClient();

  // Auto-seed on first visit if database is empty.
  useEffect(() => {
    if (!user || pathsLoading) return;
    if ((paths?.length ?? 0) > 0) return;
    seed()
      .then((r) => {
        if (r?.seeded) {
          qc.invalidateQueries({ queryKey: ["learning_paths"] });
          qc.invalidateQueries({ queryKey: ["lessons"] });
          refetch();
        }
      })
      .catch(() => undefined);
  }, [user, paths, pathsLoading, seed, qc, refetch]);

  const completedIds = useMemo(
    () => new Set(progress?.filter((p) => p.completed).map((p) => p.lesson_id) ?? []),
    [progress],
  );

  const lessonsByPath = useMemo(() => {
    const m = new Map<string, Lesson[]>();
    for (const l of lessons ?? []) {
      const arr = m.get(l.learning_path_id) ?? [];
      arr.push(l);
      m.set(l.learning_path_id, arr);
    }
    return m;
  }, [lessons]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    (paths ?? []).forEach((p) => set.add(p.category || "Other"));
    return Array.from(set);
  }, [paths]);

  const ranked = useMemo(() => {
    if (!paths) return [];
    const level = memory?.learning_level ?? "beginner";
    const favs = new Set((memory?.favorite_topics ?? []).map((t) => t.toLowerCase()));
    return rankPaths(paths, lessons ?? [], completedIds, level, favs);
  }, [paths, lessons, completedIds, memory]);

  const featured = ranked.slice(0, 3);
  const pathsById = useMemo(() => new Map((paths ?? []).map((p) => [p.id, p])), [paths]);

  const totalLessons = lessons?.length ?? 0;
  const completedCount = completedIds.size;
  const streak = profile?.streak_count ?? 0;
  const xp = profile?.xp_points ?? 0;
  const isInactive = streak === 0 && completedCount === 0;
  const heroSubtitle = isInactive
    ? "Take one small step today — your path begins with a single lesson."
    : streak > 0
      ? `Mā shāʾ Allāh — ${streak} day${streak > 1 ? "s" : ""} of light. Keep the gentle rhythm.`
      : "Calm, guided lessons — read, listen, and grow at your own pace.";

  const groupedCategories = useMemo(() => {
    const used = new Set<string>();
    const groups = CATEGORY_GROUPS.map((g) => {
      const items = (paths ?? []).filter((p) => {
        const c = `${p.category ?? ""} ${p.title ?? ""}`;
        if (g.match(c)) { used.add(p.id); return true; }
        return false;
      });
      return { ...g, items };
    });
    const leftovers = (paths ?? []).filter((p) => !used.has(p.id));
    if (leftovers.length > 0) {
      groups.push({ label: "More journeys", tagline: "Explore the wider library.", match: () => true, items: leftovers });
    }
    return groups.filter((g) => g.items.length > 0);
  }, [paths]);

  return (
    <div className="relative min-h-screen pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-hero opacity-70" />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        {/* Hero */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass relative overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">{greeting()}</p>
              <h1 className="mt-2 font-display text-4xl leading-tight sm:text-5xl">
                {profile?.full_name ? `Welcome back, ${profile.full_name.split(" ")[0]}` : "Begin your learning journey"}
              </h1>
              <p className="mt-3 max-w-xl text-base text-muted-foreground">
                {heroSubtitle}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/60 px-3 py-1.5">
                  <Flame className="h-3.5 w-3.5 text-gold" /> {streak} day streak
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/60 px-3 py-1.5">
                  <Star className="h-3.5 w-3.5 text-gold" /> {xp} XP
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/60 px-3 py-1.5">
                  <GraduationCap className="h-3.5 w-3.5" /> {completedCount}/{totalLessons} lessons
                </span>
                <Link to="/growth" className="inline-flex items-center gap-1.5 rounded-full bg-gradient-gold/80 px-3 py-1.5 text-gold-foreground hover:bg-gradient-gold">
                  <Heart className="h-3.5 w-3.5" /> Spiritual growth
                </Link>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Resume row */}
        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          <ContinueLearningCard />
          <ContinueListeningCard />
        </section>

        {/* Daily insight */}
        <div className="mt-6">
          <DailyInsight />
        </div>

        {/* Featured / For you */}
        {pathsLoading ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((i) => <Skeleton key={i} className="h-56 rounded-3xl" />)}
          </div>
        ) : featured.length > 0 ? (
          <section className="mt-10">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">For your journey</p>
                <h2 className="mt-1 font-display text-2xl">
                  {isInactive ? "A gentle place to begin" : "Recommended for you"}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {isInactive ? "Hand-picked starting points — no pressure, no rush." : "Shaped by what you love and where you've been."}
                </p>
              </div>
              <Sparkles className="h-5 w-5 text-gold" />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featured.map((p, i) => {
                const ls = lessonsByPath.get(p.id) ?? [];
                const done = ls.filter((l) => completedIds.has(l.id)).length;
                return (
                  <PathCard
                    key={p.id}
                    path={p}
                    totalLessons={ls.length}
                    completedLessons={done}
                    index={i}
                    highlight
                  />
                );
              })}
            </div>
          </section>
        ) : (
          <EmptyState />
        )}

        {/* Audio discovery */}
        {!pathsLoading && (lessons?.length ?? 0) > 0 && (
          <AudioDiscoveryRow lessons={lessons ?? []} pathsById={pathsById} />
        )}

        {/* AI + Quran hubs */}
        <section className="mt-10 grid gap-4 lg:grid-cols-2">
          <AICompanionCard />
          <QuranHubCard />
        </section>

        {/* Grouped journeys by theme */}
        {groupedCategories.length > 0 && !pathsLoading && (
          <section className="mt-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-gold">All journeys</p>
              <h2 className="mt-1 font-display text-2xl">Choose your path</h2>
            </div>
            <div className="mt-6 space-y-12">
              {groupedCategories.map((g) => (
                <div key={g.label}>
                  <div className="mb-4 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl">{g.label}</h3>
                      <p className="text-xs text-muted-foreground">{g.tagline}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{g.items.length} {g.items.length === 1 ? "path" : "paths"}</span>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {g.items.map((p, i) => {
                      const ls = lessonsByPath.get(p.id) ?? [];
                      const done = ls.filter((l) => completedIds.has(l.id)).length;
                      return (
                        <PathCard
                          key={p.id}
                          path={p}
                          totalLessons={ls.length}
                          completedLessons={done}
                          index={i}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick links */}
        <section className="mt-12 grid gap-4 sm:grid-cols-3">
          <QuickLink to="/quran" icon={BookOpen} title="Read Qurʾān" subtitle="Verse-by-verse with audio" />
          <QuickLink to="/listen" icon={Headphones} title="Audio library" subtitle="Lessons, duʿās, dhikr" />
          <QuickLink to="/ai-teacher" icon={Compass} title="Ask the teacher" subtitle="Anything, anytime" />
        </section>
      </div>
    </div>
  );
}

function QuickLink({ to, icon: Icon, title, subtitle }: {
  to: "/quran" | "/listen" | "/ai-teacher";
  icon: React.ComponentType<{ className?: string }>;
  title: string; subtitle: string;
}) {
  return (
    <Link to={to} className="glass group flex items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-soft">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/70">
        <Icon className="h-5 w-5" />
      </span>
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
      <ArrowRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5" />
    </Link>
  );
}

function EmptyState() {
  return (
    <div className="glass mt-10 grid place-items-center rounded-3xl p-12 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
        <Sparkles className="h-6 w-6 text-primary-foreground" />
      </div>
      <p className="mt-5 font-display text-2xl">Preparing your library…</p>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Your beginner-friendly courses will appear here in a moment.
      </p>
    </div>
  );
}
