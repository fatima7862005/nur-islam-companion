import { createFileRoute } from "@tanstack/react-router";
import { Server, Database, Shield, FileText, Archive, AlertCircle, CheckCircle2 } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/_authenticated/admin/infrastructure")({
  component: AdminInfrastructure,
});

const SYSTEMS = [
  { icon: Database, label: "Database", status: "operational", desc: "Supabase Postgres — RLS enabled" },
  { icon: Shield, label: "Auth", status: "operational", desc: "Email + OAuth (Google) ready" },
  { icon: Server, label: "Server functions", status: "operational", desc: "TanStack Start — edge runtime" },
  { icon: FileText, label: "Logging", status: "placeholder", desc: "Connect Sentry / Logflare" },
  { icon: Archive, label: "Backups", status: "placeholder", desc: "Daily snapshots via provider" },
];

function AdminInfrastructure() {
  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Production" title="Infrastructure" subtitle="A calm overview of the platform's foundations." />

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SYSTEMS.map((s) => {
          const ok = s.status === "operational";
          const Status = ok ? CheckCircle2 : AlertCircle;
          return (
            <div key={s.label} className="glass rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5 text-primary" />
                <Status className={`h-4 w-4 ${ok ? "text-primary" : "text-gold"}`} />
              </div>
              <p className="mt-3 font-display text-base">{s.label}</p>
              <p className="text-xs text-muted-foreground">{s.desc}</p>
              <span className={`mt-3 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium ${ok ? "bg-primary/15 text-primary" : "bg-gold/15 text-gold"}`}>
                {s.status}
              </span>
            </div>
          );
        })}
      </section>

      <section className="glass rounded-3xl p-6">
        <h2 className="font-display text-xl">Access control</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Admin routes are gated by the <code className="rounded bg-accent px-1.5 py-0.5 text-xs">admin</code> role
          stored in <code className="rounded bg-accent px-1.5 py-0.5 text-xs">user_roles</code>. The pathless layout
          <code className="ml-1 rounded bg-accent px-1.5 py-0.5 text-xs">_authenticated/admin</code> redirects
          non-admins to the dashboard before any child route renders.
        </p>
        <ul className="mt-4 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
          <li className="rounded-lg border border-border/60 p-3">• RLS active on every user-scoped table</li>
          <li className="rounded-lg border border-border/60 p-3">• Service-role key isolated to server functions</li>
          <li className="rounded-lg border border-border/60 p-3">• Role helpers via <code>has_role()</code> security-definer</li>
          <li className="rounded-lg border border-border/60 p-3">• Frontend role check + server-side policy backstop</li>
        </ul>
      </section>

      <section className="glass rounded-3xl p-6">
        <h2 className="font-display text-xl">Environment</h2>
        <ul className="mt-4 space-y-2 text-sm">
          {[
            ["SUPABASE_URL", "configured"],
            ["SUPABASE_PUBLISHABLE_KEY", "configured"],
            ["SUPABASE_SERVICE_ROLE_KEY", "configured (server)"],
            ["LOVABLE_API_KEY", "for AI Gateway"],
            ["RESEND_API_KEY", "placeholder — email delivery"],
            ["STRIPE_SECRET_KEY", "placeholder — payments"],
          ].map(([k, v]) => (
            <li key={k} className="flex items-center justify-between rounded-xl border border-border/60 px-4 py-2">
              <code className="text-xs">{k}</code>
              <span className="text-xs text-muted-foreground">{v}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
