import { describe, expect, it } from 'vitest';
import {
  ALLOWED_GITHUB_REPO,
  fetchAndBuildReleaseManifest,
  normalizeGitHubReleases,
  parseSha256,
  validateReleaseDownloadUrl,
  validateReleaseManifest,
  validateReleasePageUrl,
} from './index';

const VALID_SHA = '0d7b02cbfd29f9bb5452d12ad2b8c842d7e94a484a674cbd4c5867d6f00284d5';

function makeGitHubRelease(overrides: Record<string, unknown> = {}) {
  return {
    tag_name: 'v1.3.4',
    name: 'Personal Hub v1.3.4',
    draft: false,
    prerelease: false,
    published_at: '2026-12-18T14:46:44Z',
    html_url: `https://github.com/${ALLOWED_GITHUB_REPO}/releases/tag/v1.3.4`,
    body: 'Verified stable release notes',
    assets: [
      {
        name: 'Personal-Hub-v1.3.4.apk',
        size: 3563217,
        content_type: 'application/vnd.android.package-archive',
        digest: `sha256:${VALID_SHA}`,
        browser_download_url: `https://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.4/Personal-Hub-v1.3.4.apk`,
      },
    ],
    ...overrides,
  };
}

describe('release security & URL validation', () => {
  it('accepts valid HTTPS GitHub release asset URLs for the allowed repo', () => {
    const url = `https://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.4/Personal-Hub-v1.3.4.apk`;
    expect(validateReleaseDownloadUrl(url)).toBe(url);
    expect(
      validateReleasePageUrl(`https://github.com/${ALLOWED_GITHUB_REPO}/releases/tag/v1.3.4`),
    ).toBe(`https://github.com/${ALLOWED_GITHUB_REPO}/releases/tag/v1.3.4`);
  });

  it('rejects HTTP, wrong hosts, wrong repos, redirects, credentials, and preview APKs', () => {
    expect(
      validateReleaseDownloadUrl(
        `http://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.4/Personal-Hub-v1.3.4.apk`,
      ),
    ).toBeNull();
    expect(
      validateReleaseDownloadUrl(
        'https://evil.example.com/Rimus0cod/telegram-personal-hub/releases/download/v1.3.4/Personal-Hub-v1.3.4.apk',
      ),
    ).toBeNull();
    expect(
      validateReleaseDownloadUrl(
        'https://github.com/other-user/telegram-personal-hub/releases/download/v1.3.4/Personal-Hub-v1.3.4.apk',
      ),
    ).toBeNull();
    expect(
      validateReleaseDownloadUrl(
        `https://user:pass@github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.4/Personal-Hub-v1.3.4.apk`,
      ),
    ).toBeNull();
    expect(
      validateReleaseDownloadUrl(
        `https://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.4/app-preview.apk`,
      ),
    ).toBeNull();
    expect(validateReleaseDownloadUrl('javascript:alert(1)')).toBeNull();
    expect(
      validateReleaseDownloadUrl(
        `https://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.4/../Personal-Hub-v1.3.4.apk`,
      ),
    ).toBeNull();
  });

  it('parses SHA-256 digests with or without sha256: prefix', () => {
    expect(parseSha256(`sha256:${VALID_SHA.toUpperCase()}`)).toBe(VALID_SHA);
    expect(parseSha256(VALID_SHA)).toBe(VALID_SHA);
    expect(parseSha256('not-a-hash')).toBeNull();
  });
});

describe('release normalization & filtering', () => {
  it('normalizes valid stable releases and extracts SHA-256 from body when digest is absent', () => {
    const manifest = normalizeGitHubReleases(
      [
        makeGitHubRelease({
          tag_name: 'v1.3.3',
          published_at: '2026-12-01T10:00:00Z',
          html_url: `https://github.com/${ALLOWED_GITHUB_REPO}/releases/tag/v1.3.3`,
          body: `SHA-256: ${VALID_SHA}`,
          assets: [
            {
              name: 'Personal-Hub-v1.3.3.apk',
              size: 3500000,
              browser_download_url: `https://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.3/Personal-Hub-v1.3.3.apk`,
            },
          ],
        }),
        makeGitHubRelease(),
      ],
      { fetchedAt: '2026-12-18T15:00:00Z' },
    );

    expect(manifest.latest?.version).toBe('1.3.4');
    expect(manifest.latest?.apk.sha256).toBe(VALID_SHA);
    expect(manifest.previous).toHaveLength(1);
    expect(manifest.previous[0]?.version).toBe('1.3.3');
    expect(manifest.previous[0]?.apk.sha256).toBe(VALID_SHA);
  });

  it('excludes drafts, prereleases, missing APKs, and preview APKs without substituting', () => {
    const manifest = normalizeGitHubReleases([
      makeGitHubRelease({ tag_name: 'v1.4.0', draft: true }),
      makeGitHubRelease({ tag_name: 'v1.4.0-rc.1', prerelease: true }),
      makeGitHubRelease({ tag_name: 'v1.3.9', assets: [] }),
      makeGitHubRelease({
        tag_name: 'v1.3.8',
        assets: [
          {
            name: 'app-preview.apk',
            size: 3500000,
            browser_download_url: `https://github.com/${ALLOWED_GITHUB_REPO}/releases/download/v1.3.8/app-preview.apk`,
          },
        ],
      }),
    ]);

    expect(manifest.latest).toBeNull();
    expect(manifest.previous).toEqual([]);
  });

  it('handles unavailable GitHub API responses safely', async () => {
    const failingFetch: typeof fetch = async () =>
      new Response('Service Unavailable', { status: 503 });
    const res503 = await fetchAndBuildReleaseManifest(failingFetch);
    expect(res503.ok).toBe(false);

    const throwingFetch: typeof fetch = async () => {
      throw new Error('Network timeout');
    };
    const resNet = await fetchAndBuildReleaseManifest(throwingFetch);
    expect(resNet).toEqual({ ok: false, error: 'Network timeout' });
  });
});

describe('manifest validation & staleness', () => {
  it('detects available, stale, and invalid/unavailable manifests', () => {
    const manifest = normalizeGitHubReleases([makeGitHubRelease()], {
      fetchedAt: '2026-12-18T15:00:00Z',
      maxAgeHours: 24,
    });

    const fresh = validateReleaseManifest(manifest, {
      nowMs: Date.parse('2026-12-18T18:00:00Z'),
    });
    expect(fresh.status).toBe('available');
    expect(fresh.latest?.version).toBe('1.3.4');

    const stale = validateReleaseManifest(manifest, {
      nowMs: Date.parse('2026-12-20T18:00:00Z'),
    });
    expect(stale.status).toBe('stale');
    expect(stale.reason).toBe('stale_metadata');
    expect(stale.latest?.version).toBe('1.3.4');

    const invalid = validateReleaseManifest({ schemaVersion: 99, latest: {} });
    expect(invalid.status).toBe('unavailable');
    expect(invalid.reason).toBe('invalid_manifest');
    expect(invalid.latest).toBeNull();

    const empty = validateReleaseManifest({
      schemaVersion: 1,
      repository: ALLOWED_GITHUB_REPO,
      fetchedAt: '2026-12-18T15:00:00Z',
      maxAgeHours: 24,
      latest: null,
      previous: [],
    });
    expect(empty.status).toBe('unavailable');
    expect(empty.reason).toBe('no_published_release');
  });
});
