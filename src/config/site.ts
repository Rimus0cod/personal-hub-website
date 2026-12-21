import { DEFAULT_LOCALE, LOCALES } from '@/i18n/config';

export const siteConfig = {
  name: 'Personal Hub',
  packageId: 'ua.pp.telegramhub.gym',
  previewPackageId: 'ua.pp.telegramhub.gym.preview',
  androidMinSdk: 23,
  androidTargetSdk: 35,
  themeColor: '#080D16',
  brandMarkColor: '#4A66B8',
  defaultLocale: DEFAULT_LOCALE,
  locales: LOCALES,
} as const;
