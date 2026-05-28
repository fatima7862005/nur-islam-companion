import { useCallback, useEffect, useState } from "react";
import { JOURNEY, getAllLessons } from "@/lib/data/learn-journey";

const KEY = "nur.learn.progress.v2";

interface ProgressState {
  completed: Record<string, number>; // `${sectionId}/${lessonId}` -> timestamp
  bookmarks: Record<string, number>;
  resume?: { sectionId: string; lessonId: string; updatedAt: number };
  recent: string[];
  xp: number;
  // streaks
  currentStreak: number;
  longestStreak: number;
  lastActiveDay?: string; // YYYY-MM-DD
}

const empty = (): ProgressState => ({
  completed: {},
  bookmarks: {},
  recent: [],
  xp: 0,
  currentStreak: 0,
  longestStreak: 0,
});

function today() {
  return new Date().toISOString().slice(0, 10);
}
function yesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function load(): ProgressState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY) ?? localStorage.getItem("nur.learn.progress.v1");
    if (!raw) return empty();
    return { ...empty(), ...JSON.parse(raw) };
  } catch {
    return empty();
  }
}

function save(s: ProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent("nur:learn-progress"));
}

function bumpStreak(prev: ProgressState): ProgressState {
  const t = today();
  if (prev.lastActiveDay === t) return prev;
  const y = yesterday();
  const next =
    prev.lastActiveDay === y ? prev.currentStreak + 1 : 1;
  return {
    ...prev,
    currentStreak: next,
    longestStreak: Math.max(prev.longestStreak, next),
    lastActiveDay: t,
  };
}

export function useLearnProgress() {
  const [state, setState] = useState<ProgressState>(() => load());

  useEffect(() => {
    const onChange = () => setState(load());
    window.addEventListener("nur:learn-progress", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("nur:learn-progress", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const keyOf = (sectionId: string, lessonId: string) => `${sectionId}/${lessonId}`;

  const isCompleted = useCallback(
    (s: string, l: string) => !!state.completed[keyOf(s, l)],
    [state.completed],
  );
  const isBookmarked = useCallback(
    (s: string, l: string) => !!state.bookmarks[keyOf(s, l)],
    [state.bookmarks],
  );

  const completeLesson = useCallback((sectionId: string, lessonId: string, xp: number) => {
    setState((prev) => {
      const k = keyOf(sectionId, lessonId);
      const alreadyDone = !!prev.completed[k];
      const withStreak = bumpStreak(prev);
      const next: ProgressState = {
        ...withStreak,
        completed: { ...withStreak.completed, [k]: Date.now() },
        xp: alreadyDone ? withStreak.xp : withStreak.xp + xp,
      };
      save(next);
      return next;
    });
  }, []);

  const toggleBookmark = useCallback((sectionId: string, lessonId: string) => {
    setState((prev) => {
      const k = keyOf(sectionId, lessonId);
      const bookmarks = { ...prev.bookmarks };
      if (bookmarks[k]) delete bookmarks[k];
      else bookmarks[k] = Date.now();
      const next = { ...prev, bookmarks };
      save(next);
      return next;
    });
  }, []);

  const setResume = useCallback((sectionId: string, lessonId: string) => {
    setState((prev) => {
      const k = keyOf(sectionId, lessonId);
      const recent = [k, ...prev.recent.filter((r) => r !== k)].slice(0, 6);
      const withStreak = bumpStreak(prev);
      const next: ProgressState = {
        ...withStreak,
        resume: { sectionId, lessonId, updatedAt: Date.now() },
        recent,
      };
      save(next);
      return next;
    });
  }, []);

  const sectionProgress = useCallback(
    (sectionId: string) => {
      const section = JOURNEY.find((s) => s.id === sectionId);
      if (!section) return { done: 0, total: 0, pct: 0 };
      const total = section.lessons.length;
      const done = section.lessons.filter((l) => state.completed[keyOf(sectionId, l.id)]).length;
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    },
    [state.completed],
  );

  const overallProgress = useCallback(() => {
    const all = getAllLessons();
    const done = all.filter((a) => state.completed[`${a.sectionId}/${a.lessonId}`]).length;
    return { done, total: all.length, pct: all.length ? Math.round((done / all.length) * 100) : 0 };
  }, [state.completed]);

  return {
    state,
    isCompleted,
    isBookmarked,
    completeLesson,
    toggleBookmark,
    setResume,
    sectionProgress,
    overallProgress,
  };
}
