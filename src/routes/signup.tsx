import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Begin — Nūr" }] }),
  component: SignupPage,
});

function SignupPage() {
  const { signUpWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const { error } = await signUpWithEmail(email, password, fullName);
    setLoading(false);
    if (error) return toast.error(error.message);
    toast.success("Welcome to Nūr");
    navigate({ to: "/dashboard" });
  }

  async function onGoogle() {
    setLoading(true);
    const { error } = await signInWithGoogle();
    if (error) { setLoading(false); toast.error(error.message); }
  }

  return (
    <div className="bg-hero relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-gold/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="relative mx-auto flex min-h-screen max-w-md flex-col px-6 py-12">
        <div className="flex justify-center"><Logo /></div>
        <div className="glass-strong mt-12 rounded-3xl p-8 shadow-soft animate-fade-up">
          <h1 className="text-center font-display text-3xl">Begin your journey</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">Seven days free. No card. No pressure.</p>

          <Button variant="outline" className="mt-8 w-full" onClick={onGoogle} disabled={loading}>
            Continue with Google
          </Button>
          <div className="my-6 flex items-center gap-3 text-xs text-muted-foreground">
            <div className="h-px flex-1 bg-border" /> or <div className="h-px flex-1 bg-border" />
          </div>

          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" required value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-11 rounded-xl bg-background/60" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="h-11 rounded-xl bg-background/60" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} className="h-11 rounded-xl bg-background/60" />
            </div>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={loading}>
              {loading ? "Creating…" : "Create account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already with us?{" "}
            <Link to="/login" className="font-medium text-primary hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
