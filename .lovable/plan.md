# Learn Section Rebuild — Phased Plan

The current Learn section has the skeleton (paths list, path detail, lesson viewer) but lessons don't open reliably, progression is incomplete, AI/audio are missing, and "Continue Learning" doesn't persist. Rebuilding **everything** in one pass would be ~30 files and is risky. I propose 4 focused phases — pick one to start.

## Phase 1 — Stability & Lesson Engine (foundation)

Fix what's broken first so every later phase builds on a working core.

- Audit + fix `learn.$pathId.tsx` and `learn.$pathId.$lessonId.tsx` routing, loaders, error/notFound boundaries
- Rewrite `useLessonProgress` mutations so completion persists reliably (Supabase upsert + cache invalidation)
- Lesson layout: header, body (markdown), Quran reference block, reflection prompt, quiz block, next/prev nav, completion CTA
- "Continue Learning" persistence: write `last_path_id` / `last_lesson_id` / `last_position` to `user_memory` on every lesson open
- Wire Continue card on Learn home + Dashboard to real data (not `paths?.[0]`)
- Lesson locking: lock lesson N+1 until N is completed (configurable per path)

## Phase 2 — Audio Learning Architecture

- `LessonAudioPlayer` component: play/pause, seek, speed (0.5×–2×), repeat, A↔B replay
- Mini player (sticky bottom) + fullscreen immersive player
- Persist playback position per lesson in `user_events` / `user_memory`
- Per-lesson audio tracks: Arabic recitation, English narration, Hindi narration (schema + UI selector)
- Resume listening card on Learn home

## Phase 3 — AI-Assisted Learning + Quran Integration

- In-lesson AI panel with context-aware prompts: "Explain simply", "Explain in Hindi", "Quiz me", "Real-life example", "Explain this ayah"
- Reuse existing `useSpeak` for voice responses
- AyahCard component embedded in lessons: Arabic + translation + tap-to-recite
- AI uses lesson + ayah context in the prompt (passed through existing chat fn)
- Auto-generate quiz questions from lesson via Gemini Flash (cached per lesson)

## Phase 4 — Gamification, Recommendations, Analytics, Saved

- XP/streak rewards on lesson completion + celebration animation
- Badges + milestones at path completion
- Personalized recommendations using `user_memory` (level, struggles, last activity)
- Saved lessons / bookmarks / reflections library page
- Learning analytics card: hours, lessons completed, quiz accuracy, streak

---

## Constraints (all phases)

- No app-wide redesign — keep current premium glass/gold direction
- No new AI provider — Lovable AI Gateway, Gemini 2.5 Pro (chat) + Flash (quiz gen)
- Audio stays browser-native (`useSpeak`) — no paid TTS
- All new tables follow project RLS + GRANT conventions
- Multilingual: English + Hindi only (per request), reusing existing i18n

## Technical details

- New tables (Phase 1): extend `user_memory` with `last_path_id`, `last_lesson_id`, `last_lesson_position_seconds`. New `lesson_completions` table if not present.
- Phase 2 schema: `lesson_audio_tracks` (lesson_id, lang, url, duration)
- Phase 3 schema: `lesson_quizzes` (lesson_id, questions jsonb, generated_at)
- All `user_memory` writes are best-effort, never block UI
- Lesson viewer becomes `<LessonShell>` + composable sections to keep file <300 lines

---

**Which phase should I start with?** Phase 1 (stability + lesson engine) is the prerequisite for everything else and I recommend starting there. Reply "phase 1", "phase 2", etc., or "go" for Phase 1.