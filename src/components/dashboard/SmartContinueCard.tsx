import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { BookOpen, ArrowRight } from "lucide-react";
import { useUserMemory } from "@/hooks/useUserMemory";
import { SURAHS } from "@/lib/data/quran";

export function SmartContinueCard() {
  const { data: memory } = useUserMemory();
  const last = memory?.last_surah_id
    ? SURAHS.find((s) => s.number === memory.last_surah_id)
    : undefined;

  const title = last ? `Continue Surah ${last.name}` : "Begin with Surah Al-Fātiḥah";
  const subtitle = last
    ? `You left off near ayah ${memory?.last_ayah ?? 1} — pick up where your heart was.`
    : "The chapter you recite in every prayer — a beautiful place to start.";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.05 }}
    >
      <Link
        to="/quran"
        className="glass group relative flex items-center gap-4 overflow-hidden rounded-3xl p-5 transition-all hover:-translate-y-0.5 hover:shadow-elegant"
      >
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-gold text-background shadow-glow">
          <BookOpen className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-[10px] uppercase tracking-wider text-gold">Picking up where you left off</p>
          <h3 className="mt-0.5 font-display text-lg leading-tight">{title}</h3>
          <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
        </div>
        <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
      </Link>
    </motion.div>
  );
}
