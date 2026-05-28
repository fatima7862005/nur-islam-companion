import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import { CommunityNav } from "@/components/community/CommunityNav";
import { PostCard } from "@/components/community/PostCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useSavedPosts, useMySaves } from "@/lib/services/community";

export const Route = createFileRoute("/_authenticated/community/saved")({
  head: () => ({ meta: [{ title: "Saved — Community — Nūr" }] }),
  component: SavedPage,
});

function SavedPage() {
  const { data: posts, isLoading } = useSavedPosts();
  const { data: saves } = useMySaves();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Your library</p>
        <h1 className="font-display text-3xl">Saved reflections</h1>
        <p className="mt-1 text-sm text-muted-foreground">A quiet shelf for words you want to return to.</p>
      </motion.header>

      <div className="mt-6"><CommunityNav /></div>

      <div className="space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-3xl" />)
        ) : (posts ?? []).length === 0 ? (
          <div className="glass grid place-items-center rounded-3xl p-12 text-center">
            <Bookmark className="h-10 w-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl">Nothing saved yet</h3>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Tap the bookmark icon on any reflection to keep it close.
            </p>
          </div>
        ) : (
          posts!.map((p) => <PostCard key={p.id} post={p} saved={saves?.has(p.id)} />)
        )}
      </div>
    </div>
  );
}
