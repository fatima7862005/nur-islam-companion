import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trophy, Calendar, Award } from "lucide-react";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";
import { useChallengesAdmin } from "@/lib/services/admin";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/admin/challenges")({
  component: AdminChallenges,
});

function AdminChallenges() {
  const { data, isLoading } = useChallengesAdmin();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Programs"
        title="Challenge management"
        subtitle="Schedule Ramadan, seasonal, and growth campaigns."
        action={<Button size="sm" className="bg-gradient-primary"><Plus className="h-4 w-4" /> New challenge</Button>}
      />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard icon={Trophy} label="Active challenges" value={(data ?? []).filter((c: any) => c.active).length} />
        <StatCard icon={Calendar} label="Upcoming" value="—" />
        <StatCard icon={Award} label="Rewards issued" value="—" />
      </div>

      <section className="glass overflow-hidden rounded-3xl">
        <div className="grid grid-cols-12 gap-3 border-b border-border/60 px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground">
          <div className="col-span-5">Title</div>
          <div className="col-span-3">Duration</div>
          <div className="col-span-2">Reward</div>
          <div className="col-span-2 text-right">Status</div>
        </div>
        {isLoading ? (
          <div className="space-y-2 p-3">
            {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12 rounded-xl" />)}
          </div>
        ) : (data ?? []).length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">No challenges yet.</div>
        ) : (
          (data ?? []).map((c: any) => (
            <div key={c.id} className="grid grid-cols-12 items-center gap-3 border-b border-border/40 px-5 py-3 last:border-0 hover:bg-accent/30">
              <div className="col-span-5">
                <p className="text-sm font-medium">{c.title}</p>
                <p className="line-clamp-1 text-xs text-muted-foreground">{c.description ?? "—"}</p>
              </div>
              <div className="col-span-3 text-xs text-muted-foreground">{c.duration_days ?? 7} days</div>
              <div className="col-span-2 text-xs">+{c.reward_xp ?? 0} XP</div>
              <div className="col-span-2 text-right">
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${c.active ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"}`}>
                  {c.active ? "Active" : "Draft"}
                </span>
              </div>
            </div>
          ))
        )}
      </section>
    </div>
  );
}
