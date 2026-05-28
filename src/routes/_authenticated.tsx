import { createFileRoute, Outlet, Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ComponentType } from "react";

import { useAuth } from "@/hooks/useAuth";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import {
  Home, BookOpen, Sparkles, Moon, Users, User, LogOut, Shield,
  BookMarked, Trophy, Flame, BarChart3, Heart, Calendar, MessagesSquare,
  Settings, Crown, Menu, MoreHorizontal,
} from "lucide-react";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { levelForXp } from "@/lib/gamification/levels";
import { AudioPlayerProvider } from "@/lib/audio/player";
import { LanguageProvider } from "@/lib/i18n/language";
import { MiniPlayer } from "@/components/audio/MiniPlayer";

export const Route = createFileRoute("/_authenticated")({
  component: AuthenticatedLayout,
});

type NavItem = { to: string; label: string; icon: ComponentType<{ className?: string }> };

const NAV_GROUPS: { label: string; items: NavItem[] }[] = [
  {
    label: "Practice",
    items: [
      { to: "/dashboard", label: "Home", icon: Home },
      { to: "/learn", label: "Learn", icon: BookOpen },
      { to: "/quran", label: "Qur'an", icon: BookMarked },
      { to: "/ai-teacher", label: "AI Teacher", icon: Sparkles },
      { to: "/prayer", label: "Prayer", icon: Moon },
      { to: "/dhikr", label: "Dhikr", icon: Flame },
      { to: "/duas", label: "Duʿās", icon: Heart },
      { to: "/calendar", label: "Calendar", icon: Calendar },
    ],
  },
  {
    label: "Community",
    items: [
      { to: "/community", label: "Feed", icon: MessagesSquare },
      { to: "/circles", label: "Circles", icon: Users },
      { to: "/challenges", label: "Challenges", icon: Flame },
      { to: "/leaderboard", label: "Leaderboard", icon: Trophy },
    ],
  },
  {
    label: "You",
    items: [
      { to: "/progress", label: "Progress", icon: BarChart3 },
      { to: "/achievements", label: "Achievements", icon: Trophy },
      { to: "/bookmarks", label: "Bookmarks", icon: BookMarked },
      { to: "/premium", label: "Premium", icon: Crown },
      { to: "/profile", label: "Profile", icon: User },
      { to: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

const BOTTOM_NAV: NavItem[] = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/learn", label: "Learn", icon: BookOpen },
  { to: "/ai-teacher", label: "AI", icon: Sparkles },
  { to: "/quran", label: "Qur'an", icon: BookMarked },
];

function isPathActive(pathname: string, to: string): boolean {
  if (to === "/dashboard") return pathname === "/dashboard";
  return pathname === to || pathname.startsWith(to + "/");
}

function AuthenticatedLayout() {
  const { loading, isAuthenticated, signOut, profile, hasRole } = useAuth();
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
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

  // Close mobile drawer on route change
  useEffect(() => { setMobileNavOpen(false); }, [pathname]);

  const needsOnboarding = !!profile && !profile.onboarding_completed && !isOnboarding;

  if (loading || !isAuthenticated || needsOnboarding) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <div className="text-muted-foreground">Loading…</div>
      </div>
    );
  }

  if (isOnboarding) {
    return <Outlet />;
  }

  const xp = profile?.xp_points ?? 0;
  const lvl = levelForXp(xp);
  const xpThisLevel = xp - lvl.minXp;
  const xpToNext = Math.max(1, lvl.nextXp - lvl.minXp);
  const xpPct = Math.min(100, (xpThisLevel / xpToNext) * 100);

  const sidebarBody = (
    <>
      <div className="px-6 py-5"><Logo /></div>
      <ScrollArea className="flex-1 px-3">
        <nav className="space-y-6 pb-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground/70">
                {group.label}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = isPathActive(pathname, item.to);
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all ${
                          active
                            ? "bg-gradient-primary text-primary-foreground shadow-glow"
                            : "text-muted-foreground hover:bg-accent hover:text-foreground"
                        }`}
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          {hasRole("admin") && (
            <div>
              <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold/80">Admin</p>
              <Link
                to="/admin"
                className={`flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  isPathActive(pathname, "/admin")
                    ? "bg-gold/15 text-foreground ring-1 ring-gold/30"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Shield className="h-4 w-4 text-gold" />
                Admin
              </Link>
            </div>
          )}
        </nav>
      </ScrollArea>
      <div className="border-t border-border p-4">
        <div className="mb-3 rounded-2xl bg-accent/40 p-3">
          <div className="flex items-center gap-3">
            <Link
              to="/profile"
              className="flex min-w-0 flex-1 items-center gap-3 rounded-xl transition-colors hover:opacity-90"
            >
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-glow">
                {(profile?.full_name ?? "F")[0]?.toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{profile?.full_name ?? "Friend"}</p>
                <p className="truncate text-[11px] text-muted-foreground">
                  Lv {lvl.level} · {xp} XP · {profile?.streak_count ?? 0}🔥
                </p>
              </div>
            </Link>
            <NotificationBell />
          </div>
          <div className="mt-3">
            <Progress value={xpPct} className="h-1" />
          </div>
        </div>
        <Button variant="ghost" size="sm" className="w-full justify-start" onClick={() => signOut()}>
          <LogOut className="h-4 w-4" /> Sign out
        </Button>
      </div>
    </>
  );

  return (
    <LanguageProvider>
      <AudioPlayerProvider>
        <div className="min-h-screen bg-background">
          {/* Desktop sidebar */}
          <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-border bg-card/40 backdrop-blur-xl lg:flex">
            {sidebarBody}
          </aside>

          {/* Mobile top bar */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border bg-card/70 px-4 py-3 backdrop-blur-xl lg:hidden">
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" aria-label="Open navigation">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex w-72 flex-col p-0">
                <SheetTitle className="sr-only">Navigation</SheetTitle>
                {sidebarBody}
              </SheetContent>
            </Sheet>
            <Logo />
            <NotificationBell />
          </header>

          <main className="pb-24 lg:pb-0 lg:pl-64">
            <Outlet />
          </main>

          {/* Mobile bottom nav */}
          <nav
            aria-label="Primary"
            className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/85 backdrop-blur-xl lg:hidden"
            style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
          >
            <ul className="grid grid-cols-5">
              {BOTTOM_NAV.map((item) => {
                const active = isPathActive(pathname, item.to);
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
              <li>
                <button
                  onClick={() => setMobileNavOpen(true)}
                  className="flex w-full flex-col items-center gap-1 px-2 py-2.5 text-[10px] font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <MoreHorizontal className="h-5 w-5" />
                  More
                </button>
              </li>
            </ul>
          </nav>
          <MiniPlayer />
        </div>
      </AudioPlayerProvider>
    </LanguageProvider>
  );
}
