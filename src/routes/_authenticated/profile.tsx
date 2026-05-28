import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/profile")({
  head: () => ({ meta: [{ title: "Profile — Nūr" }] }),
  component: ProfilePage,
});

function ProfilePage() {
  const { profile, user, signOut } = useAuth();
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="font-display text-5xl">Your profile</h1>
      <div className="glass mt-8 rounded-3xl p-8 space-y-3 text-sm">
        <Row k="Name" v={profile?.full_name ?? "—"} />
        <Row k="Email" v={user?.email ?? "—"} />
        <Row k="Level" v={`${profile?.current_level ?? 1}`} />
        <Row k="XP" v={`${profile?.xp_points ?? 0}`} />
        <Row k="Subscription" v={profile?.subscription_type ?? "free"} />
      </div>
      <Button variant="outline" className="mt-6" onClick={() => signOut()}>Sign out</Button>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between border-b border-border/40 py-2 last:border-0">
      <span className="text-muted-foreground">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

