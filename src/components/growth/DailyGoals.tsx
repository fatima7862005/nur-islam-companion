import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Target, Plus, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DEFAULT_GOALS,
  getGoals,
  setGoals,
  getGoalProgressToday,
  bumpGoalProgress,
  type DailyGoal,
} from "@/lib/growth/habits";

export function DailyGoals() {
  const [goals, setGoalsState] = useState<DailyGoal[]>(DEFAULT_GOALS);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [editing, setEditing] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newTarget, setNewTarget] = useState(10);

  useEffect(() => {
    setGoalsState(getGoals());
    setProgress(getGoalProgressToday());
  }, []);

  const overall = useMemo(() => {
    const totals = goals.map((g) => Math.min(1, (progress[g.id] ?? 0) / Math.max(1, g.target)));
    if (!totals.length) return 0;
    return Math.round((totals.reduce((a, b) => a + b, 0) / totals.length) * 100);
  }, [goals, progress]);

  const persist = (next: DailyGoal[]) => {
    setGoalsState(next);
    setGoals(next);
  };

  const addGoal = () => {
    if (!newLabel.trim()) return;
    const next: DailyGoal = {
      id: `g-${Date.now()}`,
      kind: "lessons",
      label: newLabel.trim(),
      target: Math.max(1, newTarget),
      unit: "count",
    };
    persist([...goals, next]);
    setNewLabel("");
    setNewTarget(10);
  };

  const removeGoal = (id: string) => persist(goals.filter((g) => g.id !== id));

  const mark = (g: DailyGoal) => {
    bumpGoalProgress(g.id, 1);
    setProgress(getGoalProgressToday());
  };

  return (
    <section className="rounded-2xl border border-border bg-card/60 p-5 backdrop-blur-xl">
      <header className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-primary" />
          <div>
            <h2 className="text-lg font-semibold text-foreground">Today's intentions</h2>
            <p className="text-xs text-muted-foreground">{overall}% of your gentle daily rhythm</p>
          </div>
        </div>
        <Button size="sm" variant="ghost" onClick={() => setEditing((e) => !e)}>
          {editing ? "Done" : "Edit"}
        </Button>
      </header>

      <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${overall}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
        />
      </div>

      <ul className="space-y-2">
        {goals.map((g) => {
          const cur = progress[g.id] ?? 0;
          const pct = Math.min(100, Math.round((cur / Math.max(1, g.target)) * 100));
          const done = cur >= g.target;
          return (
            <li
              key={g.id}
              className={`rounded-xl border px-3 py-2.5 transition ${
                done ? "border-primary/40 bg-primary/5" : "border-border/60 bg-background/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  onClick={() => mark(g)}
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg transition ${
                    done ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-accent"
                  }`}
                  aria-label="Mark progress"
                >
                  <Check className="h-4 w-4" />
                </button>
                <div className="min-w-0 flex-1">
                  <p className={`text-sm font-medium ${done ? "text-muted-foreground" : "text-foreground"}`}>
                    {g.label}
                  </p>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
                <span className="tabular-nums text-xs text-muted-foreground">
                  {cur}/{g.target} {g.unit}
                </span>
                {editing && (
                  <button
                    onClick={() => removeGoal(g.id)}
                    className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    aria-label="Remove"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      {editing && (
        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-dashed border-border p-3 sm:flex-row">
          <Input
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="A new intention…"
            className="flex-1"
          />
          <Input
            type="number"
            min={1}
            value={newTarget}
            onChange={(e) => setNewTarget(parseInt(e.target.value || "1", 10))}
            className="w-full sm:w-24"
          />
          <Button onClick={addGoal} size="sm" variant="outline">
            <Plus className="h-4 w-4" /> Add
          </Button>
        </div>
      )}
    </section>
  );
}
