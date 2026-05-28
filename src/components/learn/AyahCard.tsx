import { useState } from "react";
import { Play, Pause, BookOpen } from "lucide-react";
import { useSpeak } from "@/hooks/useSpeak";
import { arabicAyahAudio } from "@/lib/services/quran-api";

export interface AyahRef {
  surah: string | number;
  surahName?: string;
  ayah: number;
  globalNumber?: number;
  arabic: string;
  translation?: string;
}

interface Props {
  ayah: AyahRef;
}

export function AyahCard({ ayah }: Props) {
  const id = `ayah-${ayah.surah}-${ayah.ayah}`;
  const { speak, isSpeaking } = useSpeak({ defaultLang: "ar-SA" });
  const [playing, setPlaying] = useState(false);
  const speaking = isSpeaking(id);

  const audioUrl = ayah.globalNumber ? arabicAyahAudio(ayah.globalNumber) : null;
  const [audio] = useState<HTMLAudioElement | null>(() =>
    typeof window !== "undefined" && audioUrl ? new Audio(audioUrl) : null,
  );

  function togglePlay() {
    if (audio) {
      if (playing) {
        audio.pause();
        setPlaying(false);
      } else {
        audio.play().catch(() => speak(id, ayah.arabic, "ar-SA"));
        setPlaying(true);
        audio.onended = () => setPlaying(false);
      }
    } else {
      speak(id, ayah.arabic, "ar-SA");
    }
  }

  const isLive = playing || speaking;

  return (
    <div className="glass relative mt-8 overflow-hidden rounded-3xl p-6">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-primary opacity-10 blur-3xl" />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold">
          <BookOpen className="h-3.5 w-3.5" />
          Qurʾān {ayah.surahName ? `· ${ayah.surahName}` : ""} {ayah.surah}:{ayah.ayah}
        </div>
        <button
          onClick={togglePlay}
          className="grid h-10 w-10 place-items-center rounded-full bg-gradient-primary text-primary-foreground shadow-glow transition-transform hover:scale-105"
          aria-label={isLive ? "Pause recitation" : "Play recitation"}
        >
          {isLive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </div>
      <p dir="rtl" lang="ar" className="mt-5 text-right font-display text-3xl leading-loose text-foreground">
        {ayah.arabic}
      </p>
      {ayah.translation && (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">{ayah.translation}</p>
      )}
    </div>
  );
}
