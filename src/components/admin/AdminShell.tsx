import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Users, BookOpen, Sparkles, Shield, Trophy,
  Bell, CreditCard, BarChart3, Server, ChevronLeft,
} from "lucide-react";

const ITEMS: ReadonlyArray<{ to: any; label: string; icon: any; exact?: boolean }> = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/content", label: "Content", icon: BookOpen },
  { to: "/admin/ai", label: "AI Teacher", icon: Sparkles },
  { to: "/admin/moderation", label: "Moderation", icon: Shield },
  { to: "/admin/challenges", label: "Challenges", icon: Trophy },
  { to: "/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/admin/revenue", label: "Revenue", icon: CreditCard },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/admin/infrastructure", label: "Infrastructure", icon: Server },
];

export function AdminSidebar() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <aside className="sticky top-0 hidden h-screen w-60 shrink-0 border-r border-border/60 bg-background/40 backdrop-blur lg:block">
      <div className="flex h-14 items-center gap-2 border-b border-border/60 px-4">
        <Link to="/dashboard" className="grid h-8 w-8 place-items-center rounded-lg hover:bg-accent">
          <ChevronLeft className="h-4 w-4" />
        </Link>
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gold">Nūr</p>
          <p className="font-display text-sm leading-tight">Admin Console</p>
        </div>
      </div>
      <nav className="space-y-0.5 p-3">
        {ITEMS.map((it) => {
          const active = it.exact ? path === it.to : path.startsWith(it.to);
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors ${
                active
                  ? "bg-gradient-primary text-primary-foreground shadow-glow"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <it.icon className="h-4 w-4" />
              {it.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

export function AdminMobileNav() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="-mx-4 mb-4 flex gap-1 overflow-x-auto border-b border-border/60 px-4 pb-2 lg:hidden">
      {ITEMS.map((it) => {
        const active = it.exact ? path === it.to : path.startsWith(it.to);
        return (
          <Link
            key={it.to}
            to={it.to}
            className={`shrink-0 rounded-full px-3 py-1.5 text-xs transition-colors ${
              active ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent"
            }`}
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}

export function AdminPageHeader({ eyebrow, title, subtitle, action }: {
  eyebrow: string; title: string; subtitle?: string; action?: React.ReactNode;
}) {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-[11px] uppercase tracking-[0.22em] text-gold">{eyebrow}</p>
        <h1 className="mt-1 font-display text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </header>
  );
}

export function StatCard({ icon: Icon, label, value, hint, accent = "from-primary/20 to-primary/5" }: {
  icon: any; label: string; value: string | number; hint?: string; accent?: string;
}) {
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-5">
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${accent} opacity-60`} />
      <div className="flex items-center justify-between">
        <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <p className="mt-3 font-display text-3xl">{value}</p>
      {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
