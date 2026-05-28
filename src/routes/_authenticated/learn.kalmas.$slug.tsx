import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getKalma } from "@/lib/data/kalmas";
import { useContentProgress } from "@/hooks/useContentProgress";
import { LessonAudioPlayer } from "@/components/learn/LessonAudioPlayer";
import { LessonAIMentor } from "@/components/learn/LessonAIMentor";
import { OrnamentDivider } from "@/components/learn/OrnamentDivider";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/learn/kalmas/$slug")({
  loader: ({ params }) => {
    const kalma = getKalma(params.slug);
    if (!kalma) throw notFound();
    return { kalma };
  },
  head: ({ loaderData }) => ({
    meta: [{ title: loaderData ? `${loaderData.kalma.name} — Nūr` : "Kalma" }],
  }),
  component: KalmaPage,
  notFoundComponent: () => (
    <div className="max-w-xl mx-auto p-10 text-center space-y-3">
      <h2 className="text-xl font-semibold">Kalma not found</h2>
      <Button asChild variant="outline"><Link to="/learn/kalmas">Back to Kalmas</Link></Button>
    </div>
  ),
});

function KalmaPage() {
  const { kalma } = Route.useLoaderData();
  const { isCompleted, isBookmarked, markComplete, toggleBookmark } = useContentProgress();

  const bodyText = [
    kalma.translation,
    "Meaning: " + kalma.meaningBreakdown.map((m: { phrase: string; meaning: string }) => `${m.phrase} — ${m.meaning}`).join(" | "),
    "Importance: " + kalma.importance,
    "Reflection: " + kalma.reflection,
  ];

  const onComplete = () => {
    markComplete("kalma", kalma.slug, kalma.xpReward);
    toast.success(`+${kalma.xpReward} XP — ${kalma.name}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      <section className="relative border-b border-border/60 overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(50% 50% at 50% 0%, hsl(var(--primary)/0.18), transparent 70%)" }} />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 pt-8 pb-10">
          <Link to="/learn/kalmas" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> All Kalmas
          </Link>
          <div className="text-xs uppercase tracking-[0.2em] text-primary/80">Kalma {kalma.number}</div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight mt-1">{kalma.name}</h1>

          <Card className="mt-6 border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
            <CardContent className="p-6 sm:p-8 space-y-4">
              <div className="text-3xl sm:text-4xl font-serif text-foreground leading-loose text-right" dir="rtl">
                {kalma.arabic}
              </div>
              <div className="text-sm text-primary/80 italic">{kalma.transliteration}</div>
              <div className="text-foreground/90">{kalma.translation}</div>
              <div className="text-sm text-muted-foreground" dir="auto">{kalma.translation_hi}</div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary">+{kalma.xpReward} XP</Badge>
            <Badge variant="outline">{kalma.estMinutes} min</Badge>
            <Button size="sm" variant={isBookmarked("kalma", kalma.slug) ? "secondary" : "outline"} onClick={() => toggleBookmark("kalma", kalma.slug)}>
              {isBookmarked("kalma", kalma.slug) ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              {isBookmarked("kalma", kalma.slug) ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-10 space-y-6">
        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Meaning Breakdown</h2>
            <div className="space-y-3">
              {kalma.meaningBreakdown.map((m: { phrase: string; meaning: string }, i: number) => (
                <div key={i} className="rounded-lg border border-border/60 bg-background/40 p-3">
                  <div className="font-serif text-primary/90">{m.phrase}</div>
                  <div className="text-sm text-foreground/85 mt-1">{m.meaning}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Importance in Islam</h2>
            <p className="text-foreground/90 leading-relaxed">{kalma.importance}</p>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Pronunciation Guide</h2>
            <ul className="space-y-2">
              {kalma.pronunciationGuide.map((p: string, i: number) => (
                <li key={i} className="text-sm text-foreground/85 flex gap-2"><span className="text-primary">•</span><span>{p}</span></li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Reflection</h2>
            <p className="text-foreground/90 italic leading-relaxed">"{kalma.reflection}"</p>
          </CardContent>
        </Card>

        <OrnamentDivider />

        <LessonAudioPlayer
          title={kalma.name}
          intro={kalma.translation}
          body={bodyText}
          arabic={{ text: kalma.arabic, translation: kalma.translation }}
        />

        <LessonAIMentor
          lessonTitle={kalma.name}
          lessonDescription={kalma.translation}
          lessonBody={bodyText.join("\n\n")}
        />

        <div className="flex justify-center pt-2">
          <Button size="lg" variant="hero" onClick={onComplete} disabled={isCompleted("kalma", kalma.slug)}>
            {isCompleted("kalma", kalma.slug) ? <><CheckCircle2 className="h-4 w-4" /> Completed</> : <>Mark as completed · +{kalma.xpReward} XP</>}
          </Button>
        </div>
      </section>
    </div>
  );
}
