import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Trash2, BookHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  addReflection,
  deleteReflection,
  getReflections,
  promptOfTheDay,
  type Reflection,
} from "@/lib/growth/habits";

const MOODS: { key: NonNullable<Reflection["mood"]>; label: string; emoji: string }[] = [
  { key: "low", label: "Heavy", emoji: "🌧️" },
  { key: "ok", label: "Steady", emoji: "🌤️" },
  { key: "good", label: "Light", emoji: "☀️" },
  { key: "great", label: "Grateful", emoji: "✨" },
];

export function DailyReflection() {
  const prompt = promptOfTheDay();
  const [text, setText] = useState("");
  const [mood, setMood] = useState<Reflection["mood"]>("ok");
  const [history, setHistory] = useState<Reflection[]>([]);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setHistory(getReflections());
  }, []);

  const save = () => {
    if (!text.trim()) return;
    addReflection({ prompt, text: text.trim(), mood });
    setText("");
    setSaved(true);
    setHistory(getReflections());
    setTimeout(() => setSaved(false), 1800);
  };

  const remove = (id: string) => {
    deleteReflection(id);
    setHistory(getReflections());
  };

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
      <header className="mb-4 flex items-center gap-2">
        <BookHeart className="h-4 w-4 text-primary" />
        <div>
          <h2 className="text-lg font-semibold text-foreground">Daily reflection</h2>
          <p className="text-xs text-muted-foreground">A quiet pause — write only what you wish.</p>
        </div>
      </header>

      <div className="rounded-xl bg-gradient-to-br from-primary/10 via-accent/30 to-transparent p-4">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-gold">
          <Sparkles className="h-3.5 w-3.5" /> Today's prompt
        </div>
        <p className="mt-1.5 font-display text-lg leading-snug">"{prompt}"</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {MOODS.map((m) => (
          <button
            key={m.key}
            onClick={() => setMood(m.key)}
            className={`rounded-full border px-3 py-1 text-xs transition ${
              mood === m.key
                ? "border-primary bg-primary/10 text-foreground"
                : "border-border text-muted-foreground hover:bg-accent"
            }`}
          >
            <span className="mr-1">{m.emoji}</span> {m.label}
          </button>
        ))}
      </div>

      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="A few words is enough…"
        className="mt-3 min-h-[110px] resize-none"
      />

      <div className="mt-3 flex items-center justify-between">
        <AnimatePresence>
          {saved && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-primary"
            >
              Saved · barakaAllāhu fīk
            </motion.p>
          )}
        </AnimatePresence>
        <Button onClick={save} size="sm" disabled={!text.trim()} className="ml-auto">
          Save reflection
        </Button>
      </div>

      {history.length > 0 && (
        <div className="mt-6">
          <p className="mb-2 text-xs uppercase tracking-wider text-muted-foreground">Your journal</p>
          <ul className="max-h-72 space-y-2 overflow-y-auto pr-1">
            {history.slice(0, 12).map((r) => {
              const m = MOODS.find((x) => x.key === r.mood);
              return (
                <li
                  key={r.id}
                  className="group rounded-xl border border-border/60 bg-background/40 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] text-muted-foreground">
                      {new Date(r.createdAt).toLocaleDateString(undefined, {
                        month: "short",
                        day: "numeric",
                      })}{" "}
                      {m && <span className="ml-1">{m.emoji}</span>}
                    </p>
                    <button
                      onClick={() => remove(r.id)}
                      className="opacity-0 transition group-hover:opacity-100"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                    </button>
                  </div>
                  <p className="mt-1 line-clamp-3 text-sm text-foreground">{r.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
