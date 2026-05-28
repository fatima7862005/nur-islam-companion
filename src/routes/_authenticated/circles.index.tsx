import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CircleCard } from "@/components/community/CircleCard";
import { useCircles } from "@/lib/services/community";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useQueryClient } from "@tanstack/react-query";

export const Route = createFileRoute("/_authenticated/circles/")({
  head: () => ({ meta: [{ title: "Study Circles — Nūr" }] }),
  component: CirclesPage,
});

function CirclesPage() {
  const { data: circles, isLoading } = useCircles();
  const [q, setQ] = useState("");
  const [creating, setCreating] = useState(false);
  const filtered = (circles ?? []).filter((c) =>
    !q || c.title.toLowerCase().includes(q.toLowerCase()) || c.category.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Study circles</p>
          <h1 className="font-display text-3xl">Walk together</h1>
          <p className="mt-1 text-sm text-muted-foreground">Small, sincere groups — Qur'an, habits, support.</p>
        </div>
        <Button onClick={() => setCreating(true)}><Plus className="h-4 w-4" /> New circle</Button>
      </header>

      <div className="mt-6 relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search circles…"
          className="w-full rounded-2xl border border-border bg-background/50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-primary"
        />
      </div>

      {creating && <CreateCircleModal onClose={() => setCreating(false)} />}

      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-52 rounded-3xl" />)
        ) : filtered.length === 0 ? (
          <p className="col-span-full py-12 text-center text-sm text-muted-foreground">No circles yet — be the first to create one.</p>
        ) : (
          filtered.map((c) => <CircleCard key={c.id} circle={c} />)
        )}
      </div>
    </div>
  );
}

function CreateCircleModal({ onClose }: { onClose: () => void }) {
  const { user } = useAuth();
  const qc = useQueryClient();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("general");
  const [isPrivate, setIsPrivate] = useState(false);
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    if (!title.trim() || !user) return;
    setBusy(true);
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + "-" + Math.random().toString(36).slice(2, 6);
    const { data } = await (supabase.from as any)("study_circles").insert({
      owner_id: user.id, slug, title: title.trim(), description: description.trim(), category, is_private: isPrivate,
    }).select().single();
    if (data) {
      await (supabase.from as any)("circle_members").insert({ circle_id: data.id, user_id: user.id, role: "owner" });
    }
    qc.invalidateQueries({ queryKey: ["circles"] });
    setBusy(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="glass w-full max-w-md rounded-3xl p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="font-display text-2xl">Open a circle</h2>
        <p className="mt-1 text-sm text-muted-foreground">Create a small, sincere space to grow together.</p>
        <div className="mt-5 space-y-3">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Circle name" className="w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm" />
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What is this circle about?" rows={3} className="w-full resize-none rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm" />
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded-xl border border-border bg-background/50 px-4 py-2.5 text-sm">
            <option value="general">General</option>
            <option value="quran">Qur'an study</option>
            <option value="beginners">Beginners</option>
            <option value="reverts">Revert support</option>
            <option value="habits">Habit accountability</option>
            <option value="daily">Daily learning</option>
          </select>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={isPrivate} onChange={(e) => setIsPrivate(e.target.checked)} />
            Private — invite only
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button onClick={submit} disabled={!title.trim() || busy}>Create circle</Button>
        </div>
      </div>
    </div>
  );
}
