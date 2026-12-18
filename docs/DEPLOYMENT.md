# Production Deployment Guide — Cloudflare Pages

This guide covers deploying `personal-hub-website` on **Cloudflare Pages** with reproducible builds, preview deployments, custom domain DNS, HTTPS, security headers, caching, redirects, rollback, and automated release metadata refreshes.

> **Governance**: Do not purchase domains, modify DNS, or publish production deployments without explicit owner approval. No secrets or production credentials are stored in this repository.

---

## 1. Cloudflare Pages Project Configuration

1. In the Cloudflare Dashboard, go to **Workers & Pages → Create → Pages → Connect to Git**.
2. Select the `personal-hub-website` repository.
3. Configure **Build settings**:
   - **Production branch**: `main`
   - **Build command**: `npm ci && npm run build:ci` (runs `sync:releases` then `astro build`)
   - **Build output directory**: `dist`
4. Set **Environment variables** (both **Production** and **Preview**):
   - `NODE_VERSION`: `22` (matches `.nvmrc`)

### Application Environment Variables

| Variable | Production | Preview | Notes |
| --- | --- | --- | --- |
| `PUBLIC_SITE_URL` | `https://<your-production-domain>` | `https://<project>.pages.dev` (or omit/override per branch) | Used for canonical URLs, `hreflang`, `og:image`, `robots.txt`, and `sitemap-index.xml`. |
| `PUBLIC_GITHUB_REPO_URL` | `https://github.com/Rimus0cod/telegram-personal-hub` | Same | Validated via `parseSafeHttpUrl()`. |
| `PUBLIC_GITHUB_RELEASES_URL` | `https://github.com/Rimus0cod/telegram-personal-hub/releases` | Same | Validated via `parseSafeHttpUrl()`. |
| `PUBLIC_TELEGRAM_MINI_APP_URL` | `https://t.me/<your_bot>?startapp=...` | Optional | Leave empty until public bot/Mini App URL is confirmed. |
| `PUBLIC_ANALYTICS_ENDPOINT` | Optional HTTPS URL | Empty | Leave empty to keep analytics disabled in previews. |

---

## 2. Preview Deployments

Cloudflare Pages automatically builds preview deployments for every pull request and non-`main` branch (`*.pages.dev`):
- `.github/workflows/ci.yml` runs `typecheck`, `lint`, `test`, `build`, artifact checks (`_headers`, `_redirects`, `robots.txt`, `sitemap-index.xml`, `og-image.png`), and Playwright + axe-core E2E tests before merge.
- Keep `PUBLIC_ANALYTICS_ENDPOINT` unset in Preview environments so test traffic never pollutes production metrics.

---

## 3. Custom Domain & DNS Setup (Manual Owner Action)

1. In Cloudflare Pages project → **Custom domains → Set up a custom domain**.
2. Enter the owner-approved domain (e.g. `personalhub.example` or `app.personalhub.example`).
3. If DNS is managed on Cloudflare:
   - Cloudflare creates a proxied `CNAME` record pointing to `<project>.pages.dev` (orange cloud enabled).
4. If DNS is managed externally:
   - Create a `CNAME` record from your subdomain to `<project>.pages.dev` (or `ALIAS`/`ANAME` for apex domains).
5. Update `PUBLIC_SITE_URL` in Cloudflare Pages **Production** environment variables to `https://<your-custom-domain>` and trigger a fresh deployment so canonicals, `sitemap-index.xml`, and `robots.txt` match the custom domain.

---

## 4. HTTPS & TLS Configuration

In Cloudflare Dashboard → **SSL/TLS**:
- **Encryption mode**: **Full (Strict)**
- **Always Use HTTPS**: **Enabled**
- **Automatic HTTPS Rewrites**: **Enabled**
- **Minimum TLS Version**: **TLS 1.2** (or TLS 1.3)
- **HSTS**: Enforced via `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` in `public/_headers`.

---

## 5. Security Headers, Caching & Redirects

- **Headers (`public/_headers` → `dist/_headers`)**:
  - Applied to `/*`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy: same-origin`, and strict `Content-Security-Policy` (`frame-ancestors 'none'`, `upgrade-insecure-requests`).
  - **Immutable static assets (`/_astro/*`)**: `Cache-Control: public, max-age=31536000, immutable`.
  - **HTML pages (`/*`)**: `Cache-Control: public, max-age=0, must-revalidate` so new releases appear immediately.
  - **Social/icon assets & sitemap/robots**: Short-to-medium cache (`1h` for `robots.txt`/sitemaps, `24h` + `stale-while-revalidate` for icons/`og-image.png`).
  - **Legal drafts (`/privacy/*`, `/terms/*` across all locales)**: `X-Robots-Tag: noindex, nofollow`.
- **Redirects (`public/_redirects` → `dist/_redirects`)**:
  - Canonicalizes `/uk` and `/uk/*` → `/` (`301`), `/en` → `/en/` (`301`), `/ru` → `/ru/` (`301`).
  - Convenience paths `/apk` → `/download/` (`302`) and `/releases` → `/changelog/` (`302`).
  - Zero external open redirects.

---

## 6. Rollback Procedure

### Instant Rollback (Cloudflare Pages UI — < 1 minute)

1. Open **Workers & Pages → `<project>` → Deployments**.
2. Locate the last known-good production deployment.
3. Click the **⋯** menu → **Rollback to this deployment**.
4. Verify:
   - `curl -I https://<domain>/` returns `200` and security headers.
   - `/download/` shows the expected release metadata and valid GitHub APK link.

### Git Revert Rollback (When code/manifest change caused the regression)

1. Revert the offending commit on `main` (`git revert <sha>`).
2. Push to `main` (triggers `.github/workflows/ci.yml` and a new Cloudflare Pages production build).

---

## 7. Release Metadata Refresh Strategy

Because the browser never calls `api.github.com` directly, release metadata is refreshed at build time via `npm run sync:releases`:

1. **Automated Webhook (`repository_dispatch`)**: When `Rimus0cod/telegram-personal-hub` publishes a new stable release (see [RELEASE_WORKFLOW_PROPOSAL.md](RELEASE_WORKFLOW_PROPOSAL.md)), it triggers `android-release-published` on this repo.
2. **Weekly Safety Schedule**: `.github/workflows/refresh-releases.yml` runs every Monday at `06:00 UTC` (`0 6 * * 1`) and validates `src/data/release-manifest.json`.
3. **Cloudflare Pages Deploy Hook**: Add a Cloudflare Pages **Deploy Hook** URL as the GitHub repository secret `CLOUDFLARE_DEPLOY_HOOK_URL` (never committed). When set, `refresh-releases.yml` triggers a fresh Cloudflare Pages production build (`npm run build:ci`) automatically.
