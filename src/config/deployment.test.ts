import { readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = resolve(__dirname, '../..');
const CLOUDFLARE_MAX_FILE_BYTES = 25 * 1024 * 1024;

describe('Cloudflare Workers Static Assets deployment config & CI security', () => {
  it('configures wrangler.jsonc for static-assets-only deployment without a server Worker', () => {
    const raw = readFileSync(resolve(root, 'wrangler.jsonc'), 'utf8');
    const config = JSON.parse(raw) as {
      name?: string;
      main?: string;
      preview_urls?: boolean;
      assets?: {
        directory?: string;
        html_handling?: string;
        not_found_handling?: string;
      };
    };

    expect(config.name).toBe('personal-hub-website');
    expect(config.main).toBeUndefined();
    expect(config.preview_urls).toBe(true);
    expect(config.assets?.directory).toBe('./dist');
    expect(config.assets?.html_handling).toBe('auto-trailing-slash');
    expect(config.assets?.not_found_handling).toBe('404-page');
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

  it('restricts GitHub Actions workflows to read-only contents and contains no secrets', () => {
    for (const file of ['.github/workflows/ci.yml', '.github/workflows/refresh-releases.yml']) {
      const yml = readFileSync(resolve(root, file), 'utf8');
      expect(yml).toContain('contents: read');
      expect(yml).toContain('persist-credentials: false');
      expect(yml).not.toMatch(/ghp_|github_pat_|-----BEGIN/i);
    }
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
