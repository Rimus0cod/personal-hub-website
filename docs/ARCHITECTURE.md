# Architecture — Personal Hub Website

## Overview

`personal-hub-website` is a static-first Astro application designed for fast initial load, clean SEO metadata, and minimal client-side JavaScript. Interactive behavior (such as the mobile navigation drawer and scroll-triggered reveal wrappers) is isolated to React islands.

## Directory Structure

```text
src/
├── components/
│   ├── layout/        # SiteHeader, SiteFooter
│   ├── navigation/    # LanguageSwitcher (Astro), MobileNav (React island)
│   ├── pages/         # Dedicated subpage views (Download, Install, Changelog, FAQ, Contact, Legal)
│   ├── sections/      # Landing page sections (Hero, Bento, Showcases, Video, Sync, Download, Install, FAQ, CTA)
│   ├── seo/           # SeoHead (canonical, hreflang, OG, robots)
│   └── ui/            # BrandMark, Container, Section, Button, Badge, Card, MotionReveal, MediaShowcase, FaqAccordion
├── config/
│   ├── env.ts         # URL validation (parseSafeHttpUrl) and public env reader
│   ├── links.ts       # Centralized external links (GitHub, APK, Telegram Mini App)
│   ├── media.ts       # Centralized real screenshot & video manifest
│   └── site.ts        # Product & release constants verified against source repo
├── data/
│   └── release-manifest.json # Build-time validated GitHub Release manifest
├── releases/
│   ├── format.ts      # Locale-aware APK size and release date formatters
│   ├── index.ts       # getAndroidReleaseResolution() entry point
│   ├── manifest.ts    # Schema & staleness validator
│   ├── normalize.ts   # GitHub Releases API normalizer (no drafts/prereleases/preview)
│   ├── security.ts    # Strict HTTPS github.com & repo allowlist validators
│   └── types.ts       # Release & manifest TypeScript contracts
├── i18n/
│   ├── config.ts      # Supported locales (uk, en, ru) & metadata
│   ├── dictionaries/  # Typed translation tables (uk.ts, en.ts, ru.ts)
│   ├── routing.ts     # Path localization & hreflang alternate URL generation
│   └── types.ts       # Strict Dictionary contract
├── layouts/
│   ├── BaseLayout.astro
│   └── ErrorLayout.astro
├── pages/
│   ├── index.astro, 404.astro, 500.astro         # Ukrainian (default, unprefixed)
│   ├── en/index.astro, en/404.astro, en/500.astro
│   └── ru/index.astro, ru/404.astro, ru/500.astro
└── styles/
    ├── tokens.css     # Design tokens & Tailwind v4 @theme mapping
    └── global.css     # Base styles, Manrope font import, reduced-motion rules
```

## Key Architectural Decisions

1. **Static Astro + Selective React Islands**: Pages and structural components render to zero-JS HTML by default. Only `MobileNav` (`client:load`) and `MotionReveal` (`client:visible`) ship client hydration.
2. **Ukrainian-First Localized Routing**: `uk` is served at `/` (`prefixDefaultLocale: false`), while `en` and `ru` live at `/en/` and `/ru/`. `getAlternateLinks` generates `hreflang` tags (`uk`, `en`, `ru`, `x-default`).
3. **Truthful External Link Configuration**: `PUBLIC_ANDROID_APK_URL` and `PUBLIC_TELEGRAM_MINI_APP_URL` are optional environment variables validated by `parseSafeHttpUrl()`. When unset, the UI falls back to verified GitHub Releases or an explicit unconfigured state rather than fabricating links.
4. **Error Handling**: Dedicated localized `404` and `500` pages use `ErrorLayout.astro` with `noindex, nofollow`.
