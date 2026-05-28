import { useCallback, useEffect, useState } from "react";
import { JOURNEY, getAllLessons } from "@/lib/data/learn-journey";

const KEY = "nur.learn.progress.v1";

interface ProgressState {
  completed: Record<string, number>; // `${sectionId}/${lessonId}` -> timestamp
  bookmarks: Record<string, number>;
  resume?: { sectionId: string; lessonId: string; updatedAt: number };
  recent: string[]; // `${sectionId}/${lessonId}`
  xp: number;
}

function load(): ProgressState {
  if (typeof window === "undefined") return { completed: {}, bookmarks: {}, recent: [], xp: 0 };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { completed: {}, bookmarks: {}, recent: [], xp: 0 };
    return { completed: {}, bookmarks: {}, recent: [], xp: 0, ...JSON.parse(raw) };
  } catch {
    return { completed: {}, bookmarks: {}, recent: [], xp: 0 };
  }
}

function save(s: ProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(s));
  window.dispatchEvent(new CustomEvent("nur:learn-progress"));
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
    (sectionId: string, lessonId: string) => !!state.completed[keyOf(sectionId, lessonId)],
    [state.completed],
  );

  const isBookmarked = useCallback(
    (sectionId: string, lessonId: string) => !!state.bookmarks[keyOf(sectionId, lessonId)],
    [state.bookmarks],
  );

  const completeLesson = useCallback((sectionId: string, lessonId: string, xp: number) => {
    setState((prev) => {
      const k = keyOf(sectionId, lessonId);
      const alreadyDone = !!prev.completed[k];
      const next: ProgressState = {
        ...prev,
        completed: { ...prev.completed, [k]: Date.now() },
        xp: alreadyDone ? prev.xp : prev.xp + xp,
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
      const next: ProgressState = {
        ...prev,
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
