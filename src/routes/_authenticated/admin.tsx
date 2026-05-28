import { createFileRoute, redirect } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({ meta: [{ title: "Admin — Nūr" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { hasRole, loading } = useAuth();
  if (loading) return null;
  if (!hasRole("admin")) throw redirect({ to: "/dashboard" });
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="text-sm uppercase tracking-[0.2em] text-gold">Admin</p>
      <h1 className="mt-2 font-display text-5xl">Stewardship</h1>
      <p className="mt-3 text-muted-foreground">Manage learning paths, lessons, and community.</p>
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {["Learning paths", "Lessons", "Community", "Members", "Achievements", "Subscriptions"].map((t) => (
          <div key={t} className="glass rounded-2xl p-6">
            <h3 className="font-display text-xl">{t}</h3>
            <p className="mt-2 text-sm text-muted-foreground">Coming soon</p>
          </div>
        ))}
      </div>
    </div>
  );
}
