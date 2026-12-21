import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ALLOWED_REPO = 'Rimus0cod/telegram-personal-hub';
const MAX_APK_SIZE_BYTES = 64 * 1024 * 1024;
const MAX_AGE_HOURS = 168;
const SEMVER_REGEX = /^\d+\.\d+\.\d+$/;
const SHA256_REGEX = /^[a-f0-9]{64}$/;
const PREVIEW_TOKEN_REGEX = /(^|[-_.])(preview|debug|alpha|beta|rc)([-_.]|$)/i;

const __dirname = dirname(fileURLToPath(import.meta.url));
const manifestPath = resolve(__dirname, '../src/data/release-manifest.json');

function parseSha256(raw) {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().toLowerCase();
  const hex = trimmed.startsWith('sha256:') ? trimmed.slice(7) : trimmed;
  return SHA256_REGEX.test(hex) ? hex : null;
}

function validateDownloadUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || parsed.hostname.toLowerCase() !== 'github.com') return null;
    if (parsed.username || parsed.password) return null;
    const prefix = `/${ALLOWED_REPO}/releases/download/`;
    if (!parsed.pathname.startsWith(prefix)) return null;
    const segments = parsed.pathname.slice(prefix.length).split('/').filter(Boolean);
    if (segments.length !== 2) return null;
    const filename = segments[1];
    if (!filename || !filename.toLowerCase().endsWith('.apk')) return null;
    if (PREVIEW_TOKEN_REGEX.test(filename)) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function validatePageUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || parsed.hostname.toLowerCase() !== 'github.com') return null;
    if (parsed.username || parsed.password) return null;
    const prefix = `/${ALLOWED_REPO}/releases/tag/`;
    if (!parsed.pathname.startsWith(prefix)) return null;
    const tag = parsed.pathname.slice(prefix.length);
    if (!tag || tag.includes('/')) return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

function compareSemverDesc(a, b) {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function normalizeReleases(payload) {
  const verified = [];
  for (const item of payload) {
    if (!item || typeof item !== 'object') continue;
    if (item.draft === true || item.prerelease === true) continue;
    if (typeof item.tag_name !== 'string') continue;

    const tagName = item.tag_name.trim();
    const version = tagName.startsWith('v') ? tagName.slice(1) : tagName;
    if (!SEMVER_REGEX.test(version)) continue;

    if (typeof item.published_at !== 'string' || !Number.isFinite(Date.parse(item.published_at))) {
      continue;
    }

    const releaseUrl = validatePageUrl(item.html_url);
    if (!releaseUrl) continue;

    if (!Array.isArray(item.assets)) continue;
    let selectedApk = null;
    for (const asset of item.assets) {
      if (!asset || typeof asset !== 'object' || typeof asset.name !== 'string') continue;
      const name = asset.name.trim();
      if (!name.toLowerCase().endsWith('.apk') || PREVIEW_TOKEN_REGEX.test(name)) continue;
      if (
        typeof asset.size !== 'number' ||
        !Number.isSafeInteger(asset.size) ||
        asset.size <= 0 ||
        asset.size > MAX_APK_SIZE_BYTES
      ) {
        continue;
      }
      const downloadUrl = validateDownloadUrl(asset.browser_download_url);
      if (!downloadUrl) continue;

      let sha256 = parseSha256(asset.digest);
      if (!sha256 && typeof item.body === 'string') {
        const match = item.body.match(/\b([a-fA-F0-9]{64})\b/);
        if (match?.[1]) sha256 = parseSha256(match[1]);
      }

      selectedApk = {
        name,
        sizeBytes: asset.size,
        downloadUrl,
        sha256,
      };
      break;
    }

    if (!selectedApk) continue;

    verified.push({
      version,
      tagName,
      name: typeof item.name === 'string' && item.name.trim() ? item.name.trim() : `Personal Hub ${tagName}`,
      publishedAt: item.published_at,
      releaseUrl,
      releaseNotes: typeof item.body === 'string' ? item.body.trim() : '',
      apk: selectedApk,
    });
  }

  verified.sort((a, b) => compareSemverDesc(a.version, b.version));

  return {
    schemaVersion: 1,
    repository: ALLOWED_REPO,
    fetchedAt: new Date().toISOString(),
    maxAgeHours: MAX_AGE_HOURS,
    latest: verified[0] ?? null,
    previous: verified.slice(1),
  };
}

async function main() {
  const url = `https://api.github.com/repos/${ALLOWED_REPO}/releases?per_page=10`;
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'personal-hub-website-release-sync',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(url, { headers });
    if (!res.ok) {
      throw new Error(`GitHub API HTTP ${res.status}`);
    }
    const data = await res.json();
    if (!Array.isArray(data)) {
      throw new Error('Unexpected GitHub API payload');
    }

    const manifest = normalizeReleases(data);
    if (existsSync(manifestPath)) {
      try {
        const existing = JSON.parse(readFileSync(manifestPath, 'utf8'));
        const existingFetchedMs = Date.parse(existing?.fetchedAt);
        const ageMs = Number.isFinite(existingFetchedMs) ? Date.now() - existingFetchedMs : Infinity;
        const sameReleases =
          JSON.stringify({ latest: existing?.latest ?? null, previous: existing?.previous ?? [] }) ===
          JSON.stringify({ latest: manifest.latest, previous: manifest.previous });
        if (sameReleases && ageMs < 24 * 3600_000) {
          console.log(
            `Release manifest already up to date (latest=${manifest.latest?.tagName ?? 'none'}, previous=${manifest.previous.length})`,
          );
          return;
        }
      } catch {
        // Rewrite invalid existing manifest below.
      }
    }

    mkdirSync(dirname(manifestPath), { recursive: true });
    writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
    console.log(
      `Synced release manifest: latest=${manifest.latest?.tagName ?? 'none'}, previous=${manifest.previous.length}`,
    );
  } catch (err) {
    if (existsSync(manifestPath)) {
      const existing = readFileSync(manifestPath, 'utf8');
      if (existing.trim()) {
        console.warn(`Warning: release sync failed (${err.message}); keeping existing manifest.`);
        return;
      }
    }
    throw err;
  }
}

await main();
