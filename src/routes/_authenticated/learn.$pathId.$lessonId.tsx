import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  ArrowLeft, ArrowRight, Bookmark, BookmarkCheck, Check, Clock, Headphones,
  NotebookPen, Signal, Sparkles, Star, Trophy, X, Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import {
  useLesson, useLessons, useLearningPath, useCompleteLesson,
  useToggleBookmark, useBookmarks, useNotes, useCreateNote,
} from "@/lib/services/api";
import { useContinueLearning } from "@/hooks/useContinueLearning";
import { useEffect } from "react";
import { LessonAudioPlayer } from "@/components/audio/LessonAudioPlayer";
import { AyahCard, type AyahRef } from "@/components/learn/AyahCard";
import { LessonAIPanel } from "@/components/learn/LessonAIPanel";
import { useLessonQuiz, type QuizQ } from "@/hooks/useLessonQuiz";
import type { SpeakLang } from "@/hooks/useSpeak";

export const Route = createFileRoute("/_authenticated/learn/$pathId/$lessonId")({
  head: () => ({ meta: [{ title: "Lesson — Nūr" }] }),
  component: LessonPage,
});

type LessonContent = {
  body?: string;
  quiz?: QuizQ[];
  ayah?: AyahRef;
  audioTranslations?: Partial<Record<Exclude<SpeakLang, "auto">, string>>;
};

function LessonPage() {
  const { pathId, lessonId } = Route.useParams();
  const navigate = useNavigate();
  const { data: lesson, isLoading, isFetched } = useLesson(lessonId);
  const { data: path } = useLearningPath(pathId);
  const { data: lessons } = useLessons(pathId);
  const complete = useCompleteLesson();
  const toggleBookmark = useToggleBookmark();
  const { data: bookmarks } = useBookmarks();
  const { data: notes } = useNotes(lessonId);
  const createNote = useCreateNote();
  const { set: setContinue } = useContinueLearning();

  useEffect(() => {
    if (lesson && path) {
      setContinue({
        pathId,
        lessonId,
        pathTitle: path.title,
        lessonTitle: lesson.title,
      });
    }
  }, [lesson, path, pathId, lessonId, setContinue]);

  const [stage, setStage] = useState<"read" | "quiz" | "done">("read");
  const [quizIdx, setQuizIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [noteText, setNoteText] = useState("");
  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");

  const content = (lesson?.content ?? {}) as LessonContent;
  const aiQuiz = useLessonQuiz({
    lessonId,
    lessonTitle: lesson?.title ?? "",
    lessonDescription: lesson?.description ?? undefined,
    lessonBody: content.body,
  });
  const quiz: QuizQ[] = content.quiz?.length ? content.quiz : (aiQuiz.quiz ?? []);
  const currentQ = quiz[quizIdx];

  const orderedLessons = lessons ?? [];
  const currentIndex = orderedLessons.findIndex((l) => l.id === lessonId);
  const nextLesson = orderedLessons[currentIndex + 1];
  const prevLesson = orderedLessons[currentIndex - 1];

  const isBookmarked = useMemo(
    () => bookmarks?.some((b) => b.bookmark_type === "lesson" && b.reference_id === lessonId),
    [bookmarks, lessonId],
  );

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-12">
        <Skeleton className="h-12 w-2/3" />
        <Skeleton className="mt-6 h-64 rounded-3xl" />
      </div>
    );
  }

  if (isFetched && !lesson) {
    return (
      <div className="relative min-h-screen">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-hero opacity-70" />
        <div className="relative mx-auto grid min-h-[60vh] max-w-xl place-items-center px-6 text-center">
          <div className="glass rounded-3xl p-10">
            <p className="text-xs uppercase tracking-[0.22em] text-gold">Lesson not found</p>
            <h1 className="mt-2 font-display text-3xl">This lesson isn't available</h1>
            <p className="mt-2 text-sm text-muted-foreground">It may have been moved or removed. Return to the course or library to continue learning.</p>
            <div className="mt-6 flex flex-col items-center gap-2 sm:flex-row sm:justify-center">
              <Button variant="ghost" asChild>
                <Link to="/learn/$pathId" params={{ pathId }}><ArrowLeft className="h-4 w-4" /> Back to course</Link>
              </Button>
              <Button asChild className="bg-gradient-primary shadow-glow">
                <Link to="/learn">Browse library</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return null;
  }

  function answer(i: number) {
    if (selected !== null) return;
    setSelected(i);
    if (i === currentQ.answer) setScore((s) => s + 1);
  }
  function nextQuestion() {
    setSelected(null);
    if (quizIdx + 1 < quiz.length) setQuizIdx(quizIdx + 1);
    else finishLesson();
  }
  const [reward, setReward] = useState<{ xp: number; level: number; streak: number; levelUp?: boolean; streakIncremented?: boolean } | null>(null);
  async function finishLesson() {
    const r = await complete.mutateAsync({ lessonId, xp: lesson!.xp_reward ?? 10 });
    setReward(r);
    setStage("done");
  }
  async function startQuiz() {
    if (quiz.length > 0) {
      setQuizIdx(0);
      setSelected(null);
      setScore(0);
      setStage("quiz");
      return;
    }
    // Try AI-generated quiz
    const generated = await aiQuiz.generate();
    if (generated && generated.length > 0) {
      setQuizIdx(0);
      setSelected(null);
      setScore(0);
      setStage("quiz");
    } else {
      finishLesson();
    }
  }

  const fontClass = fontSize === "sm" ? "text-base" : fontSize === "lg" ? "text-xl" : "text-lg";

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link to="/learn/$pathId" params={{ pathId }}
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> {path?.title ?? "Course"}
          </Link>
          <div className="flex items-center gap-1">
            <button onClick={() => setFontSize("sm")} className="rounded px-2 py-1 text-xs text-muted-foreground hover:text-foreground">A−</button>
            <button onClick={() => setFontSize("base")} className="rounded px-2 py-1 text-sm text-muted-foreground hover:text-foreground">A</button>
            <button onClick={() => setFontSize("lg")} className="rounded px-2 py-1 text-base text-muted-foreground hover:text-foreground">A+</button>
            <button onClick={() => toggleBookmark.mutate({ bookmark_type: "lesson", reference_id: lessonId, title: lesson.title })}
              className="ml-2 grid h-9 w-9 place-items-center rounded-full glass hover:shadow-soft" aria-label="Bookmark">
              {isBookmarked ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4 text-muted-foreground" />}
            </button>
          </div>
        </div>

        {/* Progress */}
        <div className="mt-4">
          <Progress
            value={stage === "done" ? 100 : stage === "quiz" ? 60 + (quizIdx / Math.max(1, quiz.length)) * 30 : 40}
            className="h-1" />
          <p className="mt-2 text-xs text-muted-foreground">
            Lesson {currentIndex + 1} of {orderedLessons.length}
          </p>
        </div>

        <AnimatePresence mode="wait">
          {stage === "read" && (
            <motion.section key="read" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}>
              <p className="mt-6 text-xs uppercase tracking-[0.22em] text-gold">
                {path?.title ?? "Lesson"} · Lesson {currentIndex + 1}
              </p>
              <h1 className="mt-2 font-display text-4xl">{lesson.title}</h1>
              <p className="mt-2 text-muted-foreground">{lesson.description}</p>

              {/* Hero meta badges */}
              <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                {path?.difficulty_level && (
                  <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 capitalize text-foreground/80">
                    <Signal className="h-3.5 w-3.5 text-primary" /> {path.difficulty_level}
                  </span>
                )}
                {path?.estimated_duration && (
                  <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-foreground/80">
                    <Clock className="h-3.5 w-3.5 text-primary" /> ~{Math.max(3, Math.round(path.estimated_duration / Math.max(1, orderedLessons.length)))} min
                  </span>
                )}
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-foreground/80">
                  <Zap className="h-3.5 w-3.5 text-gold" /> +{lesson.xp_reward} XP
                </span>
                <span className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-foreground/80">
                  <Headphones className="h-3.5 w-3.5 text-primary" /> Audio
                </span>
              </div>

              {/* Audio narration */}
              <div className="mt-6">
                <LessonAudioPlayer
                  id={`lesson-audio-${lesson.id}`}
                  title={lesson.title}
                  text={`${lesson.title}. ${lesson.description ?? ""} ${content.body ?? ""}`.trim()}
                  translations={content.audioTranslations}
                />
              </div>

              <article className={`mt-8 ${fontClass} leading-relaxed text-foreground/90`}>
                {content.body ?? "This lesson is being prepared with care."}
              </article>

              {content.ayah && <AyahCard ayah={content.ayah} />}

              <LessonAIPanel
                lessonId={lessonId}
                lessonTitle={lesson.title}
                lessonDescription={lesson.description ?? undefined}
                lessonBody={content.body}
                ayah={content.ayah}
              />

              {/* Key takeaways */}
              <div className="glass mt-8 rounded-3xl p-6">
                <p className="text-xs uppercase tracking-wider text-gold">Key takeaway</p>
                <p className="mt-2 font-display text-lg">Every act of learning is an act of worship — slow down, and let it shape you.</p>
              </div>

              {/* Notes */}
              <div className="mt-8">
                <div className="flex items-center gap-2">
                  <NotebookPen className="h-4 w-4 text-primary" />
                  <h3 className="font-display text-xl">Your reflection</h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    "What stayed with you most?",
                    "How can you live this today?",
                    "What did this change in your heart?",
                  ].map((p) => (
                    <button
                      key={p}
                      onClick={() => setNoteText((t) => (t ? t : p + "\n\n"))}
                      className="rounded-full glass px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:shadow-soft"
                    >
                      {p}
                    </button>
                  ))}
                </div>
                <Textarea value={noteText} onChange={(e) => setNoteText(e.target.value)}
                  placeholder="What stayed with you from this lesson?"
                  className="mt-3 min-h-28 rounded-2xl border-0 bg-accent/40" />
                <Button variant="ghost" size="sm" className="mt-2"
                  disabled={!noteText.trim()}
                  onClick={async () => { await createNote.mutateAsync({ content: noteText, lesson_id: lessonId }); setNoteText(""); }}>
                  Save reflection
                </Button>
                {(notes?.length ?? 0) > 0 && (
                  <ul className="mt-4 space-y-2">
                    {notes!.map((n) => (
                      <li key={n.id} className="glass rounded-2xl p-4 text-sm text-foreground/90">{n.content}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Sources */}
              <div className="mt-8 text-xs text-muted-foreground">
                <p className="uppercase tracking-wider">References</p>
                <p className="mt-1">Compiled by Nūr scholars. Verified across classical sources.</p>
              </div>

              {/* Footer nav */}
              <div className="mt-10 flex items-center justify-between">
                {prevLesson ? (
                  <Button variant="ghost" asChild>
                    <Link to="/learn/$pathId/$lessonId" params={{ pathId, lessonId: prevLesson.id }}>
                      <ArrowLeft className="h-4 w-4" /> Previous
                    </Link>
                  </Button>
                ) : <span />}
                <Button size="lg" className="bg-gradient-primary shadow-glow" onClick={startQuiz} disabled={aiQuiz.loading}>
                  {aiQuiz.loading ? "Crafting quiz…" : quiz.length > 0 ? "Begin quiz" : "Test me with AI"} <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </motion.section>
          )}

          {stage === "quiz" && currentQ && (
            <motion.section key={`quiz-${quizIdx}`} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }} className="mt-8">
              <p className="text-xs uppercase tracking-[0.22em] text-gold">Question {quizIdx + 1} of {quiz.length}</p>
              <h2 className="mt-2 font-display text-3xl">{currentQ.q}</h2>

              <div className="mt-6 space-y-3">
                {currentQ.options.map((opt, i) => {
                  const isCorrect = selected !== null && i === currentQ.answer;
                  const isWrong = selected === i && i !== currentQ.answer;
                  return (
                    <motion.button key={i} whileTap={{ scale: 0.98 }} onClick={() => answer(i)}
                      className={`glass flex w-full items-center justify-between rounded-2xl p-4 text-left transition-all ${
                        isCorrect ? "ring-2 ring-primary" : isWrong ? "ring-2 ring-destructive" : selected === null ? "hover:-translate-y-0.5 hover:shadow-soft" : ""
                      }`}>
                      <span className="font-medium">{opt}</span>
                      {isCorrect && <Check className="h-5 w-5 text-primary" />}
                      {isWrong && <X className="h-5 w-5 text-destructive" />}
                    </motion.button>
                  );
                })}
              </div>

              {selected !== null && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className={`glass mt-6 flex items-center gap-3 rounded-2xl p-4 ${selected === currentQ.answer ? "" : ""}`}>
                  <Sparkles className="h-4 w-4 text-gold" />
                  <p className="text-sm">
                    {selected === currentQ.answer ? "Beautiful — that's right." : "Not quite. Reflect and keep going — every attempt teaches."}
                  </p>
                  <Button size="sm" className="ml-auto bg-gradient-primary" onClick={nextQuestion}>
                    {quizIdx + 1 < quiz.length ? "Next" : "Finish"} <ArrowRight className="h-4 w-4" />
                  </Button>
                </motion.div>
              )}
            </motion.section>
          )}

          {stage === "done" && (
            <motion.section key="done" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: "easeOut" }} className="relative mt-12 text-center">
              {/* Sparkles burst */}
              <div className="pointer-events-none absolute inset-x-0 -top-4 mx-auto flex h-28 max-w-xs items-center justify-center">
                {Array.from({ length: 14 }).map((_, i) => {
                  const angle = (i / 14) * Math.PI * 2;
                  const r = 110 + (i % 3) * 14;
                  return (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, opacity: 0, scale: 0.4 }}
                      animate={{
                        x: Math.cos(angle) * r,
                        y: Math.sin(angle) * r,
                        opacity: [0, 1, 0],
                        scale: [0.4, 1, 0.6],
                      }}
                      transition={{ duration: 1.4, delay: 0.1 + (i % 5) * 0.06, ease: "easeOut" }}
                      className="absolute h-1.5 w-1.5 rounded-full bg-gradient-primary shadow-glow"
                    />
                  );
                })}
              </div>

              <motion.div initial={{ scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.1, type: "spring", stiffness: 150 }}
                className="relative mx-auto grid h-28 w-28 place-items-center rounded-full bg-gradient-primary shadow-glow">
                <Trophy className="h-12 w-12 text-primary-foreground" />
              </motion.div>
              <p className="mt-6 text-xs uppercase tracking-[0.22em] text-gold">Mā shāʾ Allāh</p>
              <h2 className="mt-2 font-display text-4xl">Lesson complete</h2>
              <p className="mt-2 text-muted-foreground">Knowledge grows through consistency. You showed up today — that's everything.</p>

              {reward?.levelUp && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                  className="mx-auto mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-4 py-1.5 text-sm font-medium text-gold-foreground shadow-gold">
                  <Star className="h-4 w-4" /> Level up — you're now Level {reward.level}
                </motion.div>
              )}

              <div className="mx-auto mt-8 grid max-w-md gap-3 sm:grid-cols-3">
                <Stat label="XP earned" value={`+${lesson.xp_reward}`} />
                <Stat label="Score" value={quiz.length ? `${score}/${quiz.length}` : "—"} />
                <Stat label="Streak" value={reward?.streak ? `🔥 ${reward.streak}` : "🔥"} />
              </div>


              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button variant="ghost" asChild>
                  <Link to="/learn/$pathId" params={{ pathId }}>Back to course</Link>
                </Button>
                {nextLesson ? (
                  <Button size="lg" className="bg-gradient-primary shadow-glow"
                    onClick={() => navigate({ to: "/learn/$pathId/$lessonId", params: { pathId, lessonId: nextLesson.id } })}>
                    Next lesson <ArrowRight className="h-4 w-4" />
                  </Button>
                ) : (
                  <Button size="lg" className="bg-gradient-gold text-gold-foreground shadow-gold" asChild>
                    <Link to="/dashboard"><Star className="h-4 w-4" /> Return home</Link>
                  </Button>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass rounded-2xl p-4">
      <p className="font-display text-2xl">{value}</p>
      <p className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
