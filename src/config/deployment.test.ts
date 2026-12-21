import { readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '../..');
const CLOUDFLARE_MAX_FILE_BYTES = 25 * 1024 * 1024;

describe('Cloudflare Workers Static Assets deployment config & CI security', () => {
  it('configures wrangler.jsonc with static assets and edge-cached releases Worker route', () => {
    const raw = readFileSync(resolve(root, 'wrangler.jsonc'), 'utf8');
    const config = JSON.parse(raw) as {
      name?: string;
      main?: string;
      preview_urls?: boolean;
      assets?: {
        directory?: string;
        binding?: string;
        html_handling?: string;
        not_found_handling?: string;
        run_worker_first?: string[];
      };
    };

    expect(config.name).toBe('personal-hub-website');
    expect(config.main).toBe('./worker/index.ts');
    expect(config.preview_urls).toBe(true);
    expect(config.assets?.directory).toBe('./dist');
    expect(config.assets?.binding).toBe('ASSETS');
    expect(config.assets?.html_handling).toBe('auto-trailing-slash');
    expect(config.assets?.not_found_handling).toBe('404-page');
    expect(config.assets?.run_worker_first).toEqual(['/api/releases.json']);
  });

  it('defines mandatory security headers and caching in public/_headers', () => {
    const headers = readFileSync(resolve(root, 'public/_headers'), 'utf8');

    expect(headers).toContain('X-Content-Type-Options: nosniff');
    expect(headers).toContain('X-Frame-Options: DENY');
    expect(headers).toContain('Referrer-Policy: strict-origin-when-cross-origin');
    expect(headers).toContain('Strict-Transport-Security:');
    expect(headers).toContain('Content-Security-Policy:');
    expect(headers).toContain("frame-ancestors 'none'");
    expect(headers).toContain('/_astro/*');
    expect(headers).toContain('Cache-Control: public, max-age=31536000, immutable');
  });

  it('defines internal-only canonical redirects in public/_redirects', () => {
    const redirects = readFileSync(resolve(root, 'public/_redirects'), 'utf8')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);

    expect(redirects).toContain('/uk / 301');
    expect(redirects).toContain('/en /en/ 301');
    expect(redirects).toContain('/ru /ru/ 301');

    for (const line of redirects) {
      expect(line).not.toMatch(/https?:\/\//i);
    }
  });

  it('keeps minimal GitHub Actions permissions and contains no secrets', () => {
    const ciYml = readFileSync(resolve(root, '.github/workflows/ci.yml'), 'utf8');
    expect(ciYml).toContain('contents: read');
    expect(ciYml).toContain('persist-credentials: false');
    expect(ciYml).not.toMatch(/ghp_|github_pat_|-----BEGIN/i);

    const refreshYml = readFileSync(resolve(root, '.github/workflows/refresh-releases.yml'), 'utf8');
    expect(refreshYml).toContain('contents: read');
    expect(refreshYml).toContain('git add src/data/release-manifest.json');
    expect(refreshYml).not.toMatch(/ghp_|github_pat_|-----BEGIN/i);
  });

  it('keeps every public/media asset under Cloudflare Pages 25 MiB limit', () => {
    const mediaDir = resolve(root, 'public/media');
    const files = readdirSync(mediaDir);
    expect(files.length).toBe(15);

    for (const file of files) {
      const size = statSync(resolve(mediaDir, file)).size;
      expect(size, file).toBeGreaterThan(0);
      expect(size, file).toBeLessThan(CLOUDFLARE_MAX_FILE_BYTES);
    }
  });
});
