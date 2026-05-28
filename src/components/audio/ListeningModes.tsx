import { Focus, Train, Sparkles, Repeat } from "lucide-react";
import { useAudio, type ListeningMode } from "@/lib/audio/player";

const MODES: { id: ListeningMode; label: string; hint: string; Icon: typeof Focus }[] = [
  { id: "focus",        label: "Focus",        hint: "Distraction-free",    Icon: Focus },
  { id: "commute",      label: "Commute",      hint: "Passive listening",   Icon: Train },
  { id: "reflection",   label: "Reflection",   hint: "Slow & contemplative",Icon: Sparkles },
  { id: "memorization", label: "Memorize",     hint: "Repeat & slow",       Icon: Repeat },
];

/**
 * Listening mode selector. Setting a mode adjusts playback rate and loop
 * defaults to suit the intent; the choice persists across sessions.
 */
export function ListeningModes({ className }: { className?: string }) {
  const a = useAudio();

  const pick = (m: ListeningMode) => {
    a.setMode(m);
    if (m === "memorization") { a.setRate(0.75); a.setLoop(true); }
    else if (m === "reflection") { a.setRate(0.85); a.setLoop(false); }
    else if (m === "commute") { a.setRate(1); a.setLoop(false); }
    else { a.setRate(1); a.setLoop(false); }
  };

  return (
    <div className={`grid grid-cols-2 gap-2 sm:grid-cols-4 ${className ?? ""}`}>
      {MODES.map(({ id, label, hint, Icon }) => {
        const active = a.mode === id;
        return (
          <button
            key={id}
            onClick={() => pick(id)}
            aria-pressed={active}
            className={`group relative overflow-hidden rounded-2xl border p-3 text-left transition ${
              active
                ? "border-primary/60 bg-primary/10 shadow-glow"
                : "border-border/60 bg-card/40 hover:border-primary/30 hover:bg-card/70"
            }`}
          >
            <Icon className={`h-4 w-4 ${active ? "text-primary" : "text-muted-foreground"}`} />
            <p className="mt-2 text-sm font-medium leading-none">{label}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">{hint}</p>
          </button>
        );
      })}
    </div>
  );
}
