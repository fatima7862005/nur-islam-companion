import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Check, Lock, Play, Star, Sparkles, BookOpen } from "lucide-react";
import type { Lesson } from "@/lib/types/database";

const MODULE_SIZE = 3;

const MODULE_NOTES = [
  "Begin gently — every step is a seed of light.",
  "Consistency is more beloved than intensity.",
  "Reflect on what you've learned before moving on.",
  "Apply one small thing this week.",
  "You are growing — keep watering the heart.",
];

interface Props {
  pathId: string;
  lessons: Lesson[];
  completedIds: Set<string>;
}

interface Module {
  index: number;
  title: string;
  lessons: Lesson[];
  done: number;
  total: number;
}

function chunkModules(lessons: Lesson[]): Module[] {
  const modules: Module[] = [];
  for (let i = 0; i < lessons.length; i += MODULE_SIZE) {
    const slice = lessons.slice(i, i + MODULE_SIZE);
    modules.push({
      index: modules.length,
      title: `Module ${modules.length + 1}`,
      lessons: slice,
      done: 0,
      total: slice.length,
    });
  }
  return modules;
}

export function CourseRoadmap({ pathId, lessons, completedIds }: Props) {
  const modules = chunkModules(lessons);
  for (const m of modules) m.done = m.lessons.filter((l) => completedIds.has(l.id)).length;

  // First non-complete lesson index (for "current" marker)
  const currentIndex = lessons.findIndex((l) => !completedIds.has(l.id));

  return (
    <div className="space-y-10">
      {modules.map((mod, mi) => {
        const moduleUnlocked = mi === 0 || modules[mi - 1].done === modules[mi - 1].total;
        const pct = mod.total ? Math.round((mod.done / mod.total) * 100) : 0;

        return (
          <motion.section
            key={mi}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45 }}
          >
            {/* Module header */}
            <div className="mb-4 flex items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className={`grid h-10 w-10 place-items-center rounded-2xl font-display text-sm ${
                    pct === 100
                      ? "bg-gradient-primary text-primary-foreground shadow-glow"
                      : moduleUnlocked
                        ? "bg-accent/70 text-foreground"
                        : "bg-muted text-muted-foreground"
                  }`}
                  aria-hidden
                >
                  {pct === 100 ? <Check className="h-4 w-4" /> : moduleUnlocked ? mi + 1 : <Lock className="h-4 w-4" />}
                </span>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-gold">{mod.title}</p>
                  <h3 className="font-display text-lg">
                    {pct === 100 ? "Module complete" : moduleUnlocked ? `Lessons ${mi * MODULE_SIZE + 1}–${mi * MODULE_SIZE + mod.total}` : "Unlocks next"}
                  </h3>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">{mod.done}/{mod.total} · {pct}%</p>
                <div className="mt-1 h-1.5 w-32 overflow-hidden rounded-full bg-accent/60">
                  <div className="h-full rounded-full bg-gradient-primary transition-all" style={{ width: `${pct}%` }} />
                </div>
              </div>
            </div>

            {/* Lesson timeline */}
            <ol className="relative ml-5 space-y-3 border-l border-dashed border-border/70 pl-6">
              {mod.lessons.map((l) => {
                const globalIdx = lessons.findIndex((x) => x.id === l.id);
                const isDone = completedIds.has(l.id);
                const isCurrent = globalIdx === currentIndex;
                const isLocked = !moduleUnlocked || (globalIdx > 0 && !completedIds.has(lessons[globalIdx - 1].id) && !isDone);
                return (
                  <li key={l.id} className="relative">
                    <span
                      className={`absolute -left-[35px] top-3 grid h-6 w-6 place-items-center rounded-full border ${
                        isDone
                          ? "border-primary bg-gradient-primary text-primary-foreground shadow-glow"
                          : isCurrent
                            ? "animate-pulse border-gold bg-gold/20 text-gold"
                            : isLocked
                              ? "border-border bg-muted text-muted-foreground"
                              : "border-border bg-background text-foreground"
                      }`}
                      aria-hidden
                    >
                      {isDone ? <Check className="h-3 w-3" /> : isLocked ? <Lock className="h-2.5 w-2.5" /> : <span className="text-[10px]">{globalIdx + 1}</span>}
                    </span>
                    <Link
                      to="/learn/$pathId/$lessonId"
                      params={{ pathId, lessonId: l.id }}
                      className={`glass group flex items-center gap-3 rounded-2xl p-4 transition-all hover:shadow-soft ${
                        isLocked ? "pointer-events-none opacity-60" : "hover:-translate-y-0.5"
                      } ${isCurrent ? "ring-1 ring-gold/40" : ""}`}
                      aria-disabled={isLocked}
                    >
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/60 text-gold">
                        {isDone ? <Check className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{l.title}</p>
                        <p className="line-clamp-1 text-xs text-muted-foreground">{l.description}</p>
                      </div>
                      {isCurrent && !isDone && (
                        <span className="hidden rounded-full bg-gold/20 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold sm:inline">Current</span>
                      )}
                      <span className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
                        <Star className="h-3 w-3 text-gold" />+{l.xp_reward}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>

            {/* Reflection between modules */}
            {mi < modules.length - 1 && (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border/60 bg-accent/30 px-4 py-3 text-sm">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <p className="text-foreground/80 italic">{MODULE_NOTES[mi % MODULE_NOTES.length]}</p>
              </div>
            )}
          </motion.section>
        );
      })}

      {lessons.length === 0 && (
        <div className="glass grid place-items-center rounded-3xl p-10 text-center">
          <BookOpen className="h-6 w-6 text-muted-foreground" />
          <p className="mt-3 text-sm text-muted-foreground">Lessons are being prepared.</p>
        </div>
      )}
    </div>
  );
}
