import { useEffect, useRef, useState } from "react";
import { Play, Pause, SkipBack, Volume2 } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";

interface Props {
  src: string;
  title: string;
  subtitle?: string;
}

export function AudioPlayer({ src, title, subtitle }: Props) {
  const ref = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const a = ref.current;
    if (!a) return;
    const onTime = () => setTime(a.currentTime);
    const onMeta = () => setDuration(a.duration || 0);
    const onEnd = () => setPlaying(false);
    a.addEventListener("timeupdate", onTime);
    a.addEventListener("loadedmetadata", onMeta);
    a.addEventListener("ended", onEnd);
    return () => {
      a.removeEventListener("timeupdate", onTime);
      a.removeEventListener("loadedmetadata", onMeta);
      a.removeEventListener("ended", onEnd);
    };
  }, []);

  useEffect(() => {
    if (ref.current) ref.current.playbackRate = speed;
  }, [speed]);

  const toggle = () => {
    const a = ref.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { void a.play(); setPlaying(true); }
  };

  const seek = (v: number[]) => {
    const a = ref.current;
    if (!a) return;
    a.currentTime = v[0];
    setTime(v[0]);
  };

  const fmt = (s: number) => {
    if (!isFinite(s)) return "0:00";
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="glass rounded-3xl p-5">
      <audio ref={ref} src={src} preload="metadata" />
      <div className="flex items-center gap-4">
        <Button size="icon" variant="ghost" onClick={() => { if (ref.current) { ref.current.currentTime = 0; setTime(0); } }} aria-label="Restart">
          <SkipBack className="h-4 w-4" />
        </Button>
        <Button size="icon" onClick={toggle} className="h-12 w-12 rounded-full bg-gradient-primary shadow-glow" aria-label={playing ? "Pause" : "Play"}>
          {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
        </Button>
        <div className="flex-1 min-w-0">
          <p className="truncate font-display text-base">{title}</p>
          {subtitle && <p className="truncate text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Volume2 className="h-3.5 w-3.5" />
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="bg-transparent text-foreground focus:outline-none"
          >
            {[0.75, 1, 1.25, 1.5, 2].map((s) => <option key={s} value={s}>{s}×</option>)}
          </select>
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <span className="text-[10px] tabular-nums text-muted-foreground">{fmt(time)}</span>
        <Slider value={[time]} max={duration || 1} step={0.1} onValueChange={seek} className="flex-1" />
        <span className="text-[10px] tabular-nums text-muted-foreground">{fmt(duration)}</span>
      </div>
    </div>
  );
}
