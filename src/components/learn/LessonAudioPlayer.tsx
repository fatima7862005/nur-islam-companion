import { useEffect, useRef, useState } from "react";
import { Headphones, Pause, Play, Square, Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";

type Props = {
  title: string;
  intro: string;
  body: string[];
  arabic?: { text: string; translation: string } | null;
};

type Status = "idle" | "playing" | "paused";

export function LessonAudioPlayer({ title, intro, body, arabic }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [rate, setRate] = useState(1);
  const [progress, setProgress] = useState(0); // chunk index
  const [supported, setSupported] = useState(true);
  const chunksRef = useRef<string[]>([]);
  const indexRef = useRef(0);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setSupported(false);
    }
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop when lesson changes
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setProgress(0);
    indexRef.current = 0;
  }, [title]);

  const buildChunks = () => {
    const parts: string[] = [];
    parts.push(title);
    if (intro) parts.push(intro);
    if (arabic?.translation) parts.push(`Translation: ${arabic.translation}`);
    body.forEach((p) => {
      // Split long paragraphs into sentence groups for smoother playback
      const sentences = p.split(/(?<=[.!?])\s+/).filter(Boolean);
      let buf = "";
      for (const s of sentences) {
        if ((buf + " " + s).length > 220) {
          if (buf) parts.push(buf.trim());
          buf = s;
        } else {
          buf = buf ? buf + " " + s : s;
        }
      }
      if (buf) parts.push(buf.trim());
    });
    return parts;
  };

  const speakFrom = (startIndex: number) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const chunks = chunksRef.current;
    const speakChunk = (i: number) => {
      if (i >= chunks.length) {
        setStatus("idle");
        setProgress(0);
        indexRef.current = 0;
        return;
      }
      indexRef.current = i;
      setProgress(i);
      const u = new SpeechSynthesisUtterance(chunks[i]);
      u.rate = rate;
      u.pitch = 1;
      u.lang = "en-US";
      const voices = synth.getVoices();
      const preferred =
        voices.find((v) => /en-(US|GB)/i.test(v.lang) && /natural|google|samantha|daniel/i.test(v.name)) ||
        voices.find((v) => /^en/i.test(v.lang));
      if (preferred) u.voice = preferred;
      u.onend = () => {
        if (window.speechSynthesis.speaking || window.speechSynthesis.paused) return;
        speakChunk(i + 1);
      };
      u.onerror = () => {
        setStatus("idle");
      };
      synth.speak(u);
    };
    speakChunk(startIndex);
  };

  const handlePlay = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (status === "paused") {
      synth.resume();
      setStatus("playing");
      return;
    }
    chunksRef.current = buildChunks();
    setStatus("playing");
    speakFrom(0);
  };

  const handlePause = () => {
    window.speechSynthesis.pause();
    setStatus("paused");
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setStatus("idle");
    setProgress(0);
    indexRef.current = 0;
  };

  const total = chunksRef.current.length || 1;
  const pct = Math.round((progress / total) * 100);

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-primary/80">
          <Headphones className="h-4 w-4" /> Listen to this lesson
        </div>

        {!supported ? (
          <p className="text-sm text-muted-foreground">
            Audio narration isn't supported in this browser. Try the latest Chrome, Edge, or Safari.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {status !== "playing" ? (
                <Button onClick={handlePlay} variant="hero" size="lg">
                  <Play className="h-4 w-4" /> {status === "paused" ? "Resume" : "Play narration"}
                </Button>
              ) : (
                <Button onClick={handlePause} variant="secondary" size="lg">
                  <Pause className="h-4 w-4" /> Pause
                </Button>
              )}
              <Button onClick={handleStop} variant="outline" size="lg" disabled={status === "idle"}>
                <Square className="h-4 w-4" /> Stop
              </Button>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <Volume2 className="h-4 w-4 text-muted-foreground shrink-0" />
              <div className="flex-1">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>Speed</span>
                  <span>{rate.toFixed(2)}×</span>
                </div>
                <Slider
                  value={[rate]}
                  min={0.6}
                  max={1.6}
                  step={0.05}
                  onValueChange={(v) => setRate(v[0])}
                />
              </div>
            </div>

            {status !== "idle" && (
              <div>
                <div className="h-1.5 rounded-full bg-border/60 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary/70 to-primary transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-1.5 text-xs text-muted-foreground">
                  Segment {Math.min(progress + 1, total)} of {total}
                </div>
              </div>
            )}

            <p className="text-xs text-muted-foreground/80">
              Narration uses your device's built-in voice. Quality varies by browser and OS.
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
