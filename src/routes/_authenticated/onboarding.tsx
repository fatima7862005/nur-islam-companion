import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import {
  Sparkles, BookOpen, Moon, Heart, Users, GraduationCap, Baby,
  Sun, Sunrise, Sunset, Star, Languages, Brain, History, Compass,
  Check, ArrowRight, ArrowLeft, Loader2,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: "Welcome — Nūr" }] }),
  component: OnboardingPage,
});

const TOTAL_STEPS = 8;

type Level = "beginner" | "intermediate" | "advanced" | "revert" | "parent";
type Lang = "en" | "ur" | "ar" | "hi" | "ml" | "ta";

const LEVELS: { id: Level; icon: any; title: string; desc: string }[] = [
  { id: "beginner", icon: Sparkles, title: "Beginner", desc: "Just starting to learn" },
  { id: "intermediate", icon: BookOpen, title: "Intermediate", desc: "I know the basics" },
  { id: "advanced", icon: GraduationCap, title: "Advanced", desc: "Deepening my knowledge" },
  { id: "revert", icon: Heart, title: "Revert / New Muslim", desc: "Beginning a new journey" },
  { id: "parent", icon: Baby, title: "Parent teaching children", desc: "Guiding my family" },
];

const GOALS = [
  { id: "quran", icon: BookOpen, label: "Learn Quran" },
  { id: "salah", icon: Moon, label: "Improve Salah" },
  { id: "habits", icon: Star, label: "Build Islamic habits" },
  { id: "arabic", icon: Languages, label: "Learn Arabic" },
  { id: "hadith", icon: Brain, label: "Understand Hadith" },
  { id: "seerah", icon: Compass, label: "Learn Seerah" },
  { id: "motivation", icon: Sun, label: "Daily Motivation" },
  { id: "spiritual", icon: Heart, label: "Spiritual Growth" },
  { id: "history", icon: History, label: "Islamic History" },
  { id: "memorize", icon: Sparkles, label: "Memorization" },
];

const COMMITMENTS = [
  { mins: 5, icon: Sunrise, label: "5 minutes", note: "A gentle start" },
  { mins: 10, icon: Sun, label: "10 minutes", note: "Most popular" },
  { mins: 20, icon: Sunset, label: "20 minutes", note: "Steady growth" },
  { mins: 30, icon: Star, label: "30+ minutes", note: "Deep commitment" },
];

const LANGUAGES: { id: Lang; label: string; native: string }[] = [
  { id: "en", label: "English", native: "English" },
  { id: "ur", label: "Urdu", native: "اردو" },
  { id: "ar", label: "Arabic", native: "العربية" },
  { id: "hi", label: "Hindi", native: "हिन्दी" },
  { id: "ml", label: "Malayalam", native: "മലയാളം" },
  { id: "ta", label: "Tamil", native: "தமிழ்" },
];

function OnboardingPage() {
  const { user, profile, refreshProfile } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState(0);
  const [level, setLevel] = useState<Level | null>(null);
  const [goals, setGoals] = useState<string[]>([]);
  const [commitment, setCommitment] = useState<number | null>(null);
  const [language, setLanguage] = useState<Lang>("en");
  const [saving, setSaving] = useState(false);

  // Hydrate from existing profile (resume where left off)
  useEffect(() => {
    if (!profile) return;
    if (profile.onboarding_completed) {
      navigate({ to: "/dashboard", replace: true });
      return;
    }
    setStep(profile.onboarding_step ?? 0);
    if (profile.learning_level) setLevel(profile.learning_level as Level);
    if (profile.goals?.length) setGoals(profile.goals);
    if (profile.daily_commitment_minutes) setCommitment(profile.daily_commitment_minutes);
    if (profile.preferred_language) setLanguage(profile.preferred_language as Lang);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile?.id]);

  async function persist(patch: Record<string, unknown>) {
    if (!user) return;
    const { error } = await supabase.from("profiles").update(patch as never).eq("id", user.id);
    if (error) toast.error(error.message);
    await refreshProfile();
  }

  async function next() {
    setSaving(true);
    const newStep = Math.min(step + 1, TOTAL_STEPS - 1);
    const patch: Record<string, unknown> = { onboarding_step: newStep };
    if (step === 1 && level) patch.learning_level = level;
    if (step === 2) patch.goals = goals;
    if (step === 3 && commitment != null) patch.daily_commitment_minutes = commitment;
    if (step === 4) patch.preferred_language = language;
    await persist(patch);
    setSaving(false);
    setStep(newStep);
  }

  async function finish() {
    setSaving(true);
    await persist({ onboarding_completed: true, onboarding_step: TOTAL_STEPS - 1 });
    setSaving(false);
    navigate({ to: "/dashboard", replace: true });
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  const canNext = useMemo(() => {
    if (step === 1) return !!level;
    if (step === 2) return goals.length > 0;
    if (step === 3) return commitment != null;
    return true;
  }, [step, level, goals, commitment]);

  return (
    <div className="bg-hero relative min-h-screen overflow-hidden">
      {/* Ambient orbs */}
      <div aria-hidden className="pointer-events-none absolute -left-40 top-10 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl animate-float" />
      <div aria-hidden className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-gold/20 blur-3xl animate-float" style={{ animationDelay: "2.5s" }} />

      <div className="relative mx-auto flex min-h-screen max-w-2xl flex-col px-5 py-8 sm:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Logo />
          {step > 0 && step < TOTAL_STEPS - 1 && (
            <button onClick={back} className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
          )}
        </div>

        {/* Progress */}
        <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-muted/50">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-primary to-gold"
            initial={false}
            animate={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }}
            transition={{ type: "spring", stiffness: 100, damping: 20 }}
          />
        </div>
        <p className="mt-2 text-xs text-muted-foreground">Step {step + 1} of {TOTAL_STEPS}</p>

        {/* Steps */}
        <div className="flex flex-1 items-center py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="w-full"
            >
              {step === 0 && <StepWelcome onNext={next} />}
              {step === 1 && <StepLevel value={level} onChange={setLevel} />}
              {step === 2 && <StepGoals value={goals} onChange={setGoals} />}
              {step === 3 && <StepCommitment value={commitment} onChange={setCommitment} />}
              {step === 4 && <StepLanguage value={language} onChange={setLanguage} />}
              {step === 5 && <StepMotivation level={level} goals={goals} commitment={commitment} />}
              {step === 6 && <StepGenerating onDone={() => setStep(7)} />}
              {step === 7 && <StepCompletion onEnter={finish} saving={saving} />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom CTA (except welcome which has its own, and generating which auto-advances, and completion which has its own) */}
        {step > 0 && step !== 6 && step !== 7 && (
          <div className="pb-4">
            <Button
              variant="hero"
              size="xl"
              className="w-full"
              disabled={!canNext || saving}
              onClick={next}
            >
              {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Continue <ArrowRight className="h-5 w-5" /></>}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- Steps ---------------- */

function StepWelcome({ onNext }: { onNext: () => void }) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1, type: "spring" }}
        className="mx-auto mb-8 grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-primary/30 to-gold/30 backdrop-blur-xl shadow-glow"
      >
        <Sparkles className="h-10 w-10 text-primary" />
      </motion.div>
      <h1 className="font-display text-4xl leading-tight sm:text-5xl">
        Begin your journey of <span className="bg-gradient-to-r from-primary to-gold bg-clip-text text-transparent">knowledge and faith</span>.
      </h1>
      <p className="mx-auto mt-5 max-w-md text-base text-muted-foreground sm:text-lg">
        A peaceful, personal space to grow closer to Allah — one gentle step at a time.
      </p>
      <Button variant="hero" size="xl" className="mt-10" onClick={onNext}>
        Get Started <ArrowRight className="h-5 w-5" />
      </Button>
    </div>
  );
}

function StepLevel({ value, onChange }: { value: Level | null; onChange: (l: Level) => void }) {
  return (
    <div>
      <StepHeader title="How familiar are you with Islam?" subtitle="We'll personalize everything to where you are right now." />
      <div className="mt-8 space-y-3">
        {LEVELS.map((l, i) => (
          <SelectCard
            key={l.id}
            icon={l.icon}
            title={l.title}
            desc={l.desc}
            selected={value === l.id}
            onClick={() => onChange(l.id)}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}

function StepGoals({ value, onChange }: { value: string[]; onChange: (g: string[]) => void }) {
  function toggle(id: string) {
    onChange(value.includes(id) ? value.filter((x) => x !== id) : [...value, id]);
  }
  return (
    <div>
      <StepHeader title="What would you like to improve?" subtitle="Pick as many as you'd like — your path adapts." />
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2">
        {GOALS.map((g, i) => {
          const selected = value.includes(g.id);
          const Icon = g.icon;
          return (
            <motion.button
              key={g.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => toggle(g.id)}
              className={`relative rounded-2xl border p-4 text-left backdrop-blur-xl transition-all ${
                selected
                  ? "border-primary bg-primary/10 shadow-glow"
                  : "border-border/50 bg-card/40 hover:border-border"
              }`}
            >
              <div className={`grid h-9 w-9 place-items-center rounded-xl ${selected ? "bg-primary text-primary-foreground" : "bg-muted/60 text-foreground"}`}>
                <Icon className="h-4.5 w-4.5" />
              </div>
              <p className="mt-3 text-sm font-medium leading-snug">{g.label}</p>
              {selected && (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check className="h-3 w-3" />
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepCommitment({ value, onChange }: { value: number | null; onChange: (n: number) => void }) {
  return (
    <div>
      <StepHeader title="How much time can you give each day?" subtitle="Small, consistent steps build lasting knowledge." />
      <div className="mt-8 space-y-3">
        {COMMITMENTS.map((c, i) => (
          <SelectCard
            key={c.mins}
            icon={c.icon}
            title={c.label}
            desc={c.note}
            selected={value === c.mins}
            onClick={() => onChange(c.mins)}
            index={i}
          />
        ))}
      </div>
    </div>
  );
}

function StepLanguage({ value, onChange }: { value: Lang; onChange: (l: Lang) => void }) {
  return (
    <div>
      <StepHeader title="Choose your language" subtitle="Learn in the language closest to your heart." />
      <div className="mt-8 grid grid-cols-2 gap-3">
        {LANGUAGES.map((l, i) => {
          const selected = value === l.id;
          return (
            <motion.button
              key={l.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onChange(l.id)}
              className={`rounded-2xl border p-5 text-left backdrop-blur-xl transition-all ${
                selected ? "border-primary bg-primary/10 shadow-glow" : "border-border/50 bg-card/40 hover:border-border"
              }`}
            >
              <p className="font-display text-xl">{l.native}</p>
              <p className="mt-1 text-xs text-muted-foreground">{l.label}</p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

function StepMotivation({ level, goals, commitment }: { level: Level | null; goals: string[]; commitment: number | null }) {
  const message = useMemo(() => {
    if (level === "revert") return "Welcome home. Every great journey begins with a single, sincere step.";
    if (level === "parent") return "The seeds you plant today will bloom for generations, in shā Allāh.";
    if (commitment && commitment >= 20) return "Your dedication is a quiet kind of strength. Allah loves consistency.";
    if (goals.includes("quran") || goals.includes("memorize")) return "The Quran will walk with you. Take it gently, take it daily.";
    return "Small, consistent steps lead to lasting knowledge.";
  }, [level, goals, commitment]);

  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring" }}
        className="mx-auto mb-8 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-gold/40 to-primary/30 shadow-glow"
      >
        <Heart className="h-8 w-8 text-gold" />
      </motion.div>
      <h2 className="font-display text-3xl sm:text-4xl">A word for you</h2>
      <p className="mx-auto mt-6 max-w-lg font-display text-2xl italic leading-relaxed text-foreground/90">
        “{message}”
      </p>
      <p className="mx-auto mt-6 max-w-md text-sm text-muted-foreground">
        We've shaped your journey around your goals. Let's bring it to life.
      </p>
    </div>
  );
}

function StepGenerating({ onDone }: { onDone: () => void }) {
  const messages = [
    "Preparing your learning journey…",
    "Building your personalized experience…",
    "Organizing your daily goals…",
    "Almost ready…",
  ];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((i) => {
        if (i >= messages.length - 1) {
          clearInterval(interval);
          setTimeout(onDone, 700);
          return i;
        }
        return i + 1;
      });
    }, 900);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="mx-auto mb-10 grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-primary/20 via-gold/20 to-primary/20"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-primary to-gold shadow-glow"
        >
          <Sparkles className="h-7 w-7 text-primary-foreground" />
        </motion.div>
      </motion.div>
      <AnimatePresence mode="wait">
        <motion.p
          key={idx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          className="font-display text-2xl"
        >
          {messages[idx]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}

function StepCompletion({ onEnter, saving }: { onEnter: () => void; saving: boolean }) {
  return (
    <div className="text-center">
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 12 }}
        className="mx-auto mb-8 grid h-28 w-28 place-items-center rounded-full bg-gradient-to-br from-gold to-primary shadow-glow"
      >
        <Check className="h-12 w-12 text-primary-foreground" strokeWidth={3} />
      </motion.div>
      <h2 className="font-display text-3xl sm:text-4xl">Your journey begins today.</h2>
      <p className="mx-auto mt-4 max-w-md text-muted-foreground">
        Welcome to Nūr. We've prepared a beautiful path just for you.
      </p>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <FeatureChip icon={Star} title="Streaks" desc="Build a daily rhythm" />
        <FeatureChip icon={Sparkles} title="XP & Levels" desc="Grow as you learn" />
      </div>

      <Button variant="hero" size="xl" className="mt-10 w-full" onClick={onEnter} disabled={saving}>
        {saving ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Enter Nūr <ArrowRight className="h-5 w-5" /></>}
      </Button>
    </div>
  );
}

/* ---------------- Helpers ---------------- */

function StepHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center">
      <h2 className="font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground sm:text-base">{subtitle}</p>
    </div>
  );
}

function SelectCard({
  icon: Icon, title, desc, selected, onClick, index,
}: {
  icon: any; title: string; desc: string; selected: boolean; onClick: () => void; index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left backdrop-blur-xl transition-all ${
        selected ? "border-primary bg-primary/10 shadow-glow" : "border-border/50 bg-card/40 hover:border-border"
      }`}
    >
      <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${selected ? "bg-primary text-primary-foreground" : "bg-muted/60 text-foreground"}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <p className="font-medium">{title}</p>
        <p className="text-xs text-muted-foreground">{desc}</p>
      </div>
      <div className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${selected ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>
        {selected && <Check className="h-3.5 w-3.5" />}
      </div>
    </motion.button>
  );
}

function FeatureChip({ icon: Icon, title, desc }: { icon: any; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-border/50 bg-card/40 p-4 text-left backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-primary/20 to-gold/20">
          <Icon className="h-4 w-4 text-primary" />
        </div>
        <div>
          <p className="text-sm font-medium">{title}</p>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
    </div>
  );
}
