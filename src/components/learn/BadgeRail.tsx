import { Award, Flame, Sparkles, BookOpen, Trophy, Star } from "lucide-react";

export interface Milestone {
  id: string;
  label: string;
  hint: string;
  icon: typeof Award;
  reached: boolean;
}

interface Args {
  lessonsCompleted: number;
  pathsCompleted: number;
  streak: number;
  xp: number;
}

export function getMilestones({ lessonsCompleted, pathsCompleted, streak, xp }: Args): Milestone[] {
  return [
    { id: "first-step", label: "First Step", hint: "Complete 1 lesson", icon: Sparkles, reached: lessonsCompleted >= 1 },
    { id: "steady-5", label: "Steady Heart", hint: "5 lessons completed", icon: BookOpen, reached: lessonsCompleted >= 5 },
    { id: "devoted-20", label: "Devoted", hint: "20 lessons completed", icon: Star, reached: lessonsCompleted >= 20 },
    { id: "flame-3", label: "Spark", hint: "3-day streak", icon: Flame, reached: streak >= 3 },
    { id: "flame-7", label: "Steady Flame", hint: "7-day streak", icon: Flame, reached: streak >= 7 },
    { id: "flame-30", label: "Unwavering", hint: "30-day streak", icon: Flame, reached: streak >= 30 },
    { id: "path-1", label: "Path Complete", hint: "Finish your first course", icon: Award, reached: pathsCompleted >= 1 },
    { id: "scholar", label: "Scholar", hint: "5,000 XP earned", icon: Trophy, reached: xp >= 5000 },
  ];
}

interface BadgeRailProps extends Args {
  className?: string;
  title?: string;
}

export function BadgeRail({ className = "", title = "Milestones", ...args }: BadgeRailProps) {
  const items = getMilestones(args);
  const reached = items.filter((m) => m.reached).length;
  return (
    <div className={`glass rounded-3xl p-6 ${className}`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">{title}</p>
          <p className="mt-1 font-display text-xl">{reached} of {items.length} unlocked</p>
        </div>
        <Award className="h-5 w-5 text-gold" />
      </div>
      <div className="mt-5 grid grid-cols-4 gap-3 sm:grid-cols-8">
        {items.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.id}
              title={`${m.label} — ${m.hint}`}
              className={`group relative grid aspect-square place-items-center rounded-2xl text-center transition-all ${
                m.reached
                  ? "bg-gradient-primary shadow-glow text-primary-foreground"
                  : "bg-accent/30 text-muted-foreground/60"
              }`}
            >
              <Icon className={`h-5 w-5 ${m.reached ? "" : "opacity-50"}`} />
              <span className="absolute -bottom-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-0.5 text-[10px] text-background group-hover:block">
                {m.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
