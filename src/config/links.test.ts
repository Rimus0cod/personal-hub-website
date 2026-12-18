import { describe, expect, it } from 'vitest';
import { getPublicEnv, parseSafeHttpUrl } from './env';
import { buildExternalLinks } from './links';

describe('external links and env parsing', () => {
  it('accepts valid http/https URLs and rejects unsafe or empty values', () => {
    expect(parseSafeHttpUrl('https://example.com/app.apk')).toBe('https://example.com/app.apk');
    expect(parseSafeHttpUrl('http://localhost:4321')).toBe('http://localhost:4321/');
    expect(parseSafeHttpUrl('')).toBeNull();
    expect(parseSafeHttpUrl('   ')).toBeNull();
    expect(parseSafeHttpUrl('javascript:alert(1)')).toBeNull();
    expect(parseSafeHttpUrl('not-a-url')).toBeNull();
  });

  it('uses verified default Telegram bot URL when unset and disables it when explicitly empty', () => {
    const defaultEnv = getPublicEnv({
      PUBLIC_SITE_URL: 'https://hub.example.com/',
    });
    expect(defaultEnv.siteUrl).toBe('https://hub.example.com');
    expect(defaultEnv.telegramMiniAppUrl).toBe('https://t.me/formehubot');

    const defaultLinks = buildExternalLinks(defaultEnv);
    expect(defaultLinks.githubRepo.isConfigured).toBe(true);
    expect(defaultLinks.githubReleases.isConfigured).toBe(true);
    expect(defaultLinks.githubIssues.isConfigured).toBe(true);
    expect(defaultLinks.telegramMiniApp).toEqual({
      href: 'https://t.me/formehubot',
      isConfigured: true,
      external: true,
    });

    const disabledEnv = getPublicEnv({
      PUBLIC_SITE_URL: 'https://hub.example.com/',
      PUBLIC_TELEGRAM_MINI_APP_URL: '',
    });
    expect(disabledEnv.telegramMiniAppUrl).toBeNull();
    expect(buildExternalLinks(disabledEnv).telegramMiniApp).toEqual({
      href: null,
      isConfigured: false,
      external: true,
    });
  });
});
