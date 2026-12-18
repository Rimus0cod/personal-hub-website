import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from './config';
import { en } from './dictionaries/en';
import { ru } from './dictionaries/ru';
import { uk } from './dictionaries/uk';
import { enPages } from './pages/en';
import { ruPages } from './pages/ru';
import { ukPages } from './pages/uk';
import type { PagesDictionary } from './pages/types';
import type { Dictionary } from './types';

const DICTIONARIES: Record<Locale, Dictionary> = {
  uk,
  en,
  ru,
};

const PAGE_DICTIONARIES: Record<Locale, PagesDictionary> = {
  uk: ukPages,
  en: enPages,
  ru: ruPages,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
}

export function getPagesDictionary(locale: Locale): PagesDictionary {
  return PAGE_DICTIONARIES[locale] ?? PAGE_DICTIONARIES[DEFAULT_LOCALE];
}

export {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  type Locale,
  type Dictionary,
  type PagesDictionary,
};
export * from './routing';
