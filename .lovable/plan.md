# Nūr — Smart Personalization, AI Memory & Daily Companion

This is a large initiative. To keep quality high and avoid regressions, I'll ship it in **3 focused phases**. Each phase is independently useful and reviewable. Approve this plan and I'll start with Phase 1 immediately; Phases 2–3 will follow as separate turns.

---

## Phase 1 — AI Memory + Personalized AI Teacher (Parts 1, 4 partial, 7 partial)

**Goal:** The AI Teacher remembers the user across conversations and personalizes replies.

**Database (new migration):**
- `user_memory` — one row per user. Columns: `user_id (pk)`, `preferred_language`, `learning_level`, `tone` (gentle/scholarly), `favorite_topics text[]`, `struggles text[]`, `summary text` (rolling AI-written summary), `last_surah_id int`, `last_ayah int`, `playback_speed numeric`, `preferred_reciter text`, `updated_at`.
- `user_events` — lightweight activity log: `user_id, kind (lesson_done|quran_listen|dhikr|salah|ai_chat|streak_break...), payload jsonb, created_at`. Used for recommendations + memory updates.
- RLS: user can read/update own row; service role full access. Proper GRANTs.

**Server functions (`src/lib/memory.functions.ts`):**
- `getUserMemory` — fetch or lazily create row.
- `updateUserMemory` — partial patch (preferences, language, tone).
- `summarizeAndStoreConversation` — called after each AI reply: takes last N messages, asks Gemini for a 2-sentence rolling summary + extracts topics/struggles, merges into `user_memory.summary` and arrays (dedupe, cap size).
- `logEvent` — insert into `user_events` (fire-and-forget from UI).

**AI Teacher integration (`src/routes/api/chat.ts` + `ai-teacher.$conversationId.tsx`):**
- Before calling Gemini, load `user_memory` and prepend a compact "User profile" block to system prompt (language, level, tone, summary, recent struggles, favorite topics).
- After streaming completes, async-call `summarizeAndStoreConversation`.
- Auto-detect reply language and persist as `preferred_language` when stable across 3+ messages.

**Recommendations upgrade:**
- `getAiRecommendations` already exists — extend it to read `user_memory` (level, goals, struggles, summary, recent topics from `user_events`) for richer prompts.

---

## Phase 2 — Smart Adaptive Dashboard + Daily Companion (Parts 2, 3, 6, 8)

**Goal:** Dashboard adapts to time-of-day, streak, last activity. New Daily Companion card.

**New components:**
- `DailyCompanionCard` — top of dashboard. Time-aware greeting (Fajr/morning/afternoon/Maghrib/night), one daily ayah (rotating by date+user hash from existing `src/lib/data/quran.ts`), one personalized duʿāʾ, one gentle reflection. Calm gradient, subtle motion.
- `SmartContinueCard` — reads `user_memory.last_surah_id/last_ayah` → "Continue Surah X from ayah Y" deep-link into Quran reader. Falls back to "Begin with Al-Fātiḥah".
- `HabitNudgeCard` — uses streak + last activity time:
  - On-streak, close to milestone → celebrate.
  - Streak broken in last 24h → warm recovery ("Every return is beloved — start fresh today").
  - Inactive >3d → emotional re-engagement, never guilt.
- Upgrade `AiRecommendations` ordering with `user_events` recency.

**Dashboard route:** Reorder sections: DailyCompanion → SmartContinue → HabitNudge → AiRecommendations → existing widgets. Lazy-load below the fold.

**Server fn:** `getDailySnapshot` — bundles greeting + ayah + duʿāʾ + nudge in one round-trip, cached per (user, day).

---

## Phase 3 — Listening Personalization + Contextual Learning Polish (Parts 5, 7, 9, 10)

**Goal:** Quran/listen pages remember preferences; learn page adapts to level.

- Hook `useUserMemory()` — shared cache (TanStack Query) for memory across pages.
- Quran reader: persist `last_surah_id/last_ayah`, `playback_speed` on change (debounced `updateUserMemory`).
- Listen page: surface "Resume" + "Because you listened to …".
- Learn page: filter/sort paths by `learning_level`; beginner-only intro card if level=beginner & no completions.
- Empty states: rewrite 4 key empty states with personalized, calming copy.
- Subtle polish: dashboard card stagger animation, gradient-edged "smart" badges on personalized cards.

---

## What I will NOT do
- No app-wide redesign — existing routes/components stay.
- No new auth, no notification system (uses existing in-app cards).
- No new AI provider — continues using Lovable AI Gateway (Gemini 2.5 Pro for chat, Flash for memory summarization to stay fast/cheap).
- No guilt-driven copy, no aggressive nudges.

## Technical notes
- All memory writes are best-effort (try/catch, never block UI).
- `user_events` is append-only, capped via periodic trim (keep last 200 per user) in `logEvent`.
- Memory summary capped at ~800 chars to keep prompt size bounded.
- All new tables follow project RLS + GRANT conventions.

---

**Ready to start with Phase 1?** Reply "go" (or "go phase 2 first" etc.) and I'll implement it. Each phase is ~5–10 file edits and one migration.
