import { motion } from "framer-motion";
import {
  Sparkles, Book, GraduationCap, Flame, BookMarked, Moon, Heart, Users, Award, type LucideIcon,
} from "lucide-react";
import type { Achievement } from "@/lib/types/database";

const ICONS: Record<string, LucideIcon> = {
  sparkles: Sparkles,
  book: Book,
  "graduation-cap": GraduationCap,
  flame: Flame,
  "book-marked": BookMarked,
  moon: Moon,
  heart: Heart,
  users: Users,
};

interface Props {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: string;
}

export function AchievementBadge({ achievement, unlocked, unlockedAt }: Props) {
  const Icon = ICONS[achievement.badge_icon ?? "sparkles"] ?? Award;
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={`group relative overflow-hidden rounded-2xl border p-5 backdrop-blur-xl transition ${
        unlocked
          ? "border-primary/30 bg-gradient-to-br from-primary/10 via-card/60 to-card/40 shadow-md"
          : "border-border bg-card/40 opacity-70"
      }`}
    >
      {unlocked && (
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
      )}
      <div className="relative flex items-start gap-3">
        <div
          className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
            unlocked
              ? "bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-lg"
              : "bg-muted text-muted-foreground"
          }`}
        >
          <Icon className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-foreground">{achievement.title}</h3>
          <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{achievement.description}</p>
          <p className="mt-1.5 text-[10px] uppercase tracking-wide text-muted-foreground">
            {unlocked
              ? unlockedAt
                ? `Unlocked ${new Date(unlockedAt).toLocaleDateString()}`
                : "Unlocked"
              : `${achievement.xp_requirement} XP to unlock`}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
