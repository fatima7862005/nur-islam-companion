import { createFileRoute } from "@tanstack/react-router";
import { Shield, Flag, UserX } from "lucide-react";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";
import { useReportedContent } from "@/lib/services/admin";

export const Route = createFileRoute("/_authenticated/admin/moderation")({
  component: AdminModeration,
});

function AdminModeration() {
  const { data: reports } = useReportedContent();
  const list = reports ?? [];

  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Safety" title="Community moderation" subtitle="Calm, fair, and consistent." />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard icon={Flag} label="Open reports" value={list.length} />
        <StatCard icon={Shield} label="Resolved (7d)" value="—" />
        <StatCard icon={UserX} label="Blocks (platform)" value="—" />
      </div>

      <section className="glass overflow-hidden rounded-3xl">
        <div className="border-b border-border/60 px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground">
          Moderation queue
        </div>
        {list.length === 0 ? (
          <div className="grid place-items-center p-12 text-center">
            <Shield className="h-10 w-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl">All clear</h3>
            <p className="mt-1 text-sm text-muted-foreground">No content has been reported. Peace, by design.</p>
          </div>
        ) : (
          list.map((r: any, i: number) => (
            <div key={i} className="grid grid-cols-12 items-center gap-3 border-b border-border/40 px-5 py-3 last:border-0 hover:bg-accent/30">
              <div className="col-span-1"><Flag className="h-4 w-4 text-gold" /></div>
              <div className="col-span-5">
                <p className="text-sm font-medium">{r.reason ?? "Report"}</p>
                {r.detail && <p className="line-clamp-1 text-xs text-muted-foreground">{r.detail}</p>}
              </div>
              <div className="col-span-3 text-xs text-muted-foreground">
                {r.postId ? `Post ${r.postId.slice(0, 8)}` : r.commentId ? `Comment ${r.commentId.slice(0, 8)}` : "—"}
              </div>
              <div className="col-span-3 flex justify-end gap-2 text-xs">
                <button className="rounded-full border border-border px-3 py-1 hover:bg-accent">Dismiss</button>
                <button className="rounded-full bg-destructive/15 px-3 py-1 text-destructive hover:bg-destructive/25">Remove</button>
              </div>
            </div>
          ))
        )}
      </section>

      <p className="text-xs text-muted-foreground">
        Reports are currently stored locally. When the moderation schema ships, this queue auto-syncs to Supabase.
      </p>
    </div>
  );
}
