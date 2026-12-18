/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string;
  readonly PUBLIC_GITHUB_REPO_URL?: string;
  readonly PUBLIC_GITHUB_RELEASES_URL?: string;
  readonly PUBLIC_TELEGRAM_MINI_APP_URL?: string;
  readonly PUBLIC_ANALYTICS_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
