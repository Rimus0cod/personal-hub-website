import { describe, expect, it } from 'vitest';
import { formatApkSize, formatReleaseDate } from '@/releases/format';
import {
  getAlternateLinks,
  getDictionary,
  getPagesDictionary,
  LOCALES,
  localizePath,
} from './index';

function collectStringLeaves(obj: unknown, prefix = ''): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof obj === 'string') {
    out[prefix] = obj;
    return out;
  }
  if (Array.isArray(obj)) {
    obj.forEach((item, idx) => {
      Object.assign(out, collectStringLeaves(item, `${prefix}[${idx}]`));
    });
    return out;
  }
  if (obj && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      Object.assign(out, collectStringLeaves(value, prefix ? `${prefix}.${key}` : key));
    }
  }
  return out;
}

describe('i18n dictionaries & page localization', () => {
  it('maintains 100% key parity and non-empty strings across uk, en, ru for main dictionary', () => {
    const ukLeaves = collectStringLeaves(getDictionary('uk'));
    const ukKeys = Object.keys(ukLeaves).sort();

    for (const locale of LOCALES) {
      const leaves = collectStringLeaves(getDictionary(locale));
      expect(Object.keys(leaves).sort()).toEqual(ukKeys);
      for (const [key, value] of Object.entries(leaves)) {
        expect(value.trim().length, `${locale}.${key}`).toBeGreaterThan(0);
      }
    }
  });

  it('maintains 100% key parity and non-empty strings across uk, en, ru for pages dictionary', () => {
    const ukLeaves = collectStringLeaves(getPagesDictionary('uk'));
    const ukKeys = Object.keys(ukLeaves).sort();

    for (const locale of LOCALES) {
      const leaves = collectStringLeaves(getPagesDictionary(locale));
      expect(Object.keys(leaves).sort()).toEqual(ukKeys);
      for (const [key, value] of Object.entries(leaves)) {
        expect(value.trim().length, `${locale}.pages.${key}`).toBeGreaterThan(0);
      }
    }
  });

  it('has no Russian UI slips in Ukrainian dictionaries', () => {
    const ukAll = JSON.stringify({
      main: getDictionary('uk'),
      pages: getPagesDictionary('uk'),
    });
    expect(ukAll).not.toMatch(/Обновления|Скачать|Установить/);
  });

  it('localizes all 8 routes and generates hreflang alternates', () => {
    const routes = [
      '/',
      '/download/',
      '/install/',
      '/changelog/',
      '/faq/',
      '/contact/',
      '/privacy/',
      '/terms/',
    ];

    for (const route of routes) {
      expect(localizePath(route, 'uk')).toBe(route);
      expect(localizePath(route, 'en')).toBe(route === '/' ? '/en/' : `/en${route}`);
      expect(localizePath(route, 'ru')).toBe(route === '/' ? '/ru/' : `/ru${route}`);
      expect(localizePath(`/en${route === '/' ? '/' : route}`, 'uk')).toBe(route);

      const alternates = getAlternateLinks(route, 'https://personalhub.example');
      expect(alternates).toHaveLength(4);
    }
  });

  it('formats APK size and release date per locale', () => {
    expect(formatApkSize(3563217, 'uk')).toMatch(/МБ$/);
    expect(formatApkSize(3563217, 'en')).toMatch(/MB$/);
    expect(formatApkSize(3563217, 'ru')).toMatch(/МБ$/);

    const ukDate = formatReleaseDate('2026-12-18T14:46:44Z', 'uk');
    const enDate = formatReleaseDate('2026-12-18T14:46:44Z', 'en');
    const ruDate = formatReleaseDate('2026-12-18T14:46:44Z', 'ru');
    expect(ukDate).toContain('2026');
    expect(enDate).toContain('2026');
    expect(ruDate).toContain('2026');
  });
});
