import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

async function count(table: string, filter?: (q: any) => any) {
  let q = (supabase.from as any)(table).select("*", { count: "exact", head: true });
  if (filter) q = filter(q);
  const { count: c } = await q;
  return c ?? 0;
}

export function useAdminStats() {
  return useQuery({
    queryKey: ["admin", "stats"],
    queryFn: async () => {
      const since7 = new Date(Date.now() - 7 * 86400000).toISOString();
      const [users, premium, posts, lessons, conversations, challenges, recentUsers] = await Promise.all([
        count("profiles"),
        count("subscriptions", (q) => q.in("plan", ["premium", "family"]).eq("status", "active")),
        count("community_posts"),
        count("lesson_progress", (q) => q.eq("completed", true)),
        count("ai_conversations"),
        count("user_challenges"),
        count("profiles", (q) => q.gte("last_active_date", since7.slice(0, 10))),
      ]);
      return { users, premium, posts, lessons, conversations, challenges, recentUsers };
    },
  });
}

export function useUsersList(search: string) {
  return useQuery({
    queryKey: ["admin", "users", search],
    queryFn: async () => {
      let q = supabase
        .from("profiles")
        .select("id, full_name, email, xp_points, current_level, streak_count, last_active_date, created_at")
        .order("created_at", { ascending: false })
        .limit(100);
      if (search) q = q.or(`full_name.ilike.%${search}%,email.ilike.%${search}%`);
      const { data } = await q;
      return (data ?? []) as any[];
    },
  });
}

export function useLearningPathsAdmin() {
  return useQuery({
    queryKey: ["admin", "paths"],
    queryFn: async () => {
      const { data } = await (supabase.from as any)("learning_paths")
        .select("*").order("created_at", { ascending: false });
      return (data ?? []) as any[];
    },
  });
}

export function useReportedContent() {
  return useQuery({
    queryKey: ["admin", "reports"],
    queryFn: async () => {
      if (typeof window === "undefined") return [] as any[];
      return JSON.parse(localStorage.getItem("nur:reports") ?? "[]") as any[];
    },
  });
}

export function useChallengesAdmin() {
  return useQuery({
    queryKey: ["admin", "challenges"],
    queryFn: async () => {
      const { data } = await (supabase.from as any)("challenges")
        .select("*").order("created_at", { ascending: false });
      return (data ?? []) as any[];
    },
  });
}

export function useSubscriptionsAdmin() {
  return useQuery({
    queryKey: ["admin", "subscriptions"],
    queryFn: async () => {
      const { data } = await (supabase.from as any)("subscriptions")
        .select("plan, status, created_at, billing_cycle");
      const rows = (data ?? []) as any[];
      const byPlan: Record<string, number> = {};
      for (const r of rows) byPlan[r.plan] = (byPlan[r.plan] ?? 0) + 1;
      return { rows, byPlan };
    },
  });
}

export function useGrowthSeries(days = 14) {
  return useQuery({
    queryKey: ["admin", "growth", days],
    queryFn: async () => {
      const since = new Date(Date.now() - days * 86400000).toISOString();
      const { data } = await (supabase.from as any)("profiles")
        .select("created_at").gte("created_at", since).limit(1000);
      const buckets: Record<string, number> = {};
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000).toISOString().slice(5, 10);
        buckets[d] = 0;
      }
      for (const r of (data ?? []) as any[]) {
        const key = (r.created_at as string).slice(5, 10);
        if (key in buckets) buckets[key] += 1;
      }
      return Object.entries(buckets).map(([day, signups]) => ({ day, signups }));
    },
  });
}
