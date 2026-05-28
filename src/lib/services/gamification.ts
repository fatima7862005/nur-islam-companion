import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import { levelForXp } from "@/lib/gamification/levels";

// ---------------- Types ----------------
export interface Challenge {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  category: string;
  icon: string;
  duration_days: number;
  target_count: number;
  xp_reward: number;
  is_active: boolean;
  order_index: number;
}

export interface UserChallenge {
  id: string;
  user_id: string;
  challenge_id: string;
  progress: number;
  completed: boolean;
  joined_at: string;
  completed_at: string | null;
  last_tick_date: string | null;
}

export interface LeaderboardRow {
  user_id: string;
  display_name: string;
  avatar: string | null;
  xp_points: number;
  current_level: number;
  streak_count: number;
  is_self: boolean;
}

// ---------------- Challenges ----------------
export function useChallenges() {
  return useQuery({
    queryKey: ["challenges"],
    queryFn: async (): Promise<Challenge[]> => {
      const { data, error } = await supabase
        .from("challenges").select("*").eq("is_active", true).order("order_index");
      if (error) throw error;
      return (data ?? []) as Challenge[];
    },
  });
}

export function useUserChallenges() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["user_challenges", user?.id],
    enabled: !!user,
    queryFn: async (): Promise<UserChallenge[]> => {
      const { data, error } = await supabase
        .from("user_challenges").select("*").eq("user_id", user!.id);
      if (error) throw error;
      return (data ?? []) as UserChallenge[];
    },
  });
}

export function useJoinChallenge() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (challengeId: string) => {
      const { error } = await supabase.from("user_challenges").insert({
        user_id: user!.id,
        challenge_id: challengeId,
      });
      if (error && !error.message.includes("duplicate")) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["user_challenges"] }),
  });
}

export function useTickChallenge() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ userChallengeId, target, xpReward }: { userChallengeId: string; target: number; xpReward: number }) => {
      const today = new Date().toISOString().slice(0, 10);
      const { data: row } = await supabase
        .from("user_challenges").select("*").eq("id", userChallengeId).maybeSingle();
      if (!row || row.completed) return { didComplete: false };
      if (row.last_tick_date === today) return { didComplete: false, alreadyTickedToday: true };

      const nextProgress = Math.min(target, row.progress + 1);
      const completed = nextProgress >= target;
      const { error } = await supabase.from("user_challenges").update({
        progress: nextProgress,
        last_tick_date: today,
        completed: completed ? true : row.completed,
        completed_at: completed ? new Date().toISOString() : row.completed_at,
      }).eq("id", userChallengeId);
      if (error) throw error;

      if (completed) {
        await awardXp(user!.id, xpReward);
      }
      return { didComplete: completed };
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ["user_challenges"] });
      qc.invalidateQueries({ queryKey: ["profile"] });
      if (res?.didComplete) toast.success("Challenge complete — beautiful work.", { description: "Your reward XP has been added." });
    },
  });
}

// ---------------- Leaderboard ----------------
export function useLeaderboard(limit = 50) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["leaderboard", limit, user?.id],
    enabled: !!user,
    queryFn: async (): Promise<LeaderboardRow[]> => {
      const { data, error } = await supabase.rpc("get_leaderboard", { _limit: limit });
      if (error) throw error;
      return (data ?? []) as LeaderboardRow[];
    },
  });
}

// ---------------- XP awarding + auto streak / achievements ----------------
async function awardXp(userId: string, amount: number) {
  const { data: prof } = await supabase
    .from("profiles").select("xp_points,current_level").eq("id", userId).maybeSingle();
  const newXp = (prof?.xp_points ?? 0) + amount;
  const newLevel = levelForXp(newXp).level;
  await supabase.from("profiles").update({ xp_points: newXp, current_level: newLevel }).eq("id", userId);
  return { xp: newXp, level: newLevel, leveledUp: newLevel > (prof?.current_level ?? 1) };
}

export function useAwardXp() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ amount, reason }: { amount: number; reason?: string }) => {
      const res = await awardXp(user!.id, amount);
      return { ...res, reason };
    },
    onSuccess: (res) => {
      qc.invalidateQueries({ queryKey: ["profile"] });
      toast.success(`+${res.xp - (res.xp - 0)} XP earned`, { description: res.reason });
    },
  });
}

// ---------------- Streak (computed) ----------------
// Touch the streak when the user does any meaningful action today.
export function useTouchStreak() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const today = new Date();
      const todayStr = today.toISOString().slice(0, 10);
      const { data: prof } = await supabase
        .from("profiles").select("streak_count,longest_streak,last_active_date").eq("id", user!.id).maybeSingle();
      if (!prof) return null;
      if (prof.last_active_date === todayStr) return prof;

      let next = 1;
      if (prof.last_active_date) {
        const last = new Date(prof.last_active_date + "T00:00:00");
        const diff = Math.round((today.getTime() - last.getTime()) / 86400000);
        if (diff === 1) next = (prof.streak_count ?? 0) + 1;
        else if (diff <= 0) next = prof.streak_count ?? 1;
      }
      const longest = Math.max(prof.longest_streak ?? 0, next);
      await supabase.from("profiles").update({
        streak_count: next,
        longest_streak: longest,
        last_active_date: todayStr,
      }).eq("id", user!.id);
      return { ...prof, streak_count: next, longest_streak: longest };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["profile"] }),
  });
}

// ---------------- Auto unlock achievements ----------------
export function useUnlockAchievement() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (achievementId: string) => {
      const { data: existing } = await supabase
        .from("user_achievements").select("id")
        .eq("user_id", user!.id).eq("achievement_id", achievementId).maybeSingle();
      if (existing) return { unlocked: false };
      const { error } = await supabase.from("user_achievements")
        .insert({ user_id: user!.id, achievement_id: achievementId });
      if (error) throw error;
      return { unlocked: true };
    },
    onSuccess: (res) => {
      if (res.unlocked) {
        qc.invalidateQueries({ queryKey: ["user_achievements"] });
        toast.success("Achievement unlocked", { description: "A new milestone joins your journey." });
      }
    },
  });
}

// ---------------- Privacy ----------------
export function useUpdateLeaderboardVisibility() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (visibility: "hidden" | "anonymous" | "public") => {
      const { error } = await supabase
        .from("profiles").update({ leaderboard_visibility: visibility }).eq("id", user!.id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["profile"] });
      qc.invalidateQueries({ queryKey: ["leaderboard"] });
    },
  });
}
