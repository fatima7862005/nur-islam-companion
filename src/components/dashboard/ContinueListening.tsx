import { motion } from "framer-motion";
import { Headphones, Play, Pause, BookOpen, HeartHandshake, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useAudio, useRecentTracks, type AudioContentType } from "@/lib/audio/player";

const TYPE_ICON: Record<AudioContentType, typeof BookOpen> = {
  quran: BookOpen,
  dua: HeartHandshake,
  dhikr: Sparkles,
  explanation: Sparkles,
};

const TYPE_LABEL: Record<AudioContentType, string> = {
  quran: "Qur'an",
  dua: "Duʿā",
  dhikr: "Dhikr",
  explanation: "Reflection",
};

export function ContinueListening() {
  const audio = useAudio();
  const recent = useRecentTracks();

  if (recent.length === 0) return null;

  const current = recent[0];
  const isCurrent = audio.track?.id === current.id;
  const rest = recent.slice(1, 6);

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="glass relative overflow-hidden rounded-3xl p-5 sm:p-6"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-primary opacity-10 blur-3xl" />
      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Headphones className="h-4 w-4 text-primary" />
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Continue listening</p>
        </div>
        <Link to="/listen" className="text-xs text-primary hover:underline">
          Open player →
        </Link>
      </div>

      <div className="relative mt-4 flex items-center gap-4">
        <button
          onClick={() => {
            if (isCurrent) { audio.toggle(); return; }
            audio.play(current);
          }}
          aria-label={isCurrent && audio.playing ? "Pause" : "Play"}
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition hover:scale-[1.03]"
        >
          {isCurrent && audio.playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
        </button>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-lg">{current.title}</p>
          {current.subtitle && (
            <p className="truncate text-xs text-muted-foreground">{current.subtitle}</p>
          )}
          {current.arabic && (
            <p
              dir="rtl"
              lang="ar"
              className="mt-1 truncate text-right font-serif text-base text-foreground/80"
            >
              {current.arabic}
            </p>
          )}
        </div>
      </div>

      {rest.length > 0 && (
        <div className="relative mt-5">
          <p className="mb-2 text-[11px] uppercase tracking-wider text-muted-foreground/70">Recently played</p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {rest.map((t) => {
              const Icon = TYPE_ICON[t.type] ?? BookOpen;
              const active = audio.track?.id === t.id;
              return (
                <li key={t.id}>
                  <button
                    onClick={() => {
                      if (active) { audio.toggle(); return; }
                      audio.play(t);
                    }}
                    className={`group flex w-full items-center gap-3 rounded-2xl border px-3 py-2 text-left transition-colors ${
                      active
                        ? "border-primary/40 bg-primary/10"
                        : "border-border bg-card/40 hover:border-primary/30 hover:bg-card"
                    }`}
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/50 text-muted-foreground group-hover:text-primary">
                      {active && audio.playing ? <Pause className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{t.title}</span>
                      <span className="block truncate text-[11px] text-muted-foreground">
                        {TYPE_LABEL[t.type]}{t.subtitle ? ` · ${t.subtitle}` : ""}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </motion.section>
  );
}
