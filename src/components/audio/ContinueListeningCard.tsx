import { motion } from "framer-motion";
import { Play, Headphones, X } from "lucide-react";
import { useAudio, formatTime } from "@/lib/audio/player";

/**
 * Surfaces the user's last audio session so they can resume in one tap.
 * Renders nothing if there's no saved session or if it's already the current track.
 */
export function ContinueListeningCard({ className }: { className?: string }) {
  const a = useAudio();
  const snap = a.lastSession;
  if (!snap) return null;
  if (a.track && a.track.id === snap.track.id) return null;

  const remaining = snap.position > 0 ? formatTime(snap.position) : null;
  const typeLabel = snap.track.type === "quran"
    ? "Qur'an recitation"
    : snap.track.type === "dua"
      ? "Du'ā"
      : snap.track.type === "dhikr"
        ? "Dhikr"
        : "Audio lesson";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass relative overflow-hidden rounded-3xl border border-border/60 p-4 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-primary opacity-[0.05]" />
      <div className="relative flex items-center gap-4">
        <button
          onClick={() => a.resumeLast()}
          aria-label="Resume listening"
          className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition active:scale-95"
        >
          <Play className="h-5 w-5 translate-x-px" />
        </button>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold">
            <Headphones className="h-3 w-3" /> Continue listening
          </p>
          <p className="mt-0.5 truncate font-display text-base leading-tight">
            {snap.track.title}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {typeLabel}
            {remaining && <span className="ml-2 tabular-nums">· at {remaining}</span>}
          </p>
        </div>
        <button
          onClick={() => { try { localStorage.removeItem("nur:audio-resume"); } catch { /* ignore */ } window.location.reload(); }}
          aria-label="Dismiss"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
