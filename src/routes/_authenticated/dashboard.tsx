import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import {
  BookOpen, Sparkles, Moon, Users, User, Flame, Trophy, Star,
  Heart, Share2, Volume2, Check, ArrowRight, Sun, Sunrise, Sunset,
  Award, Target, Clock, TrendingUp, Bookmark, BookMarked,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import {
  useTodayHabit, useUpsertHabit, useLearningPaths,
  useUserAchievements, useAchievements,
} from "@/lib/services/api";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { PremiumDashboardWidgets } from "@/components/premium/PremiumDashboardWidgets";
import { AiUsageMeter } from "@/components/premium/AiUsageMeter";
import { PremiumBadge } from "@/components/premium/PremiumBadge";
import { useCurrentPlan } from "@/lib/services/premium";
import { Skeleton } from "@/components/ui/skeleton";
import type { SalahStatus } from "@/lib/types/database";
import { AiRecommendations } from "@/components/dashboard/AiRecommendations";
import { ReEngagementCard } from "@/components/dashboard/ReEngagementCard";
import { Recommendations } from "@/components/dashboard/Recommendations";
import { DailyCompanionCard } from "@/components/dashboard/DailyCompanionCard";
import { SmartContinueCard } from "@/components/dashboard/SmartContinueCard";
import { StreakProtection } from "@/components/engagement/StreakProtection";
import { WelcomeBackCard } from "@/components/engagement/WelcomeBackCard";
import { ContinueListening } from "@/components/dashboard/ContinueListening";
import { DailyMissions, type Mission } from "@/components/gamification/DailyMissions";
import { LevelUpModal } from "@/components/gamification/LevelUpModal";
import { levelForXp } from "@/lib/gamification/levels";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Home — Nūr" }] }),
  component: Dashboard,
});

// ---------- Static content ----------
const MOTIVATIONS = [
  "One small step daily creates lasting faith.",
  "May your knowledge grow today.",
  "The most beloved deeds to Allah are those done consistently.",
  "Every verse you reflect on plants a light in your heart.",
  "Seek knowledge from the cradle to the grave.",
];

const VERSE = {
  arabic: "إِنَّ مَعَ ٱلْعُسْرِ يُسْرًۭا",
  translation: "Indeed, with hardship comes ease.",
  reference: "Qur'an 94:6",
  reflection:
    "Every difficulty you face today carries within it the seed of ease. Trust the timing of Allah.",
};

const PRAYERS = [
  { name: "Fajr", time: "05:12", key: "fajr" as const, icon: Sunrise },
  { name: "Dhuhr", time: "12:42", key: "dhuhr" as const, icon: Sun },
  { name: "Asr", time: "16:08", key: "asr" as const, icon: Sun },
  { name: "Maghrib", time: "18:34", key: "maghrib" as const, icon: Sunset },
  { name: "Isha", time: "20:02", key: "isha" as const, icon: Moon },
];

const QUICK_LINKS = [
  { to: "/learn", label: "Continue Learning", icon: BookOpen },
  { to: "/ai-teacher", label: "Ask AI Teacher", icon: Sparkles },
  { to: "/prayer", label: "Prayer", icon: Moon },
  { to: "/community", label: "Community", icon: Users },
  { to: "/profile", label: "Profile", icon: User },
] as const;

// ---------- Helpers ----------
function greetingFor(hour: number) {
  if (hour < 5) return "A peaceful night";
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  if (hour < 20) return "Good evening";
  return "Peaceful night";
}

const fade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

// ---------- Component ----------
function Dashboard() {
  const { profile, user } = useAuth();
  const { data: habit, isLoading: habitLoading } = useTodayHabit();
  const upsertHabit = useUpsertHabit();
  const { data: paths } = useLearningPaths();
  const { data: achievements } = useAchievements();
  const { data: unlocked } = useUserAchievements();

  // Avoid SSR hydration mismatch — compute time-dependent things after mount
  const [hour, setHour] = useState<number | null>(null);
  const [motivationIdx, setMotivationIdx] = useState(0);
  useEffect(() => {
    setHour(new Date().getHours());
    setMotivationIdx(Math.floor(Math.random() * MOTIVATIONS.length));
  }, []);

  const greeting = hour === null ? "As-salāmu ʿalaykum" : greetingFor(hour);
  const motivation = MOTIVATIONS[motivationIdx];

  const salah = (habit?.salah_completed ?? {
    fajr: false, dhuhr: false, asr: false, maghrib: false, isha: false,
  }) as unknown as SalahStatus;
  const completedPrayers = Object.values(salah).filter(Boolean).length;

  const habitItems = [
    { key: "salah", label: "Salah", icon: Moon, done: completedPrayers >= 5,
      progress: (completedPrayers / 5) * 100 },
    { key: "quran", label: "Qur'an", icon: BookOpen, done: (habit?.quran_reading ?? 0) > 0,
      progress: Math.min(100, ((habit?.quran_reading ?? 0) / 15) * 100) },
    { key: "dhikr", label: "Dhikr", icon: Sparkles, done: (habit?.dhikr_count ?? 0) >= 33,
      progress: Math.min(100, ((habit?.dhikr_count ?? 0) / 100) * 100) },
    { key: "charity", label: "Charity", icon: Heart, done: false, progress: 0 },
    { key: "study", label: "Study", icon: Award, done: false, progress: 0 },
  ];
  const habitsCompletedCount = habitItems.filter((h) => h.done).length;
  const dailyPercent = Math.round(
    (habitsCompletedCount / habitItems.length) * 100,
  );

  // Level-up detection via XP-derived level (in case profile.current_level lags)
  const xp = profile?.xp_points ?? 0;
  const derived = useMemo(() => levelForXp(xp), [xp]);
  const effectiveLevel = Math.max(profile?.current_level ?? 1, derived.level);

  const [levelUpOpen, setLevelUpOpen] = useState(false);
  useEffect(() => {
    if (!user?.id) return;
    const key = `nur:lastLevel:${user.id}`;
    const prev = Number(localStorage.getItem(key) ?? "0");
    if (prev === 0) {
      localStorage.setItem(key, String(effectiveLevel));
      return;
    }
    if (effectiveLevel > prev) {
      setLevelUpOpen(true);
      localStorage.setItem(key, String(effectiveLevel));
    }
  }, [effectiveLevel, user?.id]);

  const xpThisLevel = xp - derived.minXp;
  const xpToNext = Math.max(1, derived.nextXp - derived.minXp);

  const recommendedPath = paths?.[0];

  // Daily missions — derived from real habit + lesson signals
  const missions: Mission[] = [
    {
      id: "salah",
      title: "Complete all 5 prayers",
      description: `${completedPrayers} of 5 done today`,
      done: completedPrayers >= 5,
      xp: 50,
      icon: Moon,
      href: "/dashboard",
    },
    {
      id: "quran",
      title: "Read Qur'an for 10 minutes",
      description: `${habit?.quran_reading ?? 0} min today`,
      done: (habit?.quran_reading ?? 0) >= 10,
      xp: 25,
      icon: BookOpen,
      href: "/quran",
    },
    {
      id: "dhikr",
      title: "Make 33 dhikr",
      description: `${habit?.dhikr_count ?? 0} so far`,
      done: (habit?.dhikr_count ?? 0) >= 33,
      xp: 15,
      icon: Sparkles,
      href: "/dashboard",
    },
    {
      id: "learn",
      title: "Continue a lesson",
      description: recommendedPath?.title ?? "Pick up where you left off",
      done: false,
      xp: 30,
      icon: BookMarked,
      href: "/learn",
    },
  ];


  return (
    <div className="relative min-h-screen">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-hero opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 pattern-geometric opacity-[0.04]" />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* SECTION 1 — Personalized header */}
        <motion.header {...fade} className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="relative grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
              <span className="font-display text-2xl text-primary-foreground">
                {(profile?.full_name ?? user?.email ?? "F")[0].toUpperCase()}
              </span>
              <span className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-gradient-gold text-[10px] font-semibold text-gold-foreground shadow-gold">
                {profile?.current_level ?? 1}
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-gold">{greeting}</p>
              <h1 className="flex items-center gap-2 font-display text-3xl sm:text-4xl">
                {profile?.full_name ?? "Friend"}
                <PlanBadge />
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">{motivation}</p>
            </div>
          </div>



          <div className="flex items-center gap-3">
            <Pill icon={Flame} label={`${profile?.streak_count ?? 0} day streak`} accent="gold" />
            <Pill icon={Star} label={`${profile?.xp_points ?? 0} XP`} />
          </div>
        </motion.header>

        {/* SECTION 2 — Daily progress overview */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.05 }}
          className="mt-8 grid gap-4 lg:grid-cols-3">
          <div className="glass rounded-3xl p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-muted-foreground">Today</p>
                <h2 className="mt-1 font-display text-2xl">Your daily journey</h2>
              </div>
              <CircularProgress value={dailyPercent} />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <MiniStat icon={Check} label="Habits" value={`${habitsCompletedCount}/${habitItems.length}`} />
              <MiniStat icon={BookOpen} label="Lessons" value="0" />
              <MiniStat icon={Star} label="XP today" value="0" />
              <MiniStat icon={Flame} label="Streak" value={`${profile?.streak_count ?? 0}`} />
            </div>
          </div>

          {/* Streak & XP */}
          <div className="glass rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Level {profile?.current_level ?? 1}</p>
              <Trophy className="h-4 w-4 text-gold" />
            </div>
            <p className="mt-2 font-display text-3xl">{profile?.xp_points ?? 0} <span className="text-base text-muted-foreground">XP</span></p>
            <div className="mt-4">
              <Progress value={(xpThisLevel / xpToNext) * 100} className="h-2" />
              <p className="mt-2 text-xs text-muted-foreground">
                {xpToNext - xpThisLevel} XP to level {(profile?.current_level ?? 1) + 1}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-accent/50 px-3 py-2 text-xs text-foreground">
              <Flame className="h-4 w-4 text-gold" />
              {profile?.streak_count ?? 0} day streak — keep the light burning.
            </div>
          </div>
        </motion.section>

        {/* SECTION 3 — Continue learning */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.1 }}
          className="mt-6 grid gap-4 lg:grid-cols-3">
          <div className="glass relative overflow-hidden rounded-3xl p-6 lg:col-span-2">
            <div className="absolute inset-0 bg-gradient-primary opacity-[0.08]" />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-wider text-primary">Continue</p>
                <h2 className="mt-1 font-display text-2xl">
                  {recommendedPath?.title ?? "Foundations of Faith"}
                </h2>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  {recommendedPath?.description ?? "Begin your journey with the pillars of Islamic knowledge — at your own pace."}
                </p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />~ 8 min</span>
                  <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 text-gold" />+ 25 XP</span>
                </div>
                <Button asChild className="mt-5 bg-gradient-primary shadow-glow">
                  <Link to="/learn">Continue learning <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              </div>
              <div className="grid h-32 w-32 shrink-0 place-items-center rounded-3xl bg-gradient-primary shadow-glow">
                <BookOpen className="h-12 w-12 text-primary-foreground" />
              </div>
            </div>
            <div className="relative mt-6">
              <Progress value={35} className="h-1.5" />
              <p className="mt-2 text-xs text-muted-foreground">35% complete · Lesson 3 of 9</p>
            </div>
          </div>

          {/* Motivation widget */}
          <div className="glass relative overflow-hidden rounded-3xl p-6">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-gold opacity-20 blur-2xl" />
            <Sparkles className="h-5 w-5 text-gold" />
            <p className="mt-4 font-display text-xl leading-snug">
              "Take account of yourself before you are taken to account."
            </p>
            <p className="mt-3 text-xs text-muted-foreground">— ʿUmar ibn al-Khaṭṭāb</p>
          </div>
        </motion.section>

        {/* Daily Islamic Companion */}
        <div className="mt-6">
          <DailyCompanionCard />
        </div>

        {/* Smart continue (memory-aware) */}
        <div className="mt-4">
          <SmartContinueCard />
        </div>

        {/* Welcome back (inactivity recovery) */}
        <div className="mt-6 space-y-4">
          <WelcomeBackCard />
          <StreakProtection />
          <ContinueListening />
        </div>

        {/* Re-engagement nudge */}
        <motion.div {...fade} transition={{ ...fade.transition, delay: 0.11 }} className="mt-6">
          <ReEngagementCard />
        </motion.div>

        {/* AI-curated recommendations */}
        <motion.div {...fade} transition={{ ...fade.transition, delay: 0.12 }}>
          <AiRecommendations />
        </motion.div>

        {/* Personalized recommendations */}
        <motion.div {...fade} transition={{ ...fade.transition, delay: 0.125 }}>
          <Recommendations />
        </motion.div>

        {/* Today's missions */}
        <motion.div {...fade} transition={{ ...fade.transition, delay: 0.13 }} className="mt-6">
          <DailyMissions missions={missions} />
        </motion.div>




        {/* SECTION 4 — Daily Islamic habits */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.15 }} className="mt-6">
          <SectionHeader title="Daily habits" subtitle="Small consistent acts, lasting light." />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {habitLoading
              ? Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)
              : habitItems.map((h) => (
                <HabitCard
                  key={h.key}
                  label={h.label}
                  icon={h.icon}
                  done={h.done}
                  progress={h.progress}
                  onToggle={() => {
                    if (h.key === "quran") {
                      upsertHabit.mutate({ quran_reading: (habit?.quran_reading ?? 0) + 5 });
                    } else if (h.key === "dhikr") {
                      upsertHabit.mutate({ dhikr_count: (habit?.dhikr_count ?? 0) + 33 });
                    } else if (h.key === "salah") {
                      const next = { ...salah, fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true };
                      upsertHabit.mutate({ salah_completed: next as unknown as DailyHabitJson });
                    }
                  }}
                />
              ))}
          </div>
        </motion.section>

        {/* SECTION 5 — Prayer tracker */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.2 }} className="mt-6">
          <SectionHeader title="Prayer" subtitle={`${completedPrayers} of 5 completed today`} />
          <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {PRAYERS.map((p) => {
              const done = salah[p.key];
              return (
                <button
                  key={p.key}
                  onClick={() => {
                    const next = { ...salah, [p.key]: !done };
                    upsertHabit.mutate({ salah_completed: next as unknown as DailyHabitJson });
                  }}
                  className={`group glass rounded-2xl p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-soft ${
                    done ? "ring-1 ring-primary/40" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <p.icon className={`h-4 w-4 ${done ? "text-primary" : "text-muted-foreground"}`} />
                    {done && (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-primary">
                        <Check className="h-3 w-3 text-primary-foreground" />
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-display text-lg">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.time}</p>
                </button>
              );
            })}
          </div>
        </motion.section>

        {/* SECTION 8 — Quran reflection */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.25 }} className="mt-6">
          <div className="glass relative overflow-hidden rounded-3xl p-8">
            <div className="absolute inset-0 bg-gradient-primary opacity-[0.06]" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-gold opacity-10 blur-3xl" />
            <div className="relative">
              <p className="text-xs uppercase tracking-[0.2em] text-gold">Verse of the day</p>
              <p className="mt-6 text-right font-display text-4xl leading-relaxed sm:text-5xl">
                {VERSE.arabic}
              </p>
              <p className="mt-6 font-display text-xl">{VERSE.translation}</p>
              <p className="mt-1 text-xs text-muted-foreground">{VERSE.reference}</p>
              <p className="mt-4 max-w-2xl text-sm text-muted-foreground">{VERSE.reflection}</p>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <Button variant="ghost" size="sm"><Volume2 className="h-4 w-4" /> Listen</Button>
                <Button variant="ghost" size="sm"><Bookmark className="h-4 w-4" /> Save</Button>
                <Button variant="ghost" size="sm"><Share2 className="h-4 w-4" /> Share</Button>
              </div>
            </div>
          </div>
        </motion.section>

        {/* SECTION 7 — Recommended lessons */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.3 }} className="mt-6">
          <SectionHeader title="For you" subtitle="Personalized to your goals" />
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {(paths?.slice(0, 3) ?? Array.from({ length: 3 }).map((_, i) => ({
              id: `placeholder-${i}`,
              title: ["Pillars of Faith", "Tajwīd Foundations", "Stories of the Prophets"][i],
              description: "A gentle, structured path to deepen understanding.",
              difficulty_level: ["beginner", "intermediate", "beginner"][i],
              estimated_duration: 30 + i * 15,
            }))).map((p, i) => (
              <LessonCard key={p.id} title={p.title} description={p.description ?? ""}
                level={p.difficulty_level ?? "beginner"} duration={p.estimated_duration ?? 30} xp={20 + i * 10} />
            ))}
          </div>
        </motion.section>

        {/* SECTION 10 — Achievements */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.35 }} className="mt-6">
          <SectionHeader title="Achievements" subtitle={`${unlocked?.length ?? 0} unlocked`} />
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(achievements?.slice(0, 4) ?? [
              { id: "a1", title: "First Steps", description: "Complete onboarding" },
              { id: "a2", title: "7 Day Streak", description: "A week of consistency" },
              { id: "a3", title: "First Lesson", description: "Begin your journey" },
              { id: "a4", title: "Reflective Heart", description: "Read 30 verses" },
            ]).map((a, i) => {
              const isUnlocked = unlocked?.some((u) => u.achievement_id === a.id);
              return (
                <div key={a.id} className={`glass rounded-2xl p-5 ${isUnlocked ? "" : "opacity-60"}`}>
                  <div className={`grid h-10 w-10 place-items-center rounded-xl ${isUnlocked ? "bg-gradient-gold shadow-gold" : "bg-accent"}`}>
                    <Trophy className={`h-5 w-5 ${isUnlocked ? "text-gold-foreground" : "text-muted-foreground"}`} />
                  </div>
                  <p className="mt-3 font-display text-lg">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.description}</p>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* SECTION 11 — Quick access */}
        <motion.section {...fade} transition={{ ...fade.transition, delay: 0.4 }} className="mt-6 mb-4">
          <SectionHeader title="Quick access" />
          <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {QUICK_LINKS.map((q) => (
              <Link key={q.to} to={q.to}
                className="glass group flex items-center gap-3 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                  <q.icon className="h-5 w-5" />
                </span>
                <span className="text-sm font-medium">{q.label}</span>
                <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </motion.section>

        {/* Premium — AI usage + personalized widgets */}
        <motion.section {...fade} className="mt-10 space-y-6">
          <div className="grid gap-4 lg:grid-cols-3">
            <div className="lg:col-span-1">
              <AiUsageMeter />
            </div>
            <div className="lg:col-span-2">
              <PremiumDashboardWidgets />
            </div>
          </div>
        </motion.section>
      </div>


      <LevelUpModal
        open={levelUpOpen}
        level={effectiveLevel}
        title={derived.title}
        onClose={() => setLevelUpOpen(false)}
      />
    </div>
  );
}

// Use a permissive JSON-compatible alias for upsert payloads
type DailyHabitJson = Parameters<ReturnType<typeof useUpsertHabit>["mutate"]>[0]["salah_completed"];

// ---------- Sub-components ----------
function PlanBadge() {
  const { plan } = useCurrentPlan();
  if (plan === "free") return null;
  return <PremiumBadge plan={plan} />;
}

function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex items-end justify-between">

      <div>
        <h2 className="font-display text-2xl">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
    </div>
  );
}

function Pill({ icon: Icon, label, accent }: { icon: React.ElementType; label: string; accent?: "gold" }) {
  return (
    <div className={`glass flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium ${
      accent === "gold" ? "text-foreground" : "text-foreground"
    }`}>
      <Icon className={`h-4 w-4 ${accent === "gold" ? "text-gold" : "text-primary"}`} />
      {label}
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-accent/40 p-3">
      <Icon className="h-4 w-4 text-primary" />
      <p className="mt-2 font-display text-xl">{value}</p>
      <p className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}

function CircularProgress({ value }: { value: number }) {
  const size = 88, stroke = 8, r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  return (
    <div className="relative grid h-22 w-22 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke}
          className="fill-none stroke-accent" />
        <motion.circle cx={size / 2} cy={size / 2} r={r} strokeWidth={stroke}
          strokeLinecap="round" className="fill-none stroke-primary"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: "easeOut" }} />
      </svg>
      <span className="absolute font-display text-xl">{value}%</span>
    </div>
  );
}

function HabitCard({ label, icon: Icon, done, progress, onToggle }: {
  label: string; icon: React.ElementType; done: boolean; progress: number; onToggle: () => void;
}) {
  return (
    <motion.button whileTap={{ scale: 0.97 }} onClick={onToggle}
      className={`glass relative overflow-hidden rounded-2xl p-4 text-left transition-all hover:shadow-soft ${
        done ? "ring-1 ring-primary/40" : ""
      }`}>
      <div className="flex items-center justify-between">
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${
          done ? "bg-gradient-primary shadow-glow" : "bg-accent"
        }`}>
          <Icon className={`h-4 w-4 ${done ? "text-primary-foreground" : "text-foreground"}`} />
        </span>
        {done && <Check className="h-4 w-4 text-primary" />}
      </div>
      <p className="mt-3 font-display text-lg">{label}</p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-accent">
        <motion.div className="h-full bg-gradient-primary"
          initial={{ width: 0 }} animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }} />
      </div>
      <p className="mt-1 text-[11px] text-muted-foreground">{Math.round(progress)}%</p>
    </motion.button>
  );
}

function LessonCard({ title, description, level, duration, xp }: {
  title: string; description: string; level: string; duration: number; xp: number;
}) {
  return (
    <motion.div whileHover={{ y: -4 }} className="glass group relative overflow-hidden rounded-3xl p-5 transition-shadow hover:shadow-soft">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-primary opacity-10" />
      <div className="relative grid h-20 w-20 place-items-center rounded-2xl bg-gradient-primary shadow-glow">
        <BookOpen className="h-8 w-8 text-primary-foreground" />
      </div>
      <p className="mt-4 font-display text-xl">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{description}</p>
      <div className="mt-4 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Target className="h-3.5 w-3.5" />{level}</span>
        <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{duration}m</span>
        <span className="flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5 text-gold" />+{xp} XP</span>
      </div>
    </motion.div>
  );
}
