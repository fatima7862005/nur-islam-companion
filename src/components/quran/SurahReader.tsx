import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft, Play, Pause, Languages, Repeat, Headphones,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useSurahContent, fullSurahAudio, stopSpeaking,
} from "@/lib/services/quran-api";
import { useAudio, type AudioTrack } from "@/lib/audio/player";
import { getSurahMeta } from "@/lib/data/surahs-meta";
import { useLanguage } from "@/lib/i18n/language";

export type TranslationMode = "ar" | "ar-en" | "ar-hi" | "ar-hi-en";
export type AudioLang = "ar" | "en" | "hi";

interface Props {
  surahNumber: number;
  onBack: () => void;
}

export function SurahReader({ surahNumber, onBack }: Props) {
  const meta = getSurahMeta(surahNumber);
  const { data, isLoading, isError } = useSurahContent(surahNumber);
  const audio = useAudio();
  const { lang } = useLanguage();
  const [mode, setMode] = useState<TranslationMode>(lang === "hi" ? "ar-hi" : "ar-en");
  const [audioLang, setAudioLang] = useState<AudioLang>("ar");
  const [repeatAyah, setRepeatAyah] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Hindi TTS sequencer state (independent of HTMLAudio player)
  const [hiAyah, setHiAyah] = useState<number | null>(null);
  const [hiPlaying, setHiPlaying] = useState(false);
  const hiQueueRef = useRef<{ n: number; text: string }[]>([]);
  const hiIdxRef = useRef(0);
  const hiRepeatRef = useRef(false);
  useEffect(() => { hiRepeatRef.current = repeatAyah; }, [repeatAyah]);

  const trackId = (n: number, kind: AudioLang) =>
    `quran:${kind}:${surahNumber}:${n}`;

  const queue = useMemo<AudioTrack[]>(() => {
    if (!data || audioLang === "hi") return [];
    return data.ayahs.map((a) => ({
      id: trackId(a.numberInSurah, audioLang),
      title: `${meta?.name ?? "Surah"} ${surahNumber}:${a.numberInSurah}`,
      subtitle: meta?.meaning,
      arabic: a.arabic,
      src: audioLang === "ar" ? a.audioAr : a.audioEn,
      type: "quran" as const,
      href: "/quran",
      translation: lang === "hi" ? a.hindi || a.english : a.english,
    }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, lang, audioLang]);

  // Active ayah from the audio player
  const activeAyah = useMemo(() => {
    if (audioLang === "hi") {
      return hiAyah ? { kind: "hi" as const, n: hiAyah } : null;
    }
    if (!audio.track) return null;
    const m = /^quran:(ar|en):(\d+):(\d+)$/.exec(audio.track.id);
    if (!m) return null;
    if (Number(m[2]) !== surahNumber) return null;
    return { kind: m[1] as AudioLang, n: Number(m[3]) };
  }, [audio.track, surahNumber, audioLang, hiAyah]);

  const isActivePlaying = audioLang === "hi" ? hiPlaying : audio.playing;

  // Auto-scroll to active ayah
  useEffect(() => {
    if (!autoScroll || !activeAyah || !containerRef.current) return;
    const el = containerRef.current.querySelector<HTMLElement>(
      `[data-ayah="${activeAyah.n}"]`,
    );
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [activeAyah, autoScroll]);

  // Sync repeat for non-Hindi (HTMLAudio) playback
  useEffect(() => {
    if (audioLang !== "hi") audio.setLoop(repeatAyah);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [repeatAyah, audioLang]);

  // Stop everything on unmount or audio-lang change
  const stopHindi = useCallback(() => {
    stopSpeaking();
    hiQueueRef.current = [];
    hiIdxRef.current = 0;
    setHiPlaying(false);
    setHiAyah(null);
  }, []);

  useEffect(() => () => { stopSpeaking(); }, []);
  useEffect(() => {
    // When switching audio language away from Hindi, stop TTS
    if (audioLang !== "hi") stopHindi();
    else audio.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [audioLang]);

  // ----- Hindi TTS sequencer -----
  const speakIndex = useCallback((i: number) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const item = hiQueueRef.current[i];
    if (!item) { setHiPlaying(false); setHiAyah(null); return; }
    hiIdxRef.current = i;
    setHiAyah(item.n);
    const u = new SpeechSynthesisUtterance(item.text);
    u.lang = "hi-IN";
    u.rate = Math.max(0.5, Math.min(2, audio.rate));
    u.onend = () => {
      if (hiRepeatRef.current) {
        speakIndex(i);
      } else {
        speakIndex(i + 1);
      }
    };
    u.onerror = () => speakIndex(i + 1);
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    setHiPlaying(true);
  }, [audio.rate]);

  const playHindiFrom = useCallback((startAyah: number) => {
    if (!data) return;
    const items = data.ayahs
      .filter((a) => !!a.hindi)
      .map((a) => ({ n: a.numberInSurah, text: a.hindi }));
    if (items.length === 0) return;
    hiQueueRef.current = items;
    const startIdx = Math.max(0, items.findIndex((x) => x.n === startAyah));
    speakIndex(startIdx);
  }, [data, speakIndex]);

  const toggleHindi = useCallback(() => {
    if (typeof window === "undefined") return;
    if (hiPlaying) {
      window.speechSynthesis.pause();
      setHiPlaying(false);
    } else if (hiQueueRef.current.length > 0 && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setHiPlaying(true);
    } else {
      playHindiFrom(1);
    }
  }, [hiPlaying, playHindiFrom]);

  // ----- Unified controls -----
  function playFromAyah(n: number) {
    if (!data) return;
    if (audioLang === "hi") { playHindiFrom(n); return; }
    const startIdx = data.ayahs.findIndex((a) => a.numberInSurah === n);
    if (startIdx < 0) return;
    audio.play(queue, startIdx);
  }

  function playWholeSurah() {
    if (!meta) return;
    if (audioLang === "hi") { playHindiFrom(1); return; }
    if (audioLang === "en") { if (queue.length) audio.play(queue, 0); return; }
    audio.play({
      id: `quran:surah:${surahNumber}`,
      title: meta.name,
      subtitle: `Surah ${meta.number} · ${meta.meaning}`,
      arabic: meta.arabic,
      src: fullSurahAudio(surahNumber),
      type: "quran",
      href: "/quran",
    });
  }

  function onAyahPlayClick(n: number) {
    if (audioLang === "hi") {
      if (hiAyah === n && hiPlaying) toggleHindi();
      else playHindiFrom(n);
      return;
    }
    const id = trackId(n, audioLang);
    if (audio.track?.id === id) audio.toggle();
    else playFromAyah(n);
  }

  const wholeSurahActive =
    audioLang === "ar"
      ? audio.track?.id === `quran:surah:${surahNumber}` && audio.playing
      : audioLang === "en"
        ? !!activeAyah && audio.playing
        : !!hiAyah && hiPlaying;

  if (!meta) {
    return (
      <div className="p-6 text-sm text-muted-foreground">Surah not found.</div>
    );
  }

  return (
    <div className="relative">
      {/* Header */}
      <div className="sticky top-0 z-10 -mx-4 mb-6 border-b border-border/40 bg-background/80 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" /> All surahs
          </button>
          <div className="flex flex-wrap items-center gap-2">
            <ModeSelect mode={mode} setMode={setMode} />
            <AudioLangSelect value={audioLang} setValue={setAudioLang} />
            <button
              onClick={() => setAutoScroll((v) => !v)}
              className={`hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs sm:inline-flex ${
                autoScroll ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground"
              }`}
            >
              <ChevronDown className="h-3.5 w-3.5" /> Auto-scroll
            </button>
            <button
              onClick={() => setRepeatAyah((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs ${
                repeatAyah ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground"
              }`}
            >
              <Repeat className="h-3.5 w-3.5" /> Repeat
            </button>
          </div>
        </div>
      </div>

      {/* Hero */}
      <div className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8">
        <div className="absolute inset-0 bg-gradient-primary opacity-[0.06]" />
        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-primary">Surah {meta.number} · {meta.revelation}</p>
            <h2 className="mt-1 font-display text-3xl sm:text-4xl">
              {meta.name}{" "}
              <span className="font-serif text-muted-foreground">· {lang === "hi" ? meta.meaningHindi : meta.meaning}</span>
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {meta.ayahCount} ayāt · Juz {meta.juz}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                onClick={playWholeSurah}
                className="rounded-full bg-gradient-primary shadow-glow"
                disabled={!data && audioLang !== "ar"}
              >
                {wholeSurahActive
                  ? <><Pause className="h-3.5 w-3.5" /> Pause</>
                  : <><Play className="h-3.5 w-3.5" /> {audioLang === "ar" ? "Play full Surah" : audioLang === "en" ? "Play in English" : "Play in हिन्दी"}</>}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => playFromAyah(1)}
                className="rounded-full"
                disabled={!data}
              >
                <Headphones className="h-3.5 w-3.5" /> Verse-by-verse
              </Button>
              {audioLang === "hi" && (
                <span className="text-[11px] text-muted-foreground">
                  Hindi uses your device's text-to-speech voice.
                </span>
              )}
            </div>
          </div>
          <p className="font-serif text-4xl text-foreground/80 sm:text-5xl">{meta.arabic}</p>
        </div>
      </div>

      {/* Ayahs */}
      <div ref={containerRef} className="mt-6 grid gap-4">
        {isLoading && (
          <>
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-3xl" />
            ))}
          </>
        )}
        {isError && (
          <div className="glass rounded-3xl p-6 text-sm text-muted-foreground">
            Could not load this Surah. Please check your connection and try again.
          </div>
        )}

        <AnimatePresence>
          {data?.ayahs.map((a) => {
            const isActive = activeAyah?.n === a.numberInSurah;
            const isPlaying = isActive && isActivePlaying;
            return (
              <motion.div
                key={a.numberInSurah}
                data-ayah={a.numberInSurah}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={`glass group relative overflow-hidden rounded-3xl p-6 transition-all ${
                  isActive ? "ring-2 ring-primary/50 shadow-glow" : ""
                }`}
              >
                {isActive && (
                  <div className="pointer-events-none absolute inset-0 bg-gradient-primary opacity-[0.05]" />
                )}
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full bg-gradient-gold px-2 text-xs font-semibold text-gold-foreground shadow-gold">
                      {a.numberInSurah}
                    </span>
                    <button
                      type="button"
                      aria-label={isPlaying ? "Pause ayah" : "Play ayah"}
                      onClick={() => onAyahPlayClick(a.numberInSurah)}
                      className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                        isActive
                          ? "border-primary/50 bg-primary/15 text-primary"
                          : "border-border bg-background/60 text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    Listening in {audioLang === "ar" ? "Arabic" : audioLang === "en" ? "English" : "हिन्दी"}
                  </span>
                </div>

                <p
                  dir="rtl"
                  lang="ar"
                  className="relative mt-4 font-serif text-3xl leading-loose text-foreground sm:text-4xl"
                >
                  {a.arabic}
                </p>

                {(mode === "ar-en" || mode === "ar-hi-en") && a.english && (
                  <p className="relative mt-3 text-base italic text-muted-foreground">"{a.english}"</p>
                )}

                {(mode === "ar-hi" || mode === "ar-hi-en") && (
                  <p className="relative mt-3 text-base text-foreground/80">
                    {a.hindi || <span className="italic text-muted-foreground/70">Hindi translation unavailable</span>}
                  </p>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ModeSelect({
  mode, setMode,
}: { mode: TranslationMode; setMode: (m: TranslationMode) => void }) {
  const opts: { v: TranslationMode; label: string }[] = [
    { v: "ar", label: "Arabic" },
    { v: "ar-en", label: "+ English" },
    { v: "ar-hi", label: "+ हिन्दी" },
    { v: "ar-hi-en", label: "All" },
  ];
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-1 py-1 text-xs">
      <Languages className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
      {opts.map((o) => (
        <button
          key={o.v}
          onClick={() => setMode(o.v)}
          className={`rounded-full px-2.5 py-1 ${mode === o.v ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function AudioLangSelect({
  value, setValue,
}: { value: AudioLang; setValue: (v: AudioLang) => void }) {
  const opts: { v: AudioLang; label: string }[] = [
    { v: "ar", label: "AR" },
    { v: "en", label: "EN" },
    { v: "hi", label: "हि" },
  ];
  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-1 py-1 text-xs" title="Listening language">
      <Headphones className="ml-1 h-3.5 w-3.5 text-muted-foreground" />
      {opts.map((o) => (
        <button
          key={o.v}
          onClick={() => setValue(o.v)}
          className={`rounded-full px-2.5 py-1 ${value === o.v ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
