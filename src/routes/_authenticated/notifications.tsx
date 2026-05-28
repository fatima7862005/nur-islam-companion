import { createFileRoute, Link } from "@tanstack/react-router";
import { Bell, Check, Sparkles, BookOpen, Moon, Flame, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useNotifications, useMarkRead, useMarkAllRead } from "@/lib/services/community";

export const Route = createFileRoute("/_authenticated/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Nūr" }] }),
  component: NotificationsPage,
});

const ICONS: Record<string, any> = {
  prayer: Moon, lesson: BookOpen, streak: Flame, community: Users, ai: Sparkles,
};

function NotificationsPage() {
  const { data, isLoading } = useNotifications();
  const markRead = useMarkRead();
  const markAll = useMarkAllRead();

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <header className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Notifications</p>
          <h1 className="font-display text-3xl">Your gentle reminders</h1>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="ghost" size="sm"><Link to="/settings">Preferences</Link></Button>
          <Button size="sm" variant="outline" onClick={() => markAll.mutate()}><Check className="h-4 w-4" /> Mark all read</Button>
        </div>
      </header>

      <div className="mt-6 space-y-2">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-2xl" />)
        ) : (data ?? []).length === 0 ? (
          <div className="glass grid place-items-center rounded-3xl p-12 text-center">
            <Bell className="h-10 w-10 text-muted-foreground" />
            <h3 className="mt-4 font-display text-xl">All quiet</h3>
            <p className="mt-1 text-sm text-muted-foreground">No notifications right now. Enjoy the calm.</p>
          </div>
        ) : (
          data!.map((n) => {
            const Icon = ICONS[n.kind] ?? Sparkles;
            const inner = (
              <div className={`glass flex items-start gap-3 rounded-2xl p-4 transition-colors ${n.read ? "opacity-60" : "ring-1 ring-primary/20"}`}>
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary">
                  <Icon className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{n.title}</p>
                  {n.body && <p className="mt-0.5 text-xs text-muted-foreground">{n.body}</p>}
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-muted-foreground">{new Date(n.created_at).toLocaleString()}</p>
                </div>
                {!n.read && (
                  <button onClick={(e) => { e.preventDefault(); markRead.mutate(n.id); }} className="grid h-7 w-7 place-items-center rounded-full hover:bg-accent">
                    <Check className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
            return n.link ? (
              <Link key={n.id} to={n.link as any} onClick={() => !n.read && markRead.mutate(n.id)}>{inner}</Link>
            ) : <div key={n.id}>{inner}</div>;
          })
        )}
      </div>
    </div>
  );
}
