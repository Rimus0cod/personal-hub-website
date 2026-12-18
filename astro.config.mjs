import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';
const isWorkersProdBuild =
  process.env.WORKERS_CI === '1' && process.env.WORKERS_CI_BRANCH === 'main';

if (
  isWorkersProdBuild &&
  /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/i.test(siteUrl)
) {
  throw new Error(
    'Production Cloudflare Workers build on main requires PUBLIC_SITE_URL to be set to the live HTTPS domain (not localhost).',
  );
}

const EXCLUDED_SITEMAP_PATHS = new Set([
  '/404',
  '/404/',
  '/500',
  '/500/',
  '/en/404',
  '/en/404/',
  '/en/500',
  '/en/500/',
  '/ru/404',
  '/ru/404/',
  '/ru/500',
  '/ru/500/',
]);

export default defineConfig({
  output: 'static',
  site: siteUrl,
  integrations: [
    react(),
    sitemap({
      filter: (page) => {
        try {
          const pathname = new URL(page).pathname;
          return !EXCLUDED_SITEMAP_PATHS.has(pathname);
        } catch {
          return true;
        }
      },
      i18n: {
        defaultLocale: 'uk',
        locales: {
          uk: 'uk-UA',
          en: 'en-US',
          ru: 'ru-RU',
        },
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  i18n: {
    defaultLocale: 'uk',
    locales: ['uk', 'en', 'ru'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
});
