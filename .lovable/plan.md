# Learn Section — Full Wipe & Rebuild

## What gets deleted

All files that exist solely to power the current Learn experience:

**Routes**
- `src/routes/_authenticated/learn.tsx`
- `src/routes/_authenticated/learn.$pathId.tsx`
- `src/routes/_authenticated/learn.$pathId.$lessonId.tsx`

**Learn-only components**
- `src/components/learn/LessonAIPanel.tsx`
- `src/components/learn/AyahCard.tsx`
- `src/components/learn/BadgeRail.tsx`
- `src/components/learn/LearningStats.tsx`

**Learn-only hooks / data**
- `src/hooks/useContinueLearning.ts`
- `src/hooks/useLessonQuiz.ts`
- `src/hooks/useRecommendedPaths.ts`
- Learn-specific exports inside `src/lib/services/api.ts` (paths/lessons/progress hooks) — rewritten
- Learn-specific server fns inside `src/lib/learn.functions.ts` — rewritten

## What stays (untouched)

- Auth (`_authenticated.tsx`, login flows, Supabase auth)
- Quran, Duas, Dhikr, Prayer, Calendar routes
- AI Teacher (`ai-teacher.*`) — separate from in-lesson AI
- Dashboard foundation
- Gamification core (`src/components/gamification/*`, `levels.ts`, XP/streak)
- Growth dashboard (`/growth`) and `src/lib/growth/habits.ts`
- Global audio player (`src/lib/audio/player.tsx`), `MiniPlayer`, `ListeningModes`, `ContinueListeningCard`, `LessonAudioPlayer`
- All `src/components/ui/*` primitives and brand/layout
- Supabase auth, RLS, existing tables

## New architecture

### Routes (file-based)
```
src/routes/_authenticated/
  learn.tsx                          # Master Learn home (hub)
  learn.path.$pathId.tsx             # Path / course detail
  learn.lesson.$lessonId.tsx         # Immersive lesson player
```
Lesson route is decoupled from path (lesson knows its own path), simplifying routing and deep links.

### New components (`src/components/learn/`)
- `LearnHero.tsx` — greeting + continue card + daily intention
- `ContinueLearningCard.tsx` — resume in one tap (Supabase-backed)
- `PathCard.tsx` — premium glass card with progress ring
- `PathGrid.tsx` — categorized, recommended, all
- `CategoryRail.tsx` — horizontal scroll of themes
- `LessonShell.tsx` — composable lesson layout (header, body, audio, AI, quiz, reflection, next)
- `LessonAudioBar.tsx` — sticky audio with speed/repeat/seek (wraps global player)
- `LessonAIMentor.tsx` — chat-style AI panel scoped to lesson
- `LessonQuiz.tsx` — interactive quiz block
- `LessonReflection.tsx` — journal prompt → saved to reflections
- `LessonComplete.tsx` — celebratory completion screen w/ XP
- `AyahBlock.tsx` — Arabic + translation + tap-to-recite

### New hooks (`src/hooks/learn/`)
- `useLearnHome.ts` — aggregates paths + recommendations + continue pointer
- `usePath.ts` / `useLesson.ts` — single fetchers
- `useLessonProgress.ts` — completion, position, XP award
- `useContinueLearning.ts` — Supabase-backed pointer (replaces localStorage)
- `useLessonQuiz.ts` — fetch/generate via AI gateway

### Server functions (`src/lib/learn/`)
- `paths.functions.ts` — listPaths, getPath, listLessonsForPath, getRecommendations
- `lessons.functions.ts` — getLesson, completeLesson, savePosition, saveReflection, saveBookmark
- `quiz.functions.ts` — getOrGenerateQuiz (cached)
- `seed.functions.ts` — seeds beginner content if empty

### Supabase — additive migrations only
New tables (existing tables untouched):
- `lesson_audio_tracks (id, lesson_id, lang, url, duration_seconds, reciter)`
- `lesson_quizzes (lesson_id PK, questions jsonb, generated_at)`
- `lesson_bookmarks (id, user_id, lesson_id, note text, position_seconds, created_at)`
- `lesson_reflections (id, user_id, lesson_id, mood text, body text, created_at)`
- `continue_learning (user_id PK, path_id, lesson_id, position_seconds, updated_at)`

Each table:
- `GRANT` block for `authenticated` + `service_role`
- RLS enabled, policies scoped to `auth.uid()`
- No `anon` grants

## Implementation order (single turn)

1. Write Supabase migration (additive)
2. Delete old Learn files (routes, components, hooks)
3. Strip Learn exports from `src/lib/services/api.ts`; rewrite `src/lib/learn.functions.ts` into the new `src/lib/learn/*.functions.ts` split
4. Create new components, hooks, routes
5. Wire `MiniPlayer` / `ContinueListeningCard` (kept) into new Learn home
6. Verify build passes; fix any imports outside Learn that referenced removed files (Dashboard's `SmartContinueCard`, `Recommendations`, etc. — patched, not deleted)

## Technical notes

- TanStack Start file-based routing; every `createFileRoute` string matches its filename
- TanStack Query with `queryOptions` + `ensureQueryData` + `useSuspenseQuery`
- Server fns use `requireSupabaseAuth`; bearer attacher already wired in `src/start.ts`
- All mutations via `createServerFn` (no direct admin client in components)
- Audio reuses global `useAudio()` API; no new player
- AI uses existing `/api/learn-ai` route (kept — it's already chat-style)
- i18n: English + Hindi via existing language context
- Mobile-first: every component tested at 375px before desktop polish

## Out of scope (explicit)
- No redesign of Quran, Duas, Dashboard, AI Teacher
- No new AI provider
- No payment/premium gating changes
- No changes to gamification XP formulas

Confirm and I'll execute the full rebuild in one pass.
