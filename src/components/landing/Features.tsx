import { BookOpen, Sparkles, Moon, Users, Heart, ShieldCheck } from "lucide-react";

const FEATURES = [
  { icon: BookOpen, title: "Guided lessons", desc: "Bite-sized, beautifully crafted journeys through Qur'an, fiqh, and seerah." },
  { icon: Sparkles, title: "AI Islamic Teacher", desc: "Ask anything. Receive gentle, sourced answers grounded in tradition." },
  { icon: Moon, title: "Prayer & habit tracker", desc: "Soft reminders, quiet streaks. Build a rhythm that lasts a lifetime." },
  { icon: Users, title: "Community", desc: "Walk alongside others — circles, study rooms, and shared reflection." },
  { icon: Heart, title: "Daily du'ā & adhkār", desc: "A pocket of remembrance, woven into your day with care." },
  { icon: ShieldCheck, title: "Verified scholarship", desc: "Every lesson reviewed by qualified teachers. Always cited, always trusted." },
];

export function Features() {
  return (
    <section id="features" className="relative py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-gold">Features</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl md:text-6xl">
            Everything you need.
            <br />
            <span className="text-muted-foreground">Nothing you don't.</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <div
              key={f.title}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:shadow-soft"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/5 transition-transform group-hover:scale-150" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mt-6 font-display text-2xl">{f.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
