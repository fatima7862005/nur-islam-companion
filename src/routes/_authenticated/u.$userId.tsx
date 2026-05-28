import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Flame, Trophy, Star, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useProfileById, useFollowers, useIsFollowing, useToggleFollow } from "@/lib/services/community";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_authenticated/u/$userId")({
  head: () => ({ meta: [{ title: "Profile — Nūr" }] }),
  component: PublicProfile,
});

function PublicProfile() {
  const { userId } = Route.useParams();
  const { user } = useAuth();
  const { data: p, isLoading } = useProfileById(userId);
  const { data: followers } = useFollowers(userId);
  const { data: isFollowing } = useIsFollowing(userId);
  const follow = useToggleFollow();
  const isSelf = user?.id === userId;

  if (isLoading) return <div className="p-8"><Skeleton className="h-48 rounded-3xl" /></div>;
  if (!p) return <div className="p-8 text-center text-muted-foreground">Profile not found.</div>;

  if (p.community_visibility === "hidden" && !isSelf) {
    return (
      <div className="mx-auto max-w-xl p-8 text-center">
        <p className="text-sm text-muted-foreground">This learner keeps their profile private.</p>
      </div>
    );
  }

  const display = p.community_visibility === "anonymous" && !isSelf ? "Anonymous learner" : (p.full_name ?? p.username ?? "Friend");

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <Link to="/community" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Community
      </Link>

      <div className="glass relative mt-4 overflow-hidden rounded-3xl p-8">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-primary opacity-20 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-primary font-display text-3xl text-primary-foreground shadow-glow">
            {display[0]?.toUpperCase()}
          </div>
          <div className="flex-1">
            <h1 className="font-display text-3xl">{display}</h1>
            {p.bio && <p className="mt-1 max-w-prose text-sm text-muted-foreground">{p.bio}</p>}
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
              <span>Level {p.current_level}</span>
              <span>·</span>
              <span>{followers ?? 0} followers</span>
            </div>
          </div>
          {!isSelf && (
            <Button onClick={() => follow.mutate(userId)} variant={isFollowing ? "outline" : "default"}>
              {isFollowing ? "Following" : "Follow"}
            </Button>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat icon={Star} label="XP" value={p.xp_points ?? 0} />
        <Stat icon={Flame} label="Streak" value={`${p.streak_count ?? 0} days`} />
        <Stat icon={Trophy} label="Longest" value={`${p.longest_streak ?? 0} days`} />
        <Stat icon={BookOpen} label="Level" value={p.current_level ?? 1} />
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="glass rounded-3xl p-5">
      <Icon className="h-5 w-5 text-primary" />
      <p className="mt-3 text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="font-display text-2xl">{value}</p>
    </div>
  );
}
