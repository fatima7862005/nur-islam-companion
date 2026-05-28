import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Headphones, Play } from "lucide-react";
import type { Lesson, LearningPath } from "@/lib/types/database";

interface Props {
  lessons: Lesson[];
  pathsById: Map<string, LearningPath>;
}

export function AudioDiscoveryRow({ lessons, pathsById }: Props) {
  const picks = lessons.slice(0, 8);
  if (picks.length === 0) return null;

  return (
    <section className="mt-10" aria-label="Audio learning">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Audio first</p>
          <h2 className="mt-1 font-display text-2xl">Listen & learn</h2>
          <p className="mt-1 text-sm text-muted-foreground">Short lessons for walks, commutes, and quiet moments.</p>
        </div>
        <Link to="/listen" className="text-xs text-gold hover:underline">Open library →</Link>
      </div>

      <div className="mt-4 -mx-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="flex gap-3 sm:gap-4">
          {picks.map((l, i) => {
            const path = pathsById.get(l.learning_path_id);
            return (
              <motion.div
                key={l.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="shrink-0"
              >
                <Link
                  to="/learn/$pathId/$lessonId"
                  params={{ pathId: l.learning_path_id, lessonId: l.id }}
                  className="glass group flex w-[260px] flex-col gap-3 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:shadow-soft"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                      <Headphones className="h-3 w-3" /> 5 min
                    </span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition group-hover:scale-105">
                      <Play className="h-4 w-4 translate-x-[1px]" />
                    </span>
                  </div>
                  <div>
                    <p className="line-clamp-2 font-medium leading-snug">{l.title}</p>
                    {path && <p className="mt-1 truncate text-xs text-muted-foreground">{path.title}</p>}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
