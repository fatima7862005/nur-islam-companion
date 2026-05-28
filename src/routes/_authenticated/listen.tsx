import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Pause, Play, SkipBack, SkipForward, Repeat, Loader2, ArrowLeft, Gauge } from "lucide-react";
import { useAudio, formatTime, PLAYBACK_RATES } from "@/lib/audio/player";
import { ListeningModes } from "@/components/audio/ListeningModes";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/listen")({
  head: () => ({ meta: [{ title: "Listening Mode — Nūr" }] }),
  component: ListenPage,
});

function ListenPage() {
  const a = useAudio();

  if (!a.track) {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div className="max-w-md">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Listening Mode</p>
          <h1 className="mt-2 font-display text-3xl">No audio playing</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Start a recitation from the Qur'an, Duʿās, or Dhikr pages to enter listening mode.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Button asChild variant="hero"><Link to="/quran">Open Qur'an</Link></Button>
            <Button asChild variant="outline"><Link to="/duas">Duʿās</Link></Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-90" />
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/25 blur-3xl animate-float" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative mx-auto flex min-h-screen max-w-2xl flex-col px-6 py-8">
        <div className="flex items-center justify-between">
          <Link to="/dashboard" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <span className="text-[10px] uppercase tracking-[0.22em] text-gold">Listening Mode</span>
          <span className="w-12" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-1 flex-col items-center justify-center text-center"
        >
          {a.track.arabic && (
            <p dir="rtl" lang="ar" className="font-serif text-4xl leading-loose text-foreground sm:text-5xl">
              {a.track.arabic}
            </p>
          )}
          <p className="mt-8 font-display text-2xl">{a.track.title}</p>
          {a.track.subtitle && (
            <p className="mt-1 text-sm text-muted-foreground">{a.track.subtitle}</p>
          )}
          {a.track.translation && (
            <p className="mt-6 max-w-lg text-balance text-base italic text-muted-foreground">
              "{a.track.translation}"
            </p>
          )}
        </motion.div>

        {/* progress */}
        <div className="mt-8">
          <input
            type="range"
            min={0}
            max={Math.max(0.1, a.duration)}
            step={0.1}
            value={a.current}
            onChange={(e) => a.seekTo(Number(e.target.value))}
            className="w-full accent-primary"
            aria-label="Seek"
          />
          <div className="mt-1 flex justify-between text-xs tabular-nums text-muted-foreground">
            <span>{formatTime(a.current)}</span>
            <span>{formatTime(a.duration)}</span>
          </div>
        </div>

        {/* controls */}
        <div className="mt-6 flex items-center justify-center gap-6 pb-12">
          <button onClick={a.prev} aria-label="Previous" className="grid h-12 w-12 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground">
            <SkipBack className="h-5 w-5" />
          </button>
          <button
            onClick={a.toggle}
            aria-label={a.playing ? "Pause" : "Play"}
            className="grid h-16 w-16 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition active:scale-95"
          >
            {a.loading ? <Loader2 className="h-6 w-6 animate-spin" /> : a.playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-0.5" />}
          </button>
          <button onClick={a.next} aria-label="Next" className="grid h-12 w-12 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground">
            <SkipForward className="h-5 w-5" />
          </button>
        </div>

        {/* options */}
        <div className="flex items-center justify-center gap-2 pb-10">
          <button
            onClick={() => a.setLoop(!a.loop)}
            aria-pressed={a.loop}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${a.loop ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"}`}
          >
            <Repeat className="h-3.5 w-3.5" /> Repeat
          </button>
          <div className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-1 text-xs text-muted-foreground">
            <Gauge className="h-3.5 w-3.5" />
            {PLAYBACK_RATES.map((r) => (
              <button
                key={r}
                onClick={() => a.setRate(r)}
                className={`rounded-full px-2 py-0.5 ${a.rate === r ? "bg-primary/15 text-primary" : "hover:text-foreground"}`}
              >
                {r}×
              </button>
            ))}
        </div>

        {/* listening modes */}
        <div className="pb-12">
          <p className="mb-2 text-center text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
            Listening mode
          </p>
          <ListeningModes />
        </div>
        </div>
      </div>
    </div>
  );
}
