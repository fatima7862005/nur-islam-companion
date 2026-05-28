// Premium, peaceful level progression
export interface LevelInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number;
}

const TITLES = [
  "Seeker",            // 1
  "Learner",           // 2
  "Student",           // 3
  "Reflective Heart",  // 4
  "Devoted Learner",   // 5
  "Companion of Knowledge", // 6
  "Dedicated Seeker",  // 7
  "Lantern of Light",  // 8
  "Sincere Servant",   // 9
  "Garden of Knowledge", // 10
];

// Gentle, non-aggressive curve: level n needs 500 * n^1.25 XP cumulative
export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round(500 * Math.pow(level - 1, 1.25));
}

export function levelForXp(xp: number): LevelInfo {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  const minXp = xpForLevel(level);
  const nextXp = xpForLevel(level + 1);
  const title = TITLES[Math.min(level - 1, TITLES.length - 1)];
  return { level, title, minXp, nextXp };
}

export function progressInLevel(xp: number): { pct: number; gained: number; needed: number; info: LevelInfo } {
  const info = levelForXp(xp);
  const gained = xp - info.minXp;
  const needed = info.nextXp - info.minXp;
  const pct = Math.max(0, Math.min(100, Math.round((gained / needed) * 100)));
  return { pct, gained, needed, info };
}
