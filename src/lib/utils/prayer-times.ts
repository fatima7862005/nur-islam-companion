import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
  Qibla,
} from "adhan";

export type PrayerKey = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";

export interface PrayerEntry {
  key: PrayerKey;
  name: string;
  arabic: string;
  date: Date;
}

export interface PrayerSet {
  entries: PrayerEntry[];
  sunrise: Date;
  hijriLabel: string;
  location: { lat: number; lng: number; label: string };
}

const NAMES: Record<PrayerKey, { name: string; arabic: string }> = {
  fajr: { name: "Fajr", arabic: "الفجر" },
  dhuhr: { name: "Dhuhr", arabic: "الظهر" },
  asr: { name: "Asr", arabic: "العصر" },
  maghrib: { name: "Maghrib", arabic: "المغرب" },
  isha: { name: "Isha", arabic: "العشاء" },
};

export const DEFAULT_LOCATION = { lat: 21.4225, lng: 39.8262, label: "Makkah" };

export function computePrayerTimes(
  date: Date,
  coords: { lat: number; lng: number; label?: string } = DEFAULT_LOCATION,
): PrayerSet {
  const c = new Coordinates(coords.lat, coords.lng);
  const params = CalculationMethod.MuslimWorldLeague();
  params.madhab = Madhab.Shafi;
  const t = new PrayerTimes(c, date, params);

  const entries: PrayerEntry[] = (
    ["fajr", "dhuhr", "asr", "maghrib", "isha"] as PrayerKey[]
  ).map((k) => ({
    key: k,
    name: NAMES[k].name,
    arabic: NAMES[k].arabic,
    date: t[k],
  }));

  const hijriLabel = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);

  return {
    entries,
    sunrise: t.sunrise,
    hijriLabel,
    location: { lat: coords.lat, lng: coords.lng, label: coords.label ?? "Your location" },
  };
}

export function nextPrayer(set: PrayerSet, now = new Date()) {
  const upcoming = set.entries.find((e) => e.date.getTime() > now.getTime());
  if (upcoming) return upcoming;
  // After Isha — return tomorrow's Fajr
  const tomorrow = new Date(now);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const next = computePrayerTimes(tomorrow, set.location);
  return next.entries[0];
}

export function qiblaBearing(coords: { lat: number; lng: number }) {
  return Qibla(new Coordinates(coords.lat, coords.lng));
}

export function formatTime(d: Date) {
  return d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function msUntil(d: Date, now = new Date()) {
  return Math.max(0, d.getTime() - now.getTime());
}

export function formatCountdown(ms: number) {
  const total = Math.floor(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s.toString().padStart(2, "0")}s`;
  return `${s}s`;
}
