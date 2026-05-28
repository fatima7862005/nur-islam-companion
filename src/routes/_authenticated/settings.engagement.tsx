import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowLeft, Flame, BookOpen, Heart, Bell, TrendingUp, Activity } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useNotifications } from "@/lib/services/community";
import { useMyActivity } from "@/lib/services/community";

export const Route = createFileRoute("/_authenticated/settings/engagement")({
  head: () => ({ meta: [{ title: "Engagement insights — Nūr" }] }),
  component: EngagementPage,
});

function EngagementPage() {
  const { profile } = useAuth();
  const { data: notifs } = useNotifications();
  const { data: activity } = useMyActivity();

  const unread = (notifs ?? []).filter((n) => !n.read).length;
  const totalNotifs = (notifs ?? []).length;
  const openRate = totalNotifs ? Math.round(((totalNotifs - unread) / totalNotifs) * 100) : 0;

  const stats = [
    { icon: Flame, label: "Current streak", value: `${profile?.streak_count ?? 0} days`, accent: "from-gold/30 to-gold/5" },
    { icon: TrendingUp, label: "XP earned", value: `${profile?.xp_points ?? 0}`, accent: "from-primary/30 to-primary/5" },
    { icon: Bell, label: "Reminder open rate", value: `${openRate}%`, accent: "from-primary/20 to-gold/10" },
    { icon: BookOpen, label: "Posts shared", value: `${activity?.posts.length ?? 0}`, accent: "from-gold/20 to-primary/10" },
    { icon: Heart, label: "Reactions given", value: `${activity?.reactions.length ?? 0}`, accent: "from-primary/20 to-primary/5" },
    { icon: Activity, label: "Comments", value: `${activity?.comments.length ?? 0}`, accent: "from-gold/20 to-gold/5" },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <header>
        <Link to="/settings" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3 w-3" /> Settings
        </Link>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">Engagement insights</p>
        <h1 className="font-display text-3xl">Your rhythm with Nūr</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          A calm look at how you've been engaging. No comparisons, no leaderboards — just your own pattern.
        </p>
      </header>

      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="glass relative overflow-hidden rounded-3xl p-5"
          >
            <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${s.accent} opacity-60`} />
            <s.icon className="h-5 w-5 text-primary" />
            <p className="mt-3 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</p>
            <p className="mt-1 font-display text-2xl">{s.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="glass mt-8 rounded-3xl p-6">
        <h2 className="font-display text-xl">Retention reflection</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          You've shown up {profile?.streak_count ?? 0} days in a row. Nūr is not a scoreboard — it's a quiet companion.
          Consistency builds itself one small act at a time.
        </p>
      </div>

      <div className="mt-6 text-xs text-muted-foreground">
        <Link to="/settings/emails" className="hover:text-foreground">← Email previews</Link>
      </div>
    </div>
  );
}
