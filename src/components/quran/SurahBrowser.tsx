import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, BookMarked, MapPin } from "lucide-react";
import { SURAHS_META } from "@/lib/data/surahs-meta";
import { useLanguage } from "@/lib/i18n/language";

interface Props {
  onSelect: (surahNumber: number) => void;
}

export function SurahBrowser({ onSelect }: Props) {
  const { lang } = useLanguage();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "Meccan" | "Medinan">("all");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SURAHS_META.filter((s) => {
      if (filter !== "all" && s.revelation !== filter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.meaning.toLowerCase().includes(q) ||
        s.slug.includes(q) ||
        String(s.number) === q ||
        s.nameHindi.includes(q) ||
        s.meaningHindi.includes(q)
      );
    });
  }, [query, filter]);

  return (
    <div>
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <div className="glass flex w-full max-w-md items-center gap-2 rounded-full px-4 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a Surah by name or number…"
            className="w-full bg-transparent text-sm placeholder:text-muted-foreground/70 focus:outline-none"
          />
        </div>
        <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 p-1 text-xs">
          {(["all", "Meccan", "Medinan"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full px-3 py-1.5 ${filter === f ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
            >
              {f === "all" ? "All" : f}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s, i) => (
          <motion.button
            key={s.number}
            onClick={() => onSelect(s.number)}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(i * 0.005, 0.2) }}
            className="glass group relative flex items-center gap-4 rounded-2xl p-4 text-left transition-all hover:shadow-elegant hover:ring-1 hover:ring-primary/30"
          >
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-primary text-sm font-bold text-primary-foreground shadow-glow">
              {s.number}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="truncate font-display text-base">{s.name}</p>
                <p dir="rtl" lang="ar" className="font-serif text-lg text-foreground/80">{s.arabic}</p>
              </div>
              <p className="truncate text-xs text-muted-foreground">
                {lang === "hi" ? s.meaningHindi : s.meaning} · {s.ayahCount} ayāt
              </p>
              <p className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-muted-foreground/80">
                <MapPin className="h-3 w-3" /> {s.revelation} · Juz {s.juz}
              </p>
            </div>
          </motion.button>
        ))}
        {list.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-muted-foreground">
            No surah matches "{query}".
          </p>
        )}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground">
        <BookMarked className="h-3.5 w-3.5" />
        All 114 surahs · Mushaf order
      </div>
    </div>
  );
}
