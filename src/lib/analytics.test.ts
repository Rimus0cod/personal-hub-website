import { describe, expect, it } from 'vitest';
import {
  ALLOWED_ANALYTICS_EVENTS,
  isAllowedAnalyticsEvent,
  parseAnalyticsEndpoint,
  sanitizeAnalyticsPayload,
} from './analytics';

describe('privacy-conscious analytics', () => {
  it('only allows the 5 defined product events', () => {
    for (const evt of ALLOWED_ANALYTICS_EVENTS) {
      expect(isAllowedAnalyticsEvent(evt)).toBe(true);
    }
    expect(isAllowedAnalyticsEvent('arbitrary_tracking')).toBe(false);
    expect(isAllowedAnalyticsEvent('apk_installed')).toBe(false);
  });

  it('strips PII fields and sanitizes payload', () => {
    const payload = sanitizeAnalyticsPayload('android_download_click', {
      path: '/download/',
      locale: 'uk',
      email: 'user@example.com',
      ip: '127.0.0.1',
      userId: '12345',
      token: 'secret',
    });

    expect(payload).toEqual({
      event: 'android_download_click',
      path: '/download/',
      locale: 'uk',
    });
    expect(sanitizeAnalyticsPayload('unknown_event', { path: '/' })).toBeNull();
  });

  it('requires HTTPS for analytics endpoint', () => {
    expect(parseAnalyticsEndpoint('https://metrics.example.com/collect')).toBe(
      'https://metrics.example.com/collect',
    );
    expect(parseAnalyticsEndpoint('http://metrics.example.com/collect')).toBeNull();
    expect(parseAnalyticsEndpoint('')).toBeNull();
  });
});
