import { describe, expect, it } from 'vitest';
import {
  getAlternateLinks,
  getLocaleFromPath,
  isLocale,
  localizePath,
  stripLocalePrefix,
} from './routing';

describe('i18n routing', () => {
  it('validates supported locales', () => {
    expect(isLocale('uk')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('ru')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(null)).toBe(false);
  });

  it('extracts locale from pathname with Ukrainian default', () => {
    expect(getLocaleFromPath('/')).toBe('uk');
    expect(getLocaleFromPath('/404')).toBe('uk');
    expect(getLocaleFromPath('/en/')).toBe('en');
    expect(getLocaleFromPath('/ru/404')).toBe('ru');
  });

  it('strips locale prefix cleanly', () => {
    expect(stripLocalePrefix('/')).toBe('/');
    expect(stripLocalePrefix('/en/')).toBe('/');
    expect(stripLocalePrefix('/ru/')).toBe('/');
    expect(stripLocalePrefix('/en/404')).toBe('/404/');
  });

  it('localizes paths across uk, en, ru', () => {
    expect(localizePath('/', 'uk')).toBe('/');
    expect(localizePath('/', 'en')).toBe('/en/');
    expect(localizePath('/', 'ru')).toBe('/ru/');
    expect(localizePath('/en/', 'uk')).toBe('/');
    expect(localizePath('/ru/', 'en')).toBe('/en/');
  });

  it('builds hreflang alternates including x-default', () => {
    const alts = getAlternateLinks('/en/', 'https://personalhub.example/');
    expect(alts).toEqual([
      { locale: 'uk', href: 'https://personalhub.example/' },
      { locale: 'en', href: 'https://personalhub.example/en/' },
      { locale: 'ru', href: 'https://personalhub.example/ru/' },
      { locale: 'x-default', href: 'https://personalhub.example/' },
    ]);
  });
});
