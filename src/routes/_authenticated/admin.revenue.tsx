import { createFileRoute } from "@tanstack/react-router";
import { CreditCard, DollarSign, TrendingDown, Users } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";
import { useSubscriptionsAdmin } from "@/lib/services/admin";

export const Route = createFileRoute("/_authenticated/admin/revenue")({
  component: AdminRevenue,
});

const COLORS = ["hsl(var(--primary))", "hsl(var(--gold))", "hsl(var(--muted-foreground))"];

function AdminRevenue() {
  const { data } = useSubscriptionsAdmin();
  const rows = data?.rows ?? [];
  const byPlan = data?.byPlan ?? {};
  const pie = Object.entries(byPlan).map(([name, value]) => ({ name, value }));
  const premiumCount = (byPlan.premium ?? 0) + (byPlan.family ?? 0);
  const mrrEstimate = (byPlan.premium ?? 0) * 9 + (byPlan.family ?? 0) * 19;

  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Finance" title="Revenue & subscriptions" subtitle="An honest look at the platform's sustenance." />

      <div className="grid gap-3 sm:grid-cols-4">
        <StatCard icon={Users} label="Subscribers" value={premiumCount} />
        <StatCard icon={DollarSign} label="MRR (est.)" value={`$${mrrEstimate.toLocaleString()}`} hint="Approximate" />
        <StatCard icon={CreditCard} label="Total accounts" value={rows.length} />
        <StatCard icon={TrendingDown} label="Churn" value="—" hint="Placeholder" />
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display text-xl">Plan distribution</h2>
          <div className="mt-4 h-64">
            {pie.length === 0 ? (
              <div className="grid h-full place-items-center text-sm text-muted-foreground">No subscriptions yet.</div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pie} dataKey="value" nameKey="name" innerRadius={60} outerRadius={90} paddingAngle={2}>
                    {pie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip contentStyle={{ background: "hsl(var(--background))", border: "1px solid hsl(var(--border))", borderRadius: 12 }} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="glass rounded-3xl p-6">
          <h2 className="font-display text-xl">Conversion funnel</h2>
          <ul className="mt-4 space-y-3">
            {[
              { label: "Visited /premium", value: "—" },
              { label: "Started checkout", value: "—" },
              { label: "Converted to premium", value: premiumCount },
            ].map((s) => (
              <li key={s.label} className="flex items-center justify-between rounded-xl border border-border/60 px-4 py-3">
                <span className="text-sm">{s.label}</span>
                <span className="font-display text-lg">{s.value}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-muted-foreground">
            Wire to Stripe / Paddle webhooks for full revenue analytics.
          </p>
        </div>
      </section>
    </div>
  );
}
