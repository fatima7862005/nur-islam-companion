import { useEffect } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Clock,
  Headphones,
  HelpCircle,
  Sparkles,
  Star,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getLesson, getNextLesson } from "@/lib/data/learn-journey";
import { useLearnProgress } from "@/hooks/useLearnProgress";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/learn/$sectionId/$lessonId")({
  component: LessonPage,
  notFoundComponent: () => (
    <div className="min-h-[60vh] grid place-items-center text-muted-foreground">Lesson not found.</div>
  ),
  loader: ({ params }) => {
    const data = getLesson(params.sectionId, params.lessonId);
    if (!data) throw notFound();
    const next = getNextLesson(params.sectionId, params.lessonId);
    return { ...data, next };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.lesson.title ?? "Lesson"} — Nūr Learn` },
      { name: "description", content: loaderData?.lesson.intro ?? "Islamic lesson" },
    ],
  }),
});

function LessonPage() {
  const { section, lesson, next } = Route.useLoaderData();
  const { isCompleted, isBookmarked, completeLesson, toggleBookmark, setResume } = useLearnProgress();
  const done = isCompleted(section.id, lesson.id);
  const bookmarked = isBookmarked(section.id, lesson.id);

  useEffect(() => {
    setResume(section.id, lesson.id);
  }, [section.id, lesson.id, setResume]);

  const handleComplete = () => {
    completeLesson(section.id, lesson.id, lesson.xp);
    toast.success(`+${lesson.xp} XP earned`, { description: "May Allah increase your knowledge." });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card/40">
      {/* HERO */}
      <header className="relative border-b border-border/60 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(60% 60% at 10% 0%, hsl(var(--primary)/0.18), transparent 60%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
          <Link
            to="/learn/$sectionId"
            params={{ sectionId: section.id }}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> {section.title}
          </Link>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="border-primary/30 text-primary/90 bg-primary/5">
              Chapter {section.number}
            </Badge>
            <Badge variant="secondary" className="capitalize">{lesson.difficulty}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" /> {lesson.readingMinutes} min read
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="h-3 w-3" /> {lesson.xp} XP
            </span>
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-tight">
            {lesson.title}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground leading-relaxed">{lesson.intro}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <Button
              variant={done ? "secondary" : "hero"}
              size="lg"
              onClick={handleComplete}
            >
              {done ? <><Check className="h-4 w-4" /> Completed</> : <>Mark complete · +{lesson.xp} XP</>}
            </Button>
            <Button variant="outline" size="lg" onClick={() => toggleBookmark(section.id, lesson.id)}>
              <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-primary text-primary" : ""}`} />
              {bookmarked ? "Bookmarked" : "Bookmark"}
            </Button>
            <Button variant="ghost" size="lg" disabled>
              <Headphones className="h-4 w-4" /> Audio coming soon
            </Button>
          </div>
        </div>
      </header>

      {/* BODY */}
      <article className="max-w-3xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        {/* Arabic block */}
        {lesson.arabic && (
          <Card className="border-primary/20 bg-card/60 backdrop-blur">
            <CardContent className="p-6 text-center">
              <div className="text-2xl sm:text-3xl leading-loose text-foreground" dir="rtl" lang="ar" style={{ fontFamily: "'Amiri', 'Scheherazade New', serif" }}>
                {lesson.arabic.text}
              </div>
              <div className="mt-3 text-sm text-muted-foreground italic">{lesson.arabic.translation}</div>
            </CardContent>
          </Card>
        )}

        {/* Body paragraphs */}
        <div className="prose prose-invert max-w-none">
          {lesson.body.map((p: string, i: number) => (
            <p key={i} className="text-foreground/90 leading-[1.85] text-[15.5px] sm:text-base mb-5">
              {p}
            </p>
          ))}
        </div>

        {/* Key lessons */}
        <Card className="border-border/60 bg-card/60">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-primary/80 mb-3">
              <Sparkles className="h-4 w-4" /> Key lessons
            </div>
            <ul className="space-y-2.5">
              {lesson.keyLessons.map((k: string, i: number) => (
                <li key={i} className="flex gap-3 text-foreground/90">
                  <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>{k}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* References */}
        {(lesson.quranRefs?.length || lesson.hadithRefs?.length) && (
          <Card className="border-border/60 bg-card/60">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-primary/80">
                <BookOpen className="h-4 w-4" /> References
              </div>
              {lesson.quranRefs?.length ? (
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">From the Qur'an</div>
                  <ul className="space-y-2">
                    {lesson.quranRefs.map((q: any, i: number) => (
                      <li key={i} className="text-sm text-foreground/90 border-l-2 border-primary/40 pl-3">
                        <span className="font-medium">{q.surah} ({q.ayah})</span>
                        {q.text && <div className="text-muted-foreground italic mt-0.5">"{q.text}"</div>}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {lesson.hadithRefs?.length ? (
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">From the Sunnah</div>
                  <ul className="space-y-2">
                    {lesson.hadithRefs.map((h: any, i: number) => (
                      <li key={i} className="text-sm text-foreground/90 border-l-2 border-primary/40 pl-3">
                        <span className="font-medium">{h.collection} · {h.reference}</span>
                        {h.text && <div className="text-muted-foreground italic mt-0.5">"{h.text}"</div>}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </CardContent>
          </Card>
        )}

        {/* Quiz placeholder */}
        <Card className="border-dashed border-border/60 bg-card/40">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="h-10 w-10 grid place-items-center rounded-lg bg-primary/10 text-primary">
              <HelpCircle className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="font-medium text-foreground">Quiz coming soon</div>
              <div className="text-sm text-muted-foreground">Test your understanding with a short reflection quiz.</div>
            </div>
            <Button variant="ghost" size="sm" disabled>Soon</Button>
          </CardContent>
        </Card>

        {/* Next */}
        <div className="pt-2">
          {next ? (
            <Button asChild variant="hero" size="lg" className="w-full sm:w-auto">
              <Link to="/learn/$sectionId/$lessonId" params={{ sectionId: next.sectionId, lessonId: next.lessonId }}>
                Continue journey: {next.title} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <Card className="border-primary/30 bg-primary/5">
              <CardContent className="p-6 text-center">
                <div className="text-2xl mb-1">✦</div>
                <div className="font-semibold text-foreground">You've reached the end of the journey.</div>
                <div className="text-sm text-muted-foreground">May Allah accept all that you have learned.</div>
              </CardContent>
            </Card>
          )}
        </div>
      </article>
    </div>
  );
}
