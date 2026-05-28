import { createFileRoute, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, BookOpen, Check, Clock, Compass, Lock, Play, Star, Trophy } from "lucide-react";
import { useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { useLearningPath, useLessons, useLessonProgress } from "@/lib/services/api";
import { useContinueLearning } from "@/hooks/useContinueLearning";
import { seedLearnIfEmpty } from "@/lib/learn.functions";

export const Route = createFileRoute("/_authenticated/learn/$pathId")({
  head: () => ({ meta: [{ title: "Course — Nūr" }] }),
  component: CoursePage,
});

function CoursePage() {
  const { pathId } = Route.useParams();
  const matchRoute = useMatchRoute();
  const { data: path, isLoading, isFetched, refetch } = useLearningPath(pathId);
  const { data: lessons } = useLessons(pathId);
  const { data: progress } = useLessonProgress();
  const { pointer, clear } = useContinueLearning();
  const seed = useServerFn(seedLearnIfEmpty);
  const qc = useQueryClient();

  // If this path doesn't exist, attempt a one-time seed (in case DB is empty)
  // and clear any stale continue-pointer that points at it.
  useEffect(() => {
    if (!isFetched || path) return;
    if (pointer?.pathId === pathId) clear();
    seed()
      .then((r) => {
        if (r?.seeded) {
          qc.invalidateQueries({ queryKey: ["learning_paths"] });
          refetch();
        }
      })
      .catch(() => undefined);
  }, [isFetched, path, pathId, pointer, clear, seed, qc, refetch]);

  const completed = new Set(progress?.filter((p) => p.completed).map((p) => p.lesson_id) ?? []);
  const lessonsList = lessons ?? [];
  const completedInPath = lessonsList.filter((l) => completed.has(l.id)).length;
  const percent = lessonsList.length ? Math.round((completedInPath / lessonsList.length) * 100) : 0;
  const totalXp = lessonsList.reduce((s, l) => s + (l.xp_reward ?? 0), 0);
  const nextLesson = lessonsList.find((l) => !completed.has(l.id)) ?? lessonsList[0];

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

  if (!path) {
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
            <p className="mt-2 text-sm text-muted-foreground">
              It may have been moved, removed, or hasn't been published yet. Explore the library to find your next path.
            </p>
            <Button asChild size="lg" className="mt-6 bg-gradient-primary shadow-glow">
              <Link to="/learn"><ArrowLeft className="h-4 w-4" /> Back to library</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10">
        <Link to="/learn" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Library
        </Link>

        {/* Banner */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="glass relative mt-4 overflow-hidden rounded-3xl p-6 sm:p-10">
          <div className="absolute inset-0 bg-gradient-primary opacity-[0.08]" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-gradient-gold opacity-10 blur-3xl" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center">
            <div className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl bg-gradient-primary shadow-glow">
              <BookOpen className="h-12 w-12 text-primary-foreground" />
            </div>
            <div className="flex-1">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">{path.category}</p>
              <h1 className="mt-1 font-display text-4xl">{path.title}</h1>
              <p className="mt-2 max-w-2xl text-muted-foreground">{path.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                <span className="capitalize">{path.difficulty_level}</span>
                <span className="flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" />{lessonsList.length} lessons</span>
                <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />~ {path.estimated_duration ?? 30} min</span>
                <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-gold" />+{totalXp} XP</span>
                <span className="hidden sm:inline">Guided by Nūr Scholars</span>
              </div>
              <div className="mt-5 max-w-md">
                <Progress value={percent} className="h-2" />
                <p className="mt-2 text-xs text-muted-foreground">{completedInPath} of {lessonsList.length} complete · {percent}%</p>
              </div>
            </div>
            {nextLesson && (
              <Button asChild size="lg" className="bg-gradient-primary shadow-glow">
                <Link to="/learn/$pathId/$lessonId" params={{ pathId: path.id, lessonId: nextLesson.id }}>
                  <Play className="h-4 w-4" /> {completedInPath ? "Continue" : "Begin"}
                </Link>
              </Button>
            )}
          </div>
        </motion.div>

        {/* Curriculum */}
        <section className="mt-8">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl">Curriculum</h2>
            <p className="text-sm text-muted-foreground">Step by gentle step</p>
          </div>
          <ul className="mt-4 space-y-3">
            {lessonsList.map((l, i) => {
              const isDone = completed.has(l.id);
              const isLocked = i > 0 && !completed.has(lessonsList[i - 1].id) && !isDone;
              return (
                <motion.li key={l.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.04 * i }}>
                  <Link
                    to="/learn/$pathId/$lessonId" params={{ pathId: path.id, lessonId: l.id }}
                    className={`glass group flex items-center gap-4 rounded-2xl p-4 transition-all hover:shadow-soft ${
                      isLocked ? "pointer-events-none opacity-60" : "hover:-translate-y-0.5"
                    }`}
                    aria-disabled={isLocked}>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${
                      isDone ? "bg-gradient-primary shadow-glow" : isLocked ? "bg-accent" : "bg-accent/70"
                    }`}>
                      {isDone ? <Check className="h-5 w-5 text-primary-foreground" />
                        : isLocked ? <Lock className="h-4 w-4 text-muted-foreground" />
                        : <span className="font-display text-lg">{i + 1}</span>}
                    </span>
                    <div className="flex-1">
                      <p className="font-medium">{l.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1">{l.description}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Star className="h-3 w-3 text-gold" />+{l.xp_reward}</span>
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </section>

        {/* Reward strip */}
        <section className="mt-8 glass flex flex-col items-center gap-4 rounded-3xl p-6 text-center sm:flex-row sm:text-left">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-gold shadow-gold">
            <Trophy className="h-5 w-5 text-gold-foreground" />
          </span>
          <div className="flex-1">
            <p className="font-display text-xl">Earn a milestone</p>
            <p className="text-sm text-muted-foreground">Complete this path to unlock a Nūr certificate and a permanent badge on your profile.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
