import { Volume2, Pause } from "lucide-react";
import { useSpeak } from "@/hooks/useSpeak";

export interface AyahRef {
  surah?: string | number;
  surahName?: string;
  ayah?: number;
  arabic?: string;
  translation?: string;
}

export function AyahBlock({ ayah }: { ayah: AyahRef }) {
  const speak = useSpeak();
  const id = `ayah-${ayah.surah}-${ayah.ayah}`;
  const speaking = speak.isSpeaking(id);

  return (
    <figure className="glass relative overflow-hidden rounded-3xl border border-border/60 p-6">
      <div className="pointer-events-none absolute inset-0 bg-gradient-gold opacity-[0.05]" />
      <div className="relative">
        <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
          Qurʾān · {ayah.surahName ?? `Surah ${ayah.surah}`} {ayah.ayah ? `· ${ayah.surah}:${ayah.ayah}` : null}
        </p>
        {ayah.arabic && (
          <p
            dir="rtl"
            className="mt-3 font-display text-2xl leading-[2] text-foreground sm:text-3xl"
            style={{ fontFamily: "var(--font-arabic, 'Noto Naskh Arabic', serif)" }}
          >
            {ayah.arabic}
          </p>
        )}
        {ayah.translation && (
          <blockquote className="mt-3 border-l-2 border-gold/60 pl-3 text-sm italic text-muted-foreground">
            "{ayah.translation}"
          </blockquote>
        )}
        {(ayah.arabic || ayah.translation) && (
          <div className="mt-4 flex items-center gap-2">
            {ayah.arabic && (
              <button
                onClick={() => speak.speak(id + "-ar", ayah.arabic!, "ar-SA")}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent/70 px-3 py-1.5 text-xs font-medium hover:bg-accent"
              >
                {speak.isSpeaking(id + "-ar") ? <Pause className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                Recite
              </button>
            )}
            {ayah.translation && (
              <button
                onClick={() => speak.speak(id + "-tr", ayah.translation!, "en-US")}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent/70 px-3 py-1.5 text-xs font-medium hover:bg-accent"
              >
                {speak.isSpeaking(id + "-tr") ? <Pause className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                Translation
              </button>
            )}
          </div>
        )}
      </div>
    </figure>
  );
}
