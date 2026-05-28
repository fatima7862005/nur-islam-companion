import {
  createContext, useCallback, useContext, useEffect, useMemo, useRef, useState,
  type ReactNode,
} from "react";

export type AudioContentType = "quran" | "dua" | "dhikr" | "explanation";

export interface AudioTrack {
  id: string;
  title: string;
  subtitle?: string;
  arabic?: string;
  src: string;
  type: AudioContentType;
  /** Optional deep link to the source page. */
  href?: string;
  /** Optional companion translation text shown in player. */
  translation?: string;
}

interface AudioState {
  track: AudioTrack | null;
  queue: AudioTrack[];
  index: number;
  playing: boolean;
  loading: boolean;
  progress: number; // 0..1
  duration: number; // seconds
  current: number; // seconds
  rate: number;
  loop: boolean;
  error: string | null;
}

export type ListeningMode = "focus" | "commute" | "reflection" | "memorization";

interface AudioApi extends AudioState {
  play: (track: AudioTrack | AudioTrack[], startIndex?: number, startAt?: number) => void;
  pause: () => void;
  toggle: () => void;
  seekTo: (seconds: number) => void;
  setRate: (rate: number) => void;
  setLoop: (loop: boolean) => void;
  next: () => void;
  prev: () => void;
  stop: () => void;
  mode: ListeningMode;
  setMode: (m: ListeningMode) => void;
  resumeLast: () => boolean;
  lastSession: ResumeSnapshot | null;
}

const AudioContext = createContext<AudioApi | null>(null);

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];
export const PLAYBACK_RATES = RATES;

const RESUME_KEY = "nur:audio-resume";
const MODE_KEY = "nur:listening-mode";

interface ResumeSnapshot {
  track: AudioTrack;
  queue: AudioTrack[];
  index: number;
  position: number;
  rate: number;
  savedAt: number;
}

function readResume(): ResumeSnapshot | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(RESUME_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw);
    return v && v.track && typeof v.position === "number" ? (v as ResumeSnapshot) : null;
  } catch { return null; }
}

function writeResume(snap: ResumeSnapshot | null) {
  if (typeof window === "undefined") return;
  try {
    if (!snap) localStorage.removeItem(RESUME_KEY);
    else localStorage.setItem(RESUME_KEY, JSON.stringify(snap));
  } catch { /* ignore */ }
}

export function getLastAudioSession(): ResumeSnapshot | null {
  return readResume();
}


const RECENT_KEY = "nur:recent-audio";
const RECENT_MAX = 12;

export function getRecentTracks(): AudioTrack[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(RECENT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AudioTrack[]) : [];
  } catch { return []; }
}

function pushRecent(t: AudioTrack) {
  if (typeof window === "undefined") return;
  try {
    const list = getRecentTracks().filter((x) => x.id !== t.id);
    list.unshift({ ...t, translation: t.translation, subtitle: t.subtitle });
    const next = list.slice(0, RECENT_MAX);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent("nur:recent-audio"));
  } catch { /* ignore */ }
}

export function useRecentTracks() {
  const [list, setList] = useState<AudioTrack[]>([]);
  useEffect(() => {
    setList(getRecentTracks());
    const handler = () => setList(getRecentTracks());
    window.addEventListener("nur:recent-audio", handler);
    return () => window.removeEventListener("nur:recent-audio", handler);
  }, []);
  return list;
}

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [lastSession, setLastSession] = useState<ResumeSnapshot | null>(null);
  const [mode, setModeState] = useState<ListeningMode>("focus");
  const [state, setState] = useState<AudioState>({
    track: null,
    queue: [],
    index: 0,
    playing: false,
    loading: false,
    progress: 0,
    duration: 0,
    current: 0,
    rate: 1,
    loop: false,
    error: null,
  });

  // Hydrate persisted prefs.
  useEffect(() => {
    if (typeof window === "undefined") return;
    setLastSession(readResume());
    try {
      const m = localStorage.getItem(MODE_KEY) as ListeningMode | null;
      if (m === "focus" || m === "commute" || m === "reflection" || m === "memorization") setModeState(m);
    } catch { /* ignore */ }
  }, []);

  const setMode = useCallback((m: ListeningMode) => {
    setModeState(m);
    try { localStorage.setItem(MODE_KEY, m); } catch { /* ignore */ }
  }, []);

  // Lazily create the audio element on client.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const el = new Audio();
    el.preload = "metadata";
    audioRef.current = el;

    const onTime = () => {
      const d = el.duration || 0;
      const c = el.currentTime || 0;
      setState((s) => {
        // Persist progress every few seconds.
        if (s.track && Math.floor(c) % 4 === 0) {
          const snap: ResumeSnapshot = {
            track: s.track, queue: s.queue, index: s.index,
            position: c, rate: s.rate, savedAt: Date.now(),
          };
          writeResume(snap);
          setLastSession(snap);
        }
        return { ...s, current: c, duration: d, progress: d ? c / d : 0 };
      });
    };
    const onPlay = () => setState((s) => ({ ...s, playing: true, loading: false }));
    const onPause = () => setState((s) => ({ ...s, playing: false }));
    const onWait = () => setState((s) => ({ ...s, loading: true }));
    const onCanPlay = () => setState((s) => ({ ...s, loading: false }));
    const onError = () =>
      setState((s) => ({ ...s, loading: false, playing: false, error: "Audio could not be played." }));
    const onEnded = () => {
      // Advance queue or stop
      setState((prev) => {
        if (prev.loop && prev.track) {
          el.currentTime = 0;
          void el.play().catch(() => {});
          return prev;
        }
        const next = prev.index + 1;
        if (next < prev.queue.length) {
          const t = prev.queue[next];
          el.src = t.src;
          el.playbackRate = prev.rate;
          void el.play().catch(() => {});
          return { ...prev, track: t, index: next, current: 0, progress: 0 };
        }
        el.pause();
        return { ...prev, playing: false, progress: 1 };
      });
    };

    el.addEventListener("timeupdate", onTime);
    el.addEventListener("durationchange", onTime);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    el.addEventListener("waiting", onWait);
    el.addEventListener("canplay", onCanPlay);
    el.addEventListener("error", onError);
    el.addEventListener("ended", onEnded);

    return () => {
      el.pause();
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("durationchange", onTime);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
      el.removeEventListener("waiting", onWait);
      el.removeEventListener("canplay", onCanPlay);
      el.removeEventListener("error", onError);
      el.removeEventListener("ended", onEnded);
      audioRef.current = null;
    };
  }, []);

  const play = useCallback((arg: AudioTrack | AudioTrack[], startIndex = 0, startAt = 0) => {
    const el = audioRef.current;
    if (!el) return;
    const queue = Array.isArray(arg) ? arg : [arg];
    const idx = Math.max(0, Math.min(startIndex, queue.length - 1));
    const t = queue[idx];
    if (!t) return;
    setState((s) => ({
      ...s,
      track: t,
      queue,
      index: idx,
      loading: true,
      error: null,
      progress: 0,
      current: startAt,
    }));
    el.src = t.src;
    el.playbackRate = state.rate;
    const seekOnReady = () => {
      try { if (startAt > 0) el.currentTime = startAt; } catch { /* ignore */ }
      el.removeEventListener("loadedmetadata", seekOnReady);
    };
    if (startAt > 0) el.addEventListener("loadedmetadata", seekOnReady);
    void el.play().catch(() => {
      setState((s) => ({ ...s, loading: false, playing: false, error: "Tap play to start audio." }));
    });
    pushRecent(t);
  }, [state.rate]);

  const resumeLast = useCallback(() => {
    const snap = readResume();
    if (!snap) return false;
    setState((s) => ({ ...s, rate: snap.rate || s.rate }));
    play(snap.queue.length ? snap.queue : [snap.track], snap.index, snap.position);
    return true;
  }, [play]);

  const pause = useCallback(() => audioRef.current?.pause(), []);
  const toggle = useCallback(() => {
    const el = audioRef.current;
    if (!el || !state.track) return;
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  }, [state.track]);

  const seekTo = useCallback((seconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = Math.max(0, Math.min(seconds, el.duration || 0));
  }, []);

  const setRate = useCallback((rate: number) => {
    const el = audioRef.current;
    if (el) el.playbackRate = rate;
    setState((s) => ({ ...s, rate }));
  }, []);

  const setLoop = useCallback((loop: boolean) => setState((s) => ({ ...s, loop })), []);

  const next = useCallback(() => {
    setState((prev) => {
      const el = audioRef.current;
      const ni = prev.index + 1;
      if (!el || ni >= prev.queue.length) return prev;
      const t = prev.queue[ni];
      el.src = t.src;
      el.playbackRate = prev.rate;
      void el.play().catch(() => {});
      return { ...prev, track: t, index: ni, current: 0, progress: 0 };
    });
  }, []);

  const prev = useCallback(() => {
    setState((p) => {
      const el = audioRef.current;
      if (!el) return p;
      // If >3s, restart current
      if ((el.currentTime || 0) > 3) {
        el.currentTime = 0;
        return p;
      }
      const pi = p.index - 1;
      if (pi < 0) {
        el.currentTime = 0;
        return p;
      }
      const t = p.queue[pi];
      el.src = t.src;
      el.playbackRate = p.rate;
      void el.play().catch(() => {});
      return { ...p, track: t, index: pi, current: 0, progress: 0 };
    });
  }, []);

  const stop = useCallback(() => {
    const el = audioRef.current;
    if (el) { el.pause(); el.removeAttribute("src"); el.load(); }
    setState({
      track: null, queue: [], index: 0, playing: false, loading: false,
      progress: 0, duration: 0, current: 0, rate: 1, loop: false, error: null,
    });
    writeResume(null);
    setLastSession(null);
  }, []);

  const value = useMemo<AudioApi>(
    () => ({
      ...state, play, pause, toggle, seekTo, setRate, setLoop, next, prev, stop,
      mode, setMode, resumeLast, lastSession,
    }),
    [state, play, pause, toggle, seekTo, setRate, setLoop, next, prev, stop, mode, setMode, resumeLast, lastSession],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used within AudioPlayerProvider");
  return ctx;
}

export function formatTime(s: number) {
  if (!Number.isFinite(s) || s <= 0) return "0:00";
  const m = Math.floor(s / 60);
  const r = Math.floor(s % 60);
  return `${m}:${r.toString().padStart(2, "0")}`;
}
