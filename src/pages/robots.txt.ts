import type { APIRoute } from 'astro';
import { getPublicEnv } from '@/config/env';

export const prerender = true;

export const GET: APIRoute = () => {
  const env = getPublicEnv();
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    `Sitemap: ${env.siteUrl}/sitemap-index.xml`,
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
