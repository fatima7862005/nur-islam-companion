import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  open: boolean;
  level: number;
  title: string;
  onClose: () => void;
}

export function LevelUpModal({ open, level, title, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const colors = ["#c9a84c", "#a78bfa", "#5cbdb9", "#f8c8d8"];
    confetti({ particleCount: 80, spread: 70, origin: { y: 0.3 }, colors, scalar: 0.8 });
    const t = setTimeout(() => confetti({ particleCount: 40, spread: 100, origin: { y: 0.4 }, colors }), 280);
    return () => clearTimeout(t);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, y: 12, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 20 }}
            className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-primary/30 bg-card p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-primary/30 blur-3xl" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-primary to-primary/60 text-primary-foreground shadow-glow"
            >
              <Sparkles className="h-9 w-9" />
            </motion.div>
            <p className="relative mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">Level up</p>
            <h2 className="relative mt-1 font-serif text-3xl font-semibold text-foreground">Level {level}</h2>
            <p className="relative mt-1 text-base text-primary">{title}</p>
            <p className="relative mt-4 text-sm leading-relaxed text-muted-foreground">
              May this knowledge become a light for you, and for those around you.
            </p>
            <Button className="relative mt-6 w-full" onClick={onClose}>
              Continue learning
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
