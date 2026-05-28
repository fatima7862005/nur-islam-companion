import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Flame, Star } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { useUsersList } from "@/lib/services/admin";
import { Skeleton } from "@/components/ui/skeleton";

export const Route = createFileRoute("/_authenticated/admin/users")({
  component: AdminUsers,
});

function AdminUsers() {
  const [search, setSearch] = useState("");
  const { data, isLoading } = useUsersList(search);

  return (
    <div className="space-y-6">
      <AdminPageHeader eyebrow="Members" title="User management" subtitle="Search, inspect, and steward your community." />

      <div className="glass flex items-center gap-2 rounded-2xl px-4 py-2">
        <Search className="h-4 w-4 text-muted-foreground" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email…"
          className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>

      <div className="glass overflow-hidden rounded-3xl">
        <div className="grid grid-cols-12 gap-4 border-b border-border/60 px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground">
          <div className="col-span-4">Member</div>
          <div className="col-span-2">Level</div>
          <div className="col-span-2">XP</div>
          <div className="col-span-2">Streak</div>
          <div className="col-span-2">Last active</div>
        </div>
        {isLoading ? (
          <div className="space-y-2 p-3">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-12 rounded-xl" />)}
          </div>
        ) : (data ?? []).length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">No users match that search.</div>
        ) : (
          (data ?? []).map((u) => (
            <div key={u.id} className="grid grid-cols-12 items-center gap-4 border-b border-border/40 px-5 py-3 last:border-0 hover:bg-accent/30">
              <div className="col-span-4 flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-primary text-sm font-semibold text-primary-foreground">
                  {(u.full_name ?? u.email ?? "?")[0]?.toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{u.full_name ?? "Unnamed"}</p>
                  <p className="truncate text-xs text-muted-foreground">{u.email ?? "—"}</p>
                </div>
              </div>
              <div className="col-span-2 text-sm">Lvl {u.current_level ?? 1}</div>
              <div className="col-span-2 flex items-center gap-1 text-sm"><Star className="h-3 w-3 text-gold" /> {u.xp_points ?? 0}</div>
              <div className="col-span-2 flex items-center gap-1 text-sm"><Flame className="h-3 w-3 text-gold" /> {u.streak_count ?? 0}</div>
              <div className="col-span-2 text-xs text-muted-foreground">{u.last_active_date ?? "—"}</div>
            </div>
          ))
        )}
      </div>
      <p className="text-xs text-muted-foreground">
        Suspend / role assignment is gated behind server-side admin policies — wire to your moderation function when ready.
      </p>
    </div>
  );
}
