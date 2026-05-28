import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BookOpen, Sparkles, Heart, Compass, ArrowRight, Search, Quote, Bookmark, Play, Headphones,
} from "lucide-react";
import { useBookmarks, useToggleBookmark } from "@/lib/services/api";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  SURAHS, buildExplanationPrompt, surahAudioUrl, verseAudioUrl, pickTranslation, pickSurahMeaning,
  type QuranSurah, type QuranVerse,
} from "@/lib/data/quran";
import {
  useCreateConversation, insertMessage,
} from "@/lib/services/ai-chat";
import { useAudio, type AudioTrack } from "@/lib/audio/player";
import { useLanguage } from "@/lib/i18n/language";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { SurahBrowser } from "@/components/quran/SurahBrowser";
import { SurahReader } from "@/components/quran/SurahReader";

export const Route = createFileRoute("/_authenticated/quran")({
  head: () => ({
    meta: [
      { title: "Qur'an — Nūr" },
      { name: "description", content: "Read and listen to all 114 surahs of the Holy Qur'an with English and Hindi translations." },
    ],
  }),
  component: QuranPage,
});


const CATEGORY_META: Record<QuranSurah["category"], { label: string; icon: typeof BookOpen }> = {
  opening: { label: "Opening", icon: Sparkles },
  short: { label: "Short", icon: Quote },
  story: { label: "Stories", icon: Compass },
  comfort: { label: "Comfort", icon: Heart },
  wisdom: { label: "Wisdom", icon: BookOpen },
};

function QuranPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const createConv = useCreateConversation();
  const { data: bookmarks } = useBookmarks();
  const toggleBookmark = useToggleBookmark();
  const audio = useAudio();
  const { lang } = useLanguage();

  const [view, setView] = useState<"browse" | "read" | "reflect">("browse");
  const [readingSurah, setReadingSurah] = useState<number | null>(null);

  const surahTrackId = (n: number) => `quran:surah:${n}`;
  const verseTrackId = (slug: string, ayah: number) => `quran:verse:${slug}:${ayah}`;


  function playSurah(s: QuranSurah) {
    const id = surahTrackId(s.number);
    if (audio.track?.id === id) { audio.toggle(); return; }
    audio.play({
      id,
      title: s.name,
      subtitle: `Surah ${s.number} · ${pickSurahMeaning(s, lang)}`,
      arabic: s.arabic,
      src: surahAudioUrl(s.number),
      type: "quran",
      href: "/quran",
    });
  }

  function playAllVerses(s: QuranSurah) {
    const queue: AudioTrack[] = s.verses
      .filter((v) => typeof v.globalNumber === "number")
      .map((v) => ({
        id: verseTrackId(s.slug, v.ayah),
        title: `${s.name} ${s.number}:${v.ayah}`,
        subtitle: pickTranslation(v, lang),
        arabic: v.arabic,
        src: verseAudioUrl(v.globalNumber!),
        type: "quran" as const,
        href: "/quran",
        translation: pickTranslation(v, lang),
      }));
    if (queue.length === 0) { playSurah(s); return; }
    audio.play(queue, 0);
  }

  function playVerse(s: QuranSurah, v: QuranVerse) {
    if (!v.globalNumber) { playSurah(s); return; }
    const id = verseTrackId(s.slug, v.ayah);
    if (audio.track?.id === id) { audio.toggle(); return; }
    audio.play({
      id,
      title: `${s.name} ${s.number}:${v.ayah}`,
      subtitle: pickTranslation(v, lang),
      arabic: v.arabic,
      src: verseAudioUrl(v.globalNumber),
      type: "quran",
      href: "/quran",
      translation: pickTranslation(v, lang),
    });
  }

  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string>(SURAHS[0].slug);
  const [pending, setPending] = useState<string | null>(null);

  const savedSet = useMemo(
    () => new Set((bookmarks ?? []).filter((b) => b.bookmark_type === "verse").map((b) => b.reference_id)),
    [bookmarks],
  );

  const filteredSurahs = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SURAHS;
    return SURAHS.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        String(s.number) === q,
    );
  }, [query]);

  const activeSurah = useMemo(
    () => SURAHS.find((s) => s.slug === activeSlug) ?? SURAHS[0],
    [activeSlug],
  );

  async function startExplanation(
    surah: QuranSurah,
    verse: QuranVerse,
    mode: "tafsir" | "reflect" | "context",
  ) {
    if (!user) return;
    const key = `${surah.slug}-${verse.ayah}-${mode}`;
    setPending(key);
    try {
      const prompt = buildExplanationPrompt(surah, verse, mode);
      const title = `${surah.name} ${surah.number}:${verse.ayah} — ${
        mode === "tafsir" ? "Tafsir" : mode === "context" ? "Context" : "Reflection"
      }`;
      const conv = await createConv.mutateAsync(title);
      await insertMessage({
        conversationId: conv.id,
        userId: user.id,
        role: "user",
        content: prompt,
      });
      navigate({
        to: "/ai-teacher/$conversationId",
        params: { conversationId: conv.id },
        search: { autosend: 1 },
      });
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Could not start the reflection.");
    } finally {
      setPending(null);
    }
  }

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 pattern-geometric opacity-[0.04]" />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center"
        >
          <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-primary shadow-glow">
            <BookOpen className="h-7 w-7 text-primary-foreground" />
          </div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Qur'an Reflection</p>
          <h1 className="mt-2 font-serif text-4xl tracking-tight sm:text-5xl">
            Read. Reflect. Be guided.
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-balance text-base text-muted-foreground sm:text-lg">
            Open a chapter, choose a verse, and let your AI companion walk you through its meaning — gently and respectfully.
          </p>
        </motion.div>

        {/* View tabs + language */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 p-1 text-xs">
            <button
              onClick={() => { setView("browse"); setReadingSurah(null); }}
              className={`rounded-full px-4 py-2 ${view === "browse" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              Browse 114
            </button>
            <button
              onClick={() => setView("read")}
              disabled={!readingSurah}
              className={`rounded-full px-4 py-2 disabled:opacity-40 ${view === "read" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              Read & listen
            </button>
            <button
              onClick={() => setView("reflect")}
              className={`rounded-full px-4 py-2 ${view === "reflect" ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              Reflect
            </button>
          </div>
          <LanguageToggle size="sm" />
        </div>

        {view === "browse" && (
          <div className="mt-10">
            <SurahBrowser onSelect={(n) => { setReadingSurah(n); setView("read"); }} />
          </div>
        )}

        {view === "read" && readingSurah && (
          <div className="mt-8">
            <SurahReader surahNumber={readingSurah} onBack={() => setView("browse")} />
          </div>
        )}

        {view === "reflect" && (
        <div>

        {/* Search (curated reflections) */}
        <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <div className="glass flex w-full max-w-md items-center gap-2 rounded-full px-4 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a curated Surah…"
              className="w-full bg-transparent text-sm placeholder:text-muted-foreground/70 focus:outline-none"
            />
          </div>
        </div>


        {/* Surah chips */}
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {filteredSurahs.map((s) => {
            const active = s.slug === activeSlug;
            const Icon = CATEGORY_META[s.category].icon;
            return (
              <button
                key={s.slug}
                onClick={() => setActiveSlug(s.slug)}
                className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${
                  active
                    ? "border-primary/40 bg-gradient-primary text-primary-foreground shadow-glow"
                    : "border-border bg-card/60 text-foreground hover:border-primary/30 hover:bg-card"
                }`}
              >
                <Icon className="h-3.5 w-3.5 opacity-80" />
                <span className="font-medium">{s.number}. {s.name}</span>
                <span className={`text-xs ${active ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                  {pickSurahMeaning(s, lang)}
                </span>
              </button>
            );
          })}
          {filteredSurahs.length === 0 && (
            <p className="text-sm text-muted-foreground">No Surah matches "{query}".</p>
          )}
        </div>

        {/* Active surah panel */}
        <AnimatePresence mode="wait">
          <motion.section
            key={activeSurah.slug}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-10"
          >
            <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
              <div className="absolute inset-0 bg-gradient-primary opacity-[0.06]" />
              <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wider text-primary">Surah {activeSurah.number}</p>
                  <h2 className="mt-1 font-display text-3xl sm:text-4xl">
                    {activeSurah.name}{" "}
                    <span className="font-serif text-muted-foreground">· {pickSurahMeaning(activeSurah, lang)}</span>
                  </h2>
                  <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                    {activeSurah.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() => playSurah(activeSurah)}
                      className="rounded-full bg-gradient-primary shadow-glow"
                    >
                      {audio.track?.id === surahTrackId(activeSurah.number) && audio.playing ? (
                        <>Pause Surah</>
                      ) : (
                        <><Play className="h-3.5 w-3.5" /> Play full Surah</>
                      )}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => playAllVerses(activeSurah)}
                      className="rounded-full"
                    >
                      <Headphones className="h-3.5 w-3.5" /> Verse-by-verse
                    </Button>
                  </div>
                </div>
                <p className="font-serif text-4xl text-foreground/80 sm:text-5xl">{activeSurah.arabic}</p>
              </div>
            </div>


            {/* Verses */}
            <div className="mt-6 grid gap-4">
              {activeSurah.verses.map((v) => {
                const baseKey = `${activeSurah.slug}-${v.ayah}`;
                const vId = verseTrackId(activeSurah.slug, v.ayah);
                const isActive = audio.track?.id === vId;
                const isPlaying = isActive && audio.playing;
                return (
                  <motion.div
                    key={v.ayah}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className={`glass group relative overflow-hidden rounded-3xl p-6 transition-all hover:shadow-elegant ${
                      isActive ? "ring-2 ring-primary/50 shadow-glow" : ""
                    }`}
                  >
                    {isActive && (
                      <div className="pointer-events-none absolute inset-0 bg-gradient-primary opacity-[0.05]" />
                    )}
                    <div className="relative flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-gradient-gold px-2 text-xs font-semibold text-gold-foreground shadow-gold">
                          {v.ayah}
                        </span>
                        <button
                          type="button"
                          aria-label={isPlaying ? "Pause verse" : "Play verse"}
                          onClick={() => playVerse(activeSurah, v)}
                          className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                            isActive
                              ? "border-primary/50 bg-primary/15 text-primary"
                              : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          {isPlaying ? (
                            <span className="block h-2.5 w-2.5 rounded-[2px] bg-current" />
                          ) : (
                            <Play className="h-3.5 w-3.5" />
                          )}
                        </button>
                      </div>
                      <div className="flex items-center gap-2">
                        {v.theme && (
                          <span className="rounded-full bg-accent/60 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-foreground/70">
                            {v.theme}
                          </span>
                        )}
                        {(() => {
                          const refId = `${activeSurah.slug}:${v.ayah}`;
                          const saved = savedSet.has(refId);
                          return (
                            <button
                              type="button"
                              aria-label={saved ? "Remove bookmark" : "Save verse"}
                              onClick={() => {
                                toggleBookmark.mutate(
                                  {
                                    bookmark_type: "verse",
                                    reference_id: refId,
                                    title: `${activeSurah.name} ${activeSurah.number}:${v.ayah}`,
                                  },
                                  {
                                    onSuccess: (r) =>
                                      toast.success(r.removed ? "Removed from saved" : "Saved to your library"),
                                    onError: (e) =>
                                      toast.error(e instanceof Error ? e.message : "Could not save"),
                                  },
                                );
                              }}
                              className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                                saved
                                  ? "border-primary/40 bg-primary/10 text-primary"
                                  : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                              }`}
                            >
                              <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                            </button>
                          );
                        })()}
                      </div>
                    </div>

                    <p
                      dir="rtl"
                      lang="ar"
                      className="relative mt-4 font-serif text-3xl leading-loose text-foreground sm:text-4xl"
                    >
                      {v.arabic}
                    </p>
                    <p className="relative mt-3 text-base italic text-muted-foreground">
                      "{pickTranslation(v, lang)}"
                    </p>


                    <div className="mt-5 flex flex-wrap gap-2">
                      <Button
                        size="sm"
                        onClick={() => startExplanation(activeSurah, v, "tafsir")}
                        disabled={pending !== null}
                        className="rounded-full"
                      >
                        <Sparkles className="h-3.5 w-3.5" />
                        {pending === `${baseKey}-tafsir` ? "Opening…" : "Explain in depth"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => startExplanation(activeSurah, v, "reflect")}
                        disabled={pending !== null}
                        className="rounded-full"
                      >
                        <Heart className="h-3.5 w-3.5" />
                        {pending === `${baseKey}-reflect` ? "Opening…" : "Reflect with me"}
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => startExplanation(activeSurah, v, "context")}
                        disabled={pending !== null}
                        className="rounded-full"
                      >
                        <Compass className="h-3.5 w-3.5" />
                        {pending === `${baseKey}-context` ? "Opening…" : "Context"}
                      </Button>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-8 flex items-center justify-center">
              <Link
                to="/ai-teacher"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                Ask any Qur'an question directly <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.section>
        </AnimatePresence>
        </div>

        )}
      </div>
    </div>

  );
}
