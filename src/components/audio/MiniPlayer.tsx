import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward, X, Repeat, Loader2, Maximize2 } from "lucide-react";
import { useAudio, formatTime } from "@/lib/audio/player";

export function MiniPlayer() {
  const a = useAudio();
  return (
    <AnimatePresence>
      {a.track && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 30 }}
          className="pointer-events-auto fixed inset-x-0 bottom-16 z-40 mx-auto max-w-3xl px-3 lg:bottom-4 lg:left-64 lg:right-0 lg:mx-auto"
        >
          <div className="glass-strong relative overflow-hidden rounded-2xl border border-border/60 px-3 py-2.5 shadow-elegant backdrop-blur-xl">
            {/* progress */}
            <div className="absolute inset-x-0 top-0 h-0.5 bg-border/40">
              <div
                className="h-full bg-gradient-primary transition-[width] duration-200"
                style={{ width: `${(a.progress * 100).toFixed(2)}%` }}
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={a.toggle}
                aria-label={a.playing ? "Pause" : "Play"}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition active:scale-95"
              >
                {a.loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : a.playing ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 translate-x-px" />
                )}
              </button>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{a.track.title}</p>
                <p className="truncate text-[11px] text-muted-foreground">
                  {a.track.subtitle ?? a.track.type}
                  {a.duration > 0 && (
                    <span className="ml-2 tabular-nums">{formatTime(a.current)} / {formatTime(a.duration)}</span>
                  )}
                </p>
              </div>
              <div className="hidden items-center gap-1 sm:flex">
                <button
                  onClick={a.prev}
                  className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
                  aria-label="Previous"
                >
                  <SkipBack className="h-4 w-4" />
                </button>
                <button
                  onClick={a.next}
                  className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
                  aria-label="Next"
                >
                  <SkipForward className="h-4 w-4" />
                </button>
                <button
                  onClick={() => a.setLoop(!a.loop)}
                  aria-pressed={a.loop}
                  aria-label="Loop"
                  className={`grid h-8 w-8 place-items-center rounded-full ${a.loop ? "bg-primary/15 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"}`}
                >
                  <Repeat className="h-4 w-4" />
                </button>
              </div>
              <Link
                to="/listen"
                aria-label="Open full player"
                className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <Maximize2 className="h-4 w-4" />
              </Link>
              <button
                onClick={a.stop}
                aria-label="Close player"
                className="grid h-8 w-8 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
