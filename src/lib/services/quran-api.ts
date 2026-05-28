// AlQuran Cloud–backed Qur'an content fetcher with audio editions.
// Docs: https://alquran.cloud/api

import { useQuery } from "@tanstack/react-query";

export interface ApiAyah {
  number: number;          // global ayah number 1..6236
  numberInSurah: number;
  text: string;
}

export interface SurahContent {
  number: number;
  ayahs: {
    numberInSurah: number;
    globalNumber: number;
    arabic: string;
    english: string;
    hindi: string;
    audioAr: string;
    audioEn: string;
  }[];
}

const BASE = "https://api.alquran.cloud/v1";
const AUDIO_CDN = "https://cdn.islamic.network/quran/audio/128";

// Editions we use
const EDITION_AR = "quran-uthmani";
const EDITION_EN = "en.sahih";
const EDITION_HI = "hi.hindi";
const RECITER_AR = "ar.alafasy";  // Mishary Alafasy
const RECITER_EN = "en.walk";     // English audio (Ibrahim Walk)

export function arabicAyahAudio(globalNumber: number): string {
  return `${AUDIO_CDN}/${RECITER_AR}/${globalNumber}.mp3`;
}

export function englishAyahAudio(globalNumber: number): string {
  return `${AUDIO_CDN}/${RECITER_EN}/${globalNumber}.mp3`;
}

export function fullSurahAudio(surahNumber: number): string {
  return `https://cdn.islamic.network/quran/audio-surah/128/${RECITER_AR}/${surahNumber}.mp3`;
}

async function fetchEdition(surahNumber: number, edition: string): Promise<ApiAyah[]> {
  const res = await fetch(`${BASE}/surah/${surahNumber}/${edition}`);
  if (!res.ok) throw new Error(`Failed to load surah ${surahNumber} (${edition})`);
  const json = await res.json();
  return json?.data?.ayahs ?? [];
}

export async function fetchSurahContent(surahNumber: number): Promise<SurahContent> {
  const [ar, en, hi] = await Promise.all([
    fetchEdition(surahNumber, EDITION_AR),
    fetchEdition(surahNumber, EDITION_EN),
    fetchEdition(surahNumber, EDITION_HI).catch(() => [] as ApiAyah[]),
  ]);
  const ayahs = ar.map((a, i) => ({
    numberInSurah: a.numberInSurah,
    globalNumber: a.number,
    arabic: a.text,
    english: en[i]?.text ?? "",
    hindi: hi[i]?.text ?? "",
    audioAr: arabicAyahAudio(a.number),
    audioEn: englishAyahAudio(a.number),
  }));
  return { number: surahNumber, ayahs };
}

export function useSurahContent(surahNumber: number | null) {
  return useQuery({
    queryKey: ["surah-content", surahNumber],
    queryFn: () => fetchSurahContent(surahNumber!),
    enabled: typeof surahNumber === "number",
    staleTime: 1000 * 60 * 60, // 1 hour
    gcTime: 1000 * 60 * 60 * 24,
  });
}

// Hindi (and English) text-to-speech via the browser Web Speech API.
// Used when no recorded Hindi recitation is available.
export function speakText(text: string, lang: "hi-IN" | "en-US", rate = 1): boolean {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = Math.max(0.5, Math.min(2, rate));
    window.speechSynthesis.speak(u);
    return true;
  } catch {
    return false;
  }
}

export function stopSpeaking() {
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}
