export interface PublicEnv {
  siteUrl: string;
  githubRepoUrl: string;
  githubReleasesUrl: string;
  telegramMiniAppUrl: string | null;
}

const DEFAULT_SITE_URL = 'http://localhost:4321';
const DEFAULT_GITHUB_REPO_URL = 'https://github.com/Rimus0cod/telegram-personal-hub';
const DEFAULT_GITHUB_RELEASES_URL =
  'https://github.com/Rimus0cod/telegram-personal-hub/releases';
const DEFAULT_TELEGRAM_MINI_APP_URL = 'https://t.me/formehubot';

/**
 * Validates that a configured URL is a well-formed HTTP/HTTPS URL.
 * Returns null for empty, malformed, or non-HTTP(S) values (e.g. javascript:).
 */
export function parseSafeHttpUrl(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function getPublicEnv(source: Record<string, string | undefined> = import.meta.env): PublicEnv {
  const siteUrl = parseSafeHttpUrl(source.PUBLIC_SITE_URL) ?? DEFAULT_SITE_URL;
  const githubRepoUrl =
    parseSafeHttpUrl(source.PUBLIC_GITHUB_REPO_URL) ?? DEFAULT_GITHUB_REPO_URL;
  const githubReleasesUrl =
    parseSafeHttpUrl(source.PUBLIC_GITHUB_RELEASES_URL) ?? DEFAULT_GITHUB_RELEASES_URL;

  const telegramMiniAppUrl =
    source.PUBLIC_TELEGRAM_MINI_APP_URL === undefined
      ? DEFAULT_TELEGRAM_MINI_APP_URL
      : parseSafeHttpUrl(source.PUBLIC_TELEGRAM_MINI_APP_URL);

  return {
    siteUrl: siteUrl.replace(/\/+$/, ''),
    githubRepoUrl,
    githubReleasesUrl,
    telegramMiniAppUrl,
  };
}
