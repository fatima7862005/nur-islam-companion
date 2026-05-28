import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Bell, Mail, Megaphone } from "lucide-react";
import { AdminPageHeader, StatCard } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/admin/notifications")({
  component: AdminNotifications,
});

function AdminNotifications() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [audience, setAudience] = useState<"all" | "premium" | "active">("all");

  return (
    <div className="space-y-8">
      <AdminPageHeader eyebrow="Outreach" title="Notification campaigns" subtitle="Calm, intentional, and on-brand." />

      <div className="grid gap-3 sm:grid-cols-3">
        <StatCard icon={Bell} label="Sent (30d)" value="—" />
        <StatCard icon={Mail} label="Open rate" value="—" />
        <StatCard icon={Megaphone} label="Active campaigns" value="—" />
      </div>

      <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="glass rounded-3xl p-6">
          <h2 className="font-display text-xl">New announcement</h2>
          <div className="mt-4 space-y-3">
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Audience</label>
              <div className="mt-2 flex gap-2">
                {(["all", "premium", "active"] as const).map((a) => (
                  <button
                    key={a}
                    onClick={() => setAudience(a)}
                    className={`rounded-full px-3 py-1 text-xs capitalize ${audience === a ? "bg-gradient-primary text-primary-foreground" : "border border-border text-muted-foreground hover:bg-accent"}`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Title</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="A small reminder…"
                className="mt-2 w-full rounded-xl border border-border bg-background/50 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-muted-foreground">Body</label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write with warmth and brevity…"
                rows={5}
                className="mt-2 w-full rounded-xl border border-border bg-background/50 px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
            <div className="flex gap-2">
              <Button
                className="bg-gradient-primary"
                onClick={() => {
                  if (!title) return toast.error("A title helps it land softly.");
                  toast.success("Queued — delivery wires to your provider.");
                  setTitle(""); setBody("");
                }}
              >
                <Send className="h-4 w-4" /> Send
              </Button>
              <Button variant="ghost" onClick={() => { setTitle(""); setBody(""); }}>Clear</Button>
            </div>
          </div>
        </div>

        <aside className="space-y-3">
          {[
            { icon: Bell, label: "In-app", desc: "Live notification feed" },
            { icon: Mail, label: "Email", desc: "Calm transactional tone" },
            { icon: Megaphone, label: "Push", desc: "Mobile companion app" },
          ].map((c) => (
            <div key={c.label} className="glass flex items-center gap-3 rounded-2xl p-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary">
                <c.icon className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-medium">{c.label}</p>
                <p className="text-xs text-muted-foreground">{c.desc}</p>
              </div>
            </div>
          ))}
        </aside>
      </section>
    </div>
  );
}
