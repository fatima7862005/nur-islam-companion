import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, Square, Volume2, Languages, Gauge } from "lucide-react";
import { useSpeak, SPEAK_RATES, type SpeakLang } from "@/hooks/useSpeak";

interface LessonAudioPlayerProps {
  id: string;
  title: string;
  text: string;
  /** Optional translations keyed by BCP-47 lang. */
  translations?: Partial<Record<Exclude<SpeakLang, "auto">, string>>;
  className?: string;
}

const LANG_LABELS: Record<Exclude<SpeakLang, "auto">, string> = {
  "en-US": "English",
  "ar-SA": "العربية",
  "hi-IN": "हिन्दी",
  "ur-PK": "اردو",
  "bn-IN": "বাংলা",
  "ml-IN": "മലയാളം",
};

/**
 * Premium in-lesson audio player powered by browser TTS.
 * Supports speed, language switching, pause/resume and progress.
 */
export function LessonAudioPlayer({ id, title, text, translations, className }: LessonAudioPlayerProps) {
  const speak = useSpeak({ defaultLang: "auto", defaultRate: 1 });
  const [lang, setLang] = useState<Exclude<SpeakLang, "auto"> | "auto">("auto");
  const [showLangs, setShowLangs] = useState(false);
  const [showRates, setShowRates] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  const currentText = useMemo(() => {
    if (lang !== "auto" && translations?.[lang]) return translations[lang]!;
    return text;
  }, [lang, text, translations]);

  const langOptions = useMemo(() => {
    const base: (Exclude<SpeakLang, "auto"> | "auto")[] = ["auto"];
    const available = translations ? (Object.keys(translations) as Exclude<SpeakLang, "auto">[]) : [];
    return [...base, ...available];
  }, [translations]);

  const isActive = speak.speakingId === id;
  const playing = isActive && !speak.paused;
  const progressPct = isActive ? Math.round(speak.progress * 100) : 0;

  // Close popovers on outside click
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setShowLangs(false);
        setShowRates(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  if (!speak.supported) {
    return (
      <div className={`glass rounded-3xl p-5 text-sm text-muted-foreground ${className ?? ""}`}>
        Audio narration isn't supported on this browser.
      </div>
    );
  }

  return (
    <div
      ref={wrapRef}
      className={`glass relative overflow-hidden rounded-3xl p-5 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-primary opacity-[0.06]" />

      <div className="relative flex items-center gap-4">
        <motion.button
          whileTap={{ scale: 0.94 }}
          onClick={() =>
            speak.speak(id, currentText, lang === "auto" ? undefined : lang)
          }
          className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow"
          aria-label={playing ? "Pause narration" : "Play narration"}
        >
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-px" />}
        </motion.button>

        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold">
            <Volume2 className="h-3.5 w-3.5" /> Audio lesson
          </p>
          <p className="mt-1 truncate font-display text-lg">{title}</p>

          {/* Progress bar */}
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-border/50">
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
              className="h-full bg-gradient-primary"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex shrink-0 items-center gap-1">
          <button
            onClick={() => speak.replay(id, currentText, lang === "auto" ? undefined : lang)}
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
            aria-label="Replay"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            onClick={() => speak.stop()}
            disabled={!isActive}
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground disabled:opacity-40"
            aria-label="Stop"
          >
            <Square className="h-4 w-4" />
          </button>

          {/* Rate */}
          <div className="relative">
            <button
              onClick={() => { setShowRates((v) => !v); setShowLangs(false); }}
              className="flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
              aria-label="Playback speed"
            >
              <Gauge className="h-3.5 w-3.5" />
              <span className="tabular-nums">{speak.rate}x</span>
            </button>
            {showRates && (
              <div className="absolute right-0 top-11 z-10 grid w-28 grid-cols-3 gap-1 rounded-2xl border border-border/60 bg-popover p-2 shadow-elegant">
                {SPEAK_RATES.map((r) => (
                  <button
                    key={r}
                    onClick={() => { speak.setRate(r); setShowRates(false); }}
                    className={`rounded-lg px-1 py-1 text-xs tabular-nums ${
                      speak.rate === r ? "bg-gradient-primary text-primary-foreground" : "hover:bg-accent"
                    }`}
                  >
                    {r}x
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Language */}
          {langOptions.length > 1 && (
            <div className="relative">
              <button
                onClick={() => { setShowLangs((v) => !v); setShowRates(false); }}
                className="flex h-9 items-center gap-1 rounded-full px-2.5 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground"
                aria-label="Language"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{lang === "auto" ? "Auto" : LANG_LABELS[lang]}</span>
              </button>
              {showLangs && (
                <div className="absolute right-0 top-11 z-10 w-40 rounded-2xl border border-border/60 bg-popover p-1.5 shadow-elegant">
                  {langOptions.map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l);
                        setShowLangs(false);
                        if (isActive) speak.stop();
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-sm ${
                        lang === l ? "bg-gradient-primary text-primary-foreground" : "hover:bg-accent"
                      }`}
                    >
                      <span>{l === "auto" ? "Auto-detect" : LANG_LABELS[l]}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
