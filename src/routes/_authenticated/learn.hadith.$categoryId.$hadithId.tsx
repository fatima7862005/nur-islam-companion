import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getHadithLesson, getHadithCategory } from "@/lib/data/hadith";
import { useContentProgress } from "@/hooks/useContentProgress";
import { LessonAudioPlayer } from "@/components/learn/LessonAudioPlayer";
import { LessonAIMentor } from "@/components/learn/LessonAIMentor";
import { OrnamentDivider } from "@/components/learn/OrnamentDivider";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/learn/hadith/$categoryId/$hadithId")({
  loader: ({ params }) => {
    const category = getHadithCategory(params.categoryId);
    const hadith = getHadithLesson(params.categoryId, params.hadithId);
    if (!category || !hadith) throw notFound();
    return { category, hadith };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.category.title} — Hadith Lesson` : "Hadith" },
      { name: "description", content: loaderData?.hadith.translation ?? "" },
    ],
  }),
  component: HadithLessonPage,
  notFoundComponent: () => (
    <div className="max-w-xl mx-auto p-10 text-center space-y-3">
      <h2 className="text-xl font-semibold">Hadith not found</h2>
      <Button asChild variant="outline"><Link to="/learn/hadith">Back to Hadith</Link></Button>
    </div>
  ),
});

function HadithLessonPage() {
  const { category, hadith } = Route.useLoaderData();
  const { isCompleted, isBookmarked, markComplete, toggleBookmark } = useContentProgress();

  const bodyText = [
    hadith.translation,
    "Simple explanation: " + hadith.simpleExplanation,
    "Deep explanation: " + hadith.deepExplanation,
    "Practical lessons: " + hadith.practicalLessons.join("; "),
    "Modern application: " + hadith.modernApplication,
    "Reflection: " + hadith.reflection,
  ];

  const onComplete = () => {
    markComplete("hadith", hadith.id, hadith.xpReward);
    toast.success(`+${hadith.xpReward} XP — Hadith completed`);
  };

  const authCls = hadith.authenticity === "Sahih" ? "border-emerald-500/50 text-emerald-300 bg-emerald-500/10"
    : hadith.authenticity === "Hasan" ? "border-amber-500/50 text-amber-300 bg-amber-500/10"
    : "border-muted text-muted-foreground bg-muted/20";

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      <section className="relative border-b border-border/60 overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(50% 50% at 50% 0%, hsl(var(--primary)/0.15), transparent 70%)" }} />
        <div className="relative max-w-3xl mx-auto px-5 sm:px-8 pt-8 pb-8">
          <Link to="/learn/hadith" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> All Hadith
          </Link>
          <div className="text-xs uppercase tracking-[0.2em] text-primary/80">{category.title}</div>
          <h1 className="sr-only">Hadith from {hadith.source}</h1>

          <Card className="mt-4 border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
            <CardContent className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <Badge variant="outline" className={authCls}>{hadith.authenticity}</Badge>
                <div className="text-xs text-muted-foreground">{hadith.source}</div>
              </div>
              <div className="text-3xl sm:text-4xl font-serif text-foreground leading-loose text-right" dir="rtl">{hadith.arabic}</div>
              <OrnamentDivider className="!my-2" />
              <div className="text-lg text-foreground/95 italic leading-relaxed">"{hadith.translation}"</div>
              <div className="text-sm text-muted-foreground">— narrated by {hadith.narrator}</div>
            </CardContent>
          </Card>

          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary">+{hadith.xpReward} XP</Badge>
            <Button size="sm" variant={isBookmarked("hadith", hadith.id) ? "secondary" : "outline"} onClick={() => toggleBookmark("hadith", hadith.id)}>
              {isBookmarked("hadith", hadith.id) ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              {isBookmarked("hadith", hadith.id) ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-5 sm:px-8 py-10 space-y-6">
        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Simple Explanation</h2>
            <p className="text-foreground/90 leading-relaxed">{hadith.simpleExplanation}</p>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Deeper Explanation</h2>
            <p className="text-foreground/90 leading-relaxed">{hadith.deepExplanation}</p>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Practical Lessons</h2>
            <ul className="space-y-2">
              {hadith.practicalLessons.map((p: string, i: number) => (
                <li key={i} className="text-foreground/90 flex gap-2"><span className="text-primary mt-1">✦</span><span>{p}</span></li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Modern-Day Application</h2>
            <p className="text-foreground/90 leading-relaxed">{hadith.modernApplication}</p>
          </CardContent>
        </Card>

        <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Reflection</h2>
            <p className="text-foreground/90 italic leading-relaxed">"{hadith.reflection}"</p>
          </CardContent>
        </Card>

        <LessonAudioPlayer
          title={category.title}
          intro={hadith.translation}
          body={bodyText}
          arabic={{ text: hadith.arabic, translation: hadith.translation }}
        />

        <LessonAIMentor
          lessonTitle={`Hadith — ${category.title}`}
          lessonDescription={hadith.translation}
          lessonBody={bodyText.join("\n\n")}
        />

        <div className="flex justify-center pt-2">
          <Button size="lg" variant="hero" onClick={onComplete} disabled={isCompleted("hadith", hadith.id)}>
            {isCompleted("hadith", hadith.id) ? <><CheckCircle2 className="h-4 w-4" /> Completed</> : <>Mark as completed · +{hadith.xpReward} XP</>}
          </Button>
        </div>
      </section>
    </div>
  );
}
