import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Sparkles, Languages, Lightbulb, BookOpen, Send, Loader2, Volume2, Square, ListChecks } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useSpeak } from "@/hooks/useSpeak";
import type { AyahRef } from "./AyahCard";

type Mode = "explain" | "hindi" | "example" | "ayah" | "ask" | "summarize";

interface Props {
  lessonTitle: string;
  lessonDescription?: string;
  lessonBody?: string;
  ayah?: AyahRef;
}

interface PromptDef {
  mode: Mode;
  label: string;
  icon: typeof Sparkles;
  requireAyah?: boolean;
}

const PROMPTS: PromptDef[] = [
  { mode: "explain", label: "Explain simply", icon: Sparkles },
  { mode: "summarize", label: "Summarize lesson", icon: ListChecks },
  { mode: "hindi", label: "हिंदी में समझाएँ", icon: Languages },
  { mode: "example", label: "Real-life example", icon: Lightbulb },
  { mode: "ayah", label: "Explain this ayah", icon: BookOpen, requireAyah: true },
];

export function LessonAIPanel({ lessonTitle, lessonDescription, lessonBody, ayah }: Props) {
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<Mode | null>(null);
  const [question, setQuestion] = useState("");
  const { speak, stop, isSpeaking } = useSpeak({ defaultLang: "auto" });
  const speakId = "lesson-ai-answer";
  const speaking = isSpeaking(speakId);

  async function run(mode: Mode, customQ?: string) {
    setActiveMode(mode);
    setLoading(true);
    setAnswer("");
    stop();
    try {
      const res = await fetch("/api/learn-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          lessonTitle,
          lessonDescription,
          lessonBody,
          ayah,
          question: customQ,
        }),
      });
      if (!res.ok) {
        const t = await res.text();
        setAnswer(
          res.status === 429
            ? "_Slow down a little — too many requests. Try again in a moment._"
            : res.status === 402
              ? "_AI credits are exhausted. Please top up to continue._"
              : `_Sorry, something went wrong._ \`${t}\``,
        );
        return;
      }
      const json = await res.json();
      setAnswer(typeof json.text === "string" ? json.text : "");
    } catch (e) {
      setAnswer(`_Network error: ${(e as Error).message}_`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="glass mt-10 rounded-3xl p-6">
      <div className="flex items-center gap-2">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary shadow-glow">
          <Sparkles className="h-4 w-4 text-primary-foreground" />
        </div>
        <div>
          <h3 className="font-display text-xl">Ask Nūr about this lesson</h3>
          <p className="text-xs text-muted-foreground">Context-aware answers powered by AI</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {PROMPTS.filter((p) => !p.requireAyah || ayah).map((p) => {
          const Icon = p.icon;
          const isActive = activeMode === p.mode && loading;
          return (
            <button
              key={p.mode}
              onClick={() => run(p.mode)}
              disabled={loading}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-all ${
                activeMode === p.mode
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "glass hover:-translate-y-0.5 hover:shadow-soft"
              } disabled:opacity-60`}
            >
              {isActive ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icon className="h-3.5 w-3.5" />}
              {p.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-end gap-2">
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about this lesson…"
          className="min-h-12 flex-1 rounded-2xl border-0 bg-accent/40"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && question.trim()) {
              e.preventDefault();
              const q = question.trim();
              setQuestion("");
              run("ask", q);
            }
          }}
        />
        <Button
          size="icon"
          className="bg-gradient-primary"
          disabled={loading || !question.trim()}
          onClick={() => {
            const q = question.trim();
            setQuestion("");
            run("ask", q);
          }}
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>

      {(loading || answer) && (
        <div className="mt-5 rounded-2xl bg-background/40 p-4">
          {loading && !answer ? (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Reflecting…
            </div>
          ) : (
            <>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <ReactMarkdown>{answer}</ReactMarkdown>
              </div>
              {answer && (
                <div className="mt-3 flex justify-end">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => (speaking ? stop() : speak(speakId, answer))}
                  >
                    {speaking ? <Square className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                    {speaking ? "Stop" : "Listen"}
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </section>
  );
}
