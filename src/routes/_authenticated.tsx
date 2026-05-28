import { createFileRoute, Outlet, Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

import { useAuth } from "@/hooks/useAuth";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Home, BookOpen, Sparkles, Moon, Users, User, LogOut, Shield, BookMarked, Trophy, Flame, BarChart3, Heart, Calendar, MessagesSquare, Settings, Crown } from "lucide-react";
import { NotificationBell } from "@/components/notifications/NotificationBell";

export const Route = createFileRoute("/_authenticated")({
  component: AuthenticatedLayout,
});

const NAV = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/quran", label: "Qur'an", icon: BookMarked },
  { to: "/ai-teacher", label: "AI Teacher", icon: Sparkles },
  { to: "/prayer", label: "Prayer", icon: Moon },
  { to: "/dhikr", label: "Dhikr", icon: Flame },
  { to: "/duas", label: "Duʿās", icon: Heart },
  { to: "/calendar", label: "Calendar", icon: Calendar },
  { to: "/community", label: "Community", icon: MessagesSquare },
  { to: "/circles", label: "Circles", icon: Users },
  { to: "/challenges", label: "Challenges", icon: Flame },
  { to: "/achievements", label: "Achievements", icon: Trophy },
  { to: "/leaderboard", label: "Leaderboard", icon: Users },
  { to: "/progress", label: "Progress", icon: BarChart3 },
  { to: "/premium", label: "Premium", icon: Crown },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function AuthenticatedLayout() {
  const { loading, isAuthenticated, signOut, profile, hasRole } = useAuth();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const isOnboarding = pathname === "/onboarding";

  useEffect(() => {
    if (loading) return;
    if (!isAuthenticated) {
      navigate({ to: "/login", search: { redirect: pathname } });
      return;
    }
    if (profile && !profile.onboarding_completed && !isOnboarding) {
      navigate({ to: "/onboarding" });
    }
  }, [loading, isAuthenticated, profile, isOnboarding, pathname, navigate]);

  const needsOnboarding = !!profile && !profile.onboarding_completed && !isOnboarding;

  if (loading || !isAuthenticated || needsOnboarding) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <div className="text-muted-foreground">Loading…</div>
      </div>
    );
  }

  // Onboarding is fullscreen — no sidebar chrome
  if (isOnboarding) {
    return <Outlet />;
  }

  return (
    <div className="min-h-screen bg-background">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-card/40 backdrop-blur-xl lg:flex">
        <div className="p-6"><Logo /></div>
        <nav className="flex-1 space-y-1 px-3">
          {NAV.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active ? "bg-gradient-primary text-primary-foreground shadow-glow" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
          {hasRole("admin") && (
            <Link
              to="/admin"
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                pathname === "/admin" ? "bg-gold/15 text-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <Shield className="h-4 w-4 text-gold" />
              Admin
            </Link>
          )}
        </nav>
        <div className="border-t border-border p-4">
          <div className="mb-3 flex items-center justify-between gap-2 px-2 text-xs">
            <div className="min-w-0">
              <p className="font-medium text-foreground truncate">{profile?.full_name ?? "Friend"}</p>
              <p className="text-muted-foreground truncate">{profile?.xp_points ?? 0} XP · Lv {profile?.current_level ?? 1}</p>
            </div>
            <NotificationBell />
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" /> Sign out
          </Button>
        </div>
      </aside>

      {/* Mobile top bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/60 px-4 py-3 backdrop-blur-xl lg:hidden">
        <Logo />
        <div className="flex items-center gap-1">
          <NotificationBell />
          <Button variant="ghost" size="icon" aria-label="Sign out" onClick={() => signOut()}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="pb-24 lg:pb-0 lg:pl-64">
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <nav
        aria-label="Primary"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/80 backdrop-blur-xl lg:hidden"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-5">
          {NAV.filter((i) => ["/dashboard", "/learn", "/ai-teacher", "/quran", "/profile"].includes(i.to)).map((item) => {
            const active = pathname === item.to;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={`flex flex-col items-center gap-1 px-2 py-2.5 text-[10px] font-medium transition-colors ${
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
