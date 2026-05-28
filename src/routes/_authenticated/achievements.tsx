import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useAchievements, useUserAchievements } from "@/lib/services/api";
import { AchievementBadge, XpBar } from "@/components/gamification";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/achievements")({
  head: () => ({ meta: [{ title: "Achievements — Nūr" }] }),
  component: AchievementsPage,
});

function AchievementsPage() {
  const { profile } = useAuth();
  const { data: all, isLoading } = useAchievements();
  const { data: unlocked } = useUserAchievements();
  const unlockedMap = new Map((unlocked ?? []).map((u) => [u.achievement_id, u.unlocked_at]));
  const unlockedCount = unlockedMap.size;

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Your journey</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">Achievements</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Quiet milestones marking your path. Every badge is a reminder of consistency, not a competition.
        </p>
      </motion.header>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <XpBar xp={profile?.xp_points ?? 0} className="md:col-span-2" />
        <div className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-xl">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">Unlocked</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums text-foreground">
            {unlockedCount}
            <span className="text-base font-normal text-muted-foreground"> / {all?.length ?? 0}</span>
          </p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">All achievements</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-2xl" />)
            : (all ?? []).map((a) => (
                <AchievementBadge
                  key={a.id}
                  achievement={a}
                  unlocked={unlockedMap.has(a.id)}
                  unlockedAt={unlockedMap.get(a.id) ?? undefined}
                />
              ))}
        </div>
        {!isLoading && (all?.length ?? 0) === 0 && (
          <p className="mt-8 text-center text-sm text-muted-foreground">No achievements available yet.</p>
        )}
      </section>
    </div>
  );
}
