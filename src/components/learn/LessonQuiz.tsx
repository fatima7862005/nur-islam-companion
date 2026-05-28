import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, XCircle, Sparkles, RotateCcw } from "lucide-react";

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
}

export function LessonQuiz({ quiz, onComplete }: { quiz: QuizQ[]; onComplete?: (score: number) => void }) {
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!quiz?.length) return null;
  const allAnswered = Object.keys(picks).length === quiz.length;
  const score = quiz.reduce((acc, q, i) => acc + (picks[i] === q.answer ? 1 : 0), 0);

  return (
    <section className="glass rounded-3xl p-6">
      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-gold shadow-gold">
          <Sparkles className="h-4 w-4 text-gold-foreground" />
        </span>
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Reflect & test</p>
          <h3 className="font-display text-lg">Quick check</h3>
        </div>
      </div>

      <ol className="mt-5 space-y-5">
        {quiz.map((q, qi) => (
          <li key={qi}>
            <p className="text-sm font-medium">{qi + 1}. {q.q}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const isPicked = picks[qi] === oi;
                const isCorrect = submitted && oi === q.answer;
                const isWrongPick = submitted && isPicked && oi !== q.answer;
                return (
                  <button
                    key={oi}
                    disabled={submitted}
                    onClick={() => setPicks((p) => ({ ...p, [qi]: oi }))}
                    className={`flex items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 text-left text-sm transition ${
                      isCorrect
                        ? "border-emerald-400/60 bg-emerald-400/10 text-emerald-200"
                        : isWrongPick
                          ? "border-rose-400/60 bg-rose-400/10 text-rose-200"
                          : isPicked
                            ? "border-primary/70 bg-primary/10"
                            : "border-border/60 hover:border-primary/40 hover:bg-accent/50"
                    }`}
                  >
                    <span>{opt}</span>
                    {isCorrect && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    {isWrongPick && <XCircle className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {submitted ? (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm">
            You got <span className="font-semibold text-gold">{score}/{quiz.length}</span>{" "}
            {score === quiz.length ? "— mā shāʾ Allāh!" : "— review and try again."}
          </motion.p>
        ) : (
          <p className="text-xs text-muted-foreground">Choose the closest answer.</p>
        )}
        <div className="flex items-center gap-2">
          {submitted && (
            <button
              onClick={() => { setPicks({}); setSubmitted(false); }}
              className="inline-flex items-center gap-1.5 rounded-full bg-accent/70 px-4 py-2 text-xs font-medium hover:bg-accent"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Try again
            </button>
          )}
          {!submitted && (
            <button
              disabled={!allAnswered}
              onClick={() => { setSubmitted(true); onComplete?.(score); }}
              className="rounded-full bg-gradient-primary px-5 py-2 text-xs font-medium text-primary-foreground shadow-glow disabled:opacity-50"
            >
              Check answers
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
