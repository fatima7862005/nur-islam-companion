import { motion } from "framer-motion";
import { Check, BookOpen, Sparkles, Moon, BookMarked, Flame, type LucideIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";

export interface Mission {
  id: string;
  title: string;
  description?: string;
  done: boolean;
  xp: number;
  icon: LucideIcon;
  href: string;
}

interface Props {
  missions: Mission[];
}

export function DailyMissions({ missions }: Props) {
  const done = missions.filter((m) => m.done).length;
  const pct = Math.round((done / Math.max(1, missions.length)) * 100);

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Today's missions</h2>
          <p className="text-xs text-muted-foreground">A gentle nudge — not a checklist of pressure.</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-semibold tabular-nums text-foreground">{done}/{missions.length}</p>
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">complete</p>
        </div>
      </div>
      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
        />
      </div>
      <ul className="space-y-2">
        {missions.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.li
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                to={m.href}
                className={`flex items-center gap-3 rounded-xl border border-border/60 px-3 py-2.5 transition hover:border-primary/40 hover:bg-accent/40 ${
                  m.done ? "bg-primary/5" : "bg-background/40"
                }`}
              >
                <div className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${
                  m.done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                }`}>
                  {m.done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-medium ${m.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{m.title}</p>
                  {m.description && (
                    <p className="truncate text-xs text-muted-foreground">{m.description}</p>
                  )}
                </div>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">
                  +{m.xp} XP
                </span>
              </Link>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

export const MISSION_ICONS = { BookOpen, Sparkles, Moon, BookMarked, Flame };
