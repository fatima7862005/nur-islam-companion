import { createFileRoute } from "@tanstack/react-router";
import { TrendingUp, Activity, BookOpen, Sparkles } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, AreaChart, Area } from "recharts";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";
import { useGrowthSeries, useAdminStats } from "@/lib/services/admin";

export const Route = createFileRoute("/_authenticated/admin/analytics")({
  component: AdminAnalytics,
});

function AdminAnalytics() {
  const { data: growth } = useGrowthSeries(30);
  const { data: stats } = useAdminStats();

  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Insights" title="Analytics" subtitle="Trends across growth, engagement, and learning." />

      <div className="grid gap-3 sm:grid-cols-4">
        <StatCard icon={TrendingUp} label="New users (30d)" value={(growth ?? []).reduce((a, b) => a + b.signups, 0)} />
        <StatCard icon={Activity} label="Active (7d)" value={stats?.recentUsers ?? 0} />
        <StatCard icon={BookOpen} label="Lessons done" value={stats?.lessons ?? 0} />
        <StatCard icon={Sparkles} label="AI sessions" value={stats?.conversations ?? 0} />
      </div>

      <section className="glass rounded-3xl p-6">
        <h2 className="font-display text-xl">Signups (30 days)</h2>
        <div className="mt-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={growth ?? []}>
              <defs>
                <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="currentColor" className="text-muted-foreground" />
              <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
              <Area type="monotone" dataKey="signups" stroke="hsl(var(--primary))" fill="url(#g)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="glass rounded-3xl p-6">
        <h2 className="font-display text-xl">Engagement mix</h2>
        <div className="mt-4 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[
              { label: "Posts", value: stats?.posts ?? 0 },
              { label: "Lessons", value: stats?.lessons ?? 0 },
              { label: "AI chats", value: stats?.conversations ?? 0 },
              { label: "Challenges", value: stats?.challenges ?? 0 },
            ]}>
              <XAxis dataKey="label" tick={{ fontSize: 11 }} stroke="currentColor" className="text-muted-foreground" />
              <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
              <Bar dataKey="value" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
