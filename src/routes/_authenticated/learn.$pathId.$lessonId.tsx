import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, Check, Sparkles, Volume2, Pause, Star, Trophy, Bookmark, BookmarkCheck,
} from "lucide-react";
import { useAudio } from "@/lib/audio/player";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useLesson, useLearningPath, useLessons, useLessonProgress, useCompleteLesson,
  useToggleBookmark, useBookmarks,
} from "@/lib/services/api";
import { useContinueLearning } from "@/hooks/useContinueLearning";
import { useSpeak } from "@/hooks/useSpeak";
import { AyahBlock, type AyahRef } from "@/components/learn/AyahBlock";
import { LessonAIMentor } from "@/components/learn/LessonAIMentor";
import { LessonQuiz, type QuizQ } from "@/components/learn/LessonQuiz";
import { LessonReflection } from "@/components/learn/LessonReflection";

export const Route = createFileRoute("/_authenticated/learn/$pathId/$lessonId")({
  head: () => ({ meta: [{ title: "Lesson — Nūr" }] }),
  component: LessonViewer,
});

interface LessonContent {
  body?: string;
  takeaway?: string;
  quiz?: QuizQ[];
  ayah?: AyahRef;
  reflectionPrompt?: string;
  audioTranslations?: { "hi-IN"?: string; "en-US"?: string; "ar-SA"?: string };
}

function LessonViewer() {
  const { pathId, lessonId } = Route.useParams();
  const navigate = useNavigate();
  const { data: lesson, isLoading } = useLesson(lessonId);
  const { data: path } = useLearningPath(pathId);
  const { data: lessons } = useLessons(pathId);
  const { data: progress } = useLessonProgress();
  const { data: bookmarks } = useBookmarks();
  const complete = useCompleteLesson();
  const toggleBookmark = useToggleBookmark();
  const { set: setContinuePointer } = useContinueLearning();
  const audio = useAudio();
  const speak = useSpeak();

  const [showComplete, setShowComplete] = useState(false);
  const [tab, setTab] = useState<"lesson" | "mentor" | "reflect">("lesson");

  const content = (lesson?.content ?? {}) as LessonContent;
  const list = useMemo(() => lessons ?? [], [lessons]);
  const idx = list.findIndex((l) => l.id === lessonId);
  const next = idx >= 0 ? list[idx + 1] : undefined;
  const prev = idx > 0 ? list[idx - 1] : undefined;
  const done = !!progress?.find((p) => p.lesson_id === lessonId && p.completed);
  const isBookmarked = !!bookmarks?.find((b) => b.bookmark_type === "lesson" && b.reference_id === lessonId);

  // Save continue pointer the moment a lesson opens
  useEffect(() => {
    if (!lesson || !path) return;
    setContinuePointer({
      pathId,
      lessonId,
      pathTitle: path.title,
      lessonTitle: lesson.title,
      category: path.category,
    });
  }, [lesson, path, pathId, lessonId, setContinuePointer]);

  // Scroll to top on lesson change
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, [lessonId]);

  if (isLoading) {
    return <div className="mx-auto max-w-3xl px-6 py-12 space-y-4"><Skeleton className="h-12 w-2/3" /><Skeleton className="h-64 rounded-3xl" /></div>;
  }
  if (!lesson) {
    return (
      <div className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-6 text-center">
        <div className="glass rounded-3xl p-10">
          <p className="font-display text-2xl">Lesson not found</p>
          <Button asChild className="mt-4 bg-gradient-primary shadow-glow"><Link to="/learn">Back to library</Link></Button>
        </div>
      </div>
    );
  }

  const lessonBodyId = `lesson-body-${lesson.id}`;
  const isReading = speak.isSpeaking(lessonBodyId);

  const onComplete = () => {
    complete.mutate(
      { lessonId: lesson.id, xp: lesson.xp_reward ?? 10 },
      { onSuccess: () => setShowComplete(true) },
    );
  };

  const playLessonAudio = () => {
    if (!content.body) return;
    // Use the built-in TTS for narration (audio-first browser-native)
    speak.speak(lessonBodyId, content.body, "en-US");
  };

  // If the lesson has a recorded audio URL, push to global audio queue.
  const hasRecordedAudio = !!lesson.video_url; // schema reuses video_url for audio
  const playRecorded = () => {
    if (!hasRecordedAudio) return;
    audio.play({
      id: lesson.id,
      title: lesson.title,
      subtitle: path?.title,
      src: lesson.video_url!,
      type: "explanation",
      href: `/learn/${pathId}/${lessonId}`,
    });
  };

  return (
    <div className="relative min-h-screen pb-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-3xl px-4 py-6 sm:px-6">

        {/* Breadcrumb */}
        <div className="flex items-center justify-between">
          <Link to="/learn/$pathId" params={{ pathId }} className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> {path?.title ?? "Course"}
          </Link>
          <button
            onClick={() => toggleBookmark.mutate({ bookmark_type: "lesson", reference_id: lessonId, title: lesson.title })}
            aria-label="Bookmark"
            className="inline-flex items-center gap-1 rounded-full bg-accent/60 px-3 py-1.5 text-xs hover:bg-accent"
          >
            {isBookmarked ? <BookmarkCheck className="h-3.5 w-3.5 text-gold" /> : <Bookmark className="h-3.5 w-3.5" />}
            {isBookmarked ? "Saved" : "Save"}
          </button>
        </div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
            Lesson {idx >= 0 ? idx + 1 : ""} {list.length ? `of ${list.length}` : ""}
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{lesson.title}</h1>
          {lesson.description && <p className="mt-2 text-muted-foreground">{lesson.description}</p>}

          {/* Audio bar */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              onClick={playLessonAudio}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-glow"
            >
              {isReading ? <Pause className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              {isReading ? "Pause narration" : "Listen to lesson"}
            </button>
            {hasRecordedAudio && (
              <button
                onClick={playRecorded}
                className="inline-flex items-center gap-2 rounded-full bg-accent/60 px-4 py-2 text-sm hover:bg-accent"
              >
                <Volume2 className="h-4 w-4" /> Recorded audio
              </button>
            )}
            <div className="ml-auto flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3.5 w-3.5 text-gold" /> +{lesson.xp_reward ?? 10} XP
            </div>
          </div>
        </motion.header>

        {/* Tabs */}
        <div className="mt-6 flex gap-1 rounded-full bg-accent/40 p-1 text-xs">
          {[
            { k: "lesson", l: "Lesson" },
            { k: "mentor", l: "AI Mentor" },
            { k: "reflect", l: "Reflect" },
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k as typeof tab)}
              className={`flex-1 rounded-full px-3 py-2 transition ${
                tab === t.k ? "bg-gradient-primary text-primary-foreground shadow-glow" : "hover:bg-accent/70"
              }`}
            >
              {t.l}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="mt-6 space-y-6">
          {tab === "lesson" && (
            <>
              {content.body && (
                <article className="glass rounded-3xl p-6">
                  <div className="prose prose-sm prose-invert max-w-none whitespace-pre-wrap text-[15px] leading-relaxed text-foreground/90">
                    {content.body}
                  </div>
                  {content.takeaway && (
                    <div className="mt-5 rounded-2xl border border-gold/40 bg-gold/5 p-4">
                      <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Takeaway</p>
                      <p className="mt-1 italic text-foreground/90">{content.takeaway}</p>
                    </div>
                  )}
                </article>
              )}

              {content.ayah && <AyahBlock ayah={content.ayah} />}

              {content.quiz && content.quiz.length > 0 && (
                <LessonQuiz quiz={content.quiz} />
              )}
            </>
          )}

          {tab === "mentor" && (
            <LessonAIMentor
              lessonId={lesson.id}
              lessonTitle={lesson.title}
              lessonDescription={lesson.description ?? undefined}
              lessonBody={content.body}
              ayah={content.ayah}
            />
          )}

          {tab === "reflect" && (
            <LessonReflection
              lessonId={lesson.id}
              lessonTitle={lesson.title}
              prompt={content.reflectionPrompt ?? `What did you learn about yourself through "${lesson.title}"?`}
            />
          )}
        </div>

        {/* Footer nav */}
        <footer className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {prev ? (
            <Button asChild variant="ghost" className="justify-start">
              <Link to="/learn/$pathId/$lessonId" params={{ pathId, lessonId: prev.id }}>
                <ArrowLeft className="h-4 w-4" /> Previous
              </Link>
            </Button>
          ) : <span />}

          <div className="flex items-center gap-2">
            {!done && (
              <Button onClick={onComplete} disabled={complete.isPending} className="bg-gradient-primary shadow-glow">
                <Check className="h-4 w-4" /> Mark complete
              </Button>
            )}
            {done && next && (
              <Button asChild className="bg-gradient-primary shadow-glow">
                <Link to="/learn/$pathId/$lessonId" params={{ pathId, lessonId: next.id }}>
                  Next lesson <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            )}
            {done && !next && (
              <Button asChild className="bg-gradient-gold text-gold-foreground shadow-gold">
                <Link to="/learn/$pathId" params={{ pathId }}>
                  <Trophy className="h-4 w-4" /> Course summary
                </Link>
              </Button>
            )}
          </div>
        </footer>
      </div>

      {/* Completion celebration */}
      <AnimatePresence>
        {showComplete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 grid place-items-center bg-background/80 p-6 backdrop-blur"
            onClick={() => setShowComplete(false)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="glass relative w-full max-w-md overflow-hidden rounded-3xl p-8 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-gold opacity-10" />
              <div className="relative">
                <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-gold shadow-gold">
                  <Sparkles className="h-7 w-7 text-gold-foreground" />
                </div>
                <p className="mt-5 text-[10px] uppercase tracking-[0.22em] text-gold">Mā shāʾ Allāh</p>
                <h2 className="mt-1 font-display text-3xl">Lesson complete</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  +{lesson.xp_reward ?? 10} XP earned. Keep your streak alive.
                </p>
                <div className="mt-6 flex flex-col gap-2">
                  {next ? (
                    <Button asChild className="bg-gradient-primary shadow-glow" onClick={() => setShowComplete(false)}>
                      <Link to="/learn/$pathId/$lessonId" params={{ pathId, lessonId: next.id }}>
                        Continue to next lesson <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      onClick={() => { setShowComplete(false); navigate({ to: "/learn/$pathId", params: { pathId } }); }}
                      className="bg-gradient-gold text-gold-foreground shadow-gold"
                    >
                      <Trophy className="h-4 w-4" /> Path completed
                    </Button>
                  )}
                  <button onClick={() => setShowComplete(false)} className="text-xs text-muted-foreground hover:text-foreground">
                    Stay on this lesson
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
