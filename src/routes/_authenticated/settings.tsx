import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useNotificationPrefs, useUpdateNotificationPrefs } from "@/lib/services/community";
import { useProfile, useUpdateProfile } from "@/lib/services/api";
import { Moon, BookOpen, Flame, Users, Sparkles, Eye, EyeOff, UserCircle } from "lucide-react";

export const Route = createFileRoute("/_authenticated/settings")({
  head: () => ({ meta: [{ title: "Settings — Nūr" }] }),
  component: SettingsPage,
});

const PREFS = [
  { key: "prayer", icon: Moon, label: "Prayer reminders", desc: "Gentle nudges before each prayer time." },
  { key: "lesson", icon: BookOpen, label: "Lesson reminders", desc: "Continue where you left off." },
  { key: "streak", icon: Flame, label: "Streak protection", desc: "A whisper before your streak ends." },
  { key: "community", icon: Users, label: "Community activity", desc: "Replies, follows, and circle updates." },
  { key: "ai", icon: Sparkles, label: "AI Teacher follow-ups", desc: "Continuations of your conversations." },
];

const VISIBILITY = [
  { id: "public", label: "Public", icon: Eye, desc: "Your name and progress are visible." },
  { id: "anonymous", label: "Anonymous", icon: UserCircle, desc: "Shown as 'Anonymous learner' to others." },
  { id: "hidden", label: "Hidden", icon: EyeOff, desc: "Profile is fully private." },
];

function SettingsPage() {
  const { data: prefs } = useNotificationPrefs();
  const update = useUpdateNotificationPrefs();
  const { data: profile } = useProfile();
  const updateProfile = useUpdateProfile();

  const [local, setLocal] = useState<any>(null);
  useEffect(() => { if (prefs && !local) setLocal(prefs); }, [prefs, local]);

  if (!local) return <div className="p-8 text-muted-foreground">Loading…</div>;

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <header>
        <p className="text-xs uppercase tracking-[0.2em] text-gold">Settings</p>
        <h1 className="font-display text-3xl">Preferences</h1>
        <div className="mt-3 flex flex-wrap gap-2 text-xs">
          <Link to="/email-previews" className="rounded-full border border-border px-3 py-1 hover:bg-accent">Email previews →</Link>
          <Link to="/engagement" className="rounded-full border border-border px-3 py-1 hover:bg-accent">Engagement insights →</Link>
        </div>
      </header>

      <section className="mt-8">
        <h2 className="font-display text-xl">Notifications</h2>
        <div className="mt-4 space-y-2">
          {PREFS.map((p) => (
            <label key={p.key} className="glass flex cursor-pointer items-center gap-4 rounded-2xl p-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary">
                <p.icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{p.label}</p>
                <p className="text-xs text-muted-foreground">{p.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={!!local[p.key]}
                onChange={(e) => {
                  const next = { ...local, [p.key]: e.target.checked };
                  setLocal(next);
                  update.mutate({ [p.key]: e.target.checked });
                }}
                className="h-5 w-5 accent-primary"
              />
            </label>
          ))}
        </div>

        <h3 className="mt-6 font-display text-lg">Quiet hours</h3>
        <div className="mt-2 flex gap-3">
          <input
            type="time"
            value={local.quiet_start ?? ""}
            onChange={(e) => { const v = e.target.value; setLocal({ ...local, quiet_start: v }); update.mutate({ quiet_start: v || null }); }}
            className="rounded-xl border border-border bg-background/50 px-3 py-2 text-sm"
          />
          <span className="self-center text-sm text-muted-foreground">to</span>
          <input
            type="time"
            value={local.quiet_end ?? ""}
            onChange={(e) => { const v = e.target.value; setLocal({ ...local, quiet_end: v }); update.mutate({ quiet_end: v || null }); }}
            className="rounded-xl border border-border bg-background/50 px-3 py-2 text-sm"
          />
        </div>
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl">Profile visibility</h2>
        <div className="mt-4 space-y-2">
          {VISIBILITY.map((v) => {
            const active = (profile?.community_visibility ?? "public") === v.id;
            return (
              <button
                key={v.id}
                onClick={() => updateProfile.mutate({ community_visibility: v.id as any })}
                className={`glass flex w-full items-center gap-4 rounded-2xl p-4 text-left transition-colors ${active ? "ring-1 ring-primary/40" : ""}`}
              >
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/60">
                  <v.icon className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{v.label}</p>
                  <p className="text-xs text-muted-foreground">{v.desc}</p>
                </div>
                {active && <span className="text-xs text-primary">Current</span>}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
