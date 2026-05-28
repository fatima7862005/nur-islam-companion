import { useEffect, useMemo, useRef, useState } from "react";
import { Headphones, Languages, Loader2, Pause, Play, Square, Volume2 } from "lucide-react";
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
type Lang = "en" | "hi" | "both";

type Segment = { lang: "en" | "hi"; text: string };

export function LessonAudioPlayer({ title, intro, body, arabic }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [rate, setRate] = useState(1);
  const [progress, setProgress] = useState(0);
  const [supported, setSupported] = useState(true);
  const [lang, setLang] = useState<Lang>("both");
  const [loadingHi, setLoadingHi] = useState(false);
  const [hiError, setHiError] = useState<string | null>(null);
  const hiCacheRef = useRef<string[] | null>(null);
  const segmentsRef = useRef<Segment[]>([]);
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

  // Reset when lesson changes
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setStatus("idle");
    setProgress(0);
    indexRef.current = 0;
    hiCacheRef.current = null;
    setHiError(null);
  }, [title]);

  const englishChunks = useMemo(() => {
    const parts: string[] = [];
    if (title) parts.push(title);
    if (intro) parts.push(intro);
    if (arabic?.translation) parts.push(`Translation of the verse: ${arabic.translation}`);
    body.forEach((p) => {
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
  }, [title, intro, body, arabic]);

  const ensureHindi = async (): Promise<string[] | null> => {
    if (hiCacheRef.current && hiCacheRef.current.length === englishChunks.length) {
      return hiCacheRef.current;
    }
    setLoadingHi(true);
    setHiError(null);
    try {
      const res = await fetch("/api/learn-translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ segments: englishChunks, target: "hi" }),
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        setHiError(
          res.status === 429
            ? "Translation rate limit hit. Try again shortly."
            : res.status === 402
              ? "AI credits exhausted. Add credits to enable Hindi narration."
              : t || "Could not load Hindi translation.",
        );
        return null;
      }
      const json = (await res.json()) as { translations: string[] };
      hiCacheRef.current = json.translations;
      return json.translations;
    } catch (e) {
      setHiError("Network error while translating.");
      return null;
    } finally {
      setLoadingHi(false);
    }
  };

  const buildSegments = async (): Promise<Segment[] | null> => {
    if (lang === "en") {
      return englishChunks.map((t) => ({ lang: "en" as const, text: t }));
    }
    const hi = await ensureHindi();
    if (!hi) return null;
    if (lang === "hi") {
      return hi.map((t) => ({ lang: "hi" as const, text: t }));
    }
    // both: interleave English then Hindi per chunk
    const out: Segment[] = [];
    for (let i = 0; i < englishChunks.length; i++) {
      out.push({ lang: "en", text: englishChunks[i] });
      if (hi[i]) out.push({ lang: "hi", text: hi[i] });
    }
    return out;
  };

  const pickVoice = (l: "en" | "hi") => {
    const voices = window.speechSynthesis.getVoices();
    if (l === "hi") {
      return (
        voices.find((v) => /^hi(-|_)?IN/i.test(v.lang)) ||
        voices.find((v) => /^hi/i.test(v.lang)) ||
        null
      );
    }
    return (
      voices.find(
        (v) => /en-(US|GB|IN)/i.test(v.lang) && /natural|google|samantha|daniel/i.test(v.name),
      ) || voices.find((v) => /^en/i.test(v.lang)) || null
    );
  };

  const speakFrom = (startIndex: number) => {
    const synth = window.speechSynthesis;
    synth.cancel();
    const segs = segmentsRef.current;
    const speakOne = (i: number) => {
      if (i >= segs.length) {
        setStatus("idle");
        setProgress(0);
        indexRef.current = 0;
        return;
      }
      indexRef.current = i;
      setProgress(i);
      const seg = segs[i];
      const u = new SpeechSynthesisUtterance(seg.text);
      u.rate = rate;
      u.pitch = 1;
      u.lang = seg.lang === "hi" ? "hi-IN" : "en-US";
      const v = pickVoice(seg.lang);
      if (v) u.voice = v;
      u.onend = () => {
        if (window.speechSynthesis.speaking || window.speechSynthesis.paused) return;
        speakOne(i + 1);
      };
      u.onerror = () => setStatus("idle");
      synth.speak(u);
    };
    speakOne(startIndex);
  };

  const handlePlay = async () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    if (status === "paused") {
      synth.resume();
      setStatus("playing");
      return;
    }
    const segs = await buildSegments();
    if (!segs || segs.length === 0) return;
    segmentsRef.current = segs;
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

  const changeLang = (l: Lang) => {
    if (l === lang) return;
    handleStop();
    setLang(l);
  };

  const total = segmentsRef.current.length || 1;
  const pct = Math.round((progress / total) * 100);
  const currentSeg = segmentsRef.current[progress];

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-sm uppercase tracking-wider text-primary/80">
            <Headphones className="h-4 w-4" /> Listen to this lesson
          </div>
          <div className="inline-flex items-center rounded-full border border-border/60 bg-background/40 p-1 text-xs">
            <Languages className="h-3.5 w-3.5 mx-2 text-muted-foreground" />
            {([
              { id: "en", label: "English" },
              { id: "hi", label: "हिन्दी" },
              { id: "both", label: "Both" },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                onClick={() => changeLang(opt.id)}
                className={`px-3 py-1 rounded-full transition-colors ${
                  lang === opt.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {!supported ? (
          <p className="text-sm text-muted-foreground">
            Audio narration isn't supported in this browser. Try the latest Chrome, Edge, or Safari.
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-2">
              {status !== "playing" ? (
                <Button onClick={handlePlay} variant="hero" size="lg" disabled={loadingHi}>
                  {loadingHi ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Preparing Hindi…
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />{" "}
                      {status === "paused" ? "Resume" : "Play full lesson"}
                    </>
                  )}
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

            {hiError && (
              <p className="text-xs text-destructive">{hiError}</p>
            )}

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
                <div className="mt-1.5 flex items-center justify-between text-xs text-muted-foreground">
                  <span>
                    Segment {Math.min(progress + 1, total)} of {total}
                  </span>
                  {currentSeg && (
                    <span className="uppercase tracking-wider">
                      {currentSeg.lang === "hi" ? "हिन्दी" : "English"}
                    </span>
                  )}
                </div>
              </div>
            )}

            <p className="text-xs text-muted-foreground/80">
              Narrates the full lesson aloud using your device's built-in voices. Hindi translation
              is generated on demand — choose English, हिन्दी, or Both.
            </p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
