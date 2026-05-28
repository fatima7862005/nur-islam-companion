import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Bookmark, BookOpen, NotebookPen, Sparkles } from "lucide-react";
import { useBookmarks, useNotes, useLearningPaths } from "@/lib/services/api";
import { useMemo } from "react";

export const Route = createFileRoute("/_authenticated/saved")({
  head: () => ({ meta: [{ title: "Saved — Nūr" }] }),
  component: SavedPage,
});

function SavedPage() {
  const { data: bookmarks, isLoading: bmLoading } = useBookmarks();
  const { data: notes, isLoading: notesLoading } = useNotes();
  const { data: paths } = useLearningPaths();

  const pathMap = useMemo(() => {
    const m = new Map<string, { id: string; title: string }>();
    paths?.forEach((p) => m.set(p.id, { id: p.id, title: p.title }));
    return m;
  }, [paths]);

  const savedLessons = (bookmarks ?? []).filter((b) => b.bookmark_type === "lesson");
  const savedPaths = (bookmarks ?? []).filter((b) => b.bookmark_type === "path");
  const savedVerses = (bookmarks ?? []).filter((b) => b.bookmark_type === "verse");

  const isEmpty =
    !bmLoading && !notesLoading &&
    savedLessons.length === 0 && savedPaths.length === 0 && savedVerses.length === 0 && (notes?.length ?? 0) === 0;

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-10">
        <motion.header initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-xs uppercase tracking-[0.22em] text-gold">Your library</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">Saved & reflections</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            A quiet corner for everything you've bookmarked and reflected on.
          </p>
        </motion.header>

        {isEmpty ? (
          <div className="glass mt-10 grid place-items-center rounded-3xl p-12 text-center">
            <Sparkles className="h-8 w-8 text-gold" />
            <p className="mt-4 font-display text-xl">Nothing saved yet</p>
            <p className="mt-1 max-w-md text-sm text-muted-foreground">
              Bookmark a lesson, save a verse, or write a reflection — it'll all gather here.
            </p>
            <Link to="/learn" className="mt-6 rounded-full bg-gradient-primary px-5 py-2 text-sm font-medium text-primary-foreground shadow-glow">
              Browse library
            </Link>
          </div>
        ) : (
          <div className="mt-10 space-y-10">
            {savedPaths.length > 0 && (
              <Section title="Saved courses" count={savedPaths.length}>
                <div className="grid gap-3 sm:grid-cols-2">
                  {savedPaths.map((b) => (
                    <Link
                      key={b.id}
                      to="/learn/$sectionId"
                      params={{ sectionId: b.reference_id }}
                      className="glass group flex items-center gap-3 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:shadow-soft"
                    >
                      <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{b.title ?? pathMap.get(b.reference_id)?.title ?? "Course"}</p>
                        <p className="text-xs text-muted-foreground">Saved course</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </Section>
            )}

            {savedLessons.length > 0 && (
              <Section title="Saved lessons" count={savedLessons.length}>
                <div className="space-y-2">
                  {savedLessons.map((b) => (
                    <div key={b.id} className="glass flex items-center gap-3 rounded-2xl p-4">
                      <Bookmark className="h-4 w-4 fill-gold text-gold" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium">{b.title ?? "Lesson"}</p>
                        <p className="text-xs text-muted-foreground">
                          Saved {new Date(b.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {savedVerses.length > 0 && (
              <Section title="Saved verses" count={savedVerses.length}>
                <div className="space-y-2">
                  {savedVerses.map((b) => (
                    <div key={b.id} className="glass rounded-2xl p-4">
                      <p className="text-xs uppercase tracking-wider text-gold">Qurʾān</p>
                      <p className="mt-1 font-display text-lg">{b.title ?? `Verse ${b.reference_id}`}</p>
                    </div>
                  ))}
                </div>
              </Section>
            )}

            {(notes?.length ?? 0) > 0 && (
              <Section title="Reflections" count={notes!.length}>
                <div className="space-y-3">
                  {notes!.map((n) => (
                    <div key={n.id} className="glass rounded-2xl p-5">
                      <div className="flex items-center gap-2">
                        <NotebookPen className="h-4 w-4 text-primary" />
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">
                          {new Date(n.updated_at).toLocaleDateString()}
                        </p>
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground/90">{n.content}</p>
                    </div>
                  ))}
                </div>
              </Section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex items-end justify-between">
        <h2 className="font-display text-2xl">{title}</h2>
        <p className="text-sm text-muted-foreground">{count}</p>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}
