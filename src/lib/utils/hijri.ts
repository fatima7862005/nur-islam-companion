export function hijriDateLabel(date = new Date()) {
  return new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function hijriParts(date = new Date()) {
  const fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  });
  const parts = fmt.formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return {
    day: get("day"),
    month: get("month"),
    year: get("year"),
    weekday: get("weekday"),
  };
}

export const ISLAMIC_EVENTS: { name: string; month: number; day: number; description: string }[] = [
  { name: "Islamic New Year", month: 1, day: 1, description: "Beginning of the Hijri year." },
  { name: "Day of ʿĀshūrāʾ", month: 1, day: 10, description: "A blessed day of fasting." },
  { name: "Mawlid an-Nabi", month: 3, day: 12, description: "Birth of the Prophet ﷺ (observed)." },
  { name: "Isrāʾ and Miʿrāj", month: 7, day: 27, description: "The Night Journey." },
  { name: "First of Ramadan", month: 9, day: 1, description: "The month of fasting begins." },
  { name: "Laylat al-Qadr", month: 9, day: 27, description: "The Night of Decree (commonly observed)." },
  { name: "Eid al-Fitr", month: 10, day: 1, description: "Festival marking the end of Ramadan." },
  { name: "Day of ʿArafah", month: 12, day: 9, description: "The greatest day of the year." },
  { name: "Eid al-Adha", month: 12, day: 10, description: "The festival of sacrifice." },
];

// Approx: gives next Gregorian date matching a Hijri month/day by scanning forward.
export function nextGregorianFor(hMonth: number, hDay: number, from = new Date()): Date {
  const target = new Date(from);
  for (let i = 0; i < 380; i++) {
    const probe = new Date(target);
    probe.setDate(probe.getDate() + i);
    const parts = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {
      day: "numeric", month: "numeric",
    }).formatToParts(probe);
    const m = Number(parts.find((p) => p.type === "month")?.value);
    const d = Number(parts.find((p) => p.type === "day")?.value);
    if (m === hMonth && d === hDay) return probe;
  }
  return target;
}

export function daysUntil(date: Date, from = new Date()) {
  const ms = date.setHours(0, 0, 0, 0) - new Date(from).setHours(0, 0, 0, 0);
  return Math.round(ms / 86400000);
}
