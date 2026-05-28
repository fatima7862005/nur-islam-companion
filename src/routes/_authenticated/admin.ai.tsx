import { createFileRoute } from "@tanstack/react-router";
import { Sparkles, ShieldCheck, Wand2, Eye, ToggleRight } from "lucide-react";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";

export const Route = createFileRoute("/_authenticated/admin/ai")({
  component: AdminAI,
});

const PROMPTS = [
  "Explain Surah Al-Fātiḥah verse by verse.",
  "Give me 3 practices to improve khushūʿ in Salah.",
  "Share a beginner-friendly morning dhikr routine.",
  "Help me reflect on a difficulty I'm going through.",
];

const TOGGLES = [
  { label: "Educational disclaimer", desc: "Append a calm reminder that responses are not fatwa.", on: true },
  { label: "Source references", desc: "Append Qur'an / ḥadīth references when available.", on: true },
  { label: "Safe-mode filter", desc: "Block content outside Nūr's scope.", on: true },
  { label: "Voice input", desc: "Allow microphone capture in the chat composer.", on: true },
];

function AdminAI() {
  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="AI Teacher" title="Model & safety" subtitle="Steward how Nūr speaks." />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard icon={Sparkles} label="Conversations (24h)" value="—" hint="Wire to AI logs" />
        <StatCard icon={Wand2} label="Avg. tokens / msg" value="—" />
        <StatCard icon={ShieldCheck} label="Safety blocks" value="—" hint="Filtered prompts" />
      </div>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display text-xl">Suggested prompts</h2>
          <p className="mt-1 text-sm text-muted-foreground">Shown to users in the AI Teacher composer.</p>
          <ul className="mt-4 space-y-2">
            {PROMPTS.map((p) => (
              <li key={p} className="flex items-center justify-between gap-3 rounded-xl border border-border/60 px-3 py-2 text-sm">
                <span className="truncate">{p}</span>
                <button className="text-xs text-muted-foreground hover:text-foreground">Edit</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass rounded-3xl p-6">
          <h2 className="font-display text-xl">Safety & features</h2>
          <ul className="mt-4 space-y-2">
            {TOGGLES.map((t) => (
              <li key={t.label} className="flex items-start gap-3 rounded-xl border border-border/60 p-3">
                <div className={`mt-0.5 grid h-8 w-8 place-items-center rounded-lg ${t.on ? "bg-gradient-primary text-primary-foreground" : "bg-accent text-muted-foreground"}`}>
                  <ToggleRight className="h-4 w-4" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{t.label}</p>
                  <p className="text-xs text-muted-foreground">{t.desc}</p>
                </div>
                <span className="text-[11px] uppercase tracking-wider text-primary">{t.on ? "On" : "Off"}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="glass flex items-center gap-3 rounded-2xl p-4 text-sm text-muted-foreground">
        <Eye className="h-4 w-4" />
        Response monitoring & moderation hooks are scaffolded — connect to your AI Gateway logs when ready.
      </div>
    </div>
  );
}
