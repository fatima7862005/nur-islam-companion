import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles, Send, BookOpen, HeartHandshake, Languages,
  Lightbulb, RefreshCcw, Volume2, Pause, Loader2,
} from "lucide-react";
import { useSpeak } from "@/hooks/useSpeak";
import type { AyahRef } from "./AyahBlock";

type Mode = "explain" | "hindi" | "example" | "ayah" | "summarize" | "practical" | "reflect" | "support" | "ask";

interface Turn { role: "user" | "assistant"; content: string; id: string }

interface Props {
  lessonId: string;
  lessonTitle: string;
  lessonDescription?: string;
  lessonBody?: string;
  ayah?: AyahRef;
}

const QUICK: { mode: Mode; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { mode: "explain", label: "Explain simply", icon: BookOpen },
  { mode: "hindi", label: "हिंदी में", icon: Languages },
  { mode: "example", label: "Real-life example", icon: Lightbulb },
  { mode: "practical", label: "3 small steps", icon: Sparkles },
  { mode: "support", label: "I feel stuck", icon: HeartHandshake },
];

export function LessonAIMentor({ lessonId, lessonTitle, lessonDescription, lessonBody, ayah }: Props) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [question, setQuestion] = useState("");
  const [loading, setLoading] = useState(false);
  const idCounter = useRef(0);
  const speak = useSpeak();

  const send = async (mode: Mode, q?: string) => {
    if (loading) return;
    setLoading(true);
    const userText = q ?? QUICK.find((x) => x.mode === mode)?.label ?? "Help me with this lesson";
    const userTurn: Turn = { role: "user", content: userText, id: `u-${++idCounter.current}` };
    const nextTurns = [...turns, userTurn];
    setTurns(nextTurns);
    setQuestion("");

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
          question: q,
          history: turns.slice(-8).map((t) => ({ role: t.role, content: t.content })),
        }),
      });
      const json = await res.json();
      const answer = (json?.answer ?? json?.content ?? "I couldn't generate a response.").toString();
      setTurns((prev) => [...prev, { role: "assistant", content: answer, id: `a-${++idCounter.current}` }]);
    } catch {
      setTurns((prev) => [...prev, { role: "assistant", content: "Sorry — I couldn't reach the mentor right now.", id: `a-${++idCounter.current}` }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="glass rounded-3xl p-5" id={`mentor-${lessonId}`}>
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-primary shadow-glow">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </span>
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">AI Mentor</p>
            <h3 className="font-display text-lg">Ask Nūr</h3>
          </div>
        </div>
        {turns.length > 0 && (
          <button
            onClick={() => setTurns([])}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <RefreshCcw className="h-3 w-3" /> New
          </button>
        )}
      </header>

      <div className="mt-4 flex flex-wrap gap-2">
        {QUICK.map((q) => (
          <button
            key={q.mode}
            disabled={loading}
            onClick={() => send(q.mode)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-accent/40 px-3 py-1.5 text-xs hover:bg-accent disabled:opacity-50"
          >
            <q.icon className="h-3.5 w-3.5" /> {q.label}
          </button>
        ))}
      </div>

      <div className="mt-4 max-h-[460px] space-y-3 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {turns.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${t.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  t.role === "user"
                    ? "bg-gradient-primary text-primary-foreground shadow-glow"
                    : "bg-accent/60"
                }`}
              >
                <div className="whitespace-pre-wrap">{t.content}</div>
                {t.role === "assistant" && (
                  <button
                    onClick={() => speak.speak(t.id, t.content)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"
                  >
                    {speak.isSpeaking(t.id) ? <Pause className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
                    {speak.isSpeaking(t.id) ? "Pause" : "Listen"}
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {loading && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Reflecting…
          </div>
        )}
        {turns.length === 0 && !loading && (
          <p className="rounded-2xl bg-accent/30 p-3 text-xs text-muted-foreground">
            Tap a prompt above, or ask anything about this lesson — Nūr remembers your conversation.
          </p>
        )}
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); if (question.trim()) send("ask", question.trim()); }}
        className="mt-4 flex items-center gap-2 rounded-full border border-border/60 bg-background/40 pl-4 pr-1"
      >
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask Nūr about this lesson…"
          className="h-10 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/70"
        />
        <button
          type="submit"
          disabled={loading || !question.trim()}
          aria-label="Send"
          className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
}
