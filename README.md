# Flowhabit

A habit tracker portfolio project focused on building routines, tracking progress, and understanding consistency over time. The repository is named `habbits-rhythm`; the app is called **Flowhabit**.

There is currently no backend. The `fetchJSON` client resolves API requests through a mock store backed by `localStorage` by default, keeping the frontend ready for a future backend integration.

## Features

- Three-step onboarding: welcome, habit selection, and confirmation. Returning users go straight to the dashboard.
- Dashboard with today's scheduled habits, daily progress, 7- and 30-day activity views, a consistency heatmap, and monthly goals. Habits can be marked or unmarked as completed.
- Habit creation with a custom name, icon, color, frequency, optional times, and a daily goal.
- Habit list and detail pages with streaks, notes, and statistics.
- Calendar, goals, insights, statistics, and settings.
- A **reset demo** option in Settings that clears onboarding and local records so users can start over.

The interface is currently in English. Data is stored locally in the browser using the keys `flowhabit:habits`, `flowhabit:checkins`, `flowhabit:notes`, and `flowhabit:initialized`.

## Tech stack

- Next.js 16.2.10 (App Router), React 19.2.4, TypeScript
- Tailwind CSS 4 and Mantine 9 (`@mantine/core`, `@mantine/dates`, `@mantine/hooks`)
- Recharts 3, Framer Motion, date-fns, Geist, Tabler Icons, clsx

Available scripts in `package.json`: `dev`, `build`, `start`, and `lint`.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Yarn, pnpm, and Bun are also supported.

### Environment variables

| Variable               | Description                                                                                                                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_USE_MOCK` | Mock mode is enabled unless this is set to exactly `false`. When disabled, `fetchJSON` sends requests to the `/api/...` routes defined in `src/shared/routes.ts`. Those server routes are not implemented yet. |

No `.env` file is required for demo mode.

## Project structure

```
habbits-rhythm/
├── src/app/
│   ├── page.tsx                 # Redirects to /onboarding or /dashboard
│   ├── (onboarding)/onboarding/
│   └── (app)/                   # Dashboard, habits, calendar, goals, insights, stats, settings
├── src/features/                # Domain-specific views, components, hooks, and mocks
├── src/components/              # Shared habit, calendar, chart, layout, onboarding, and UI components
├── src/lib/
│   ├── http/                    # fetchJSON client and mock resolver
│   ├── mock/store.ts            # Local demo state and mutations
│   └── storage/                 # localStorage access
├── src/shared/routes.ts         # API endpoint definitions
└── package.json
```

## Component organization

- `features/dashboard/DashboardView.tsx` composes `DaySummary`, `TodayHabits`, `UpcomingHabits`, `ActivityPanel`, `ConsistencyPanel`, and `GoalsPanel`.
- `components/habit/HabitCard.tsx` is shared by the dashboard and habit list, with an optional check-in control.
- `features/habits/NewHabitView.tsx` owns the form state and coordinates the form fields and preview.
- `stores/modalStore.tsx` controls open modal IDs; `components/layout/ModalManager.tsx` renders the active dialog once inside the root providers. Feature-specific modal components own their actions.
- Tailwind utilities handle layout and styling. The onboarding background retains its original decorative CSS animations.

Scheduled times are informational; each habit is checked off once its daily goal is met. Unscheduled days do not count against progress or streaks.

## Domain tests

```bash
npx --yes tsx@4.23.18 --test tests/routine.test.ts
```

The tests cover scheduled days, streaks, validation, statistics, and local persistence without adding runtime dependencies.

## Current status

Flowhabit is a frontend-only portfolio project with local persistence. New routines start without fabricated history. Real accounts, scheduled notifications, analytics, and A/B testing are not implemented yet.
