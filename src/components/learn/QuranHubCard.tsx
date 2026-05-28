import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Bookmark, Play } from "lucide-react";
import { useUserMemory } from "@/hooks/useUserMemory";
import { useBookmarks } from "@/lib/services/api";

export function QuranHubCard() {
  const { data: memory } = useUserMemory();
  const { data: bookmarks } = useBookmarks();
  const lastSurah = memory?.last_surah_id ?? 1;
  const lastAyah = memory?.last_ayah ?? 1;
  const savedAyahs = (bookmarks ?? []).filter((b: { type?: string }) => b.type === "ayah").length;

  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="glass relative overflow-hidden rounded-3xl p-6 sm:p-8"
      aria-label="Qurʾān hub"
    >
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-60 w-60 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
      <div className="relative flex flex-col gap-5">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-gold">Qurʾān journey</p>
          <h3 className="mt-1 font-display text-2xl">Return to the Book</h3>
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            Pick up where you left off — Arabic, English, and Hindi meanings with calm recitation.
          </p>
        </div>

        <div className="grid gap-2 sm:grid-cols-3">
          <Link
            to="/quran/$surahId"
            params={{ surahId: String(lastSurah) }}
            className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-3 py-3 text-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:bg-accent/40"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/60 text-gold">
              <BookOpen className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-medium">Continue reading</p>
              <p className="truncate text-xs text-muted-foreground">Sūrah {lastSurah}, āyah {lastAyah}</p>
            </div>
          </Link>
          <Link
            to="/listen"
            className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-3 py-3 text-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:bg-accent/40"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/60 text-gold">
              <Play className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-medium">Listen & reflect</p>
              <p className="truncate text-xs text-muted-foreground">Calm recitations</p>
            </div>
          </Link>
          <Link
            to="/quran"
            className="group flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-3 py-3 text-sm transition hover:-translate-y-0.5 hover:border-gold/40 hover:bg-accent/40"
          >
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent/60 text-gold">
              <Bookmark className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="font-medium">Saved āyāt</p>
              <p className="truncate text-xs text-muted-foreground">{savedAyahs} bookmarked</p>
            </div>
          </Link>
        </div>
      </div>
    </motion.section>
  );
}
