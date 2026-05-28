import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Sunrise, Sunset, Moon, Compass, HeartPulse, Sparkles, Bookmark, BookmarkCheck,
  Play, Pause, Shield, Sun, Utensils,
  type LucideIcon,
} from "lucide-react";
import { DUAS, DUA_CATEGORIES, pickDuaTranslation, pickDuaExplanation, type DuaCategory } from "@/lib/data/duas";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useAudio } from "@/lib/audio/player";
import { useLanguage } from "@/lib/i18n/language";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";

export const Route = createFileRoute("/_authenticated/duas")({
  head: () => ({ meta: [{ title: "Duʿās — Nūr" }] }),
  component: DuasPage,
});

const ICONS: Record<string, LucideIcon> = {
  sunrise: Sunrise, sunset: Sunset, moon: Moon, compass: Compass,
  "heart-pulse": HeartPulse, sparkles: Sparkles, shield: Shield, sun: Sun, utensils: Utensils,
};

function DuasPage() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const audio = useAudio();
  const { lang } = useLanguage();
  const [active, setActive] = useState<DuaCategory>("morning");

  const { data: bookmarks } = useQuery({
    queryKey: ["bookmarks", "dua", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("bookmarks")
        .select("reference_id")
        .eq("bookmark_type", "dua");
      if (error) throw error;
      return new Set((data ?? []).map((b) => b.reference_id));
    },
  });

  const toggleBookmark = useMutation({
    mutationFn: async (duaId: string) => {
      const isBookmarked = bookmarks?.has(duaId);
      if (isBookmarked) {
        await supabase.from("bookmarks").delete()
          .eq("bookmark_type", "dua").eq("reference_id", duaId);
      } else {
        const dua = DUAS.find((d) => d.id === duaId);
        await supabase.from("bookmarks").insert({
          user_id: user!.id,
          bookmark_type: "dua",
          reference_id: duaId,
          title: dua?.title,
        });
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["bookmarks", "dua"] });
      toast.success("Saved");
    },
  });

  const filtered = useMemo(() => DUAS.filter((d) => d.category === active), [active]);

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Daily Duʿās</p>
          <h1 className="mt-2 font-display text-4xl">Words for every moment</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Authentic supplications to anchor your heart through the day.
          </p>
        </header>

        {/* Category strip */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {DUA_CATEGORIES.map((c) => {
            const Icon = ICONS[c.icon] ?? Sparkles;
            const isActive = c.id === active;
            return (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`glass group relative overflow-hidden rounded-2xl p-4 text-left transition ${
                  isActive ? "ring-1 ring-primary/50 shadow-glow" : ""
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                <p className="mt-2 font-display text-base">{c.label}</p>
                <p className="line-clamp-2 text-[11px] text-muted-foreground">{c.description}</p>
              </button>
            );
          })}
        </div>

        {/* Duas */}
        <div className="mt-8 space-y-4">
          {filtered.length === 0 && (
            <div className="glass rounded-2xl p-10 text-center text-sm text-muted-foreground">
              More duas in this category coming soon.
            </div>
          )}
          {filtered.map((d, i) => {
            const isBm = bookmarks?.has(d.id) ?? false;
            return (
              <motion.article
                key={d.id}
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass relative overflow-hidden rounded-3xl p-7"
              >
                <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-gold opacity-10 blur-3xl" />
                <div className="relative flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gold">{d.title}</p>
                  </div>
                  <Button
                    size="icon" variant="ghost"
                    onClick={() => toggleBookmark.mutate(d.id)}
                    aria-label={isBm ? "Remove bookmark" : "Save dua"}
                  >
                    {isBm ? <BookmarkCheck className="h-4 w-4 text-primary" /> : <Bookmark className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="relative mt-4 text-right font-display text-3xl leading-relaxed sm:text-4xl" dir="rtl" lang="ar">
                  {d.arabic}
                </p>
                <p className="relative mt-4 text-sm italic text-muted-foreground">{d.transliteration}</p>
                <p className="relative mt-2 font-display text-lg">{d.translation}</p>
                <p className="relative mt-3 text-xs text-muted-foreground">— {d.reference}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
