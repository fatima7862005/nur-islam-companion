import { useCallback, useEffect, useState } from "react";

const KEY = "nur:continue-learning";

export interface ContinuePointer {
  pathId: string;
  lessonId: string;
  pathTitle?: string;
  lessonTitle?: string;
  category?: string;
  updatedAt: number;
}

function read(): ContinuePointer | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ContinuePointer) : null;
  } catch {
    return null;
  }
}

export function useContinueLearning() {
  const [pointer, setPointer] = useState<ContinuePointer | null>(null);

  useEffect(() => {
    setPointer(read());
    const onStorage = (e: StorageEvent) => {
      if (e.key === KEY) setPointer(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const set = useCallback((next: Omit<ContinuePointer, "updatedAt">) => {
    const value: ContinuePointer = { ...next, updatedAt: Date.now() };
    try {
      localStorage.setItem(KEY, JSON.stringify(value));
      setPointer(value);
    } catch {
      /* ignore */
    }
  }, []);

  const clear = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
      setPointer(null);
    } catch {
      /* ignore */
    }
  }, []);

  return { pointer, set, clear };
}
