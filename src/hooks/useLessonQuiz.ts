import { useCallback, useEffect, useState } from "react";

export interface QuizQ {
  q: string;
  options: string[];
  answer: number;
}

const CACHE_PREFIX = "nur:quiz:v1:";

interface Args {
  lessonId: string;
  lessonTitle: string;
  lessonDescription?: string;
  lessonBody?: string;
}

export function useLessonQuiz({ lessonId, lessonTitle, lessonDescription, lessonBody }: Args) {
  const [quiz, setQuiz] = useState<QuizQ[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setQuiz(null);
    setError(null);
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(CACHE_PREFIX + lessonId);
      if (raw) {
        const parsed = JSON.parse(raw) as QuizQ[];
        if (Array.isArray(parsed) && parsed.length) setQuiz(parsed);
      }
    } catch {
      /* ignore */
    }
  }, [lessonId]);

  const generate = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/learn-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "quiz",
          lessonTitle,
          lessonDescription,
          lessonBody,
        }),
      });
      if (!res.ok) {
        throw new Error(res.status === 429 ? "Slow down — too many requests." : `AI error (${res.status})`);
      }
      const json = (await res.json()) as { quiz?: QuizQ[] };
      const valid = (json.quiz ?? []).filter(
        (q) =>
          q && typeof q.q === "string" && Array.isArray(q.options) && q.options.length >= 2 &&
          typeof q.answer === "number" && q.answer >= 0 && q.answer < q.options.length,
      );
      if (!valid.length) throw new Error("Couldn't generate a quiz this time.");
      setQuiz(valid);
      try {
        localStorage.setItem(CACHE_PREFIX + lessonId, JSON.stringify(valid));
      } catch {
        /* ignore quota */
      }
      return valid;
    } catch (e) {
      const msg = (e as Error).message;
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, [lessonId, lessonTitle, lessonDescription, lessonBody]);

  return { quiz, loading, error, generate };
}
