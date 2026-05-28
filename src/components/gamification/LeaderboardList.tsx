import { Crown, Flame } from "lucide-react";
import type { LeaderboardRow } from "@/lib/services/gamification";

interface Props {
  rows: LeaderboardRow[];
}

export function LeaderboardList({ rows }: Props) {
  return (
    <ol className="space-y-2">
      {rows.map((row, i) => {
        const rank = i + 1;
        return (
          <li
            key={row.user_id}
            className={`flex items-center gap-3 rounded-2xl border px-3 py-3 backdrop-blur-xl transition ${
              row.is_self
                ? "border-primary/40 bg-primary/5"
                : "border-border bg-card/40 hover:bg-card/70"
            }`}
          >
            <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-semibold tabular-nums">
              {rank === 1 ? (
                <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-amber-300 to-yellow-500 text-background">
                  <Crown className="h-4 w-4" />
                </span>
              ) : rank <= 3 ? (
                <span className="grid h-9 w-9 place-items-center rounded-full bg-amber-500/15 text-amber-600">{rank}</span>
              ) : (
                <span className="text-muted-foreground">{rank}</span>
              )}
            </div>
            {row.avatar ? (
              <img src={row.avatar} alt="" className="h-9 w-9 rounded-full object-cover" />
            ) : (
              <div className="grid h-9 w-9 place-items-center rounded-full bg-muted text-xs text-muted-foreground">
                {row.display_name.charAt(0)}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">
                {row.display_name}
                {row.is_self && <span className="ml-2 text-[10px] uppercase text-primary">You</span>}
              </p>
              <p className="text-xs text-muted-foreground">Level {row.current_level}</p>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1 text-orange-500">
                <Flame className="h-3.5 w-3.5" />
                <span className="tabular-nums">{row.streak_count}</span>
              </span>
              <span className="font-semibold tabular-nums text-foreground">
                {row.xp_points.toLocaleString()} XP
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
