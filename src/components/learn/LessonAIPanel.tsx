import { useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  Sparkles, Languages, Lightbulb, BookOpen, Send, Loader2, Volume2, Square,
  ListChecks, HandHeart, MessageCircleHeart, Compass, Save, RotateCcw, User,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useSpeak } from "@/hooks/useSpeak";
import { useCreateNote } from "@/lib/services/api";
import { toast } from "sonner";
import type { AyahRef } from "./AyahCard";

type Mode =
  | "explain" | "hindi" | "example" | "ayah" | "ask"
  | "summarize" | "practical" | "reflect" | "support";

interface Props {
  lessonId?: string;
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
  { mode: "explain",   label: "Explain simply",      icon: Sparkles },
  { mode: "summarize", label: "Summarize",           icon: ListChecks },
  { mode: "practical", label: "Practical steps",     icon: Compass },
  { mode: "reflect",   label: "Reflect with me",     icon: MessageCircleHeart },
  { mode: "example",   label: "Real-life example",   icon: Lightbulb },
  { mode: "support",   label: "I need support",      icon: HandHeart },
  { mode: "hindi",     label: "हिंदी में समझाएँ",      icon: Languages },
  { mode: "ayah",      label: "Explain this ayah",   icon: BookOpen, requireAyah: true },
];

interface Turn {
  role: "user" | "assistant";
  content: string;
  /** Label of the action that produced this turn (for assistant turns). */
  source?: string;
}

export function LessonAIPanel({
  lessonId, lessonTitle, lessonDescription, lessonBody, ayah,
}: Props) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeMode, setActiveMode] = useState<Mode | null>(null);
  const [question, setQuestion] = useState("");
  const { speak, stop, isSpeaking } = useSpeak({ defaultLang: "auto" });
  const createNote = useCreateNote();

  async function run(mode: Mode, customQ?: string, sourceLabel?: string) {
    setActiveMode(mode);
    setLoading(true);
    stop();

    // Record the user-side turn first for context echo.
    const userText = customQ ?? sourceLabel ?? PROMPTS.find((p) => p.mode === mode)?.label ?? mode;
    const baseHistory = turns;
    setTurns((t) => [...t, { role: "user", content: userText }]);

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
          history: baseHistory.map(({ role, content }) => ({ role, content })),
        }),
      });

      if (!res.ok) {
        const t = await res.text();
        const msg =
          res.status === 429
            ? "_Slow down a little — too many requests. Try again in a moment._"
            : res.status === 402
              ? "_AI credits are exhausted. Please top up to continue._"
              : `_Sorry, something went wrong._ \`${t}\``;
        setTurns((tt) => [...tt, { role: "assistant", content: msg, source: sourceLabel ?? mode }]);
        return;
      }
      const json = await res.json();
      const text = typeof json.text === "string" ? json.text : "";
      setTurns((tt) => [...tt, { role: "assistant", content: text, source: sourceLabel ?? mode }]);
    } catch (e) {
      setTurns((tt) => [
        ...tt,
        { role: "assistant", content: `_Network error: ${(e as Error).message}_`, source: mode },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function speakTurn(idx: number, content: string) {
    const id = `lesson-ai-${idx}`;
    if (isSpeaking(id)) stop();
    else speak(id, content);
  }

  async function saveTurn(content: string) {
    try {
      await createNote.mutateAsync({
        title: `Nūr · ${lessonTitle}`,
        content,
        lesson_id: lessonId,
      });
      toast.success("Saved to your notes");
    } catch {
      toast.error("Couldn't save right now");
    }
  }

  function reset() {
    setTurns([]);
    setActiveMode(null);
    stop();
  }

  return (
    <section className="glass mt-10 rounded-3xl p-6">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display text-xl">Ask Nūr about this lesson</h3>
            <p className="text-xs text-muted-foreground">
              A gentle, context-aware Islamic companion
            </p>
          </div>
        </div>
        {turns.length > 0 && (
          <button
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" /> New
          </button>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {PROMPTS.filter((p) => !p.requireAyah || ayah).map((p) => {
          const Icon = p.icon;
          const isBusy = activeMode === p.mode && loading;
          return (
            <button
              key={p.mode}
              onClick={() => run(p.mode, undefined, p.label)}
              disabled={loading}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-all ${
                activeMode === p.mode && loading
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "glass hover:-translate-y-0.5 hover:shadow-soft"
              } disabled:opacity-60`}
            >
              {isBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Icon className="h-3.5 w-3.5" />}
              {p.label}
            </button>
          );
        })}
      </div>

      {/* Conversation */}
      {turns.length > 0 && (
        <div className="mt-5 space-y-3">
          {turns.map((t, i) =>
            t.role === "user" ? (
              <div key={i} className="flex justify-end">
                <div className="flex max-w-[85%] items-start gap-2">
                  <div className="rounded-2xl rounded-tr-sm bg-primary/15 px-3 py-2 text-sm">
                    {t.content}
                  </div>
                  <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-muted-foreground">
                    <User className="h-3 w-3" />
                  </div>
                </div>
              </div>
            ) : (
              <div key={i} className="flex justify-start">
                <div className="flex max-w-[92%] items-start gap-2">
                  <div className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-primary text-primary-foreground">
                    <Sparkles className="h-3 w-3" />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm bg-background/50 px-3 py-2">
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <ReactMarkdown>{t.content}</ReactMarkdown>
                    </div>
                    <div className="mt-2 flex justify-end gap-1">
                      <Button
                        size="sm" variant="ghost"
                        onClick={() => speakTurn(i, t.content)}
                        className="h-7 px-2 text-xs"
                      >
                        {isSpeaking(`lesson-ai-${i}`) ? (
                          <Square className="h-3 w-3" />
                        ) : (
                          <Volume2 className="h-3 w-3" />
                        )}
                        {isSpeaking(`lesson-ai-${i}`) ? "Stop" : "Listen"}
                      </Button>
                      <Button
                        size="sm" variant="ghost"
                        onClick={() => saveTurn(t.content)}
                        className="h-7 px-2 text-xs"
                      >
                        <Save className="h-3 w-3" /> Save
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ),
          )}
          {loading && (
            <div className="flex items-center gap-2 pl-8 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Reflecting…
            </div>
          )}
        </div>
      )}

      {/* Composer */}
      <div className="mt-4 flex items-end gap-2">
        <Textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={turns.length ? "Ask a follow-up…" : "Ask anything about this lesson…"}
          className="min-h-12 flex-1 rounded-2xl border-0 bg-accent/40"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && question.trim() && !loading) {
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
    </section>
  );
}
