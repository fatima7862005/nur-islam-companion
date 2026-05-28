# Nūr — Islamic Learning Platform

A peaceful, modern Islamic learning companion built as a premium SaaS web app.
Nūr brings together structured learning paths, an AI teacher, prayer & Qur'an
tools, gentle gamification, a respectful community, and a calm premium tier —
all wrapped in a unified design language designed to feel uplifting and
emotionally supportive rather than addictive.

## Tech Stack

- **Framework:** TanStack Start v1 (React 19, SSR, file-based routing)
- **Build:** Vite 7
- **Styling:** Tailwind CSS v4 + design tokens in `src/styles.css`
- **UI:** shadcn/ui (Radix-based primitives)
- **Data:** TanStack Query + `createServerFn` RPC
- **Backend:** Lovable Cloud (Supabase under the hood — auth, Postgres, storage)
- **Animation:** `tw-animate-css` + Framer Motion (used sparingly)

## Project Structure

```
src/
  components/        Reusable UI grouped by domain
    admin/           Admin panel shell, sidebar, stat cards
    community/       Posts, composer, moderation
    dashboard/       Widgets shown on the home dashboard
    engagement/      Streak protection, welcome-back, motivation
    gamification/    XP, level, achievements
    landing/         Marketing site sections
    layout/          SiteLayout, Navbar, Footer
    premium/         Pricing, comparison, billing
    ui/              shadcn primitives + EmptyState + PageSkeleton
  hooks/             Reusable React hooks
  integrations/
    supabase/        Browser, server, and admin Supabase clients
  lib/
    services/        Typed data-access layer (auth-aware)
    data/            Static content (email templates, learning content)
  routes/            File-based routes
    _authenticated/  Protected routes (require sign-in)
    api/public/      Webhook & cron endpoints
```

## Environment

This project is wired to Lovable Cloud — no manual `.env` setup is needed
in the Lovable workspace. For local/external deployments the following
variables are expected:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=   # server-only, never exposed to the client
```

See `docs/PRODUCTION_CHECKLIST.md` for the full launch checklist.

## Design Principles

Nūr is intentionally **not** a noisy social-media style product. Every
surface should feel:

- peaceful, respectful, uplifting
- emotionally intelligent (never manipulative)
- modern and premium without being aggressive

Animations are gentle. Empty states are gracious. Notifications are calm.
Monetization is value-driven, never spammy.
