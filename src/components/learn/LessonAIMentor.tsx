import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Languages, BookOpenText, Heart, MessageCircle, Lightbulb, Play, Pause, Square } from "lucide-react";

type Mode = "explain" | "summarize" | "hindi" | "reflect" | "practical" | "ask";

const LABELS: Record<Mode, { icon: any; label: string }> = {
  explain: { icon: Sparkles, label: "Explain simpler" },
  summarize: { icon: BookOpenText, label: "Summarize" },
  hindi: { icon: Languages, label: "In Hindi" },
  reflect: { icon: Heart, label: "Reflect" },
  practical: { icon: Lightbulb, label: "Apply this week" },
  ask: { icon: MessageCircle, label: "Ask AI" },
};

export function LessonAIMentor({
  lessonTitle,
  lessonDescription,
  lessonBody,
}: {
  lessonTitle: string;
  lessonDescription: string;
  lessonBody: string;
}) {
  const [mode, setMode] = useState<Mode | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [speakStatus, setSpeakStatus] = useState<"idle" | "playing" | "paused">("idle");
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const stopSpeak = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakStatus("idle");
  };

  useEffect(() => {
    return () => stopSpeak();
  }, []);

  // Stop audio whenever response changes
  useEffect(() => {
    stopSpeak();
  }, [text]);

  const handleListen = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !text) return;
    const synth = window.speechSynthesis;
    if (speakStatus === "playing") {
      synth.pause();
      setSpeakStatus("paused");
      return;
    }
    if (speakStatus === "paused") {
      synth.resume();
      setSpeakStatus("playing");
      return;
    }
    synth.cancel();
    const isHindi = mode === "hindi";
    // Chunk by sentence to keep utterances short and reliable
    const chunks = text
      .split(/(?<=[.!?。！？])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    let i = 0;
    const speakNext = () => {
      if (i >= chunks.length) {
        setSpeakStatus("idle");
        return;
      }
      const u = new SpeechSynthesisUtterance(chunks[i]);
      u.lang = isHindi ? "hi-IN" : "en-US";
      u.rate = 1;
      u.pitch = 1;
      const voices = synth.getVoices();
      const v = voices.find((v) => v.lang?.toLowerCase().startsWith(isHindi ? "hi" : "en"));
      if (v) u.voice = v;
      u.onend = () => {
        i += 1;
        speakNext();
      };
      u.onerror = () => setSpeakStatus("idle");
      utterRef.current = u;
      synth.speak(u);
    };
    setSpeakStatus("playing");
    speakNext();
  };

  const run = async (m: Mode, q?: string) => {
    setMode(m);
    setLoading(true);
    setText("");
    setErr(null);
    try {
      const res = await fetch("/api/learn-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: m,
          lessonTitle,
          lessonDescription,
          lessonBody,
          question: q,
        }),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(
          res.status === 402
            ? "AI credits exhausted. Please try later."
            : res.status === 429
              ? "Too many requests. Take a breath and try again in a moment."
              : txt || `AI mentor unavailable (${res.status})`,
        );
      }
      const data = await res.json();
      setText(data.text || "(No response)");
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
            if (m === "ask") return null;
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

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (question.trim()) run("ask", question.trim());
          }}
          className="flex gap-2"
        >
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask anything about this lesson…"
            className="flex-1 h-10 rounded-md border border-border/70 bg-background/60 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <Button type="submit" size="sm" variant="hero" disabled={loading || !question.trim()}>
            <MessageCircle className="h-3.5 w-3.5" /> Ask
          </Button>
        </form>

        {(loading || text || err) && (
          <div className="rounded-lg border border-border/60 bg-background/60 p-4 min-h-[80px] animate-fade-in">
            {loading ? (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Reflecting in light…
              </div>
            ) : err ? (
              <div className="text-sm text-destructive">{err}</div>
            ) : (
              <div className="space-y-3">
                <div className="text-[15px] leading-relaxed text-foreground/90 whitespace-pre-wrap">{text}</div>
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-border/40">
                  <Button type="button" size="sm" variant={speakStatus === "playing" ? "secondary" : "outline"} onClick={handleListen}>
                    {speakStatus === "playing" ? (
                      <><Pause className="h-3.5 w-3.5" /> Pause</>
                    ) : speakStatus === "paused" ? (
                      <><Play className="h-3.5 w-3.5" /> Resume</>
                    ) : (
                      <><Play className="h-3.5 w-3.5" /> Listen</>
                    )}
                  </Button>
                  {speakStatus !== "idle" && (
                    <Button type="button" size="sm" variant="ghost" onClick={stopSpeak}>
                      <Square className="h-3.5 w-3.5" /> Stop
                    </Button>
                  )}
                  <span className="text-xs text-muted-foreground">
                    {mode === "hindi" ? "Hindi voice (device-dependent)" : "Device voice"}
                  </span>
                </div>
              </div>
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
