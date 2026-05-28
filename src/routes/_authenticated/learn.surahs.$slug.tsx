import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Bookmark, BookmarkCheck, CheckCircle2, Eye, EyeOff, Repeat, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getSurahLesson, surahAudio } from "@/lib/data/surahs-learn";
import { useContentProgress } from "@/hooks/useContentProgress";
import { LessonAudioPlayer } from "@/components/learn/LessonAudioPlayer";
import { LessonAIMentor } from "@/components/learn/LessonAIMentor";
import { OrnamentDivider } from "@/components/learn/OrnamentDivider";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/learn/surahs/$slug")({
  loader: ({ params }) => {
    const surah = getSurahLesson(params.slug);
    if (!surah) throw notFound();
    return { surah };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.surah.name} — Learn Surah` : "Surah" },
      { name: "description", content: loaderData?.surah.description ?? "" },
    ],
  }),
  component: SurahLessonPage,
  notFoundComponent: () => (
    <div className="max-w-xl mx-auto p-10 text-center space-y-3">
      <h2 className="text-xl font-semibold">Surah not found</h2>
      <Button asChild variant="outline"><Link to="/learn/surahs">Back to Surahs</Link></Button>
    </div>
  ),
});

function SurahLessonPage() {
  const { surah } = Route.useLoaderData();
  const { isCompleted, isBookmarked, markComplete, toggleBookmark } = useContentProgress();
  const [activeAyah, setActiveAyah] = useState<number | null>(null);
  const [memMode, setMemMode] = useState(false); // hide translations
  const [repeatMode, setRepeatMode] = useState(false);

  const bodyText = [
    surah.description,
    "Context: " + surah.context,
    "Tafsir: " + surah.tafsirSummary,
    ...surah.ayahs.map((a: typeof surah.ayahs[number]) => `Ayah ${a.number}: ${a.translation}`),
    "Reflection: " + surah.reflection,
  ];

  const onComplete = () => {
    markComplete("surah", surah.slug, surah.xpReward);
    toast.success(`+${surah.xpReward} XP — ${surah.name} completed`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/40">
      {/* HEADER */}
      <section className="relative border-b border-border/60 overflow-hidden">
        <div aria-hidden className="absolute inset-0 opacity-60"
          style={{ background: "radial-gradient(50% 50% at 50% 0%, hsl(var(--primary)/0.15), transparent 70%)" }} />
        <div className="relative max-w-4xl mx-auto px-5 sm:px-8 pt-8 pb-10">
          <Link to="/learn/surahs" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary mb-6">
            <ArrowLeft className="h-4 w-4" /> All Surahs
          </Link>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="text-xs uppercase tracking-[0.2em] text-primary/80">Surah {surah.number} · {surah.revealedIn}</div>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight mt-2">{surah.name}</h1>
              <p className="text-muted-foreground italic mt-1">{surah.meaning} · {surah.ayahCount} ayāt</p>
            </div>
            <div className="text-5xl font-serif text-primary/90" dir="rtl">{surah.arabic}</div>
          </div>
          <p className="mt-4 text-muted-foreground max-w-2xl">{surah.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="outline" className="capitalize">{surah.difficulty}</Badge>
            <Badge variant="secondary">+{surah.xpReward} XP</Badge>
            <Badge variant="outline">{surah.estMinutes} min</Badge>
            <Button
              size="sm"
              variant={isBookmarked("surah", surah.slug) ? "secondary" : "outline"}
              onClick={() => toggleBookmark("surah", surah.slug)}
            >
              {isBookmarked("surah", surah.slug) ? <BookmarkCheck className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
              {isBookmarked("surah", surah.slug) ? "Saved" : "Save"}
            </Button>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        {/* Audio recitation (CDN) */}
        <Card className="border-primary/20 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
          <CardContent className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-primary/80">
              <Sparkles className="h-4 w-4" /> Recitation — Mishary Alafasy
            </div>
            <audio controls src={surahAudio(surah.number)} className="w-full" preload="none" />
          </CardContent>
        </Card>

        {/* Lesson controls */}
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant={memMode ? "secondary" : "outline"} onClick={() => setMemMode((v) => !v)}>
            {memMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {memMode ? "Memorization mode" : "Show translations"}
          </Button>
          <Button size="sm" variant={repeatMode ? "secondary" : "outline"} onClick={() => setRepeatMode((v) => !v)}>
            <Repeat className="h-3.5 w-3.5" /> {repeatMode ? "Repeat: on" : "Repeat verse"}
          </Button>
        </div>

        {/* Ayahs */}
        <div className="space-y-4">
          {surah.ayahs.map((a: typeof surah.ayahs[number]) => (
            <motion.div
              key={a.number}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setActiveAyah(a.number)}
            >
              <Card className={`border-border/60 bg-card/60 backdrop-blur transition-all ${activeAyah === a.number ? "border-primary/50 shadow-[0_0_30px_-10px_hsl(var(--primary)/0.5)]" : ""}`}>
                <CardContent className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-primary/30 text-primary/90">Ayah {a.number}</Badge>
                    {repeatMode && activeAyah === a.number && (
                      <audio
                        controls
                        autoPlay
                        loop
                        src={`https://cdn.islamic.network/quran/audio/128/ar.alafasy/${a.number}.mp3`}
                        className="h-8"
                      />
                    )}
                  </div>
                  <div className="text-3xl sm:text-4xl font-serif text-foreground leading-loose text-right" dir="rtl">
                    {a.arabic}
                  </div>
                  {!memMode && (
                    <>
                      <div className="text-sm text-primary/80 italic">{a.transliteration}</div>
                      <div className="text-base text-foreground/90">{a.translation}</div>
                      {a.translation_hi && (
                        <div className="text-sm text-muted-foreground" dir="auto">{a.translation_hi}</div>
                      )}
                    </>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <OrnamentDivider />

        {/* Context */}
        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Context of Revelation</h2>
            <p className="text-foreground/90 leading-relaxed">{surah.context}</p>
          </CardContent>
        </Card>

        {/* Tafsir */}
        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Tafsir Summary</h2>
            <p className="text-foreground/90 leading-relaxed">{surah.tafsirSummary}</p>
          </CardContent>
        </Card>

        {/* Benefits */}
        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Benefits</h2>
            <ul className="space-y-2">
              {surah.benefits.map((b: string, i: number) => (
                <li key={i} className="flex gap-2 text-foreground/90"><span className="text-primary mt-1">✦</span><span>{b}</span></li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Memorization */}
        <Card className="border-border/70 bg-card/60 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Memorization Tips</h2>
            <ul className="space-y-2">
              {surah.memorizationTips.map((b: string, i: number) => (
                <li key={i} className="flex gap-2 text-foreground/90"><span className="text-primary mt-1">•</span><span>{b}</span></li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Reflection */}
        <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
          <CardContent className="p-6 space-y-3">
            <h2 className="text-lg font-semibold text-primary">Reflection</h2>
            <p className="text-foreground/90 italic leading-relaxed">"{surah.reflection}"</p>
          </CardContent>
        </Card>

        {/* Audio (lesson reader) */}
        <LessonAudioPlayer
          title={surah.name}
          intro={surah.description}
          body={bodyText}
          arabic={{ text: surah.arabic, translation: surah.meaning }}
        />

        {/* AI Mentor */}
        <LessonAIMentor
          lessonTitle={surah.name}
          lessonDescription={surah.description}
          lessonBody={bodyText.join("\n\n")}
        />

        {/* Complete */}
        <div className="flex justify-center pt-2">
          <Button size="lg" variant="hero" onClick={onComplete} disabled={isCompleted("surah", surah.slug)}>
            {isCompleted("surah", surah.slug) ? (
              <><CheckCircle2 className="h-4 w-4" /> Completed</>
            ) : (
              <>Mark as completed · +{surah.xpReward} XP</>
            )}
          </Button>
        </div>
      </section>
    </div>
  );
}
