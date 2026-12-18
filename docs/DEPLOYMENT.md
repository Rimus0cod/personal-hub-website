# Production Deployment Guide — Cloudflare Workers Static Assets

This guide covers deploying `personal-hub-website` on **Cloudflare Workers Static Assets** (with zero server-side Worker code) connected to `Rimus0cod/personal-hub-website`.

> **Governance**: Do not purchase domains, modify DNS, or publish production deployments without explicit owner approval. No secrets or production credentials are stored in this repository.

---

## 1. Cloudflare Workers & Pages Project Configuration

1. In the Cloudflare Dashboard, open **Workers & Pages → `personal-hub-website` → Settings → Builds & deployments** (connected to GitHub repository `Rimus0cod/personal-hub-website`).
2. Configure **Build & Deploy settings**:
   - **Project name**: `personal-hub-website`
   - **Production branch**: `main`
   - **Build command**: `npm run build` (or `npm run build:ci` if you also want Workers Builds to refresh `release-manifest.json` from GitHub Releases at build time)
   - **Deploy command**: `npx wrangler deploy`
   - **Preview command** (non-production branches / PRs): `npx wrangler preview`
   - **Root directory**: `/` (repository root)
3. Set **Build-time Environment Variables** (for both **Production** and **Preview**):
   - `NODE_VERSION`: `22` (matches `.nvmrc`)

### Application Environment Variables (Build-time)

| Variable | Production | Preview | Notes |
| --- | --- | --- | --- |
| `PUBLIC_SITE_URL` | `https://telegram-hub.pp.ua` (or your live HTTPS domain) | Omit or set preview `*.workers.dev` URL | Required for `main` builds (`WORKERS_CI=1` & `WORKERS_CI_BRANCH=main` rejects `localhost`). Used for canonicals, `hreflang`, `og:image`, `robots.txt`, and `sitemap-index.xml`. |
| `PUBLIC_GITHUB_REPO_URL` | `https://github.com/Rimus0cod/telegram-personal-hub` | Same | Validated via `parseSafeHttpUrl()`. |
| `PUBLIC_GITHUB_RELEASES_URL` | `https://github.com/Rimus0cod/telegram-personal-hub/releases` | Same | Validated via `parseSafeHttpUrl()`. |
| `PUBLIC_TELEGRAM_MINI_APP_URL` | `https://t.me/formehubot` | Same | Verified official Telegram bot URL. |
| `PUBLIC_ANALYTICS_ENDPOINT` | Optional HTTPS URL | Empty | Leave empty in Preview environments so test traffic never pollutes production metrics. |

---

## 2. Static Assets, Routing, `_headers`, `_redirects` & 404

`wrangler.jsonc` configures pure static hosting (`assets.directory = "./dist"`, no `main` Worker script):

- **Localized routes & trailing slashes**: `html_handling: "auto-trailing-slash"` preserves clean directory URLs (`/`, `/download/`, `/en/`, `/ru/`, etc.).
- **404 handling**: `not_found_handling: "404-page"` serves Astro's generated `dist/404.html` (and localized `/en/404/`, `/ru/404/`).
- **Security headers & caching (`public/_headers` → `dist/_headers`)**:
  - Applied to `/*`: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `Strict-Transport-Security`, `Cross-Origin-Opener-Policy: same-origin`, and strict `Content-Security-Policy` (`frame-ancestors 'none'`, `upgrade-insecure-requests`).
  - **Immutable static assets (`/_astro/*`)**: `Cache-Control: public, max-age=31536000, immutable`.
  - **HTML pages (`/*`)**: `Cache-Control: public, max-age=0, must-revalidate` so new releases appear immediately.
  - **Social/icon assets & sitemap/robots**: Short-to-medium cache (`1h` for `robots.txt`/sitemaps, `24h` + `stale-while-revalidate` for icons/`og-image.png`).
- **Redirects (`public/_redirects` → `dist/_redirects`)**:
  - Canonicalizes `/uk` and `/uk/*` → `/` (`301`), `/en` → `/en/` (`301`), `/ru` → `/ru/` (`301`).
  - Convenience paths `/apk` → `/download/` (`302`) and `/releases` → `/changelog/` (`302`).
  - Zero external open redirects.

---

## 3. Preview Builds

- `wrangler.jsonc` enables `preview_urls: true`, and Workers Builds runs `npx wrangler preview` on pull requests and non-`main` branches.
- In `astro.config.mjs`, the production URL guard only blocks `localhost` when `WORKERS_CI === '1'` and `WORKERS_CI_BRANCH === 'main'`, so preview branches build cleanly even without a custom domain override.
- `.github/workflows/ci.yml` validates `typecheck`, `lint`, `test`, `build`, static artifacts (`wrangler.jsonc`, `dist/_headers`, `dist/_redirects`, `dist/404.html`, `dist/robots.txt`, `dist/sitemap-index.xml`, `dist/og-image.png`), `npx wrangler deploy --dry-run`, and Playwright + axe-core E2E tests.

---

## 4. Custom Domain & HTTPS/TLS Setup (Manual Owner Action)

1. In Cloudflare Dashboard → **Workers & Pages → `personal-hub-website` → Settings → Domains & Routes → Add**.
2. Add your owner-approved custom domain (e.g. `telegram-hub.pp.ua`).
3. If DNS is managed on Cloudflare, Cloudflare automatically provisions the DNS route and TLS certificate.
4. Ensure **PUBLIC_SITE_URL** in Workers Builds **Production** environment variables matches `https://<your-custom-domain>`, then trigger a rebuild so canonical URLs, `sitemap-index.xml`, and `robots.txt` match.
5. In **SSL/TLS**:
   - **Encryption mode**: **Full (Strict)**
   - **Always Use HTTPS**: **Enabled**
   - **Automatic HTTPS Rewrites**: **Enabled**
   - **Minimum TLS Version**: **TLS 1.2** (or TLS 1.3)

---

## 5. Rollback Procedure

### Instant Rollback via Workers Versions (Cloudflare Dashboard — < 1 minute)

1. Open **Workers & Pages → `personal-hub-website` → Deployments (Versions)**.
2. Locate the last known-good production version.
3. Click **Deploy** / **Rollback to this version** to route 100% of traffic back immediately.
4. Verify:
   - `curl -I https://<domain>/` returns `200` and security headers.
   - `/download/` shows the expected release metadata and valid GitHub APK link.

### Git Revert Rollback (When code/manifest change caused the regression)

1. Revert the offending commit on `main` (`git revert <sha>`).
2. Push to `main` (triggers `.github/workflows/ci.yml` and a new Workers production build).

---

## 6. Release Metadata Refresh Strategy

Because the browser never calls `api.github.com` directly, release metadata is refreshed at build time via `npm run sync:releases`:

1. **Automated Webhook (`repository_dispatch`)**: When `Rimus0cod/telegram-personal-hub` publishes a new stable release (see [RELEASE_WORKFLOW_PROPOSAL.md](RELEASE_WORKFLOW_PROPOSAL.md)), it triggers `android-release-published` on this repo.
2. **Weekly Safety Schedule**: `.github/workflows/refresh-releases.yml` runs every Monday at `06:00 UTC` (`0 6 * * 1`) and validates `src/data/release-manifest.json`.
3. **Cloudflare Workers Build Hook**: Add a Cloudflare Workers **Build Hook** URL as the GitHub repository secret `CLOUDFLARE_DEPLOY_HOOK_URL` (never committed). When set, `refresh-releases.yml` triggers a fresh Workers production build automatically.
