# Production Readiness Checklist

A pre-launch sweep for the Nūr platform. Work top-to-bottom; each section
should be green before the public launch.

## 1. Auth & Sessions
- [ ] Supabase email confirmations configured (or intentionally disabled for dev)
- [ ] `_authenticated` layout redirects unauthenticated users to `/login`
- [ ] `attachSupabaseAuth` registered in `src/start.ts` `functionMiddleware`
- [ ] Session persistence verified across reload and tab restore
- [ ] Sign-out clears local cache and redirects home

## 2. Database & RLS
- [ ] Every `public` table has explicit `GRANT`s (authenticated / service_role)
- [ ] RLS enabled on every user-data table
- [ ] `user_roles` table + `has_role()` security-definer function in place
- [ ] No role columns stored on `profiles`
- [ ] Admin routes gated by `hasRole('admin')` in `beforeLoad`

## 3. Server Functions & Routes
- [ ] Protected server fns use `.middleware([requireSupabaseAuth])`
- [ ] No protected fn called from a public route's `loader`
- [ ] Webhook routes under `/api/public/*` verify signatures
- [ ] Input validated with Zod (min/max, format) on every public endpoint

## 4. Performance
- [ ] Routes use `ensureQueryData` + `useSuspenseQuery` (no `useEffect` fetches)
- [ ] Heavy lists virtualized or paginated
- [ ] Images use explicit width/height to prevent CLS
- [ ] LCP image preloaded via per-route `head().links`
- [ ] `defaultPreloadStaleTime: 0` set on the router

## 5. UX Polish
- [ ] Every async surface has a `PageSkeleton` or inline skeleton
- [ ] Every list has a graceful `EmptyState`
- [ ] All icon-only buttons have `aria-label`
- [ ] Focus-visible rings preserved on all interactive elements
- [ ] `prefers-reduced-motion` respected (via `useReducedMotion` + CSS)

## 6. Mobile
- [ ] Bottom-nav primary tap targets ≥ 44px
- [ ] Layouts verified at 360, 390, 414, 768 widths
- [ ] No horizontal scroll on any route
- [ ] Sticky headers use `env(safe-area-inset-top)` where relevant

## 7. SEO & Sharing
- [ ] Each shareable route has its own `head()` with title + description
- [ ] `og:image` set at leaf routes (not root)
- [ ] `<html lang="en">` set
- [ ] Single `<h1>` per page

## 8. Error Handling
- [ ] Root route defines `notFoundComponent` and `defaultErrorComponent`
- [ ] Data-loading routes define `errorComponent` with `router.invalidate()` retry
- [ ] Toasts via `sonner` for non-blocking errors
- [ ] No unhandled promise rejections in console

## 9. Monitoring & Ops
- [ ] Console clear of warnings on every primary route
- [ ] Network panel: no 4xx/5xx on a clean session
- [ ] Supabase logs reviewed for slow queries
- [ ] Rate limits / abuse protection on AI endpoints

## 10. Final QA Flow
1. Sign up → onboarding → dashboard
2. Complete a lesson → XP + streak update
3. Open AI Teacher → send a message
4. Open Prayer / Qur'an tools
5. Post in Community → report flow
6. Premium upgrade → manage subscription
7. Notifications & engagement nudges visible
8. Admin: users, content, moderation, revenue all load

When every box is checked, ship it. 🌙
