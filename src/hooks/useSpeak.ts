import { useCallback, useEffect, useRef, useState } from "react";

export type SpeakLang = "auto" | "en-US" | "hi-IN" | "ar-SA" | "ur-PK" | "bn-IN" | "ml-IN";

export const SPEAK_RATES = [0.5, 0.75, 1, 1.25, 1.5, 2] as const;

/** Detect language from text content using script ranges. */
export function detectLang(text: string): Exclude<SpeakLang, "auto"> {
  if (/[\u0900-\u097F]/.test(text)) return "hi-IN";          // Devanagari
  if (/[\u0600-\u06FF\u0750-\u077F]/.test(text)) {
    // Arabic block — Urdu uses extended characters
    if (/[\u0679\u067E\u0686\u0688\u0691\u0698\u06A9\u06AF\u06BA\u06BE\u06C1\u06D2]/.test(text)) {
      return "ur-PK";
    }
    return "ar-SA";
  }
  if (/[\u0980-\u09FF]/.test(text)) return "bn-IN";          // Bengali
  if (/[\u0D00-\u0D7F]/.test(text)) return "ml-IN";          // Malayalam
  return "en-US";
}

/** Pick the highest-quality installed voice for the requested BCP-47 tag. */
function pickVoice(lang: string): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;
  const prefix = lang.split("-")[0];
  const candidates = voices.filter((v) => v.lang === lang || v.lang.startsWith(prefix));
  if (candidates.length === 0) return null;
  // Prefer natural / neural / premium / online voices when available.
  const score = (v: SpeechSynthesisVoice) => {
    const n = `${v.name} ${v.voiceURI}`.toLowerCase();
    let s = 0;
    if (/natural|neural|premium|enhanced|wavenet|studio|online/.test(n)) s += 10;
    if (/google|microsoft|apple/.test(n)) s += 4;
    if (v.lang === lang) s += 3;
    if (!v.localService) s += 1; // cloud voices usually richer
    return s;
  };
  return [...candidates].sort((a, b) => score(b) - score(a))[0] ?? null;
}

interface UseSpeakOptions {
  defaultLang?: SpeakLang;
  defaultRate?: number;
}

/**
 * Singleton-ish speech synthesis hook. Pausing/resuming the same utterance
 * is handled via window.speechSynthesis; switching to a new utterance cancels
 * any in-flight speech to avoid overlapping audio.
 */
export function useSpeak({ defaultLang = "auto", defaultRate = 1 }: UseSpeakOptions = {}) {
  const [supported, setSupported] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [rate, setRate] = useState(defaultRate);
  const [lang, setLang] = useState<SpeakLang>(defaultLang);
  const [progress, setProgress] = useState(0); // 0..1 of current utterance
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const totalCharsRef = useRef(1);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setSupported("speechSynthesis" in window);
    const handler = () => { /* voices ready */ };
    window.speechSynthesis?.addEventListener?.("voiceschanged", handler);
    return () => {
      window.speechSynthesis?.removeEventListener?.("voiceschanged", handler);
      try { window.speechSynthesis?.cancel(); } catch { /* noop */ }
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window === "undefined") return;
    try { window.speechSynthesis.cancel(); } catch { /* noop */ }
    utteranceRef.current = null;
    setSpeakingId(null);
    setPaused(false);
    setProgress(0);
  }, []);

  const speak = useCallback((id: string, text: string, overrideLang?: SpeakLang) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (!text.trim()) return;
    if (speakingId === id) {
      if (paused) {
        window.speechSynthesis.resume();
        setPaused(false);
      } else {
        window.speechSynthesis.pause();
        setPaused(true);
      }
      return;
    }
    try { window.speechSynthesis.cancel(); } catch { /* noop */ }

    const resolved = overrideLang ?? lang;
    const finalLang = resolved === "auto" ? detectLang(text) : resolved;

    const u = new SpeechSynthesisUtterance(text);
    u.lang = finalLang;
    u.rate = Math.max(0.5, Math.min(2, rate));
    u.pitch = 1;
    u.volume = 1;
    const voice = pickVoice(finalLang);
    if (voice) u.voice = voice;

    totalCharsRef.current = Math.max(1, text.length);
    setProgress(0);

    u.onboundary = (e: SpeechSynthesisEvent) => {
      if (utteranceRef.current !== u) return;
      const p = Math.min(1, e.charIndex / totalCharsRef.current);
      setProgress(p);
    };
    u.onend = () => {
      if (utteranceRef.current === u) {
        utteranceRef.current = null;
        setSpeakingId(null);
        setPaused(false);
        setProgress(1);
      }
    };
    u.onerror = () => {
      if (utteranceRef.current === u) {
        utteranceRef.current = null;
        setSpeakingId(null);
        setPaused(false);
        setProgress(0);
      }
    };
    utteranceRef.current = u;
    setSpeakingId(id);
    setPaused(false);
    window.speechSynthesis.speak(u);
  }, [lang, rate, speakingId, paused]);

  const replay = useCallback((id: string, text: string, overrideLang?: SpeakLang) => {
    stop();
    setTimeout(() => speak(id, text, overrideLang), 30);
  }, [speak, stop]);

  return {
    supported,
    speakingId,
    paused,
    rate,
    lang,
    progress,
    setRate,
    setLang,
    speak,
    stop,
    replay,
    isSpeaking: (id: string) => speakingId === id && !paused,
    isPaused: (id: string) => speakingId === id && paused,
  };
}
