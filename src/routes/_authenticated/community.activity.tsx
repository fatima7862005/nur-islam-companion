import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Activity, MessageCircle, Heart, FileText } from "lucide-react";
import { CommunityNav } from "@/components/community/CommunityNav";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyActivity, REACTION_TYPES } from "@/lib/services/community";

export const Route = createFileRoute("/_authenticated/community/activity")({
  head: () => ({ meta: [{ title: "My Activity — Nūr" }] }),
  component: ActivityPage,
});

function ActivityPage() {
  const { data, isLoading } = useMyActivity();

  const stats = [
    { label: "Posts", value: data?.posts.length ?? 0, icon: FileText },
    { label: "Comments", value: data?.comments.length ?? 0, icon: MessageCircle },
    { label: "Reactions", value: data?.reactions.length ?? 0, icon: Heart },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Your footprint</p>
        <h1 className="font-display text-3xl">My activity</h1>
        <p className="mt-1 text-sm text-muted-foreground">A gentle ledger of the ways you've shown up.</p>
      </motion.header>

      <div className="mt-6"><CommunityNav /></div>

      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="glass rounded-2xl p-4">
              <Icon className="h-4 w-4 text-gold" />
              <p className="mt-2 font-display text-2xl">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          );
        })}
      </div>

      {isLoading ? (
        <div className="mt-8 space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}</div>
      ) : (
        <div className="mt-8 space-y-8">
          <Section title="Your posts" empty="You haven't shared anything yet.">
            {data?.posts.map((p) => (
              <div key={p.id} className="glass rounded-2xl p-4">
                <p className="text-[11px] text-muted-foreground">{new Date(p.created_at).toLocaleString()}</p>
                <p className="mt-1.5 line-clamp-3 text-sm">{p.content}</p>
                <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span><Heart className="mr-1 inline h-3 w-3" />{p.reaction_count ?? 0}</span>
                  <span><MessageCircle className="mr-1 inline h-3 w-3" />{p.reply_count ?? 0}</span>
                </div>
              </div>
            ))}
          </Section>

          <Section title="Comments you've left" empty="No reflections shared on others' posts yet.">
            {data?.comments.map((c) => (
              <Link key={c.id} to="/community" className="glass block rounded-2xl p-4 transition-colors hover:bg-accent/30">
                <p className="text-[11px] text-muted-foreground">{new Date(c.created_at).toLocaleString()}</p>
                <p className="mt-1.5 line-clamp-2 text-sm">{c.content}</p>
              </Link>
            ))}
          </Section>

          <Section title="Reactions you've given" empty="No reactions yet.">
            <div className="glass rounded-2xl p-4">
              {(data?.reactions ?? []).length === 0 ? (
                <p className="text-sm text-muted-foreground">—</p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {data?.reactions.map((r, i) => {
                    const meta = REACTION_TYPES.find((x) => x.id === r.reaction);
                    return (
                      <span key={i} className="inline-flex items-center gap-1 rounded-full bg-accent/60 px-3 py-1 text-xs">
                        <span>{meta?.emoji ?? "·"}</span>
                        {meta?.label ?? r.reaction}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          </Section>
        </div>
      )}
    </div>
  );
}

function Section({ title, children, empty }: { title: string; children: React.ReactNode; empty: string }) {
  const hasContent = Array.isArray(children) ? children.length > 0 : !!children;
  return (
    <section>
      <h2 className="mb-3 flex items-center gap-2 text-sm font-medium text-muted-foreground">
        <Activity className="h-3.5 w-3.5" /> {title}
      </h2>
      {hasContent ? <div className="space-y-3">{children}</div> : (
        <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">{empty}</p>
      )}
    </section>
  );
}
