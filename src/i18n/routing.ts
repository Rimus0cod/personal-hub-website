import { DEFAULT_LOCALE, LOCALES, type Locale } from './config';

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/**
 * Extracts the locale from a URL pathname.
 * Default locale ('uk') is served without prefix at '/'.
 */
export function getLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const firstSegment = normalized.split('/')[1];
  if (firstSegment && firstSegment !== DEFAULT_LOCALE && isLocale(firstSegment)) {
    return firstSegment;
  }
  return DEFAULT_LOCALE;
}

/**
 * Removes any non-default locale prefix ('/en', '/ru') and normalizes leading/trailing slashes.
 */
export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = normalized.split('/').filter(Boolean);
  const first = segments[0];
  if (first && first !== DEFAULT_LOCALE && isLocale(first)) {
    const rest = segments.slice(1).join('/');
    return rest ? `/${rest}/` : '/';
  }
  if (segments.length === 0) return '/';
  return `/${segments.join('/')}/`;
}

/**
 * Builds a localized path for the given target locale while preserving the sub-route.
 */
export function localizePath(pathname: string, targetLocale: Locale): string {
  const basePath = stripLocalePrefix(pathname);
  if (targetLocale === DEFAULT_LOCALE) {
    return basePath;
  }
  if (basePath === '/') {
    return `/${targetLocale}/`;
  }
  return `/${targetLocale}${basePath}`;
}

export interface AlternateLink {
  locale: Locale | 'x-default';
  href: string;
}

export function getAlternateLinks(pathname: string, siteUrl: string): AlternateLink[] {
  const origin = siteUrl.replace(/\/+$/, '');
  const alternates: AlternateLink[] = LOCALES.map((locale) => ({
    locale,
    href: `${origin}${localizePath(pathname, locale)}`,
  }));
  alternates.push({
    locale: 'x-default',
    href: `${origin}${localizePath(pathname, DEFAULT_LOCALE)}`,
  });
  return alternates;
}
