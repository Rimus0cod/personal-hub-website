# Roadmap — Personal Hub Website

## Stage 1.0.1 — Foundation & Architecture (Completed)

- Independent Astro + TypeScript strict + Tailwind CSS v4 + React islands project (`personal-hub-website`).
- Design tokens, bundled Manrope variable font (Cyrillic + Latin), and Personal Hub brand mark.
- Ukrainian (default), English, and Russian localization architecture (`uk`, `en`, `ru`).
- Centralized site config and validated external links (`src/config/*`).
- Reusable UI primitives, header, footer, mobile navigation drawer, SEO head, and localized `404` / `500` pages.
- Unit tests (Vitest) and responsive E2E suite (Playwright across 320–1440px).

## Stage 1.0.2 — Landing Page & Motion (Completed)

- Full 14-section landing page across `uk`, `en`, and `ru`:
  - Header, Hero, Bento feature grid, Workout Tracker showcase, Gym Mode showcase, Nutrition showcase, Progress showcase, Official video slot, Android & Telegram sync, Download center, Installation overview, FAQ accordion, Final CTA, and Footer.
- Motion choreography with `motion/react` (`MotionReveal`, `MediaShowcase` tab transitions, `FaqAccordion`) respecting `prefers-reduced-motion`.
- Centralized media manifest (`src/config/media.ts`) and `ASSETS_NEEDED.md` for real screenshots and video without fabricated UI.

## Stage 1.0.3 — Download & Release System (Completed)

- Secure GitHub Releases pipeline (`scripts/sync-release-manifest.mjs` -> `src/data/release-manifest.json`) with zero runtime browser dependency on GitHub API.
- Strict release validation (`src/releases/*`): HTTPS-only `github.com` allowlist, draft/prerelease/preview APK exclusion, SHA-256 checksum extraction, stale metadata detection, and honest unavailable state.
- Upgraded Download Center, Hero, and Final CTA with verified version, date, size, SHA-256, release notes, and previous versions support.
- Release automation proposal for `Rimus0cod/telegram-personal-hub` in [docs/RELEASE_WORKFLOW_PROPOSAL.md](RELEASE_WORKFLOW_PROPOSAL.md).

## Stage 1.0.4 — Content & Localization (Completed)

- Complete Ukrainian (default), English, and Russian copy across all 8 localized routes:
  - Landing (`/`), Download (`/download/`), Installation (`/install/`), Changelog (`/changelog/`), FAQ (`/faq/`), Contact (`/contact/`), Privacy Policy Draft (`/privacy/`), and Terms of Use Draft (`/terms/`).
- Dedicated page views (`src/components/pages/*`) and modular page dictionaries (`src/i18n/pages/*`).
- Legal drafts grounded strictly in verified repository behavior with prominent Draft notices, `noindex, nofollow`, and explicit owner-confirmation checklists.

## Stage 1.0.5 — SEO & Performance (Completed)

- Technical SEO: `@astrojs/sitemap` (excluding error & legal draft pages), `robots.txt`, PNG favicons & `site.webmanifest`, `og-image.png` (`1200×630`), and JSON-LD structured data (`WebSite`, `SoftwareApplication`, `FAQPage`) with zero fake reviews/ratings.
- Performance: `MobileNav` switched to CSS transitions + `client:media="(max-width: 767px)"`, `LazyMotion` (`domAnimation`) for motion islands, explicit media dimensions, and `preload="none"` on video.
- Privacy-conscious analytics (`src/lib/analytics.ts`) tracking only 5 allowlisted product events with PII stripping and zero cookies.
- Automated `@axe-core/playwright` WCAG 2.1 AA checks and mobile Lighthouse measurement.

## Stage 1.0.6 — Production Deployment (Completed)

- Reproducible Node 22 build configuration (`.nvmrc`, `package.json` `engines` + `build:ci`).
- Cloudflare Pages security headers (`public/_headers`), edge caching rules, `noindex` headers for legal drafts, and internal redirects (`public/_redirects`).
- GitHub Actions CI validation (`.github/workflows/ci.yml`) and release refresh workflow (`.github/workflows/refresh-releases.yml`).
- Full deployment, custom domain, HTTPS, rollback, and refresh documentation in [docs/DEPLOYMENT.md](DEPLOYMENT.md).

## Post-1.0.6 Operations (Owner Actions)

- Provision Cloudflare Pages project, custom domain DNS, and `CLOUDFLARE_DEPLOY_HOOK_URL` secret.
- Supply `PUBLIC_TELEGRAM_MINI_APP_URL`, `PUBLIC_SITE_URL`, and owner-confirmed legal/contact details.
- Add real Android/Telegram screenshots and walkthrough video per [ASSETS_NEEDED.md](../ASSETS_NEEDED.md).
