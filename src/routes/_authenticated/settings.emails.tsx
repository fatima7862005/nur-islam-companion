import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, ArrowLeft } from "lucide-react";
import { EMAIL_LIST, type EmailTemplate } from "@/lib/data/email-templates";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/settings/emails")({
  head: () => ({ meta: [{ title: "Email previews — Nūr" }] }),
  component: EmailsPage,
});

const SAMPLE_VARS = {
  name: "Yusuf",
  streak: "12",
  habits: "18 / 25",
  lessons: "4",
  xp: "320",
  challenge: "Read Surah Yāsīn",
  percent: "60",
};

function EmailsPage() {
  const [active, setActive] = useState<EmailTemplate>(EMAIL_LIST[0]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <header className="flex items-end justify-between">
        <div>
          <Link to="/settings" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-3 w-3" /> Settings
          </Link>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">Email previews</p>
          <h1 className="font-display text-3xl">How we write to you</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every email is calm, respectful, and free of pressure. Previews below show our tone.
          </p>
        </div>
      </header>

      <div className="mt-8 grid gap-4 lg:grid-cols-[280px_1fr]">
        <nav className="space-y-1">
          {EMAIL_LIST.map((t) => {
            const isActive = t.kind === active.kind;
            return (
              <button
                key={t.kind}
                onClick={() => setActive(t)}
                className={`glass flex w-full items-start gap-3 rounded-2xl p-3 text-left transition-colors ${
                  isActive ? "ring-1 ring-primary/40" : "hover:bg-accent/40"
                }`}
              >
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-primary">
                  <Mail className="h-4 w-4 text-primary-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{t.label}</p>
                  <p className="text-xs text-muted-foreground">{t.description}</p>
                </div>
              </button>
            );
          })}
        </nav>

        <article className="glass overflow-hidden rounded-3xl">
          <div className="border-b border-border/60 p-5">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Subject</p>
            <p className="mt-1 font-display text-lg">{active.subject(SAMPLE_VARS)}</p>
            <p className="mt-2 text-xs italic text-muted-foreground">{active.preheader}</p>
          </div>
          <div className="whitespace-pre-line p-6 text-sm leading-relaxed text-foreground/90">
            {active.body(SAMPLE_VARS)}
          </div>
          <div className="border-t border-border/60 bg-accent/20 p-4 text-[11px] text-muted-foreground">
            Placeholder preview — wire to your email provider (Resend / Postmark / Supabase auth-email-hook) when ready.
          </div>
        </article>
      </div>

      <div className="mt-6">
        <Button asChild variant="ghost" size="sm">
          <Link to="/settings/engagement">View engagement insights →</Link>
        </Button>
      </div>
    </div>
  );
}
