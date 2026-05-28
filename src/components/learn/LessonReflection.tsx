import { useState } from "react";
import { Heart, Save, Check } from "lucide-react";
import { useCreateNote } from "@/lib/services/api";

const MOODS = [
  { key: "peaceful", label: "Peaceful", emoji: "🌿" },
  { key: "inspired", label: "Inspired", emoji: "✨" },
  { key: "challenged", label: "Challenged", emoji: "🤔" },
  { key: "grateful", label: "Grateful", emoji: "🌙" },
];

interface Props {
  lessonId: string;
  lessonTitle: string;
  prompt?: string;
}

export function LessonReflection({ lessonId, lessonTitle, prompt }: Props) {
  const [mood, setMood] = useState<string>("");
  const [body, setBody] = useState("");
  const [saved, setSaved] = useState(false);
  const createNote = useCreateNote();

  const save = () => {
    if (!body.trim()) return;
    createNote.mutate(
      {
        lesson_id: lessonId,
        title: `Reflection · ${lessonTitle}`,
        content: mood ? `[${mood}] ${body.trim()}` : body.trim(),
      },
      { onSuccess: () => { setSaved(true); setTimeout(() => setSaved(false), 2400); } },
    );
  };

  return (
    <section className="glass rounded-3xl p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-primary shadow-glow">
          <Heart className="h-4 w-4 text-primary-foreground" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Your reflection</p>
          <h3 className="font-display text-lg">Pause & journal</h3>
        </div>
      </div>

      {prompt && (
        <p className="mt-4 rounded-2xl bg-accent/40 p-3 text-sm italic text-muted-foreground">"{prompt}"</p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {MOODS.map((m) => (
          <button
            key={m.key}
            onClick={() => setMood(mood === m.key ? "" : m.key)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs transition ${
              mood === m.key ? "border-primary/70 bg-primary/10" : "border-border/60 hover:bg-accent/40"
            }`}
          >
            <span>{m.emoji}</span> {m.label}
          </button>
        ))}
      </div>

      <textarea
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={4}
        placeholder="What touched your heart in this lesson?"
        className="mt-4 w-full resize-none rounded-2xl border border-border/60 bg-background/40 p-3 text-sm placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none"
      />

      <div className="mt-3 flex justify-end">
        <button
          onClick={save}
          disabled={!body.trim() || createNote.isPending}
          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-primary px-5 py-2 text-xs font-medium text-primary-foreground shadow-glow disabled:opacity-50"
        >
          {saved ? <><Check className="h-3.5 w-3.5" /> Saved</> : <><Save className="h-3.5 w-3.5" /> Save reflection</>}
        </button>
      </div>
    </section>
  );
}
