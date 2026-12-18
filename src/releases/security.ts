export const ALLOWED_GITHUB_REPO = 'Rimus0cod/telegram-personal-hub';
export const ALLOWED_GITHUB_HOST = 'github.com';
export const MAX_APK_SIZE_BYTES = 64 * 1024 * 1024;
export const DEFAULT_MANIFEST_MAX_AGE_HOURS = 168; // 7 days

const SEMVER_REGEX = /^\d+\.\d+\.\d+$/;
const SHA256_REGEX = /^[a-f0-9]{64}$/;
const PREVIEW_TOKEN_REGEX = /(^|[-_.])(preview|debug|alpha|beta|rc)([-_.]|$)/i;

export function isValidStableVersion(version: string): boolean {
  return SEMVER_REGEX.test(version.trim());
}

export function normalizeVersionFromTag(tagName: string): string | null {
  const trimmed = tagName.trim();
  const stripped = trimmed.startsWith('v') ? trimmed.slice(1) : trimmed;
  return isValidStableVersion(stripped) ? stripped : null;
}

export function isPreviewAssetName(filename: string): boolean {
  return PREVIEW_TOKEN_REGEX.test(filename.trim());
}

export function parseSha256(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim().toLowerCase();
  const hex = trimmed.startsWith('sha256:') ? trimmed.slice(7) : trimmed;
  return SHA256_REGEX.test(hex) ? hex : null;
}

export function isSafeIsoTimestamp(raw: unknown): raw is string {
  if (typeof raw !== 'string' || !raw.trim()) return false;
  const ms = Date.parse(raw);
  return Number.isFinite(ms);
}

/**
 * Validates an APK download URL strictly against HTTPS, github.com,
 * the allowed repository's /releases/download/ path, and non-preview APK filenames.
 */
export function validateReleaseDownloadUrl(
  rawUrl: unknown,
  allowedRepo: string = ALLOWED_GITHUB_REPO,
): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname.toLowerCase() !== ALLOWED_GITHUB_HOST) return null;
    if (parsed.username || parsed.password) return null;

    const expectedPrefix = `/${allowedRepo}/releases/download/`;
    if (!parsed.pathname.startsWith(expectedPrefix)) return null;

    const segments = parsed.pathname.slice(expectedPrefix.length).split('/').filter(Boolean);
    if (segments.length !== 2) return null;

    const filename = segments[1];
    if (!filename || !filename.toLowerCase().endsWith('.apk')) return null;
    if (isPreviewAssetName(filename)) return null;

    return parsed.toString();
  } catch {
    return null;
  }
}

/**
 * Validates a GitHub release page URL strictly against HTTPS, github.com,
 * and the allowed repository's /releases/tag/ path.
 */
export function validateReleasePageUrl(
  rawUrl: unknown,
  allowedRepo: string = ALLOWED_GITHUB_REPO,
): string | null {
  if (typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.includes('..') || trimmed.includes('\\')) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') return null;
    if (parsed.hostname.toLowerCase() !== ALLOWED_GITHUB_HOST) return null;
    if (parsed.username || parsed.password) return null;

    const expectedPrefix = `/${allowedRepo}/releases/tag/`;
    if (!parsed.pathname.startsWith(expectedPrefix)) return null;

    const tagSegment = parsed.pathname.slice(expectedPrefix.length);
    if (!tagSegment || tagSegment.includes('/')) return null;

    return parsed.toString();
  } catch {
    return null;
  }
}
