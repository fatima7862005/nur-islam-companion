import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, Sparkles, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { DHIKR_PRESETS, DHIKR_CATEGORIES, pickDhikrTranslation, type DhikrCategory } from "@/lib/data/duas";
import { useTodayHabit, useUpsertHabit } from "@/lib/services/api";
import { useLanguage } from "@/lib/i18n/language";
import { LanguageToggle } from "@/components/i18n/LanguageToggle";

export const Route = createFileRoute("/_authenticated/dhikr")({
  head: () => ({ meta: [{ title: "Dhikr — Nūr" }] }),
  component: DhikrPage,
});

const SELECTED_KEY = "nur:dhikr-selected";

function DhikrPage() {
  const { data: habit } = useTodayHabit();
  const upsert = useUpsertHabit();
  const { lang } = useLanguage();

  const [activeCat, setActiveCat] = useState<DhikrCategory | "all">("all");
  const [selectedId, setSelectedId] = useState<string>(DHIKR_PRESETS[0].id);
  const [count, setCount] = useState(0);
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(SELECTED_KEY);
    if (saved) setSelectedId(saved);
  }, []);
  useEffect(() => {
    localStorage.setItem(SELECTED_KEY, selectedId);
    setCount(0);
  }, [selectedId]);

  const visiblePresets = useMemo(
    () => activeCat === "all" ? DHIKR_PRESETS : DHIKR_PRESETS.filter((d) => d.category === activeCat),
    [activeCat],
  );

  const selected = useMemo(
    () => DHIKR_PRESETS.find((d) => d.id === selectedId) ?? DHIKR_PRESETS[0],
    [selectedId],
  );
  const pct = Math.min(100, (count / selected.target) * 100);
  const dailyTotal = habit?.dhikr_count ?? 0;

  const tap = () => {
    setCount((c) => c + 1);
    setPulse((p) => p + 1);
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate?.(8);
    }
    // Save to DB every 5 taps to avoid hammering
    if ((count + 1) % 5 === 0) {
      upsert.mutate({ dhikr_count: dailyTotal + 5 });
    }
  };

  const reset = () => setCount(0);

  return (
    <div className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-70" />
      <div className="relative mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:py-12">
        <header className="text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Tasbīḥ · Dhikr</p>
          <h1 className="mt-2 font-display text-4xl">Remember Allah</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            "Verily, in the remembrance of Allah do hearts find rest." — 13:28
          </p>
          <div className="mt-4 flex justify-center">
            <LanguageToggle size="sm" />
          </div>
        </header>

        {/* Category tabs */}
        <div className="mt-7 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveCat("all")}
            className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
              activeCat === "all"
                ? "border-primary/50 bg-primary/15 text-primary"
                : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
            }`}
          >
            All
          </button>
          {DHIKR_CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.id)}
              className={`rounded-full border px-3.5 py-1 text-xs font-medium transition ${
                activeCat === c.id
                  ? "border-primary/50 bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Preset selector */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {visiblePresets.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelectedId(d.id)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium transition ${
                d.id === selected.id
                  ? "border-primary bg-primary/15 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {d.translit}
            </button>
          ))}
          {visiblePresets.length === 0 && (
            <p className="text-xs text-muted-foreground">No dhikr in this category yet.</p>
          )}
        </div>

        {/* Counter ring */}
        <div className="mt-10 grid place-items-center">
          <button
            onClick={tap}
            className="group relative grid h-72 w-72 place-items-center rounded-full"
            aria-label="Increment dhikr"
          >
            {/* Outer rings */}
            <div className="absolute inset-0 rounded-full border border-border/60" />
            <div className="absolute inset-4 rounded-full border border-border/30" />
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: `conic-gradient(hsl(var(--primary) / 0.85) ${pct * 3.6}deg, transparent 0deg)`,
                mask: "radial-gradient(circle, transparent 56%, black 57%, black 60%, transparent 61%)",
                WebkitMask: "radial-gradient(circle, transparent 56%, black 57%, black 60%, transparent 61%)",
              }}
            />
            <AnimatePresence>
              <motion.div
                key={pulse}
                initial={{ scale: 1, opacity: 0.6 }}
                animate={{ scale: 1.15, opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="pointer-events-none absolute inset-8 rounded-full bg-primary/15"
              />
            </AnimatePresence>
            <div className="relative grid h-52 w-52 place-items-center rounded-full bg-gradient-to-br from-card to-background shadow-glow transition group-active:scale-95">
              <p className="text-right font-display text-3xl text-primary">{selected.arabic}</p>
              <p className="mt-2 font-display text-5xl tabular-nums">{count}</p>
              <p className="text-xs text-muted-foreground">of {selected.target}</p>
            </div>
          </button>
        </div>

        <p
          className="mt-6 text-center text-sm text-muted-foreground"
          lang={lang === "hi" && selected.translation_hi ? "hi" : "en"}
        >
          {selected.translit} — {pickDhikrTranslation(selected, lang)}
        </p>


        {pct >= 100 && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center justify-center gap-2 text-sm text-primary"
          >
            <Check className="h-4 w-4" /> Goal complete — barakAllāhu fīk.
          </motion.p>
        )}

        <div className="mt-8 flex items-center justify-center gap-3">
          <Button variant="ghost" onClick={reset}>
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
          <Button onClick={tap} className="bg-gradient-primary shadow-glow">
            <Sparkles className="h-4 w-4" /> Tap to count
          </Button>
        </div>

        {/* Daily stat */}
        <div className="glass mt-10 rounded-2xl p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Today's total dhikr</span>
            <span className="font-display text-lg">{dailyTotal}</span>
          </div>
          <Progress value={Math.min(100, (dailyTotal / 100) * 100)} className="mt-3 h-1.5" />
          <p className="mt-2 text-xs text-muted-foreground">
            A gentle goal: 100 dhikr daily. Every breath of remembrance counts.
          </p>
        </div>
      </div>
    </div>
  );
}
