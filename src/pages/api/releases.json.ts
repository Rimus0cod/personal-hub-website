import type { APIRoute } from 'astro';
import manifest from '@/data/release-manifest.json';

export const prerender = true;

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(manifest), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
