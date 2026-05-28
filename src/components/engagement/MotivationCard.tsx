import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw } from "lucide-react";

const QUOTES = [
  { text: "The most beloved deeds to Allah are those done consistently, even if small.", source: "Ḥadīth" },
  { text: "Take account of yourself before you are taken to account.", source: "ʿUmar ibn al-Khaṭṭāb" },
  { text: "Indeed, with hardship comes ease.", source: "Qur'an 94:6" },
  { text: "Whoever takes a path in search of knowledge, Allah makes easy for them a path to Paradise.", source: "Ḥadīth" },
  { text: "Your Lord has not forsaken you, nor does He hate you.", source: "Qur'an 93:3" },
  { text: "Begin again. Mercy is wider than any of your mistakes.", source: "A reminder" },
  { text: "A single sincere step is more beloved than a thousand perfect ones.", source: "A reflection" },
  { text: "The heart polishes with remembrance, as iron polishes with the file.", source: "Imam al-Ghazālī" },
];

export function MotivationCard() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    setIdx(Math.floor(Math.random() * QUOTES.length));
  }, []);
  const q = QUOTES[idx];

  return (
    <div className="glass relative overflow-hidden rounded-3xl p-6">
      <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-gold opacity-20 blur-2xl" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-gold" />
          <p className="text-[11px] uppercase tracking-wider text-gold">A gentle reminder</p>
        </div>
        <button
          onClick={() => setIdx((i) => (i + 1) % QUOTES.length)}
          className="grid h-7 w-7 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          aria-label="Next reminder"
        >
          <RefreshCw className="h-3.5 w-3.5" />
        </button>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.35 }}
        >
          <p className="mt-4 font-display text-xl leading-snug">"{q.text}"</p>
          <p className="mt-3 text-xs text-muted-foreground">— {q.source}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
