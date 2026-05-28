# Phase 3 — Surahs, Kalmas & Hadith Ecosystem

A large, multi-file build. Here's the plan before I start coding.

## Scope

Three new pillars added to the existing Learn section, reusing the current dark UI, XP system, AI mentor, bookmarks, and animation patterns. No rebuild of existing systems.

## New Routes

```
/learn/surahs                    → Surah list (smallest → biggest)
/learn/surahs/$slug              → Single Surah immersive page
/learn/kalmas                    → 6 Kalmas grid
/learn/kalmas/$slug              → Single Kalma page
/learn/hadith                    → Hadith hub (categories + daily hadith)
/learn/hadith/$categoryId        → Category lesson list
/learn/hadith/$categoryId/$id    → Single Hadith lesson
```

Plus updates to `/learn` homepage to surface the new pillars + "Continue" cards.

## Data Layer (static, curated)

New files under `src/lib/data/`:

- **`surahs-learn.ts`** — Curated set of 10+ Surahs in order: Al-Asr, Al-Kawthar, Al-Ikhlas, Al-Falaq, An-Nas, Al-Fil, Quraysh, Al-Maʿun, Al-Kafirun, An-Nasr, then progressively longer (Al-Fatihah, Ash-Sharh). Each entry: name, arabic, transliteration, translation (en+hi), word-by-word, tafsir summary, reflection, benefits, context of revelation, memorization tips, difficulty, xpReward, estMinutes, audio URL (reuse `surahAudioUrl`).
- **`kalmas.ts`** — 6 Kalmas: Tayyibah, Shahadah, Tamjeed, Tawheed, Astaghfar, Radde Kufr. Each: arabic, transliteration, translation, meaning breakdown (array), importance, reflection, pronunciation guide segments.
- **`hadith.ts`** — Hadith categories + lessons. Categories: Introduction to Hadith, Major Collections, Daily Life, Character & Manners, Prayer, Knowledge, Mercy & Kindness, Family, Patience & Gratitude, End Times, Jannah & Akhirah. Each lesson: arabic, transliteration, translation, source, authenticity (Sahih/Hasan/Daif), simple + deep explanation, practical lessons, reflection, modern application.

## Components (new, under `src/components/learn/`)

- `SurahLessonView.tsx` — ayah-by-ayah cards with highlight tracking, repeat mode, memorization mode (hide translation toggle), tafsir & reflection panels.
- `KalmaCard.tsx` — quote-card with arabic, transliteration, translation, expandable meaning.
- `HadithCard.tsx` — premium quote layout with authenticity badge, ornament divider, expand for deep explanation + reflection.
- `HadithSearchBar.tsx` — filter by category + authenticity + text search.
- `DailyHadithCard.tsx` — for Learn homepage.

## Reuse (no changes to internals)

- `LessonAudioPlayer` — embed inside Surah/Kalma/Hadith pages for "listen" with EN/HI/Both toggle.
- `LessonAIMentor` — embed inside each page; pass `lessonTitle`, `lessonDescription`, `lessonBody`.
- `useLearnProgress` — record completion + XP per lesson with new section IDs (`surahs`, `kalmas`, `hadith`).
- `<PremiumLock>` — wrap nothing (already free); just keep the design system consistent.

## Learn Homepage Updates

Edit `src/routes/_authenticated/learn.tsx` to add three new pillar cards (Surahs, Kalmas, Hadith) plus "Continue Surah", "Daily Hadith", "Kalma Progress" widgets.

## Design

- Dark glass cards with primary-glow gradients (already in `styles.css`).
- Arabic font: use existing serif fallback or `font-arabic` if present, else `font-serif text-3xl leading-loose`.
- Ornamental divider: SVG inline gold filigree between sections.
- Framer Motion fade-in + stagger on lists.
- Authenticity badges: green (Sahih), amber (Hasan), muted (Daif).

## Technical Details

- All new routes go under `src/routes/_authenticated/` with proper `createFileRoute` paths.
- Use TanStack Router `Link` with typed params.
- No backend changes — all content is static curated data.
- XP rewards: Kalmas 30, short Surahs 40, longer Surahs 60-100, Hadith 25-50.
- Daily Hadith picks deterministically by day-of-year index into the full hadith list.

## Out of Scope

- No full mushaf (uses curated list).
- No real per-word audio (reuses existing surah audio CDN).
- No backend persistence beyond existing `useLearnProgress` localStorage.
- No new payment/premium gating (everything free per prior change).

After approval I'll create files in parallel batches and verify the build.