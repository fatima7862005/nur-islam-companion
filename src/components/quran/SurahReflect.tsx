import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Search, Sparkles, Heart, Compass, Bookmark, ArrowRight, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";
import { SURAHS_META, getSurahMeta, type SurahMeta } from "@/lib/data/surahs-meta";
import { useSurahContent } from "@/lib/services/quran-api";
import { useLanguage } from "@/lib/i18n/language";
import { useBookmarks, useToggleBookmark } from "@/lib/services/api";
import { useAuth } from "@/hooks/useAuth";
import { useCreateConversation, insertMessage } from "@/lib/services/ai-chat";
import { useNavigate } from "@tanstack/react-router";

interface AyahLite {
  numberInSurah: number;
  arabic: string;
  english: string;
  hindi: string;
}

function buildPrompt(
  surah: SurahMeta,
  a: AyahLite,
  mode: "tafsir" | "reflect" | "context",
): string {
  const ref = `Surah ${surah.name} (${surah.number}:${a.numberInSurah})`;
  const quote = `> "${a.english}" — ${ref}`;
  if (mode === "tafsir") {
    return `Please explain ${ref} in depth.\n\n${quote}\n\nProvide:\n1. The literal meaning\n2. The classical tafsir (briefly cite a mainstream mufassir if relevant)\n3. Key lessons for a Muslim today\n4. A short, gentle reflection`;
  }
  if (mode === "context") {
    return `Tell me about the context (asbāb al-nuzūl) and surrounding verses of ${ref}.\n\n${quote}\n\nKeep it accessible and respectful.`;
  }
  return `Help me reflect spiritually on ${ref}.\n\n${quote}\n\nGuide me with a calm, heart-centered reflection I can carry into my day.`;
}

const SUGGESTED = [1, 36, 55, 67, 78, 94, 112, 113, 114];

export function SurahReflect() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const createConv = useCreateConversation();
  const { data: bookmarks } = useBookmarks();
  const toggleBookmark = useToggleBookmark();

  const [query, setQuery] = useState("");
  const [activeNumber, setActiveNumber] = useState<number>(1);
  const [pending, setPending] = useState<string | null>(null);

  const active = getSurahMeta(activeNumber)!;
  const { data, isLoading, isError } = useSurahContent(activeNumber);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? SURAHS_META.filter(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.meaning.toLowerCase().includes(q) ||
            s.slug.includes(q) ||
            String(s.number) === q ||
            s.nameHindi.includes(q) ||
            s.meaningHindi.includes(q),
        )
      : SURAHS_META.filter((s) => SUGGESTED.includes(s.number));
    return base.slice(0, 30);
  }, [query]);

  const savedSet = useMemo(
    () => new Set((bookmarks ?? []).filter((b) => b.bookmark_type === "verse").map((b) => b.reference_id)),
    [bookmarks],
  );

  async function startExplanation(
    a: AyahLite,
    mode: "tafsir" | "reflect" | "context",
  ) {
    if (!user) return;
    const key = `${active.slug}-${a.numberInSurah}-${mode}`;
    setPending(key);
    try {
      const prompt = buildPrompt(active, a, mode);
      const title = `${active.name} ${active.number}:${a.numberInSurah} — ${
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
    <div>
      {/* Search */}
      <div className="mx-auto mt-8 flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="glass flex w-full max-w-md items-center gap-2 rounded-full px-4 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any of the 114 Surahs…"
            className="w-full bg-transparent text-sm placeholder:text-muted-foreground/70 focus:outline-none"
          />
        </div>
      </div>

      {/* Surah chips */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {filtered.map((s) => {
          const isActive = s.number === activeNumber;
          return (
            <button
              key={s.number}
              onClick={() => setActiveNumber(s.number)}
              className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition-all ${
                isActive
                  ? "border-primary/40 bg-gradient-primary text-primary-foreground shadow-glow"
                  : "border-border bg-card/60 text-foreground hover:border-primary/30 hover:bg-card"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5 opacity-80" />
              <span className="font-medium">{s.number}. {s.name}</span>
              <span className={`text-xs ${isActive ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {lang === "hi" ? s.meaningHindi : s.meaning}
              </span>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">No Surah matches "{query}".</p>
        )}
      </div>

      {/* Active surah panel */}
      <AnimatePresence mode="wait">
        <motion.section
          key={active.slug}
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
                <p className="text-xs uppercase tracking-wider text-primary">Surah {active.number} · {active.revelation}</p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl">
                  {active.name}{" "}
                  <span className="font-serif text-muted-foreground">· {lang === "hi" ? active.meaningHindi : active.meaning}</span>
                </h2>
                <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                  {active.ayahCount} ayāt · Juz {active.juz}. Pick any verse below and reflect with your AI companion.
                </p>
              </div>
              <p className="font-serif text-4xl text-foreground/80 sm:text-5xl">{active.arabic}</p>
            </div>
          </div>

          {/* Verses */}
          <div className="mt-6 grid gap-4">
            {isLoading && Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-40 rounded-3xl" />
            ))}
            {isError && (
              <div className="glass rounded-3xl p-6 text-sm text-muted-foreground">
                Could not load this Surah. Please check your connection and try again.
              </div>
            )}
            {data?.ayahs.map((a) => {
              const baseKey = `${active.slug}-${a.numberInSurah}`;
              const refId = `${active.slug}:${a.numberInSurah}`;
              const saved = savedSet.has(refId);
              return (
                <motion.div
                  key={a.numberInSurah}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="glass group relative overflow-hidden rounded-3xl p-6 transition-all hover:shadow-elegant"
                >
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-gradient-gold px-2 text-xs font-semibold text-gold-foreground shadow-gold">
                      {a.numberInSurah}
                    </span>
                    <button
                      type="button"
                      aria-label={saved ? "Remove bookmark" : "Save verse"}
                      onClick={() => {
                        toggleBookmark.mutate(
                          {
                            bookmark_type: "verse",
                            reference_id: refId,
                            title: `${active.name} ${active.number}:${a.numberInSurah}`,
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
                  </div>

                  <p dir="rtl" lang="ar" className="relative mt-4 font-serif text-3xl leading-loose text-foreground sm:text-4xl">
                    {a.arabic}
                  </p>
                  {a.english && (
                    <p className="relative mt-3 text-base italic text-muted-foreground">"{a.english}"</p>
                  )}
                  {a.hindi && lang === "hi" && (
                    <p className="relative mt-2 text-base text-foreground/80">{a.hindi}</p>
                  )}

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      onClick={() => startExplanation(a, "tafsir")}
                      disabled={pending !== null}
                      className="rounded-full"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {pending === `${baseKey}-tafsir` ? "Opening…" : "Explain in depth"}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => startExplanation(a, "reflect")}
                      disabled={pending !== null}
                      className="rounded-full"
                    >
                      <Heart className="h-3.5 w-3.5" />
                      {pending === `${baseKey}-reflect` ? "Opening…" : "Reflect with me"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => startExplanation(a, "context")}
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
  );
}
