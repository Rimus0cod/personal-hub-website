import {
  ALLOWED_GITHUB_REPO,
  DEFAULT_MANIFEST_MAX_AGE_HOURS,
  MAX_APK_SIZE_BYTES,
  isPreviewAssetName,
  isSafeIsoTimestamp,
  isValidStableVersion,
  parseSha256,
  validateReleaseDownloadUrl,
  validateReleasePageUrl,
} from './security';
import type {
  ReleaseManifest,
  ReleaseResolution,
  VerifiedAndroidRelease,
} from './types';

function validateVerifiedRelease(
  raw: unknown,
  allowedRepo: string,
): VerifiedAndroidRelease | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;

  if (typeof r.version !== 'string' || !isValidStableVersion(r.version)) return null;
  if (typeof r.tagName !== 'string' || !r.tagName.trim()) return null;
  if (typeof r.name !== 'string' || !r.name.trim()) return null;
  if (!isSafeIsoTimestamp(r.publishedAt)) return null;

  const releaseUrl = validateReleasePageUrl(r.releaseUrl, allowedRepo);
  if (!releaseUrl) return null;

  const releaseNotes = typeof r.releaseNotes === 'string' ? r.releaseNotes : '';

  if (!r.apk || typeof r.apk !== 'object') return null;
  const apk = r.apk as Record<string, unknown>;

  if (typeof apk.name !== 'string' || !apk.name.toLowerCase().endsWith('.apk')) return null;
  if (isPreviewAssetName(apk.name)) return null;

  if (
    typeof apk.sizeBytes !== 'number' ||
    !Number.isSafeInteger(apk.sizeBytes) ||
    apk.sizeBytes <= 0 ||
    apk.sizeBytes > MAX_APK_SIZE_BYTES
  ) {
    return null;
  }

  const downloadUrl = validateReleaseDownloadUrl(apk.downloadUrl, allowedRepo);
  if (!downloadUrl) return null;

  const sha256 = apk.sha256 === null ? null : parseSha256(apk.sha256);
  if (apk.sha256 !== null && sha256 === null) return null;

  return {
    version: r.version.trim(),
    tagName: r.tagName.trim(),
    name: r.name.trim(),
    publishedAt: r.publishedAt,
    releaseUrl,
    releaseNotes,
    apk: {
      name: apk.name.trim(),
      sizeBytes: apk.sizeBytes,
      downloadUrl,
      sha256,
    },
  };
}

export function validateReleaseManifest(
  raw: unknown,
  options: {
    allowedRepo?: string;
    nowMs?: number;
  } = {},
): ReleaseResolution {
  const allowedRepo = options.allowedRepo ?? ALLOWED_GITHUB_REPO;
  const nowMs = options.nowMs ?? Date.now();

  if (!raw || typeof raw !== 'object') {
    return {
      status: 'unavailable',
      reason: 'invalid_manifest',
      latest: null,
      previous: [],
      fetchedAt: null,
      repository: allowedRepo,
    };
  }

  const m = raw as Partial<ReleaseManifest>;
  if (m.schemaVersion !== 1 || m.repository !== allowedRepo || !isSafeIsoTimestamp(m.fetchedAt)) {
    return {
      status: 'unavailable',
      reason: 'invalid_manifest',
      latest: null,
      previous: [],
      fetchedAt: null,
      repository: allowedRepo,
    };
  }

  const maxAgeHours =
    typeof m.maxAgeHours === 'number' &&
    Number.isFinite(m.maxAgeHours) &&
    m.maxAgeHours > 0
      ? m.maxAgeHours
      : DEFAULT_MANIFEST_MAX_AGE_HOURS;

  if (m.latest === null) {
    return {
      status: 'unavailable',
      reason: 'no_published_release',
      latest: null,
      previous: [],
      fetchedAt: m.fetchedAt,
      repository: allowedRepo,
    };
  }

  const latest = validateVerifiedRelease(m.latest, allowedRepo);
  if (!latest) {
    return {
      status: 'unavailable',
      reason: 'invalid_manifest',
      latest: null,
      previous: [],
      fetchedAt: m.fetchedAt,
      repository: allowedRepo,
    };
  }

  const previous: VerifiedAndroidRelease[] = [];
  if (Array.isArray(m.previous)) {
    for (const item of m.previous) {
      const valid = validateVerifiedRelease(item, allowedRepo);
      if (valid) previous.push(valid);
    }
  }

  const fetchedAtMs = Date.parse(m.fetchedAt);
  const ageMs = nowMs - fetchedAtMs;
  const isStale = ageMs > maxAgeHours * 3600_000;

  return {
    status: isStale ? 'stale' : 'available',
    reason: isStale ? 'stale_metadata' : undefined,
    latest,
    previous,
    fetchedAt: m.fetchedAt,
    repository: allowedRepo,
  };
}
