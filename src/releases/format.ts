import type { Locale } from '@/i18n';

const INTL_LOCALES: Record<Locale, string> = {
  uk: 'uk-UA',
  en: 'en-US',
  ru: 'ru-RU',
};

const MB_UNITS: Record<Locale, string> = {
  uk: 'МБ',
  en: 'MB',
  ru: 'МБ',
};

export function formatApkSize(sizeBytes: number, locale: Locale): string {
  const mb = sizeBytes / (1024 * 1024);
  const formatted = new Intl.NumberFormat(INTL_LOCALES[locale], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(mb);
  return `${formatted} ${MB_UNITS[locale]}`;
}

export function formatReleaseDate(isoDate: string, locale: Locale): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(INTL_LOCALES[locale], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
}
