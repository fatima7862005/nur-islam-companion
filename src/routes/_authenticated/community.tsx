import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Composer } from "@/components/community/Composer";
import { PostCard } from "@/components/community/PostCard";
import { useFeed, useMyReactions, useMySaves, type FeedFilter } from "@/lib/services/community";
import { Skeleton } from "@/components/ui/skeleton";
import { Users } from "lucide-react";

export const Route = createFileRoute("/_authenticated/community")({
  head: () => ({ meta: [{ title: "Community — Nūr" }] }),
  component: CommunityPage,
});

const TABS: { id: FeedFilter; label: string }[] = [
  { id: "recent", label: "Recent" },
  { id: "trending", label: "Trending" },
  { id: "following", label: "Following" },
  { id: "pinned", label: "Pinned" },
];

function CommunityPage() {
  const [tab, setTab] = useState<FeedFilter>("recent");
  const { data: posts, isLoading } = useFeed(tab);
  const postIds = (posts ?? []).map((p) => p.id);
  const { data: reactions } = useMyReactions(postIds);
  const { data: saves } = useMySaves();
  const liked = new Set((reactions ?? []).map((r) => r.post_id));

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Community</p>
          <h1 className="font-display text-3xl">A circle of seekers</h1>
          <p className="mt-1 text-sm text-muted-foreground">Speak with sincerity. Listen with kindness.</p>
        </div>
      </header>

      <div className="mt-6 flex gap-2 overflow-x-auto">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
              tab === t.id ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-accent/60 text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6"><Composer /></div>

      <div className="mt-6 space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-3xl" />)
        ) : (posts ?? []).length === 0 ? (
          <div className="glass grid place-items-center rounded-3xl p-12 text-center">
            <Users className="h-10 w-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl">A quiet beginning</h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">Be the first to share a reflection — your words may light another's path.</p>
          </div>
        ) : (
          posts!.map((p) => <PostCard key={p.id} post={p} liked={liked.has(p.id)} saved={saves?.has(p.id)} />)
        )}
      </div>
    </div>
  );
}
