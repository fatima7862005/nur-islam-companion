import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { BookOpen, Clock, Sparkles, Check } from "lucide-react";
import type { LearningPath } from "@/lib/types/database";

interface Props {
  path: LearningPath;
  totalLessons?: number;
  completedLessons?: number;
  index?: number;
  highlight?: boolean;
}

const CATEGORY_GRADIENT: Record<string, string> = {
  "Foundations of Islam": "from-primary/40 to-primary-glow/20",
  "Quran": "from-gold/40 to-primary/20",
  "Salah": "from-emerald-500/30 to-primary/20",
  "Seerah": "from-rose-400/30 to-primary/20",
  "Akhlaq": "from-fuchsia-400/30 to-primary/20",
  "Arabic": "from-amber-400/30 to-primary/20",
};

export function PathCard({ path, totalLessons = 0, completedLessons = 0, index = 0, highlight }: Props) {
  const percent = totalLessons ? Math.round((completedLessons / totalLessons) * 100) : 0;
  const grad = CATEGORY_GRADIENT[path.category] ?? "from-primary/30 to-primary-glow/10";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
    >
      <Link
        to="/learn/$pathId"
        params={{ pathId: path.id }}
        className="glass group relative block overflow-hidden rounded-3xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-soft"
      >
        <div className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br ${grad} opacity-50 blur-2xl`} />
        {highlight && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-gold px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-gold-foreground">
            <Sparkles className="h-3 w-3" /> For you
          </span>
        )}
        <div className="relative">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <p className="mt-4 text-[10px] uppercase tracking-[0.22em] text-gold">{path.category}</p>
          <h3 className="mt-1 font-display text-xl leading-tight">{path.title}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">{path.description}</p>

          <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="capitalize">{path.difficulty_level}</span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{totalLessons} lessons</span>
            <span aria-hidden>·</span>
            <span className="flex items-center gap-1"><Clock className="h-3 w-3" />~{path.estimated_duration ?? 30}m</span>
          </div>

          {totalLessons > 0 && (
            <div className="mt-4">
              <div className="h-1.5 overflow-hidden rounded-full bg-accent/60">
                <div
                  className="h-full rounded-full bg-gradient-primary transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-1.5 flex items-center gap-1 text-[11px] text-muted-foreground">
                {percent === 100 ? (
                  <><Check className="h-3 w-3 text-primary" /> Completed</>
                ) : (
                  <>{completedLessons} of {totalLessons} · {percent}%</>
                )}
              </p>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
