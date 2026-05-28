/**
 * Email template placeholders.
 * Scaffolds the content + tone for transactional and re-engagement emails.
 * Wire to a real delivery service (Resend / Postmark / Supabase auth-email-hook)
 * when the email infrastructure is set up.
 */

export type EmailKind =
  | "welcome"
  | "streak_protect"
  | "weekly_progress"
  | "challenge_update"
  | "inactivity_gentle"
  | "ramadan_campaign";

export interface EmailTemplate {
  kind: EmailKind;
  label: string;
  description: string;
  subject: (vars: Record<string, string>) => string;
  preheader: string;
  body: (vars: Record<string, string>) => string;
}

export const EMAIL_TEMPLATES: Record<EmailKind, EmailTemplate> = {
  welcome: {
    kind: "welcome",
    label: "Welcome",
    description: "Sent once after sign-up. Warm, calm, no upsell.",
    subject: (v) => `Welcome to Nūr, ${v.name ?? "friend"} 🌙`,
    preheader: "A gentle beginning to your journey of light.",
    body: (v) =>
      `As-salāmu ʿalaykum ${v.name ?? "friend"},\n\nWe're honored to walk this path with you. Nūr is your calm companion for learning, prayer, and remembrance — at your own pace, on your own terms.\n\nThree small ways to begin:\n• Pick one daily habit\n• Read a single verse\n• Ask the AI Teacher anything\n\nMay Allah make your steps light.\n— The Nūr team`,
  },
  streak_protect: {
    kind: "streak_protect",
    label: "Streak protection",
    description: "Quiet nudge before a multi-day streak ends.",
    subject: (v) => `Your ${v.streak ?? "7"}-day light is still glowing`,
    preheader: "One small act keeps the lamp lit.",
    body: (v) =>
      `${v.name ?? "Friend"}, consistency matters far more than perfection. A single dhikr, a single verse, a single prayer logged — that's all it takes today.\n\nNo guilt. Just a gentle reminder that your ${v.streak ?? "7"}-day streak is something worth tending to.`,
  },
  weekly_progress: {
    kind: "weekly_progress",
    label: "Weekly progress",
    description: "Calm Friday summary of habits, XP, and reflections.",
    subject: () => `Your week with Nūr — a gentle reflection`,
    preheader: "Habits, light, and the small acts you tended this week.",
    body: (v) =>
      `${v.name ?? "Friend"}, here's a quiet look back at your week:\n• Habits completed: ${v.habits ?? "—"}\n• Lessons read: ${v.lessons ?? "—"}\n• XP earned: ${v.xp ?? "—"}\n\nEvery small act matters. May next week bring you ease.`,
  },
  challenge_update: {
    kind: "challenge_update",
    label: "Challenge update",
    description: "Sent when a challenge progresses or completes.",
    subject: (v) => `${v.challenge ?? "Your challenge"} — a small step forward`,
    preheader: "You're moving with intention.",
    body: (v) =>
      `${v.name ?? "Friend"}, you've reached ${v.percent ?? "50"}% of "${v.challenge ?? "your current challenge"}". Whatever pace feels right for you is the right pace.`,
  },
  inactivity_gentle: {
    kind: "inactivity_gentle",
    label: "Welcome back",
    description: "Sent after extended inactivity. No guilt — only warmth.",
    subject: () => `We saved your seat in the circle`,
    preheader: "Your journey is exactly where you left it.",
    body: (v) =>
      `${v.name ?? "Friend"}, no pressure — just a quiet hello.\n\nWhenever you're ready, Nūr is here. A single verse, a single breath of dhikr, is enough to begin again.`,
  },
  ramadan_campaign: {
    kind: "ramadan_campaign",
    label: "Ramadan",
    description: "Seasonal Ramadan companion email.",
    subject: () => `Your Ramadan companion is ready 🌙`,
    preheader: "A calm guide for the blessed month.",
    body: (v) =>
      `${v.name ?? "Friend"}, Ramadan Mubārak. Nūr has prepared a gentle companion for the month — daily reflections, Tarāwīḥ pacing, and quiet duʿā moments. May this Ramadan be light upon your heart.`,
  },
};

export const EMAIL_LIST = Object.values(EMAIL_TEMPLATES);
