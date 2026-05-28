import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Languages, BookOpenText, Heart, MessageCircle } from "lucide-react";

type Mode = "simpler" | "summarize" | "hindi" | "reflect" | "ask";

const PROMPTS: Record<Mode, (title: string, intro: string) => string> = {
  simpler: (t, i) =>
    `Explain the Islamic lesson "${t}" in very simple language a 10-year-old could understand. Stay faithful to authentic Sunni Islamic tradition. Intro context: ${i}`,
  summarize: (t, i) =>
    `Summarize the Islamic lesson "${t}" in 3 short bullet points. Use a calm, reverent tone. Context: ${i}`,
  hindi: (t, i) =>
    `Translate and explain the Islamic lesson "${t}" in simple conversational Hindi (Devanagari script). Keep Quranic terms in Arabic with transliteration. Context: ${i}`,
  reflect: (t, i) =>
    `Give the reader one gentle, heart-centered reflection question based on the Islamic lesson "${t}" that helps them apply it to their life today. One paragraph. Context: ${i}`,
  ask: (t, i) =>
    `A learner is studying the Islamic lesson "${t}". Briefly invite them to ask any question about this lesson. Then list 3 example questions a beginner might ask. Context: ${i}`,
};

const LABELS: Record<Mode, { icon: any; label: string }> = {
  simpler: { icon: Sparkles, label: "Explain simpler" },
  summarize: { icon: BookOpenText, label: "Summarize" },
  hindi: { icon: Languages, label: "In Hindi" },
  reflect: { icon: Heart, label: "Reflect" },
  ask: { icon: MessageCircle, label: "Ask AI" },
};

export function LessonAIMentor({ title, intro }: { title: string; intro: string }) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  const run = async (m: Mode) => {
    setMode(m);
    setLoading(true);
    setText("");
    setErr(null);
    try {
      const res = await fetch("/api/learn-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: PROMPTS[m](title, intro) }),
      });
      if (!res.ok) throw new Error(`AI mentor unavailable (${res.status})`);
      const data = await res.json().catch(() => ({}));
      setText(data.text || data.message || data.content || "(No response)");
    } catch (e: any) {
      setErr(e?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-card/80 to-primary/5 backdrop-blur">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-primary/80">
          <Sparkles className="h-4 w-4" /> AI lesson mentor
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(LABELS) as Mode[]).map((m) => {
            const Icon = LABELS[m].icon;
            const active = mode === m;
            return (
              <Button
                key={m}
                variant={active ? "secondary" : "outline"}
                size="sm"
                onClick={() => run(m)}
                disabled={loading}
              >
                <Icon className="h-3.5 w-3.5" />
                {LABELS[m].label}
              </Button>
            );
          })}
        </div>
        {(loading || text || err) && (
          <div className="rounded-lg border border-border/60 bg-background/60 p-4 min-h-[80px] animate-fade-in">
            {loading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Reflecting in light…
              </div>
            ) : err ? (
              <div className="text-sm text-destructive">{err}</div>
            ) : (
              <div className="text-[15px] leading-relaxed text-foreground/90 whitespace-pre-wrap">{text}</div>
            )}
          </div>
        )}
        <p className="text-xs text-muted-foreground italic">
          AI responses are guidance, not fatwa. For rulings, consult a qualified scholar.
        </p>
      </CardContent>
    </Card>
  );
}
