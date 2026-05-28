import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { TrendingUp, Hash, Users } from "lucide-react";
import { z } from "zod";
import { CommunityNav } from "@/components/community/CommunityNav";
import { PostCard } from "@/components/community/PostCard";
import { CircleCard } from "@/components/community/CircleCard";
import { Skeleton } from "@/components/ui/skeleton";
import { useTrendingTags, useFeedByTag, useFeed, useCircles, useMySaves } from "@/lib/services/community";

const searchSchema = z.object({ tag: z.string().optional() });

export const Route = createFileRoute("/_authenticated/community/trending")({
  head: () => ({ meta: [{ title: "Trending — Nūr" }] }),
  validateSearch: searchSchema,
  component: TrendingPage,
});

function TrendingPage() {
  const navigate = Route.useNavigate();
  const { tag } = Route.useSearch();
  const { data: tags, isLoading: loadingTags } = useTrendingTags();
  const { data: trending } = useFeed("trending");
  const { data: tagPosts, isLoading: loadingTagPosts } = useFeedByTag(tag);
  const { data: circles } = useCircles();
  const { data: saves } = useMySaves();

  const posts = (tag ? tagPosts : trending) ?? [];
  const featuredCircles = (circles ?? []).slice(0, 3);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Discover</p>
        <h1 className="font-display text-3xl">Trending in the community</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gentle conversations gathering hearts this week.
        </p>
      </motion.header>

      <div className="mt-6"><CommunityNav /></div>

      <section>
        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
          <TrendingUp className="h-3.5 w-3.5" /> Trending topics
        </div>
        {loadingTags ? (
          <div className="flex flex-wrap gap-2">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-8 w-24 rounded-full" />)}
          </div>
        ) : (tags ?? []).length === 0 ? (
          <div className="glass rounded-3xl p-8 text-center">
            <Hash className="mx-auto h-8 w-8 text-muted-foreground" />
            <p className="mt-3 text-sm text-muted-foreground">No trending topics yet — be the first to plant a tag.</p>
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => navigate({ search: {} })}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                !tag ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-accent/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              All trending
            </button>
            {tags!.map((t) => (
              <button
                key={t.tag}
                onClick={() => navigate({ search: { tag: t.tag } })}
                className={`group inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  tag === t.tag
                    ? "bg-gradient-primary text-primary-foreground shadow-glow"
                    : "bg-accent/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                <Hash className="h-3 w-3" />
                {t.tag}
                <span className="text-[10px] opacity-70">· {t.posts}</span>
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr,320px]">
        <section className="space-y-4">
          <h2 className="text-sm font-medium text-muted-foreground">
            {tag ? <>Posts tagged <span className="text-primary">#{tag}</span></> : "Most engaging this week"}
          </h2>
          {(tag ? loadingTagPosts : false) ? (
            Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-40 rounded-3xl" />)
          ) : posts.length === 0 ? (
            <div className="glass rounded-3xl p-12 text-center text-sm text-muted-foreground">
              Nothing here yet. Be gentle — share something beneficial.
            </div>
          ) : (
            posts.slice(0, 10).map((p: any) => <PostCard key={p.id} post={p} saved={saves?.has(p.id)} />)
          )}
        </section>

        <aside className="space-y-4">
          <div className="glass rounded-3xl p-5">
            <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold">
              <Users className="h-3.5 w-3.5" /> Featured circles
            </div>
            <div className="mt-3 space-y-3">
              {featuredCircles.length === 0 ? (
                <p className="text-xs text-muted-foreground">No circles yet.</p>
              ) : (
                featuredCircles.map((c) => <CircleCard key={c.id} circle={c} />)
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
