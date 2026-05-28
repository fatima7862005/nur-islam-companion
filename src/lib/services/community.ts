import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

// =================== Posts ===================
export type FeedFilter = "recent" | "trending" | "pinned" | "following";

export function useFeed(filter: FeedFilter = "recent") {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["feed", filter, user?.id],
    queryFn: async () => {
      let q = (supabase.from as any)("community_posts")
        .select("*")
        .limit(50);
      if (filter === "pinned") q = q.eq("pinned", true).order("created_at", { ascending: false });
      else if (filter === "trending") q = q.order("reaction_count", { ascending: false }).order("created_at", { ascending: false });
      else if (filter === "following" && user) {
        const { data: f } = await (supabase.from as any)("follows").select("followee_id").eq("follower_id", user.id);
        const ids = (f ?? []).map((r: any) => r.followee_id);
        if (ids.length === 0) return [];
        q = q.in("user_id", ids).order("created_at", { ascending: false });
      } else q = q.order("pinned", { ascending: false }).order("created_at", { ascending: false });
      const { data, error } = await q;
      if (error) throw error;
      return data as any[];
    },
  });
}

export function useCreatePost() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: { content: string; kind?: string; tags?: string[] }) => {
      const { error } = await (supabase.from as any)("community_posts").insert({
        user_id: user!.id, content: input.content, kind: input.kind ?? "reflection", tags: input.tags ?? [],
      });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feed"] }),
  });
}

// =================== Reactions ===================
export function useToggleReaction() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId, reaction = "heart" }: { postId: string; reaction?: string }) => {
      const { data: existing } = await (supabase.from as any)("post_reactions")
        .select("id").eq("post_id", postId).eq("user_id", user!.id).eq("reaction", reaction).maybeSingle();
      if (existing) {
        await (supabase.from as any)("post_reactions").delete().eq("id", existing.id);
        return { removed: true };
      }
      await (supabase.from as any)("post_reactions").insert({ post_id: postId, user_id: user!.id, reaction });
      return { removed: false };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["feed"] }),
  });
}

export function useMyReactions(postIds: string[]) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my_reactions", user?.id, postIds.join(",")],
    enabled: !!user && postIds.length > 0,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("post_reactions")
        .select("post_id,reaction").eq("user_id", user!.id).in("post_id", postIds);
      return (data ?? []) as { post_id: string; reaction: string }[];
    },
  });
}

// =================== Saves ===================
export function useToggleSave() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string) => {
      const { data: existing } = await (supabase.from as any)("post_saves")
        .select("id").eq("post_id", postId).eq("user_id", user!.id).maybeSingle();
      if (existing) {
        await (supabase.from as any)("post_saves").delete().eq("id", existing.id);
        return { removed: true };
      }
      await (supabase.from as any)("post_saves").insert({ post_id: postId, user_id: user!.id });
      return { removed: false };
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["my_saves"] }),
  });
}

export function useMySaves() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my_saves", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("post_saves").select("post_id").eq("user_id", user!.id);
      return new Set((data ?? []).map((r: any) => r.post_id as string));
    },
  });
}

// =================== Comments ===================
export function useComments(postId: string | undefined) {
  return useQuery({
    queryKey: ["comments", postId],
    enabled: !!postId,
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("post_comments")
        .select("*").eq("post_id", postId).order("created_at", { ascending: true });
      if (error) throw error;
      return (data ?? []) as any[];
    },
  });
}

export function useAddComment() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ postId, content }: { postId: string; content: string }) => {
      const { error } = await (supabase.from as any)("post_comments")
        .insert({ post_id: postId, user_id: user!.id, content });
      if (error) throw error;
    },
    onSuccess: (_d, vars) => {
      qc.invalidateQueries({ queryKey: ["comments", vars.postId] });
      qc.invalidateQueries({ queryKey: ["feed"] });
    },
  });
}

// =================== Circles ===================
export function useCircles() {
  return useQuery({
    queryKey: ["circles"],
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("study_circles")
        .select("*").order("member_count", { ascending: false });
      if (error) throw error;
      return (data ?? []) as any[];
    },
  });
}

export function useCircle(slug: string | undefined) {
  return useQuery({
    queryKey: ["circle", slug],
    enabled: !!slug,
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("study_circles")
        .select("*").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data;
    },
  });
}

export function useMyMemberships() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my_memberships", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("circle_members")
        .select("circle_id").eq("user_id", user!.id);
      return new Set((data ?? []).map((r: any) => r.circle_id as string));
    },
  });
}

export function useToggleMembership() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (circleId: string) => {
      const { data: existing } = await (supabase.from as any)("circle_members")
        .select("id").eq("circle_id", circleId).eq("user_id", user!.id).maybeSingle();
      const { data: c } = await (supabase.from as any)("study_circles")
        .select("member_count").eq("id", circleId).maybeSingle();
      const current = c?.member_count ?? 0;
      if (existing) {
        await (supabase.from as any)("circle_members").delete().eq("id", existing.id);
        await (supabase.from as any)("study_circles")
          .update({ member_count: Math.max(0, current - 1) }).eq("id", circleId);
        return { joined: false };
      }
      await (supabase.from as any)("circle_members").insert({ circle_id: circleId, user_id: user!.id });
      await (supabase.from as any)("study_circles")
        .update({ member_count: current + 1 }).eq("id", circleId);
      return { joined: true };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["my_memberships"] });
      qc.invalidateQueries({ queryKey: ["circles"] });
      qc.invalidateQueries({ queryKey: ["circle"] });
    },
  });
}

export function useDeleteCircle() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (circleId: string) => {
      await (supabase.from as any)("circle_members").delete().eq("circle_id", circleId);
      const { error } = await (supabase.from as any)("study_circles").delete().eq("id", circleId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["circles"] });
      qc.invalidateQueries({ queryKey: ["my_memberships"] });
    },
  });
}

export function useDeletePost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (postId: string) => {
      await (supabase.from as any)("post_comments").delete().eq("post_id", postId);
      await (supabase.from as any)("post_reactions").delete().eq("post_id", postId);
      await (supabase.from as any)("post_saves").delete().eq("post_id", postId);
      const { error } = await (supabase.from as any)("community_posts").delete().eq("id", postId);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["feed"] });
      qc.invalidateQueries({ queryKey: ["saved_posts"] });
      qc.invalidateQueries({ queryKey: ["my_activity"] });
    },
  });
}

// =================== Follows ===================
export function useFollowers(userId: string | undefined) {
  return useQuery({
    queryKey: ["followers", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { count } = await (supabase.from as any)("follows")
        .select("id", { count: "exact", head: true }).eq("followee_id", userId);
      return count ?? 0;
    },
  });
}

export function useIsFollowing(userId: string | undefined) {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["is_following", user?.id, userId],
    enabled: !!user && !!userId && user.id !== userId,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("follows")
        .select("id").eq("follower_id", user!.id).eq("followee_id", userId).maybeSingle();
      return !!data;
    },
  });
}

export function useToggleFollow() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (followeeId: string) => {
      const { data: existing } = await (supabase.from as any)("follows")
        .select("id").eq("follower_id", user!.id).eq("followee_id", followeeId).maybeSingle();
      if (existing) {
        await (supabase.from as any)("follows").delete().eq("id", existing.id);
        return { following: false };
      }
      await (supabase.from as any)("follows").insert({ follower_id: user!.id, followee_id: followeeId });
      return { following: true };
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["is_following"] });
      qc.invalidateQueries({ queryKey: ["followers"] });
    },
  });
}

// =================== Notifications ===================
export function useNotifications() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["notifications", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("notifications")
        .select("*").order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      return (data ?? []) as any[];
    },
  });
}

export function useMarkRead() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      await (supabase.from as any)("notifications").update({ read: true }).eq("id", id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useMarkAllRead() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      await (supabase.from as any)("notifications").update({ read: true }).eq("user_id", user!.id).eq("read", false);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notifications"] }),
  });
}

export function useNotificationPrefs() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["notif_prefs", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("notification_preferences")
        .select("*").eq("user_id", user!.id).maybeSingle();
      return data ?? { prayer: true, lesson: true, streak: true, community: true, ai: true };
    },
  });
}

export function useUpdateNotificationPrefs() {
  const { user } = useAuth();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (patch: Record<string, any>) => {
      await (supabase.from as any)("notification_preferences")
        .upsert({ user_id: user!.id, ...patch }, { onConflict: "user_id" });
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["notif_prefs"] }),
  });
}

// =================== Profile lookup ===================
export function useProfileById(userId: string | undefined) {
  return useQuery({
    queryKey: ["profile_by_id", userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data } = await supabase.from("profiles").select("*").eq("id", userId!).maybeSingle();
      return data;
    },
  });
}

// =================== Reactions (multi-type) ===================
export const REACTION_TYPES = [
  { id: "helpful", label: "Helpful", emoji: "🤲" },
  { id: "inspiring", label: "Inspiring", emoji: "✨" },
  { id: "beneficial", label: "Beneficial", emoji: "🌿" },
  { id: "motivating", label: "Motivating", emoji: "💫" },
] as const;
export type ReactionId = (typeof REACTION_TYPES)[number]["id"];

export function useReactionSummary(postIds: string[]) {
  return useQuery({
    queryKey: ["reaction_summary", postIds.join(",")],
    enabled: postIds.length > 0,
    queryFn: async () => {
      const { data } = await (supabase.from as any)("post_reactions")
        .select("post_id,reaction").in("post_id", postIds);
      const map: Record<string, Record<string, number>> = {};
      for (const r of (data ?? []) as { post_id: string; reaction: string }[]) {
        map[r.post_id] ??= {};
        map[r.post_id][r.reaction] = (map[r.post_id][r.reaction] ?? 0) + 1;
      }
      return map;
    },
  });
}

// =================== Trending topics ===================
export function useTrendingTags() {
  return useQuery({
    queryKey: ["trending_tags"],
    queryFn: async () => {
      const since = new Date(Date.now() - 1000 * 60 * 60 * 24 * 14).toISOString();
      const { data } = await (supabase.from as any)("community_posts")
        .select("tags,reaction_count,reply_count,created_at")
        .gte("created_at", since)
        .limit(200);
      const counts = new Map<string, { tag: string; posts: number; engagement: number }>();
      for (const p of (data ?? []) as any[]) {
        for (const t of p.tags ?? []) {
          const key = t.toLowerCase();
          const cur = counts.get(key) ?? { tag: t, posts: 0, engagement: 0 };
          cur.posts += 1;
          cur.engagement += (p.reaction_count ?? 0) + (p.reply_count ?? 0);
          counts.set(key, cur);
        }
      }
      return Array.from(counts.values()).sort((a, b) => b.engagement - a.engagement || b.posts - a.posts).slice(0, 12);
    },
  });
}

export function useFeedByTag(tag: string | undefined) {
  return useQuery({
    queryKey: ["feed_tag", tag],
    enabled: !!tag,
    queryFn: async () => {
      const { data, error } = await (supabase.from as any)("community_posts")
        .select("*").contains("tags", [tag]).order("created_at", { ascending: false }).limit(50);
      if (error) throw error;
      return (data ?? []) as any[];
    },
  });
}

// =================== Saved posts (full content) ===================
export function useSavedPosts() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["saved_posts", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data: saves } = await (supabase.from as any)("post_saves")
        .select("post_id,created_at").eq("user_id", user!.id).order("created_at", { ascending: false });
      const ids = (saves ?? []).map((s: any) => s.post_id);
      if (ids.length === 0) return [] as any[];
      const { data: posts } = await (supabase.from as any)("community_posts")
        .select("*").in("id", ids);
      const byId = new Map((posts ?? []).map((p: any) => [p.id, p]));
      return ids.map((id: string) => byId.get(id)).filter(Boolean) as any[];
    },
  });
}

// =================== My activity ===================
export function useMyActivity() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ["my_activity", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const [posts, comments, reactions] = await Promise.all([
        (supabase.from as any)("community_posts").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(20),
        (supabase.from as any)("post_comments").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(20),
        (supabase.from as any)("post_reactions").select("post_id,reaction,created_at").eq("user_id", user!.id).order("created_at", { ascending: false }).limit(20),
      ]);
      return {
        posts: (posts.data ?? []) as any[],
        comments: (comments.data ?? []) as any[],
        reactions: (reactions.data ?? []) as any[],
      };
    },
  });
}

// =================== Reports & blocks (placeholders) ===================
// Persists locally — schema migration pending; UI is fully wired for when it ships.
const REPORTS_KEY = "nur:reports";
const BLOCKS_KEY = "nur:blocks";

export function useReport() {
  return useMutation({
    mutationFn: async (input: { postId?: string; commentId?: string; reason: string; detail?: string }) => {
      if (typeof window === "undefined") return;
      const list = JSON.parse(localStorage.getItem(REPORTS_KEY) ?? "[]");
      list.unshift({ ...input, at: Date.now() });
      localStorage.setItem(REPORTS_KEY, JSON.stringify(list.slice(0, 50)));
    },
  });
}

export function useBlockedUsers() {
  return useQuery({
    queryKey: ["blocked_users"],
    queryFn: async () => {
      if (typeof window === "undefined") return [] as string[];
      return JSON.parse(localStorage.getItem(BLOCKS_KEY) ?? "[]") as string[];
    },
  });
}

export function useToggleBlock() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (userId: string) => {
      if (typeof window === "undefined") return;
      const list: string[] = JSON.parse(localStorage.getItem(BLOCKS_KEY) ?? "[]");
      const next = list.includes(userId) ? list.filter((x) => x !== userId) : [...list, userId];
      localStorage.setItem(BLOCKS_KEY, JSON.stringify(next));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["blocked_users"] }),
  });
}

