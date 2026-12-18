export const LOCALES = ['uk', 'en', 'ru'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'uk';

export interface LocaleMeta {
  lang: Locale;
  ogLocale: string;
  nativeName: string;
  shortLabel: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  uk: {
    lang: 'uk',
    ogLocale: 'uk_UA',
    nativeName: 'Українська',
    shortLabel: 'UK',
  },
  en: {
    lang: 'en',
    ogLocale: 'en_US',
    nativeName: 'English',
    shortLabel: 'EN',
  },
  ru: {
    lang: 'ru',
    ogLocale: 'ru_RU',
    nativeName: 'Русский',
    shortLabel: 'RU',
  },
};
