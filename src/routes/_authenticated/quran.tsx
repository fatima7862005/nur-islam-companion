import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";
import { SurahBrowser } from "@/components/quran/SurahBrowser";
import { SurahReader } from "@/components/quran/SurahReader";
import { SurahReflect } from "@/components/quran/SurahReflect";
import { useUpdateUserMemory, useLogEvent } from "@/hooks/useUserMemory";

export const Route = createFileRoute("/_authenticated/quran")({
  head: () => ({
    meta: [
      { title: "Qur'an — Nūr" },
      { name: "description", content: "Read and listen to all 114 surahs of the Holy Qur'an with English and Hindi translations." },
    ],
  }),
  component: QuranPage,
});

function QuranPage() {
  const [view, setView] = useState<"browse" | "read" | "reflect">("browse");
  const [readingSurah, setReadingSurah] = useState<number | null>(null);
  const updateMemory = useUpdateUserMemory();
  const logEvt = useLogEvent();

  function openSurah(n: number) {
    setReadingSurah(n);
    setView("read");
    updateMemory.mutate({ last_surah_id: n, last_ayah: 1 });
    void logEvt("quran_open", { surah: n });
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
            <SurahBrowser onSelect={openSurah} />
          </div>
        )}

        {view === "read" && readingSurah && (
          <div className="mt-8">
            <SurahReader surahNumber={readingSurah} onBack={() => setView("browse")} />
          </div>
        )}

        {view === "reflect" && <SurahReflect />}
      </div>
    </div>
  );
}
