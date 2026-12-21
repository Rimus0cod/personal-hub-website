import { fetchAndBuildReleaseManifest } from '../src/releases/normalize';
import { ALLOWED_GITHUB_REPO } from '../src/releases/security';

interface AssetFetcher {
  fetch(input: Request | URL | string): Promise<Response>;
}

interface WorkerEnv {
  ASSETS: AssetFetcher;
  GITHUB_TOKEN?: string;
}

interface WorkerExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
}

interface EdgeCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

const RELEASES_PATH = '/api/releases.json';
const CACHE_CONTROL = 'public, max-age=60, s-maxage=90, stale-while-revalidate=300';

function getEdgeCache(): EdgeCache | null {
  const globalCaches = (globalThis as { caches?: { default?: EdgeCache } }).caches;
  return globalCaches?.default ?? null;
}

function jsonError(message: string, status = 502): Response {
  return new Response(JSON.stringify({ error: message }), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleReleasesRequest(
  request: Request,
  env: WorkerEnv,
  ctx: WorkerExecutionContext,
): Promise<Response> {
  const cache = getEdgeCache();
  const cacheKey = new Request(new URL(RELEASES_PATH, request.url).toString(), {
    method: 'GET',
  });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const result = await fetchAndBuildReleaseManifest(fetch, {
    allowedRepo: ALLOWED_GITHUB_REPO,
    token: env.GITHUB_TOKEN,
  });

  if (!result.ok) {
    return jsonError(result.error);
  }

  const response = new Response(JSON.stringify(result.manifest), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': CACHE_CONTROL,
      'X-Content-Type-Options': 'nosniff',
    },
  });

  if (cache) {
    ctx.waitUntil(cache.put(cacheKey, response.clone()));
  }

  return response;
}

export default {
  async fetch(request: Request, env: WorkerEnv, ctx: WorkerExecutionContext): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === RELEASES_PATH && request.method === 'GET') {
      return handleReleasesRequest(request, env, ctx);
    }
    return env.ASSETS.fetch(request);
  },
};
