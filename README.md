# Personal Hub Website

Official product website for **Personal Hub** — a personal workout and nutrition tracker for **Android** (`ua.pp.telegramhub.gym`) and **Telegram Mini App** (source repository: [`Rimus0cod/telegram-personal-hub`](https://github.com/Rimus0cod/telegram-personal-hub)).

## Current Stage

**Stage 1.0.1 — Foundation & Architecture**

This stage establishes the independent Astro + TypeScript + Tailwind CSS + React island architecture, design system tokens, Ukrainian/English/Russian localization, SEO foundation, accessible navigation, error pages, and automated verification suite.

## Tech Stack

- **Astro** (static output, built-in i18n routing)
- **TypeScript** (strict mode + `noUncheckedIndexedAccess`)
- **React 19** (interactive islands only)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Motion** (`motion/react` with reduced-motion support)
- **Lucide Icons** (`lucide-react`)
- **Vitest** & **Playwright**

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

### Environment Variables

See `.env.example`:

- `PUBLIC_SITE_URL` — Canonical site origin (default: `http://localhost:4321`)
- `PUBLIC_GITHUB_REPO_URL` — Source repository URL
- `PUBLIC_GITHUB_RELEASES_URL` — GitHub Releases URL
- `PUBLIC_ANDROID_APK_URL` — Optional direct Android APK URL (empty if not configured)
- `PUBLIC_TELEGRAM_MINI_APP_URL` — Optional Telegram Mini App launch URL (empty if not configured)

## Scripts

- `npm run dev` — Start Astro dev server
- `npm run build` — Build static production output to `dist/`
- `npm run preview` — Preview production build locally
- `npm run typecheck` — Run `astro check` and `tsc --noEmit`
- `npm run lint` — Run ESLint across Astro, TypeScript, and TSX files
- `npm run test` — Run Vitest unit tests
- `npm run test:e2e` — Run Playwright responsive and E2E checks
- `npm run verify` — Run typecheck, lint, unit tests, and production build

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Deployment (Cloudflare Pages)](docs/DEPLOYMENT.md)
- [Release Workflow Proposal](docs/RELEASE_WORKFLOW_PROPOSAL.md)
- [Roadmap](docs/ROADMAP.md)
- [Agent Guidelines](AGENTS.md)
