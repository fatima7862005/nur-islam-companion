import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Users, Lock, Trash2, Loader2, LogOut } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useCircle,
  useToggleMembership,
  useMyMemberships,
  useFeed,
  useDeleteCircle,
} from "@/lib/services/community";
import { PostCard } from "@/components/community/PostCard";
import { Composer } from "@/components/community/Composer";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_authenticated/circles/$slug")({
  head: () => ({ meta: [{ title: "Circle — Nūr" }] }),
  component: CircleDetail,
});

function CircleDetail() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { user, hasRole } = useAuth();
  const { data: circle, isLoading } = useCircle(slug);
  const { data: mine } = useMyMemberships();
  const toggle = useToggleMembership();
  const del = useDeleteCircle();
  const { data: posts } = useFeed("recent");
  const [confirming, setConfirming] = useState(false);

  const joined = circle && mine?.has(circle.id);
  const isOwner = circle && user?.id === circle.owner_id;
  const canDelete = isOwner || hasRole?.("admin");

  if (isLoading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        <Skeleton className="h-48 rounded-3xl" />
        <div className="mt-6 space-y-3">
          <Skeleton className="h-24 rounded-3xl" />
          <Skeleton className="h-24 rounded-3xl" />
        </div>
      </div>
    );
  }
  if (!circle) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <p className="font-display text-2xl">Circle not found</p>
        <p className="mt-2 text-sm text-muted-foreground">
          It may have been removed, or the link is incorrect.
        </p>
        <Button asChild className="mt-6">
          <Link to="/circles">Browse circles</Link>
        </Button>
      </div>
    );
  }

  const onToggle = async () => {
    try {
      const r = await toggle.mutateAsync(circle.id);
      toast.success(r.joined ? "Joined circle" : "Left circle");
    } catch (e: any) {
      toast.error(e?.message ?? "Action failed");
    }
  };
  const onDelete = async () => {
    try {
      await del.mutateAsync(circle.id);
      toast.success("Circle deleted");
      navigate({ to: "/circles" });
    } catch (e: any) {
      toast.error(e?.message ?? "Could not delete circle");
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <Link to="/circles" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> All circles
      </Link>

      <div className="glass relative mt-4 overflow-hidden rounded-3xl p-8">
        <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${circle.cover_gradient} opacity-60`} />
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-muted-foreground">
          {circle.is_private && <Lock className="h-3 w-3" />} {circle.category}
        </div>
        <h1 className="mt-2 font-display text-3xl">{circle.title}</h1>
        <p className="mt-2 max-w-prose text-sm text-muted-foreground">{circle.description}</p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="h-4 w-4" /> {circle.member_count} members
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={onToggle}
              variant={joined ? "outline" : "default"}
              disabled={toggle.isPending}
            >
              {toggle.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : joined ? (
                <><LogOut className="h-4 w-4" /> Leave</>
              ) : (
                "Join circle"
              )}
            </Button>
            {canDelete && (
              <Button variant="ghost" onClick={() => setConfirming(true)} className="text-destructive hover:text-destructive">
                <Trash2 className="h-4 w-4" /> Delete
              </Button>
            )}
          </div>
        </div>
      </div>

      {joined ? (
        <div className="mt-6 space-y-4">
          <Composer />
          {(posts ?? []).slice(0, 5).map((p) => (
            <PostCard key={p.id} post={p} />
          ))}
          {(posts ?? []).length === 0 && (
            <p className="text-center text-sm text-muted-foreground">
              No reflections shared yet — be the first.
            </p>
          )}
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Join to take part in the conversation.
        </p>
      )}

      {confirming && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-background/70 p-4 backdrop-blur-sm"
          onClick={() => setConfirming(false)}
        >
          <div className="glass w-full max-w-sm rounded-3xl p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display text-xl">Delete this circle?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              “{circle.title}” and all memberships will be removed. This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setConfirming(false)} disabled={del.isPending}>Cancel</Button>
              <Button variant="destructive" onClick={onDelete} disabled={del.isPending}>
                {del.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
