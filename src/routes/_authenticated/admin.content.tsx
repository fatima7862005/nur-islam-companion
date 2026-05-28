import { createFileRoute } from "@tanstack/react-router";
import { Plus, BookOpen, FileText, Quote, Calendar, Trophy } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminShell";
import { useLearningPathsAdmin } from "@/lib/services/admin";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/admin/content")({
  component: AdminContent,
});

const COLLECTIONS = [
  { icon: BookOpen, label: "Learning paths", desc: "Curated progressions" },
  { icon: FileText, label: "Lessons", desc: "Rich-text & markdown" },
  { icon: Quote, label: "Qur'an reflections", desc: "Verse + reflection" },
  { icon: Calendar, label: "Daily reminders", desc: "Rotating prompts" },
  { icon: Trophy, label: "Challenges", desc: "Time-bound goals" },
];

function AdminContent() {
  const { data: paths, isLoading } = useLearningPathsAdmin();

  return (
    <div className="space-y-8">
      <AdminPageHeader
        eyebrow="Content"
        title="Learning CMS"
        subtitle="Manage the spiritual curriculum across the platform."
        action={<Button size="sm" className="bg-gradient-primary"><Plus className="h-4 w-4" /> New path</Button>}
      />

      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {COLLECTIONS.map((c) => (
          <button key={c.label} className="glass rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5">
            <c.icon className="h-4 w-4 text-primary" />
            <p className="mt-3 font-display text-base">{c.label}</p>
            <p className="text-xs text-muted-foreground">{c.desc}</p>
          </button>
        ))}
      </section>

      <section>
        <h2 className="font-display text-xl">Learning paths</h2>
        <div className="mt-4 glass overflow-hidden rounded-3xl">
          <div className="grid grid-cols-12 gap-3 border-b border-border/60 px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground">
            <div className="col-span-5">Title</div>
            <div className="col-span-3">Level</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          {isLoading ? (
            <div className="space-y-2 p-3">
              {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12 rounded-xl" />)}
            </div>
          ) : (paths ?? []).length === 0 ? (
            <div className="p-10 text-center text-sm text-muted-foreground">No learning paths yet. Create your first.</div>
          ) : (
            (paths ?? []).map((p) => (
              <div key={p.id} className="grid grid-cols-12 items-center gap-3 border-b border-border/40 px-5 py-3 last:border-0 hover:bg-accent/30">
                <div className="col-span-5">
                  <p className="text-sm font-medium">{p.title}</p>
                  <p className="line-clamp-1 text-xs text-muted-foreground">{p.description ?? "—"}</p>
                </div>
                <div className="col-span-3 text-xs capitalize text-muted-foreground">{p.level ?? "beginner"}</div>
                <div className="col-span-2">
                  <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">Published</span>
                </div>
                <div className="col-span-2 flex justify-end gap-2 text-xs">
                  <button className="text-muted-foreground hover:text-foreground">Edit</button>
                  <button className="text-muted-foreground hover:text-foreground">Unpublish</button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <p className="text-xs text-muted-foreground">
        Media upload, drag-to-reorder, and a markdown editor are scaffolded as placeholders — wire to Supabase Storage when content workflows go live.
      </p>
    </div>
  );
}
