import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Play, BookOpen, X } from "lucide-react";
import { useContinueLearning } from "@/hooks/useContinueLearning";

export function ContinueLearningCard({ className }: { className?: string }) {
  const { pointer, clear } = useContinueLearning();
  if (!pointer) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`glass relative overflow-hidden rounded-3xl border border-border/60 p-5 ${className ?? ""}`}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-primary opacity-[0.06]" />
      <div className="relative flex items-center gap-4">
        <Link
          to="/learn/$pathId/$lessonId"
          params={{ pathId: pointer.pathId, lessonId: pointer.lessonId }}
          aria-label="Resume lesson"
          className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow transition active:scale-95"
        >
          <Play className="h-5 w-5 translate-x-px" />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold">
            <BookOpen className="h-3 w-3" /> Continue learning
          </p>
          <p className="mt-0.5 truncate font-display text-lg leading-tight">
            {pointer.lessonTitle ?? "Pick up where you left off"}
          </p>
          {pointer.pathTitle && (
            <p className="truncate text-xs text-muted-foreground">{pointer.pathTitle}</p>
          )}
        </div>
        <button
          onClick={clear}
          aria-label="Dismiss"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}
