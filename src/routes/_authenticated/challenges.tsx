import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useChallenges, useUserChallenges, useJoinChallenge, useTickChallenge } from "@/lib/services/gamification";
import { ChallengeCard } from "@/components/gamification";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/challenges")({
  head: () => ({ meta: [{ title: "Challenges — Nūr" }] }),
  component: ChallengesPage,
});

function ChallengesPage() {
  const { data: challenges, isLoading } = useChallenges();
  const { data: userChallenges } = useUserChallenges();
  const join = useJoinChallenge();
  const tick = useTickChallenge();

  const ucMap = new Map((userChallenges ?? []).map((u) => [u.challenge_id, u]));

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Optional</p>
        <h1 className="mt-1 font-serif text-3xl font-semibold text-foreground sm:text-4xl">Weekly challenges</h1>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Pick a gentle goal. Log one day at a time — consistency over intensity.
        </p>
      </motion.header>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)
          : (challenges ?? []).map((c) => {
              const uc = ucMap.get(c.id);
              return (
                <ChallengeCard
                  key={c.id}
                  challenge={c}
                  user={uc}
                  busy={join.isPending || tick.isPending}
                  onJoin={() => join.mutate(c.id)}
                  onTick={() => uc && tick.mutate({ userChallengeId: uc.id, target: c.target_count, xpReward: c.xp_reward })}
                />
              );
            })}
      </div>
      {!isLoading && (challenges?.length ?? 0) === 0 && (
        <div className="mt-12 rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No active challenges right now. Check back soon.
        </div>
      )}
    </div>
  );
}
