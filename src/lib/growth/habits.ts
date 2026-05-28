// Lightweight, client-only persistence for daily goals, habits and reflections.
// Avoids a DB migration; can be swapped for Supabase later behind the same API.

const todayKey = () => new Date().toISOString().slice(0, 10);
const safeWindow = () => typeof window !== "undefined";

function read<T>(key: string, fallback: T): T {
  if (!safeWindow()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (!safeWindow()) return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota errors */
  }
}

// ───────────────────────── Daily goals ─────────────────────────
export type GoalKind = "learn_minutes" | "lessons" | "listen_minutes" | "reflection" | "dhikr";

export interface DailyGoal {
  id: string;
  kind: GoalKind;
  label: string;
  target: number;   // minutes or count
  unit: "min" | "count";
}

export const DEFAULT_GOALS: DailyGoal[] = [
  { id: "g-learn", kind: "learn_minutes", label: "Learn for 10 minutes", target: 10, unit: "min" },
  { id: "g-lesson", kind: "lessons", label: "Complete 1 lesson", target: 1, unit: "count" },
  { id: "g-listen", kind: "listen_minutes", label: "Listen to Qur'an", target: 5, unit: "min" },
  { id: "g-reflect", kind: "reflection", label: "Write one reflection", target: 1, unit: "count" },
];

const GOALS_KEY = "nur.growth.goals.v1";
export function getGoals(): DailyGoal[] {
  return read(GOALS_KEY, DEFAULT_GOALS);
}
export function setGoals(g: DailyGoal[]) {
  write(GOALS_KEY, g);
}

// daily progress map: { "YYYY-MM-DD": { goalId: progress } }
const GOAL_PROGRESS_KEY = "nur.growth.goalProgress.v1";
type GoalProgress = Record<string, Record<string, number>>;

export function getGoalProgressToday(): Record<string, number> {
  const all = read<GoalProgress>(GOAL_PROGRESS_KEY, {});
  return all[todayKey()] ?? {};
}
export function bumpGoalProgress(goalId: string, delta = 1) {
  const all = read<GoalProgress>(GOAL_PROGRESS_KEY, {});
  const t = todayKey();
  all[t] = all[t] ?? {};
  all[t][goalId] = (all[t][goalId] ?? 0) + delta;
  write(GOAL_PROGRESS_KEY, all);
}

// ───────────────────────── Habits (7-day grid) ─────────────────────────
export type HabitKey = "learning" | "quran" | "reflection" | "dhikr";

export interface Habit {
  key: HabitKey;
  label: string;
  description: string;
}

export const HABITS: Habit[] = [
  { key: "learning", label: "Learning", description: "Open a lesson or AI guidance" },
  { key: "quran", label: "Qur'an", description: "Recite or listen to ayāt" },
  { key: "reflection", label: "Reflection", description: "Pause and journal a thought" },
  { key: "dhikr", label: "Dhikr", description: "A breath of remembrance" },
];

const HABIT_KEY = "nur.growth.habits.v1";
type HabitLog = Record<HabitKey, string[]>; // dates marked done

function emptyLog(): HabitLog {
  return { learning: [], quran: [], reflection: [], dhikr: [] };
}

export function getHabitLog(): HabitLog {
  const log = read<HabitLog>(HABIT_KEY, emptyLog());
  return { ...emptyLog(), ...log };
}

export function toggleHabitToday(key: HabitKey): HabitLog {
  const log = getHabitLog();
  const t = todayKey();
  const set = new Set(log[key]);
  if (set.has(t)) set.delete(t); else set.add(t);
  log[key] = Array.from(set);
  write(HABIT_KEY, log);
  return log;
}

export function isHabitDoneOn(log: HabitLog, key: HabitKey, dateISO: string) {
  return log[key].includes(dateISO);
}

export function last7Days(): string[] {
  const out: string[] = [];
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

export function habitStreak(log: HabitLog, key: HabitKey): number {
  const set = new Set(log[key]);
  let streak = 0;
  const d = new Date();
  while (set.has(d.toISOString().slice(0, 10))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

// ───────────────────────── Reflections ─────────────────────────
export interface Reflection {
  id: string;
  date: string;       // YYYY-MM-DD
  prompt: string;
  text: string;
  mood?: "low" | "ok" | "good" | "great";
  createdAt: number;
}

const REFLECTION_KEY = "nur.growth.reflections.v1";
export function getReflections(): Reflection[] {
  return read<Reflection[]>(REFLECTION_KEY, []).sort((a, b) => b.createdAt - a.createdAt);
}
export function addReflection(r: Omit<Reflection, "id" | "createdAt" | "date">): Reflection {
  const all = read<Reflection[]>(REFLECTION_KEY, []);
  const rec: Reflection = {
    ...r,
    id: `r-${Date.now()}`,
    date: todayKey(),
    createdAt: Date.now(),
  };
  all.push(rec);
  write(REFLECTION_KEY, all);
  return rec;
}
export function deleteReflection(id: string) {
  const all = read<Reflection[]>(REFLECTION_KEY, []).filter((r) => r.id !== id);
  write(REFLECTION_KEY, all);
}

export const REFLECTION_PROMPTS = [
  "What lesson or moment touched your heart today?",
  "What are three small things you're grateful for right now?",
  "Where did you feel Allah's mercy this week?",
  "What small improvement can you make tomorrow, inshāʾAllāh?",
  "Which verse or remembrance has stayed with you lately?",
  "What is weighing on your heart — and how can you place it in His hands?",
  "Where did you grow this week, even slightly?",
  "Who can you make duʿāʾ for tonight?",
];

export function promptOfTheDay(): string {
  const d = new Date();
  const seed = d.getFullYear() * 1000 + d.getMonth() * 40 + d.getDate();
  return REFLECTION_PROMPTS[seed % REFLECTION_PROMPTS.length];
}

// ───────────────────────── Motivation engine ─────────────────────────
export interface MotivationContext {
  streak: number;
  xp: number;
  lessonsCompleted: number;
  habitStreaks: number;       // sum of habit streaks
  daysSinceActive: number;    // 0 = today
}

export function pickMotivation(ctx: MotivationContext): { title: string; body: string; tone: "welcome" | "growth" | "milestone" | "gentle" } {
  if (ctx.daysSinceActive >= 3) {
    return {
      tone: "welcome",
      title: "Welcome back",
      body: "No pressure, no streak guilt. One small step today is more than enough.",
    };
  }
  if (ctx.streak >= 7) {
    return {
      tone: "milestone",
      title: `${ctx.streak} days of light`,
      body: "Consistency is the most beloved deed. Stay gentle with yourself.",
    };
  }
  if (ctx.lessonsCompleted >= 1 && ctx.streak <= 1) {
    return {
      tone: "growth",
      title: "You've started — that matters",
      body: "Begin again any day. Mercy is wider than any pause.",
    };
  }
  return {
    tone: "gentle",
    title: "A quiet step forward",
    body: "Even a few minutes today plant light for tomorrow.",
  };
}
