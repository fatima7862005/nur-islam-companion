import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Bookmark, NotebookPen, Plus, Trash2, BookOpen, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { useBookmarks, useNotes, useCreateNote, useDeleteNote } from "@/lib/services/api";

export const Route = createFileRoute("/_authenticated/bookmarks")({
  head: () => ({ meta: [{ title: "Saved — Nūr" }] }),
  component: BookmarksPage,
});

function BookmarksPage() {
  const { data: bookmarks } = useBookmarks();
  const { data: notes } = useNotes();
  const create = useCreateNote();
  const remove = useDeleteNote();

  const [tab, setTab] = useState<"saved" | "notes">("saved");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-10">
        <motion.header initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Your library</p>
          <h1 className="mt-2 font-display text-4xl">Saved & reflections</h1>
          <p className="mt-3 max-w-xl text-muted-foreground">A quiet place for the verses, lessons, and thoughts you want to return to.</p>
        </motion.header>

        <div className="mt-8 flex gap-2">
          {(["saved", "notes"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition-colors ${
                tab === t ? "bg-gradient-primary text-primary-foreground shadow-glow" : "bg-accent/60 text-muted-foreground hover:text-foreground"
              }`}>{t === "saved" ? "Saved" : "Reflections"}</button>
          ))}
        </div>

        {tab === "saved" && (
          <section className="mt-6">
            {(bookmarks?.length ?? 0) === 0 ? (
              <EmptyState icon={Bookmark} title="Nothing saved yet"
                copy="Tap the bookmark icon on any lesson or verse to keep it here." />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {bookmarks!.map((b) => (
                  <div key={b.id} className="glass rounded-2xl p-5">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-gold">
                      {b.bookmark_type === "verse" ? <Sparkles className="h-3.5 w-3.5" /> : <BookOpen className="h-3.5 w-3.5" />}
                      {b.bookmark_type}
                    </div>
                    <p className="mt-3 font-display text-lg">{b.title ?? "Saved item"}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{new Date(b.created_at).toLocaleDateString()}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {tab === "notes" && (
          <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
            <div className="space-y-3">
              {(notes?.length ?? 0) === 0 ? (
                <EmptyState icon={NotebookPen} title="No reflections yet"
                  copy="Write your first thought — even one sentence is enough." />
              ) : notes!.map((n) => (
                <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className="glass group rounded-2xl p-5">
                  {n.title && <p className="font-display text-lg">{n.title}</p>}
                  <p className="mt-1 text-sm whitespace-pre-wrap text-foreground/90">{n.content}</p>
                  <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                    <span>{new Date(n.updated_at).toLocaleDateString()}</span>
                    <button onClick={() => remove.mutate(n.id)} className="opacity-0 transition-opacity group-hover:opacity-100">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            <aside className="glass h-fit rounded-3xl p-5">
              <p className="font-display text-xl">New reflection</p>
              <Input value={title} onChange={(e) => setTitle(e.target.value)}
                placeholder="Title (optional)" className="mt-3 rounded-2xl border-0 bg-accent/40" />
              <Textarea value={content} onChange={(e) => setContent(e.target.value)}
                placeholder="What's on your heart?" className="mt-3 min-h-32 rounded-2xl border-0 bg-accent/40" />
              <Button disabled={!content.trim()} className="mt-3 w-full bg-gradient-primary"
                onClick={async () => {
                  await create.mutateAsync({ content, title: title || undefined });
                  setTitle(""); setContent("");
                }}>
                <Plus className="h-4 w-4" /> Save reflection
              </Button>
            </aside>
          </section>
        )}

        <div className="mt-12">
          <Link to="/learn" className="text-sm text-muted-foreground hover:text-foreground">← Back to library</Link>
        </div>
      </div>
    </div>
  );
}

function EmptyState({ icon: Icon, title, copy }: { icon: React.ElementType; title: string; copy: string }) {
  return (
    <div className="glass grid place-items-center rounded-3xl p-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-accent">
        <Icon className="h-5 w-5 text-muted-foreground" />
      </span>
      <p className="mt-4 font-display text-xl">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{copy}</p>
    </div>
  );
}
