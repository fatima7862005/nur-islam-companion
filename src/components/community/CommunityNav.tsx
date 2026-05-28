import { Link, useRouterState } from "@tanstack/react-router";
import { MessagesSquare, Users, TrendingUp, Bookmark, Activity, Shield } from "lucide-react";

const TABS = [
  { to: "/community", label: "Feed", icon: MessagesSquare },
  { to: "/circles", label: "Circles", icon: Users },
  { to: "/community/trending", label: "Trending", icon: TrendingUp },
  { to: "/community/saved", label: "Saved", icon: Bookmark },
  { to: "/community/activity", label: "Activity", icon: Activity },
  { to: "/community/guidelines", label: "Guidelines", icon: Shield },
] as const;

export function CommunityNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav className="-mx-2 mb-6 flex gap-1 overflow-x-auto px-2 pb-1">
      {TABS.map((t) => {
        const active = pathname === t.to || (t.to !== "/community" && pathname.startsWith(t.to));
        const isFeed = t.to === "/community" && (pathname === "/community" || pathname === "/community/");
        const on = active || isFeed;
        const Icon = t.icon;
        return (
          <Link
            key={t.to}
            to={t.to}
            className={`group inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm transition-all ${
              on
                ? "bg-gradient-primary text-primary-foreground shadow-glow"
                : "bg-accent/40 text-muted-foreground hover:bg-accent/70 hover:text-foreground"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
