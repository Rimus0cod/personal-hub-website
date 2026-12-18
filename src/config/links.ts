import { getPublicEnv, type PublicEnv } from './env';

export interface ExternalLinkEntry {
  href: string | null;
  isConfigured: boolean;
  external: true;
}

export interface ExternalLinks {
  githubRepo: ExternalLinkEntry;
  githubReleases: ExternalLinkEntry;
  githubIssues: ExternalLinkEntry;
  telegramMiniApp: ExternalLinkEntry;
}

function toEntry(href: string | null): ExternalLinkEntry {
  return {
    href,
    isConfigured: href !== null,
    external: true,
  };
}

export function buildExternalLinks(env: PublicEnv): ExternalLinks {
  const repoBase = env.githubRepoUrl.replace(/\/+$/, '');
  return {
    githubRepo: toEntry(env.githubRepoUrl),
    githubReleases: toEntry(env.githubReleasesUrl),
    githubIssues: toEntry(`${repoBase}/issues`),
    telegramMiniApp: toEntry(env.telegramMiniAppUrl),
  };
}

export const externalLinks: ExternalLinks = buildExternalLinks(getPublicEnv());
