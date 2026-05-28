import { createFileRoute, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import {
  ArrowLeft, BookOpen, Clock, Compass, Headphones, Play, Sparkles, Star, Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useLearningPath, useLessons, useLessonProgress,
} from "@/lib/services/api";
import { seedLearnIfEmpty } from "@/lib/learn.functions";
import { CourseRoadmap } from "@/components/learn/CourseRoadmap";
import { CourseAIActions } from "@/components/learn/CourseAIActions";

export const Route = createFileRoute("/_authenticated/learn/$pathId")({
  head: () => ({ meta: [{ title: "Course — Nūr" }] }),
  component: PathDetail,
});

function PathDetail() {
  const { pathId } = Route.useParams();
  const matchRoute = useMatchRoute();
  const { data: path, isLoading, isFetched, refetch } = useLearningPath(pathId);
  const { data: lessons } = useLessons(pathId);
  const { data: progress } = useLessonProgress();
  const seed = useServerFn(seedLearnIfEmpty);
  const qc = useQueryClient();

  useEffect(() => {
    if (!isFetched || path) return;
    seed()
      .then((r) => {
        if (r?.seeded) {
          qc.invalidateQueries({ queryKey: ["learning_paths"] });
          refetch();
        }
      })
      .catch(() => undefined);
  }, [isFetched, path, seed, qc, refetch]);

  if (matchRoute({ to: "/learn/$pathId/$lessonId", fuzzy: true })) {
    return <Outlet />;
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-5xl px-6 py-12">
        <Skeleton className="h-64 rounded-3xl" />
        <Skeleton className="mt-6 h-96 rounded-3xl" />
      </div>
    );
  }

  if (!path) return <NotFound />;

  const completed = new Set(progress?.filter((p) => p.completed).map((p) => p.lesson_id) ?? []);
  const list = lessons ?? [];
  const doneCount = list.filter((l) => completed.has(l.id)).length;
  const percent = list.length ? Math.round((doneCount / list.length) * 100) : 0;
  const totalXp = list.reduce((s, l) => s + (l.xp_reward ?? 0), 0);
  const nextLesson = list.find((l) => !completed.has(l.id)) ?? list[0];
  const isComplete = list.length > 0 && doneCount === list.length;
  const isFresh = doneCount === 0;

  return (
    <div className="relative min-h-screen pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-hero opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10">
        <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Library
        </Link>

        {/* HERO */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="glass relative mt-4 overflow-hidden rounded-3xl p-6 sm:p-10"
        >
          <div className="absolute inset-0 bg-gradient-primary opacity-[0.08]" />
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-gold opacity-15 blur-3xl" />
          <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-gradient-primary opacity-15 blur-3xl" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center">
            <div className="grid h-24 w-24 shrink-0 place-items-center rounded-3xl bg-gradient-primary shadow-glow sm:h-28 sm:w-28">
              <BookOpen className="h-10 w-10 text-primary-foreground sm:h-12 sm:w-12" />
            </div>

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{path.category}</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/60 px-2 py-0.5 text-[10px] uppercase tracking-wider">
                  <Sparkles className="h-3 w-3 text-gold" /> AI assisted
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-accent/60 px-2 py-0.5 text-[10px] uppercase tracking-wider">
                  <Headphones className="h-3 w-3 text-gold" /> Audio
                </span>
              </div>

              <h1 className="mt-1 font-display text-3xl sm:text-4xl">{path.title}</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">
                {path.description ?? "A calm, guided journey — read, listen, and grow at your own pace."}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="capitalize">{path.difficulty_level}</span>
                <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{list.length} lessons</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />~{path.estimated_duration ?? 30} min</span>
                <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-gold" />+{totalXp} XP</span>
              </div>

              <div className="mt-5 max-w-md">
                <div className="h-1.5 overflow-hidden rounded-full bg-accent/60">
                  <div className="h-full rounded-full bg-gradient-primary transition-all" style={{ width: `${percent}%` }} />
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {isFresh ? "Ready when you are" : `${doneCount} of ${list.length} complete · ${percent}%`}
                </p>
              </div>
            </div>

            {nextLesson && (
              <Button asChild size="lg" className="bg-gradient-primary shadow-glow">
                <Link to="/learn/$pathId/$lessonId" params={{ pathId: path.id, lessonId: nextLesson.id }}>
                  <Play className="h-4 w-4" /> {isFresh ? "Begin journey" : isComplete ? "Revisit" : "Continue"}
                </Link>
              </Button>
            )}
          </div>
        </motion.div>

        {/* CONTENT GRID: roadmap + side panels */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr,320px]">
          <section>
            <div className="mb-5 flex items-end justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Your roadmap</p>
                <h2 className="mt-1 font-display text-2xl">A guided journey</h2>
              </div>
              <p className="hidden text-sm text-muted-foreground sm:block">Step by gentle step</p>
            </div>
            <CourseRoadmap pathId={path.id} lessons={list} completedIds={completed} />
          </section>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <CourseAIActions pathTitle={path.title} />

            {/* Qurʾān reflection block */}
            <section className="glass relative overflow-hidden rounded-3xl p-5">
              <div className="pointer-events-none absolute -left-10 -bottom-10 h-40 w-40 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
              <div className="relative">
                <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Qurʾān reflection</p>
                <blockquote className="mt-2 font-display text-lg italic leading-snug">
                  “And whoever puts their trust in Allāh — He is sufficient for them.”
                </blockquote>
                <p className="mt-1 text-xs text-muted-foreground">Qurʾān 65:3</p>
                <Link to="/quran" className="mt-3 inline-flex items-center gap-1 text-xs text-gold hover:underline">
                  Open Qurʾān →
                </Link>
              </div>
            </section>

            {/* Milestone / completion */}
            <section className="glass flex items-start gap-3 rounded-3xl p-5">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${isComplete ? "bg-gradient-gold shadow-gold" : "bg-accent/70"}`}>
                <Trophy className={`h-5 w-5 ${isComplete ? "text-gold-foreground" : "text-gold"}`} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-base">
                  {isComplete ? "Mā shāʾ Allāh — complete!" : "Earn a milestone"}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {isComplete
                    ? "You've finished this path. Keep the rhythm with a new journey."
                    : "Finish this path to unlock a Nūr badge."}
                </p>
                {isComplete && (
                  <Button asChild size="sm" className="mt-3 bg-gradient-primary shadow-glow">
                    <Link to="/learn"><Sparkles className="h-3.5 w-3.5" /> Discover next</Link>
                  </Button>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-hero opacity-70" />
      <div className="relative mx-auto grid min-h-[60vh] max-w-xl place-items-center px-6 text-center">
        <div className="glass rounded-3xl p-10">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
            <Compass className="h-6 w-6 text-primary-foreground" />
          </div>
          <p className="mt-6 text-xs uppercase tracking-[0.22em] text-gold">Path not found</p>
          <h1 className="mt-2 font-display text-3xl">This course isn't available</h1>
          <p className="mt-2 text-sm text-muted-foreground">It may have been moved or hasn't been published yet.</p>
          <Button asChild size="lg" className="mt-6 bg-gradient-primary shadow-glow">
            <Link to="/learn"><ArrowLeft className="h-4 w-4" /> Back to library</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
