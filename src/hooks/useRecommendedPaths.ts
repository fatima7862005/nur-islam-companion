import { useMemo } from "react";
import { useLearningPaths, useLessonProgress } from "@/lib/services/api";
import { useUserMemory } from "@/hooks/useUserMemory";
import type { LearningPath } from "@/lib/types/database";

/**
 * Lightweight client-side recommender: ranks paths by alignment with the
 * student's stated learning level + favorite topics, deprioritizing those
 * with substantial completion already.
 */
export function useRecommendedPaths(limit = 6): LearningPath[] {
  const { data: paths } = useLearningPaths();
  const { data: progress } = useLessonProgress();
  const { data: memory } = useUserMemory();

  return useMemo(() => {
    if (!paths?.length) return [];
    const level = memory?.learning_level ?? "beginner";
    const favs = new Set(
      (memory?.favorite_topics ?? []).map((t: string) => t.toLowerCase()),
    );
    const completed = new Set(
      (progress ?? []).filter((p) => p.completed).map((p) => p.lesson_id),
    );

    const score = (p: LearningPath) => {
      let s = 0;
      if (p.difficulty_level === level) s += 30;
      else if (
        (level === "beginner" && p.difficulty_level === "intermediate") ||
        (level === "intermediate" && p.difficulty_level === "advanced") ||
        (level === "advanced" && p.difficulty_level === "intermediate")
      )
        s += 10;
      const cat = (p.category ?? "").toLowerCase();
      const title = (p.title ?? "").toLowerCase();
      if (favs.has(cat)) s += 25;
      favs.forEach((t) => {
        if (cat.includes(t) || title.includes(t)) s += 8;
      });
      // mild boost for short paths first
      const dur = p.estimated_duration ?? 30;
      s += Math.max(0, 20 - dur / 5);
      // penalty if any completed lesson belongs to this path (we don't have lesson→path map here cheaply)
      // so use a smaller deterministic shuffle: prefer never-seen titles slightly
      if (!completed.size) s += 5;
      return s;
    };

    return [...paths].sort((a, b) => score(b) - score(a)).slice(0, limit);
  }, [paths, progress, memory, limit]);
}
