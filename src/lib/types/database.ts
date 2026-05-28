import type { Tables, TablesInsert, TablesUpdate } from "@/integrations/supabase/types";

export type Profile = Tables<"profiles">;
export type ProfileInsert = TablesInsert<"profiles">;
export type ProfileUpdate = TablesUpdate<"profiles">;

export type LearningPath = Tables<"learning_paths">;
export type Lesson = Tables<"lessons">;
export type LessonProgress = Tables<"lesson_progress">;
export type LessonProgressInsert = TablesInsert<"lesson_progress">;

export type DailyHabit = Tables<"daily_habits">;
export type DailyHabitInsert = TablesInsert<"daily_habits">;

export type Achievement = Tables<"achievements">;
export type UserAchievement = Tables<"user_achievements">;

export type AiQuestion = Tables<"ai_questions">;
export type AiQuestionInsert = TablesInsert<"ai_questions">;

export type Subscription = Tables<"subscriptions">;
export type CommunityPost = Tables<"community_posts">;
export type CommunityPostInsert = TablesInsert<"community_posts">;

export type UserRole = Tables<"user_roles">;
export type AppRole = "user" | "admin" | "scholar";

export interface SalahStatus {
  fajr: boolean;
  dhuhr: boolean;
  asr: boolean;
  maghrib: boolean;
  isha: boolean;
}
