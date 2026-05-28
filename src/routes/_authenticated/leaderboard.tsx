import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useLeaderboard, useUpdateLeaderboardVisibility } from "@/lib/services/gamification";
import { LeaderboardList } from "@/components/gamification";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Eye, EyeOff, User } from "lucide-react";

export const Route = createFileRoute("/_authenticated/leaderboard")({
  head: () => ({ meta: [{ title: "Leaderboard — Nūr" }] }),
  component: LeaderboardPage,
});

const OPTIONS = [
  { value: "hidden" as const, label: "Hidden", icon: EyeOff, hint: "You won't appear at all." },
  { value: "anonymous" as const, label: "Anonymous", icon: User, hint: "Appear without your name." },
  { value: "public" as const, label: "Public", icon: Eye, hint: "Show name and avatar." },
];

function LeaderboardPage() {
  const { profile } = useAuth();
  const { data, isLoading } = useLeaderboard(50);
  const update = useUpdateLeaderboardVisibility();
  const current = profile?.leaderboard_visibility ?? "anonymous";

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Community</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">Leaderboard</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          A gentle reflection of consistency across the community. You choose what to share.
        </p>
      </motion.header>

      <section className="mt-6 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-xl">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Your visibility</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {OPTIONS.map((opt) => {
            const active = current === opt.value;
            const Icon = opt.icon;
            return (
              <Button
                key={opt.value}
                variant={active ? "default" : "outline"}
                size="sm"
                className="justify-start gap-2"
                disabled={update.isPending}
                onClick={() => update.mutate(opt.value)}
              >
                <Icon className="h-4 w-4" />
                <div className="text-left">
                  <p className="text-xs font-semibold">{opt.label}</p>
                  <p className="text-[10px] font-normal opacity-70">{opt.hint}</p>
                </div>
              </Button>
            );
          })}
        </div>
      </section>

      <div className="mt-6">
        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-16 rounded-2xl" />
            ))}
          </div>
        ) : (data?.length ?? 0) === 0 ? (
          <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
            No one is on the leaderboard yet. Be the first quiet flame.
          </div>
        ) : (
          <LeaderboardList rows={data ?? []} />
        )}
      </div>
    </div>
  );
}
