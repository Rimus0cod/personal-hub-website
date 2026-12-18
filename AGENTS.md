# AGENTS.md

Instructions for AI coding agents working in `personal-hub-website`.

## Project Scope

`personal-hub-website` is an independent marketing and distribution website for **Personal Hub** (source repository: `Rimus0cod/telegram-personal-hub`).

- Never modify the original application repository (`telegram-personal-hub`).
- Never invent application functionality, fake APK download URLs, or fabricated Telegram bot links.
- Only describe verified implemented capabilities from the source repository:
  - **Today**: macros (KBJU), next/active workout, body weight.
  - **Workouts**: exercise library, templates, programs/schedules, active session tracking, rest timer, offline autosave, history.
  - **Nutrition**: food diary, multilingual catalog, barcode scanning & manual entry, custom recipes, favorites, stats.
  - **Progress**: body weight and workout dynamics.
  - **Profile**: goals, settings, daily planner, Markdown notes, Android tools (home screen widgets, Health Connect steps on Android 14+, in-app updates, native timer notifications).

## Stack & Conventions

- **Framework**: Astro (`output: 'static'`) with TypeScript strict mode (`strict: true`, `noUncheckedIndexedAccess: true`).
- **Interactivity**: React islands (`@astrojs/react`) only where client state/interactivity is required (`MobileNav`, `MotionReveal`). Keep static UI in `.astro` components.
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) backed by CSS custom properties in `src/styles/tokens.css`.
- **Motion**: `motion/react` with `useReducedMotion()` respected everywhere, plus CSS `@media (prefers-reduced-motion: reduce)`.
- **Icons**: `lucide-react`.
- **Localization**: `uk` (default, unprefixed `/`), `en` (`/en/`), `ru` (`/ru/`). All UI strings live in `src/i18n/dictionaries/*.ts` and must satisfy `Dictionary` in `src/i18n/types.ts`.
- **Links & Env**: All external URLs are validated via `parseSafeHttpUrl` in `src/config/env.ts` and exposed through `src/config/links.ts`. Never store secrets in source code.

## Verification Commands

Run before concluding any meaningful change:

1. `npm run typecheck`
2. `npm run lint`
3. `npm run test`
4. `npm run build`
5. `npm run test:e2e`
