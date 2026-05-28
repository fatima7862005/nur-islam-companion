import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Users, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useCircle, useToggleMembership, useMyMemberships, useFeed } from "@/lib/services/community";
import { PostCard } from "@/components/community/PostCard";
import { Composer } from "@/components/community/Composer";

export const Route = createFileRoute("/_authenticated/circles/$slug")({
  head: () => ({ meta: [{ title: "Circle — Nūr" }] }),
  component: CircleDetail,
});

function CircleDetail() {
  const { slug } = Route.useParams();
  const { data: circle, isLoading } = useCircle(slug);
  const { data: mine } = useMyMemberships();
  const toggle = useToggleMembership();
  const { data: posts } = useFeed("recent");
  const joined = circle && mine?.has(circle.id);

  if (isLoading) return <div className="p-8"><Skeleton className="h-48 rounded-3xl" /></div>;
  if (!circle) return <div className="p-8 text-center text-muted-foreground">Circle not found.</div>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <Link to="/circles" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All circles
      </Link>

      <div className={`glass relative mt-4 overflow-hidden rounded-3xl p-8`}>
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${circle.cover_gradient} opacity-60`} />
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
          {circle.is_private && <Lock className="h-3 w-3" />} {circle.category}
        </div>
        <h1 className="mt-2 font-display text-3xl">{circle.title}</h1>
        <p className="mt-2 max-w-prose text-sm text-muted-foreground">{circle.description}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="h-4 w-4" /> {circle.member_count} members
          </span>
          <Button onClick={() => toggle.mutate(circle.id)} variant={joined ? "outline" : "default"}>
            {joined ? "Leave circle" : "Join circle"}
          </Button>
        </div>
      </div>

      {joined && (
        <div className="mt-6 space-y-4">
          <Composer />
          {(posts ?? []).slice(0, 5).map((p) => <PostCard key={p.id} post={p} />)}
        </div>
      )}
      {!joined && (
        <p className="mt-6 text-center text-sm text-muted-foreground">Join to take part in the conversation.</p>
      )}
    </div>
  );
}
