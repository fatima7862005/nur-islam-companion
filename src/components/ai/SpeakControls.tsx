import { Volume2, Pause, RotateCcw, Square, Gauge } from "lucide-react";
import { useState } from "react";
import { SPEAK_RATES, type SpeakLang } from "@/hooks/useSpeak";

interface Props {
  id: string;
  text: string;
  speakingId: string | null;
  paused: boolean;
  rate: number;
  setRate: (r: number) => void;
  onSpeak: (id: string, text: string) => void;
  onStop: () => void;
  onReplay: (id: string, text: string) => void;
  lang?: SpeakLang;
  detectedLangLabel?: string;
  progress?: number; // 0..1
}

export function SpeakControls({
  id, text, speakingId, paused, rate, setRate,
  onSpeak, onStop, onReplay, detectedLangLabel, progress = 0,
}: Props) {
  const isThis = speakingId === id;
  const isPlaying = isThis && !paused;
  const isPaused = isThis && paused;
  const [showRate, setShowRate] = useState(false);

  return (
    <div className="relative inline-flex flex-wrap items-center gap-1">
      <button
        type="button"
        onClick={() => onSpeak(id, text)}
        title={isPlaying ? "Pause" : isPaused ? "Resume" : "Listen"}
        className={`group inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs transition ${
          isThis
            ? "bg-primary/15 text-primary"
            : "text-muted-foreground hover:bg-accent hover:text-foreground"
        }`}
      >
        {isPlaying ? <Pause className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
        <span>{isPlaying ? "Playing" : isPaused ? "Paused" : "Listen"}</span>
        {isPlaying && <Waveform />}
        {detectedLangLabel && !isThis && (
          <span className="text-[10px] text-muted-foreground/70">· {detectedLangLabel}</span>
        )}
      </button>

      {isThis && (
        <>
          <button
            type="button"
            onClick={() => onReplay(id, text)}
            title="Replay"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition hover:bg-accent hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={onStop}
            title="Stop"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
          >
            <Square className="h-3 w-3" />
          </button>
        </>
      )}

      <button
        type="button"
        onClick={() => setShowRate((v) => !v)}
        title="Playback speed"
        className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-1 text-[11px] text-muted-foreground transition hover:bg-accent hover:text-foreground"
      >
        <Gauge className="h-3 w-3" /> {rate}x
      </button>
      {showRate && (
        <div className="absolute bottom-full left-0 z-20 mb-1 flex gap-0.5 rounded-full border border-border bg-popover p-1 shadow-elegant">
          {SPEAK_RATES.map((r) => (
            <button
              key={r}
              onClick={() => { setRate(r); setShowRate(false); }}
              className={`rounded-full px-2 py-0.5 text-[11px] transition ${
                rate === r ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {r}x
            </button>
          ))}
        </div>
      )}

      {isThis && (
        <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-muted/60">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary/60 to-primary transition-[width] duration-150 ease-out"
            style={{ width: `${Math.max(2, Math.round(progress * 100))}%` }}
          />
        </div>
      )}
    </div>
  );
}

function Waveform() {
  return (
    <span className="inline-flex items-end gap-[2px]" aria-hidden>
      <span className="h-2 w-[2px] origin-bottom animate-[wave_900ms_ease-in-out_infinite] rounded-full bg-current [animation-delay:-200ms]" />
      <span className="h-3 w-[2px] origin-bottom animate-[wave_900ms_ease-in-out_infinite] rounded-full bg-current [animation-delay:-100ms]" />
      <span className="h-2.5 w-[2px] origin-bottom animate-[wave_900ms_ease-in-out_infinite] rounded-full bg-current" />
      <span className="h-3.5 w-[2px] origin-bottom animate-[wave_900ms_ease-in-out_infinite] rounded-full bg-current [animation-delay:-300ms]" />
      <span className="h-2 w-[2px] origin-bottom animate-[wave_900ms_ease-in-out_infinite] rounded-full bg-current [animation-delay:-150ms]" />
    </span>
  );
}
