import { createFileRoute } from "@tanstack/react-router";
import { Users, Crown, BookOpen, MessageSquare, Sparkles, Trophy, TrendingUp, Activity } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, Tooltip } from "recharts";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";
import { useAdminStats, useGrowthSeries } from "@/lib/services/admin";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const { data: stats, isLoading } = useAdminStats();
  const { data: growth } = useGrowthSeries(14);

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Operations"
        title="Welcome back"
        subtitle="A calm overview of the platform's pulse."
      />

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard icon={Users} label="Total users" value={stats!.users} accent="from-primary/30 to-primary/5" />
          <StatCard icon={Activity} label="Active (7d)" value={stats!.recentUsers} accent="from-gold/30 to-gold/5" />
          <StatCard icon={Crown} label="Premium" value={stats!.premium} accent="from-gold/30 to-primary/10" />
          <StatCard icon={MessageSquare} label="Community posts" value={stats!.posts} />
          <StatCard icon={BookOpen} label="Lessons completed" value={stats!.lessons} />
          <StatCard icon={Sparkles} label="AI conversations" value={stats!.conversations} />
          <StatCard icon={Trophy} label="Challenges joined" value={stats!.challenges} />
          <StatCard icon={TrendingUp} label="Conv. rate" value={`${stats!.users ? Math.round((stats!.premium / stats!.users) * 100) : 0}%`} hint="Free → Premium" />
        </div>
      )}

      <section className="glass rounded-3xl p-6">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Last 14 days</p>
            <h2 className="font-display text-xl">User growth</h2>
          </div>
        </div>
        <div className="mt-6 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={growth ?? []}>
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="currentColor" className="text-muted-foreground" />
              <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
              <Line type="monotone" dataKey="signups" stroke="hsl(var(--primary))" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        {[
          { title: "Moderation queue", body: "Review reported posts and keep the circle safe.", to: "/admin/moderation" },
          { title: "Send an announcement", body: "Broadcast a calm message to the community.", to: "/admin/notifications" },
          { title: "Create a challenge", body: "Schedule Ramadan or seasonal campaigns.", to: "/admin/challenges" },
        ].map((q) => (
          <a key={q.title} href={q.to} className="glass group rounded-3xl p-5 transition-transform hover:-translate-y-0.5">
            <h3 className="font-display text-lg">{q.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{q.body}</p>
            <p className="mt-4 text-xs text-primary group-hover:underline">Open →</p>
          </a>
        ))}
      </section>
    </div>
  );
}
