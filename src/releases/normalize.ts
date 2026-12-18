import {
  ALLOWED_GITHUB_REPO,
  DEFAULT_MANIFEST_MAX_AGE_HOURS,
  MAX_APK_SIZE_BYTES,
  isPreviewAssetName,
  isSafeIsoTimestamp,
  normalizeVersionFromTag,
  parseSha256,
  validateReleaseDownloadUrl,
  validateReleasePageUrl,
} from './security';
import type {
  GitHubAssetPayload,
  GitHubReleasePayload,
  ReleaseManifest,
  VerifiedAndroidRelease,
  VerifiedApkAsset,
} from './types';

function compareSemverDesc(a: string, b: string): number {
  const pa = a.split('.').map(Number);
  const pb = b.split('.').map(Number);
  for (let i = 0; i < 3; i++) {
    const diff = (pb[i] ?? 0) - (pa[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export function extractSha256FromRelease(
  release: GitHubReleasePayload,
  asset: GitHubAssetPayload,
): string | null {
  const fromDigest = parseSha256(asset.digest);
  if (fromDigest) return fromDigest;

  if (typeof release.body === 'string') {
    const match = release.body.match(/\b([a-fA-F0-9]{64})\b/);
    if (match?.[1]) {
      return parseSha256(match[1]);
    }
  }
  return null;
}

function selectProductionApk(
  release: GitHubReleasePayload,
  allowedRepo: string,
): VerifiedApkAsset | null {
  if (!Array.isArray(release.assets)) return null;

  for (const rawAsset of release.assets) {
    if (!rawAsset || typeof rawAsset !== 'object') continue;
    const asset = rawAsset as GitHubAssetPayload;
    if (typeof asset.name !== 'string') continue;

    const name = asset.name.trim();
    if (!name.toLowerCase().endsWith('.apk')) continue;
    if (isPreviewAssetName(name)) continue;

    if (
      typeof asset.size !== 'number' ||
      !Number.isSafeInteger(asset.size) ||
      asset.size <= 0 ||
      asset.size > MAX_APK_SIZE_BYTES
    ) {
      continue;
    }

    const downloadUrl = validateReleaseDownloadUrl(asset.browser_download_url, allowedRepo);
    if (!downloadUrl) continue;

    return {
      name,
      sizeBytes: asset.size,
      downloadUrl,
      sha256: extractSha256FromRelease(release, asset),
    };
  }

  return null;
}

export function normalizeGitHubReleases(
  payload: unknown,
  options: {
    allowedRepo?: string;
    fetchedAt?: string;
    maxAgeHours?: number;
  } = {},
): ReleaseManifest {
  const allowedRepo = options.allowedRepo ?? ALLOWED_GITHUB_REPO;
  const fetchedAt =
    options.fetchedAt && isSafeIsoTimestamp(options.fetchedAt)
      ? options.fetchedAt
      : new Date().toISOString();
  const maxAgeHours = options.maxAgeHours ?? DEFAULT_MANIFEST_MAX_AGE_HOURS;

  const verified: VerifiedAndroidRelease[] = [];

  if (Array.isArray(payload)) {
    for (const rawItem of payload) {
      if (!rawItem || typeof rawItem !== 'object') continue;
      const item = rawItem as GitHubReleasePayload;

      if (item.draft === true || item.prerelease === true) continue;
      if (typeof item.tag_name !== 'string') continue;

      const version = normalizeVersionFromTag(item.tag_name);
      if (!version) continue;

      if (!isSafeIsoTimestamp(item.published_at)) continue;

      const releaseUrl = validateReleasePageUrl(item.html_url, allowedRepo);
      if (!releaseUrl) continue;

      const apk = selectProductionApk(item, allowedRepo);
      if (!apk) continue;

      const name =
        typeof item.name === 'string' && item.name.trim()
          ? item.name.trim()
          : `Personal Hub ${item.tag_name.trim()}`;

      const releaseNotes = typeof item.body === 'string' ? item.body.trim() : '';

      verified.push({
        version,
        tagName: item.tag_name.trim(),
        name,
        publishedAt: item.published_at,
        releaseUrl,
        releaseNotes,
        apk,
      });
    }
  }

  verified.sort((a, b) => compareSemverDesc(a.version, b.version));

  return {
    schemaVersion: 1,
    repository: allowedRepo,
    fetchedAt,
    maxAgeHours,
    latest: verified[0] ?? null,
    previous: verified.slice(1),
  };
}

export async function fetchAndBuildReleaseManifest(
  fetchImpl: typeof fetch,
  options: {
    allowedRepo?: string;
    maxAgeHours?: number;
    token?: string;
  } = {},
): Promise<{ ok: true; manifest: ReleaseManifest } | { ok: false; error: string }> {
  const allowedRepo = options.allowedRepo ?? ALLOWED_GITHUB_REPO;
  const apiUrl = `https://api.github.com/repos/${allowedRepo}/releases?per_page=10`;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'personal-hub-website-release-sync',
  };
  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  try {
    const response = await fetchImpl(apiUrl, { headers });
    if (!response.ok) {
      return { ok: false, error: `GitHub API returned HTTP ${response.status}` };
    }
    const json: unknown = await response.json();
    if (!Array.isArray(json)) {
      return { ok: false, error: 'GitHub API response was not a release array' };
    }
    const manifest = normalizeGitHubReleases(json, {
      allowedRepo,
      maxAgeHours: options.maxAgeHours,
    });
    return { ok: true, manifest };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unknown network error',
    };
  }
}
