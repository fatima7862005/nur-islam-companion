import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";

type LoginSearch = { redirect?: string };

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — Nūr" }] }),
  validateSearch: (search: Record<string, unknown>): LoginSearch => {
    const r = typeof search.redirect === "string" ? search.redirect : undefined;
    // Avoid bouncing back to auth pages
    const safe = r && !r.startsWith("/login") && !r.startsWith("/signup") ? r : undefined;
    return { redirect: safe };
  },
  component: LoginPage,
});

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.4 29.3 35.5 24 35.5c-6.4 0-11.5-5.1-11.5-11.5S17.6 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.5 29.1 4.5 24 4.5 13.2 4.5 4.5 13.2 4.5 24S13.2 43.5 24 43.5 43.5 34.8 43.5 24c0-1.2-.1-2.3-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 16 19 12.5 24 12.5c2.9 0 5.6 1.1 7.6 2.9l5.7-5.7C33.7 6.5 29.1 4.5 24 4.5c-7.6 0-14.1 4.3-17.7 10.2z" />
      <path fill="#4CAF50" d="M24 43.5c5 0 9.6-1.9 13.1-5l-6-5.1c-2 1.4-4.4 2.2-7.1 2.2-5.3 0-9.7-3.1-11.3-7.5l-6.5 5C9.7 39 16.3 43.5 24 43.5z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4.2 5.4l6 5.1C40.8 35.8 43.5 30.4 43.5 24c0-1.2-.1-2.3-.4-3.5z" />
    </svg>
  );
}

function LoginPage() {
  const { signInWithEmail, signInWithGoogle, isAuthenticated, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const { redirect } = Route.useSearch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // Auto-redirect when authenticated (handles OAuth popup success + already-signed-in)
  useEffect(() => {
    if (!authLoading && isAuthenticated) {
      navigate({ to: redirect ?? "/dashboard", replace: true });
    }
  }, [authLoading, isAuthenticated, redirect, navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await signInWithEmail(email, password);
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome back");
    navigate({ to: redirect ?? "/dashboard", replace: true });
  }

  async function onGoogle() {
    setGoogleLoading(true);
    try {
      const { error } = await signInWithGoogle();
      if (error) {
        toast.error(error.message || "Google sign-in failed");
        setGoogleLoading(false);
        return;
      }
      // Success: the auth listener fires; the effect above navigates.
      // Keep button disabled briefly; if no navigation happens, release.
      setTimeout(() => setGoogleLoading(false), 1500);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Google sign-in failed");
      setGoogleLoading(false);
    }
  }

  const busy = loading || googleLoading;

  return (
    <div className="bg-hero relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-6 py-12">
        <div className="flex justify-center"><Logo /></div>
        <div className="glass-strong mt-12 rounded-3xl p-8 shadow-soft animate-fade-up">
          <h1 className="text-center font-display text-3xl">Welcome back</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">Continue your journey, gently.</p>

          <Button variant="outline" className="mt-8 w-full gap-2" onClick={onGoogle} disabled={busy}>
            {googleLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
            {googleLoading ? "Connecting…" : "Continue with Google"}
          </Button>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded-xl bg-background/60" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link to="/forgot-password" className="text-xs text-muted-foreground hover:text-primary">Forgot?</Link>
              </div>
              <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 rounded-xl bg-background/60" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={busy}>
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to Nūr?{" "}
            <Link to="/signup" className="font-medium text-primary hover:underline">Begin your journey</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
