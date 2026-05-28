import { useState } from "react";
import { Plus, User, ShieldCheck, BookOpen, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FAMILY_MAX_MEMBERS, useCurrentPlan } from "@/lib/services/premium";

interface Member {
  id: string;
  name: string;
  role: "parent" | "child";
  progress: number;
}

const SEED: Member[] = [
  { id: "1", name: "You", role: "parent", progress: 64 },
];

/**
 * Local-state family architecture placeholder. Scales to a real
 * `family_members` table — keep the shape stable.
 */
export function FamilyMembers() {
  const { plan } = useCurrentPlan();
  const [members, setMembers] = useState<Member[]>(SEED);
  const [name, setName] = useState("");
  const [role, setRole] = useState<"parent" | "child">("child");

  const remaining = FAMILY_MAX_MEMBERS - members.length;
  const canAdd = plan === "family" && remaining > 0 && name.trim().length > 0;

  const add = () => {
    if (!canAdd) return;
    setMembers((m) => [
      ...m,
      { id: crypto.randomUUID(), name: name.trim(), role, progress: 0 },
    ]);
    setName("");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-xl">Household</h3>
          <p className="text-xs text-muted-foreground">
            {plan === "family"
              ? `${members.length} of ${FAMILY_MAX_MEMBERS} members`
              : "Upgrade to Family to add household members."}
          </p>
        </div>
      </div>

      <ul className="grid gap-3 sm:grid-cols-2">
        <AnimatePresence initial={false}>
          {members.map((m) => (
            <motion.li
              key={m.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="glass flex items-center gap-3 rounded-2xl p-4"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground">
                {m.role === "parent" ? (
                  <ShieldCheck className="h-4 w-4" />
                ) : (
                  <User className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{m.name}</p>
                <p className="text-[11px] capitalize text-muted-foreground">{m.role}</p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-gradient-primary"
                    style={{ width: `${m.progress}%` }}
                  />
                </div>
              </div>
              {m.id !== "1" && (
                <button
                  onClick={() => setMembers((ms) => ms.filter((x) => x.id !== m.id))}
                  className="rounded-full p-1.5 text-muted-foreground hover:bg-muted"
                  aria-label="Remove"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {plan === "family" && remaining > 0 && (
        <div className="glass flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label className="text-xs font-medium text-muted-foreground">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Yusuf"
              className="mt-1 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-muted-foreground">Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as "parent" | "child")}
              className="mt-1 rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-primary"
            >
              <option value="parent">Parent</option>
              <option value="child">Child</option>
            </select>
          </div>
          <Button onClick={add} disabled={!canAdd} className="bg-gradient-primary shadow-glow">
            <Plus className="h-4 w-4" /> Add member
          </Button>
        </div>
      )}

      {plan === "family" && (
        <div className="glass rounded-2xl p-4">
          <p className="flex items-center gap-2 text-sm font-medium">
            <BookOpen className="h-4 w-4 text-primary" /> Shared learning goal
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Complete one lesson together this week — a peaceful family habit.
          </p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full w-1/3 bg-gradient-gold" />
          </div>
        </div>
      )}
    </div>
  );
}
