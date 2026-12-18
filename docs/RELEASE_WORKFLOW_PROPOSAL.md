# Proposal: Automated Android Release Workflow for `telegram-personal-hub`

> **Status**: Proposal only. Per project rules, no changes have been made to `Rimus0cod/telegram-personal-hub` and no releases have been published.

## Current State & Gaps

1. `.github/workflows/ci.yml` builds and uploads **Preview** artifacts (`ua.pp.telegramhub.gym.preview`) with an ephemeral runner key and 14-day retention. These are **not** production releases and cannot update existing `ua.pp.telegramhub.gym` installs.
2. Production `personal` builds (`app-personal.apk`) are currently built locally on Windows via `scripts/prepare-android-release.ps1` and verified against certificate SHA-256 `b5ee9983e52eed4f02c8466655e16beccbc82fdb5f0ba23269541d0376fa4352`.
3. `Personal-Hub-v1.3.4.apk` is published on GitHub Releases (`v1.3.4`), with GitHub providing a native asset `digest` (`sha256:...`), while release notes currently contain only the compare URL.

## Proposed Workflow (`.github/workflows/release-android.yml`)

Trigger on version tags matching `v[0-9]+.[0-9]+.[0-9]+` (or manual `workflow_dispatch` with explicit tag verification):

### 1. Required GitHub Actions Secrets (Never Committed)

- `ANDROID_PERSONAL_KEYSTORE_BASE64`: Base64-encoded original signing keystore (the same key whose SHA-256 digest is `b5ee9983e52eed4f02c8466655e16beccbc82fdb5f0ba23269541d0376fa4352`).
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`
- `WEBSITE_DISPATCH_TOKEN` (optional fine-grained PAT with `contents: read` / `actions: write` on `personal-hub-website` for `repository_dispatch`).

### 2. Build & Version Validation

1. Extract expected `versionName` from `${GITHUB_REF_NAME#v}` (e.g. `1.3.5`).
2. Parse `frontend/android/app/build.gradle` and verify `versionName` matches the tag exactly, and `versionCode` is strictly greater than the previous published tag.
3. Run `npm ci`, `npm test`, `npm run build`, `npm run build:android`, and `npx --no-install cap sync android` inside `frontend/`.

### 3. Signing & Verification

1. Decode `ANDROID_PERSONAL_KEYSTORE_BASE64` to a temporary runner file (cleaned up in `always()` step).
2. Run `./gradlew --no-daemon :app:testPersonalUnitTest :app:assemblePersonal` with signing properties passed via environment/Gradle properties.
3. Verify the resulting `app-personal.apk`:
   - `apksigner verify --print-certs` confirms exact signer SHA-256 `b5ee9983e52eed4f02c8466655e16beccbc82fdb5f0ba23269541d0376fa4352`.
   - `aapt dump badging` confirms `package: name='ua.pp.telegramhub.gym'`, matching `versionCode` and `versionName`, and absence of `application-debuggable`.

### 4. Checksum & Manifest Generation

1. Rename/copy APK to `Personal-Hub-${GITHUB_REF_NAME}.apk`.
2. Generate `Personal-Hub-${GITHUB_REF_NAME}.apk.sha256` (`sha256sum`) and `latest.json` (`code`, `version`, `size`, `sha256`) for in-app `/android/latest` parity.

### 5. GitHub Release Publication & Website Refresh

1. Publish a non-draft, non-prerelease GitHub Release for `${GITHUB_REF_NAME}` attaching:
   - `Personal-Hub-${GITHUB_REF_NAME}.apk`
   - `Personal-Hub-${GITHUB_REF_NAME}.apk.sha256`
   - Generated release notes (including the SHA-256 checksum).
2. Trigger `repository_dispatch` (`event_type: android-release-published`) on `personal-hub-website` so its CI runs `npm run sync:releases`, validates `src/data/release-manifest.json`, runs `npm run verify && npm run test:e2e`, and redeploys the static site.
