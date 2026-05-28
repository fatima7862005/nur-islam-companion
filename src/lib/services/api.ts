import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import type {
  Profile, ProfileUpdate, DailyHabit, DailyHabitInsert,
  LearningPath, Lesson, LessonProgress, AiQuestionInsert,
  CommunityPostInsert,
} from "@/lib/types/database";

// ---------------- Profile ----------------
export function useProfile() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<Profile | null> => {
      const { data, error } = await supabase
        .from("profiles").select("*").eq("id", user!.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpdateProfile() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (patch: ProfileUpdate) => {
      const { data, error } = await supabase
        .from("profiles").update(patch).eq("id", user!.id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

// ---------------- Learning ----------------
export function useLearningPaths() {
  return useQuery({
    queryKey: ["learning_paths"],
    queryFn: async (): Promise<LearningPath[]> => {
      const { data, error } = await supabase
        .from("learning_paths").select("*").order("order_index");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useLessons(pathId: string | undefined) {
  return useQuery({
    queryKey: ["lessons", pathId],
    enabled: !!pathId,
    queryFn: async (): Promise<Lesson[]> => {
      const { data, error } = await supabase
        .from("lessons").select("*").eq("learning_path_id", pathId!).order("order_index");
      if (error) throw error;
      return data ?? [];
    },
  });
}

/** All lessons across all paths — used for per-path progress on the library grid. */
export function useAllLessons() {
  return useQuery({
    queryKey: ["lessons", "all"],
    queryFn: async (): Promise<Lesson[]> => {
      const { data, error } = await supabase
        .from("lessons").select("*").order("order_index");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useLessonProgress() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["lesson_progress", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<LessonProgress[]> => {
      const { data, error } = await supabase
        .from("lesson_progress").select("*").eq("user_id", user!.id);
      if (error) throw error;
      return data ?? [];
    },
  });
}

// ---------------- Habits ----------------
export function useTodayHabit() {
  const { user } = useAuth();
  const today = new Date().toISOString().slice(0, 10);
  return useQuery({
    queryKey: ["daily_habit", user?.id, today],
    enabled: !!user,
    queryFn: async (): Promise<DailyHabit | null> => {
      const { data, error } = await supabase
        .from("daily_habits").select("*")
        .eq("user_id", user!.id).eq("habit_date", today).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useUpsertHabit() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (patch: Omit<DailyHabitInsert, "user_id">) => {
      const { data, error } = await supabase
        .from("daily_habits")
        .upsert({ ...patch, user_id: user!.id }, { onConflict: "user_id,habit_date" })
        .select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["daily_habit"] }),
  });
}

export function useWeekHabits(days = 7) {
  const { user } = useAuth();
  const today = new Date();
  const start = new Date(today);
  start.setDate(start.getDate() - (days - 1));
  const startIso = start.toISOString().slice(0, 10);
  return useQuery({
    queryKey: ["daily_habits_week", user?.id, startIso, days],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("daily_habits").select("*")
        .eq("user_id", user!.id)
        .gte("habit_date", startIso)
        .order("habit_date", { ascending: true });
      if (error) throw error;
      return (data ?? []) as DailyHabit[];
    },
  });
}

// ---------------- AI Questions ----------------
export function useAiHistory() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["ai_questions", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ai_questions").select("*")
        .eq("user_id", user!.id).order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useSaveAiQuestion() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (q: Omit<AiQuestionInsert, "user_id">) => {
      const { data, error } = await supabase
        .from("ai_questions").insert({ ...q, user_id: user!.id }).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ai_questions"] }),
  });
}

// ---------------- Community ----------------
export function useCommunityFeed() {
  return useQuery({
    queryKey: ["community_posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("community_posts").select("*").order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useCreatePost() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: Omit<CommunityPostInsert, "user_id">) => {
      const { data, error } = await supabase
        .from("community_posts").insert({ ...input, user_id: user!.id }).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["community_posts"] }),
  });
}

// ---------------- Achievements & Subscription ----------------
export function useAchievements() {
  return useQuery({
    queryKey: ["achievements"],
    queryFn: async () => {
      const { data, error } = await supabase.from("achievements").select("*");
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useUserAchievements() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["user_achievements", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("user_achievements").select("*").eq("user_id", user!.id);
      if (error) throw error;
      return data ?? [];
    },
  });
}

export function useSubscription() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["subscription", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subscriptions").select("*").eq("user_id", user!.id).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

// ---------------- Lesson detail & progress ----------------
export function useLesson(lessonId: string | undefined) {
  return useQuery({
    queryKey: ["lesson", lessonId],
    enabled: !!lessonId,
    queryFn: async (): Promise<Lesson | null> => {
      const { data, error } = await supabase
        .from("lessons").select("*").eq("id", lessonId!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useLearningPath(pathId: string | undefined) {
  return useQuery({
    queryKey: ["learning_path", pathId],
    enabled: !!pathId,
    queryFn: async (): Promise<LearningPath | null> => {
      const { data, error } = await supabase
        .from("learning_paths").select("*").eq("id", pathId!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useCompleteLesson() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ lessonId, xp }: { lessonId: string; xp: number }) => {
      const { error } = await supabase.from("lesson_progress").upsert(
        { user_id: user!.id, lesson_id: lessonId, completed: true, progress_percentage: 100, completion_date: new Date().toISOString() },
        { onConflict: "user_id,lesson_id" },
      );
      if (error) throw error;

      // Streak + XP
      const { data: prof } = await supabase
        .from("profiles")
        .select("xp_points,current_level,streak_count,longest_streak,last_active_date")
        .eq("id", user!.id)
        .maybeSingle();

      const today = new Date().toISOString().slice(0, 10);
      const last = prof?.last_active_date ?? null;
      let streak = prof?.streak_count ?? 0;
      let streakIncremented = false;
      if (last !== today) {
        const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
        streak = last === yesterday ? streak + 1 : 1;
        streakIncremented = true;
      }
      const longest = Math.max(prof?.longest_streak ?? 0, streak);

      const newXp = (prof?.xp_points ?? 0) + xp;
      const newLevel = Math.max(1, Math.floor(newXp / 500) + 1);
      const levelUp = newLevel > (prof?.current_level ?? 1);

      await supabase
        .from("profiles")
        .update({
          xp_points: newXp,
          current_level: newLevel,
          streak_count: streak,
          longest_streak: longest,
          last_active_date: today,
        })
        .eq("id", user!.id);

      return { xp: newXp, level: newLevel, streak, levelUp, streakIncremented };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["profile"] });
      qc.invalidateQueries({ queryKey: ["lesson_progress"] });
    },
  });
}

// ---------------- Bookmarks ----------------
type BookmarkRow = { id: string; user_id: string; bookmark_type: "lesson" | "verse" | "path"; reference_id: string; title: string | null; meta: unknown; created_at: string };

export function useBookmarks() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["bookmarks", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("bookmarks").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as BookmarkRow[];
    },
  });
}

export function useToggleBookmark() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { bookmark_type: "lesson" | "verse" | "path"; reference_id: string; title?: string }) => {
      const { data: existing } = await (supabase.from as any)("bookmarks").select("id")
        .eq("user_id", user!.id).eq("bookmark_type", input.bookmark_type).eq("reference_id", input.reference_id).maybeSingle();
      if (existing) {
        await (supabase.from as any)("bookmarks").delete().eq("id", existing.id);
        return { removed: true };
      }
      await (supabase.from as any)("bookmarks").insert({ ...input, user_id: user!.id });
      return { removed: false };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["bookmarks"] }),
  });
}

// ---------------- Notes ----------------
type NoteRow = { id: string; user_id: string; lesson_id: string | null; title: string | null; content: string; created_at: string; updated_at: string };

export function useNotes(lessonId?: string) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["notes", user?.id, lessonId ?? "all"],
    enabled: !!user,
    queryFn: async () => {
      let q = (supabase.from as any)("notes").select("*").order("updated_at", { ascending: false });
      if (lessonId) q = q.eq("lesson_id", lessonId);
      const { data, error } = await q;
      if (error) throw error;
      return (data ?? []) as NoteRow[];
    },
  });
}

export function useCreateNote() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { content: string; title?: string; lesson_id?: string }) => {
      const { error } = await (supabase.from as any)("notes").insert({ ...input, user_id: user!.id });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
  });
}

export function useDeleteNote() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase.from as any)("notes").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notes"] }),
  });
}
