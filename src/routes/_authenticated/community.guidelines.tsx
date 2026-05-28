import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Shield, Heart, BookOpen, Flag, ShieldOff, Sparkles } from "lucide-react";
import { CommunityNav } from "@/components/community/CommunityNav";
import { useBlockedUsers, useToggleBlock } from "@/lib/services/community";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/community/guidelines")({
  head: () => ({ meta: [{ title: "Guidelines — Nūr" }] }),
  component: GuidelinesPage,
});

const PRINCIPLES = [
  {
    icon: Heart,
    title: "Speak with iḥsān",
    body: "Choose words that build, comfort, and remind. If it would hurt your own heart to read, leave it unwritten.",
  },
  {
    icon: BookOpen,
    title: "Knowledge over opinion",
    body: "Share what you know with humility. If unsure, say so. Cite scholars and sources where you can.",
  },
  {
    icon: Sparkles,
    title: "Celebrate quietly",
    body: "Milestones are beautiful — share them gently to inspire, not to compete. Every journey moves at its own pace.",
  },
  {
    icon: Shield,
    title: "Protect privacy",
    body: "Never expose another's struggles, doubts, or duʿā requests outside this circle. What is shared here, stays here.",
  },
];

function GuidelinesPage() {
  const { data: blocked } = useBlockedUsers();
  const toggleBlock = useToggleBlock();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <motion.header initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <p className="text-xs uppercase tracking-[0.2em] text-gold">A safe garden</p>
        <h1 className="font-display text-3xl">Community guidelines</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Four gentle principles. They are the soil our garden grows in.
        </p>
      </motion.header>

      <div className="mt-6"><CommunityNav /></div>

      <div className="grid gap-4 sm:grid-cols-2">
        {PRINCIPLES.map((p, i) => {
          const Icon = p.icon;
          return (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-3xl p-6"
            >
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-3 font-display text-lg">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{p.body}</p>
            </motion.div>
          );
        })}
      </div>

      <section className="mt-10 glass rounded-3xl p-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold">
          <Flag className="h-3.5 w-3.5" /> Reporting & moderation
        </div>
        <h2 className="mt-2 font-display text-2xl">How we keep things calm</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Every post has a gentle menu — tap the three dots and choose "Report respectfully." We review every report quickly and never share your name. If something feels off, your instinct is enough reason.
        </p>
        <div className="mt-4 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
          <div className="rounded-2xl border border-border p-3">
            <p className="font-medium text-foreground">1. You report</p>
            <p>One tap, one reason.</p>
          </div>
          <div className="rounded-2xl border border-border p-3">
            <p className="font-medium text-foreground">2. We review</p>
            <p>A real human, with kindness.</p>
          </div>
          <div className="rounded-2xl border border-border p-3">
            <p className="font-medium text-foreground">3. We act softly</p>
            <p>Education first, removal if needed.</p>
          </div>
        </div>
      </section>

      <section className="mt-6 glass rounded-3xl p-6">
        <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-muted-foreground">
          <ShieldOff className="h-3.5 w-3.5" /> Blocked accounts
        </div>
        <h2 className="mt-2 font-display text-xl">Your boundaries, your peace</h2>
        {(blocked ?? []).length === 0 ? (
          <p className="mt-3 text-sm text-muted-foreground">You haven't blocked anyone. May your feed stay peaceful, in shāʾ Allāh.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {blocked!.map((id) => (
              <li key={id} className="flex items-center justify-between rounded-2xl border border-border bg-background/40 p-3 text-sm">
                <span className="font-mono text-xs text-muted-foreground">{id.slice(0, 8)}…</span>
                <Button size="sm" variant="ghost" onClick={() => toggleBlock.mutate(id)}>Unblock</Button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
