import { BookOpen, Users, Flame, Heart, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useLearningPaths } from "@/lib/services/api";
import { useCircles } from "@/lib/services/community";

export function Recommendations() {
  const { data: paths } = useLearningPaths();
  const { data: circles } = useCircles();

  const items = [
    paths?.[0] && {
      to: "/learn" as const, icon: BookOpen, accent: "from-primary/30 to-primary/10",
      eyebrow: "Recommended path", title: paths[0].title,
      body: paths[0].description ?? "A gentle introduction to deepen your roots.",
    },
    circles?.[0] && {
      to: "/circles" as const, icon: Users, accent: "from-gold/30 to-gold/10",
      eyebrow: "A circle for you", title: circles[0].title,
      body: `${circles[0].member_count} members walking together`,
    },
    {
      to: "/dhikr" as const, icon: Flame, accent: "from-primary/20 to-gold/10",
      eyebrow: "A small habit", title: "33 dhikr after Fajr",
      body: "A few minutes of remembrance softens the heart.",
    },
    {
      to: "/duas" as const, icon: Heart, accent: "from-gold/20 to-primary/10",
      eyebrow: "A duʿā for today", title: "Asking for ease",
      body: "Words to carry you through whatever you face.",
    },
  ].filter(Boolean) as Array<{
    to: any; icon: any; accent: string; eyebrow: string; title: string; body: string;
  }>;

  return (
    <section className="mt-6">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-gold">For you</p>
          <h2 className="font-display text-2xl">Chosen with care</h2>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to={it.to} className="glass group relative block overflow-hidden rounded-3xl p-5">
              <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${it.accent} opacity-60`} />
              <it.icon className="h-5 w-5 text-primary" />
              <p className="mt-3 text-[10px] uppercase tracking-wider text-muted-foreground">{it.eyebrow}</p>
              <h3 className="mt-1 font-display text-base leading-tight">{it.title}</h3>
              <p className="mt-2 line-clamp-2 text-xs text-muted-foreground">{it.body}</p>
              <ArrowRight className="mt-3 h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
