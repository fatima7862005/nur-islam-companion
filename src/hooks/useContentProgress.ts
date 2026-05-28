// Lightweight progress tracker for the new Surah / Kalma / Hadith ecosystems.
// Separate from useLearnProgress so it does not couple to the JOURNEY shape.

import { useCallback, useEffect, useState } from "react";

const KEY = "nur.content.progress.v1";

export type ContentKind = "surah" | "kalma" | "hadith";

interface ContentState {
  completed: Record<string, number>; // `${kind}:${id}` -> ts
  bookmarks: Record<string, number>;
  xp: number;
}

const empty = (): ContentState => ({ completed: {}, bookmarks: {}, xp: 0 });

function load(): ContentState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

function save(s: ContentState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent("nur:content-progress"));
}

const k = (kind: ContentKind, id: string) => `${kind}:${id}`;

export function useContentProgress() {
  const [state, setState] = useState<ContentState>(() => load());

  useEffect(() => {
    const onChange = () => setState(load());
    window.addEventListener("nur:content-progress", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("nur:content-progress", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const isCompleted = useCallback(
    (kind: ContentKind, id: string) => !!state.completed[k(kind, id)],
    [state.completed],
  );
  const isBookmarked = useCallback(
    (kind: ContentKind, id: string) => !!state.bookmarks[k(kind, id)],
    [state.bookmarks],
  );

  const markComplete = useCallback((kind: ContentKind, id: string, xp: number) => {
    setState((prev) => {
      const key = k(kind, id);
      const already = !!prev.completed[key];
      const next: ContentState = {
        ...prev,
        completed: { ...prev.completed, [key]: Date.now() },
        xp: already ? prev.xp : prev.xp + xp,
      };
      save(next);
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((kind: ContentKind, id: string) => {
    setState((prev) => {
      const key = k(kind, id);
      const bookmarks = { ...prev.bookmarks };
      if (bookmarks[key]) delete bookmarks[key];
      else bookmarks[key] = Date.now();
      const next = { ...prev, bookmarks };
      save(next);
      return next;
    });
  }, []);

  const countCompleted = useCallback(
    (kind: ContentKind) =>
      Object.keys(state.completed).filter((key) => key.startsWith(`${kind}:`)).length,
    [state.completed],
  );

  return { state, isCompleted, isBookmarked, markComplete, toggleBookmark, countCompleted };
}
