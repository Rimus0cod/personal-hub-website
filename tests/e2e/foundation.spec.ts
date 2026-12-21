import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

interface ManifestFixture {
  latest: {
    version: string;
    tagName: string;
    apk: {
      name: string;
      downloadUrl: string;
      sha256: string | null;
    };
  } | null;
  previous: Array<{
    version: string;
    tagName: string;
  }>;
}

const releaseManifest = JSON.parse(
  readFileSync(resolve(process.cwd(), 'src/data/release-manifest.json'), 'utf8'),
) as ManifestFixture;

const NAV_VIEWPORTS = [320, 360, 390, 430, 767, 768, 820, 912, 1023, 1024, 1440] as const;
const ALL_LOCALIZED_ROUTES = [
  '/',
  '/download/',
  '/install/',
  '/changelog/',
  '/faq/',
  '/contact/',
  '/privacy/',
  '/terms/',
  '/en/',
  '/en/download/',
  '/en/install/',
  '/en/changelog/',
  '/en/faq/',
  '/en/contact/',
  '/en/privacy/',
  '/en/terms/',
  '/ru/',
  '/ru/download/',
  '/ru/install/',
  '/ru/changelog/',
  '/ru/faq/',
  '/ru/contact/',
  '/ru/privacy/',
  '/ru/terms/',
] as const;
const LOCALE_ROUTES = [
  { path: '/', lang: 'uk' },
  { path: '/en/', lang: 'en' },
  { path: '/ru/', lang: 'ru' },
] as const;

const LANDING_SECTION_IDS = [
  'overview',
  'features',
  'workouts',
  'gym-mode',
  'nutrition',
  'progress',
  'video',
  'sync',
  'download',
  'install',
  'faq',
  'cta',
] as const;

test.describe('Personal Hub Website 1.0.2 Landing & Motion', () => {
  for (const { path, lang } of LOCALE_ROUTES) {
    test(`renders ${path} with all landing sections, valid metadata, and zero console errors`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(msg.text());
      });

      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);

      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="uk"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="ru"]')).toHaveCount(1);
      await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveCount(1);

      await expect(page.locator('header')).toBeVisible();
      await expect(page.locator('main h1')).toBeVisible();
      await expect(page.locator('footer')).toBeVisible();

      for (const id of LANDING_SECTION_IDS) {
        await expect(page.locator(`section#${id}`)).toBeVisible();
      }

      // Product integrity: no fake store badges
      const bodyText = await page.locator('body').innerText();
      expect(bodyText).not.toMatch(/Get it on Google Play|Download on the App Store/i);

      expect(errors).toEqual([]);
    });
  }

  test('displays verified Android release metadata and makes zero GitHub API calls in browser', async ({
    page,
  }) => {
    const githubApiRequests: string[] = [];
    page.on('request', (req) => {
      if (req.url().includes('api.github.com')) {
        githubApiRequests.push(req.url());
      }
    });

    await page.goto('/');
    const downloadSection = page.locator('#download');
    await downloadSection.scrollIntoViewIfNeeded();

    const latest = releaseManifest.latest;
    expect(latest, 'release-manifest.json must contain a verified latest release').not.toBeNull();
    if (!latest) return;

    await expect(downloadSection).toContainText(latest.tagName);
    await expect(downloadSection).toContainText(latest.apk.name);
    if (latest.apk.sha256) {
      await expect(downloadSection).toContainText(latest.apk.sha256);
    }
    await expect(page.locator('footer')).toContainText(`v${latest.version}`);
    const apkLink = downloadSection.locator(`a[href="${latest.apk.downloadUrl}"]`);
    await expect(apkLink).toBeVisible();
    await expect(apkLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(apkLink).toHaveAttribute('data-analytics-event', 'android_download_click');

    // Telegram Mini App CTAs point to the verified official bot across Hero, Download Center, and Final CTA
    for (const sectionId of ['#overview', '#download', '#cta']) {
      await page.locator(sectionId).scrollIntoViewIfNeeded();
      const telegramLink = page.locator(`${sectionId} a[href="https://t.me/formehubot"]`);
      await expect(telegramLink, `Telegram CTA in ${sectionId}`).toBeVisible();
      await expect(telegramLink).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(telegramLink).toHaveAttribute('data-analytics-event', 'telegram_launch_click');
    }

    const bodyText = await page.locator('body').innerText();
    expect(bodyText).not.toMatch(/disable.*Play Protect|вимкніть.*Play Protect|отключите.*Play Protect/i);
    expect(bodyText).not.toMatch(/PUBLIC_TELEGRAM_MINI_APP_URL|очікує URL|ожидает URL|URL pending/i);
    expect(githubApiRequests).toEqual([]);
  });

  test('hydrates newer releases in real time from /api/releases.json without rebuild', async ({
    page,
  }) => {
    const livePayload = {
      schemaVersion: 1,
      repository: 'Rimus0cod/telegram-personal-hub',
      fetchedAt: new Date().toISOString(),
      maxAgeHours: 168,
      latest: {
        version: '9.9.9',
        tagName: 'v9.9.9',
        name: 'Personal Hub v9.9.9',
        publishedAt: '2026-12-22T00:00:00Z',
        releaseUrl: 'https://github.com/Rimus0cod/telegram-personal-hub/releases/tag/v9.9.9',
        releaseNotes: 'Live edge update verification release',
        apk: {
          name: 'app-personal.apk',
          sizeBytes: 3600000,
          downloadUrl:
            'https://github.com/Rimus0cod/telegram-personal-hub/releases/download/v9.9.9/app-personal.apk',
          sha256: 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
        },
      },
      previous: [
        {
          version: '1.3.13',
          tagName: 'v1.3.13',
          name: 'Personal Hub v1.3.13',
          publishedAt: '2026-12-21T16:13:07Z',
          releaseUrl: 'https://github.com/Rimus0cod/telegram-personal-hub/releases/tag/v1.3.13',
          releaseNotes: 'Previous release',
          apk: {
            name: 'app-personal.apk',
            sizeBytes: 3517263,
            downloadUrl:
              'https://github.com/Rimus0cod/telegram-personal-hub/releases/download/v1.3.13/app-personal.apk',
            sha256: 'eb0da78080fd5109bb0d6c4db2dfcbf6ec72ce4e0a4d1cfd39f31a7bc169a318',
          },
        },
      ],
    };

    await page.route('**/api/releases.json', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(livePayload),
      });
    });

    await page.goto('/');
    await expect(page.locator('#overview [data-release-hero-tag]')).toHaveText('v9.9.9');
    await expect(page.locator('#download [data-release-version]')).toHaveText('v9.9.9');
    await expect(page.locator('#download [data-release-sha256]')).toContainText(
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa',
    );
    await expect(page.locator('footer [data-release-footer]')).toContainText('v9.9.9');

    await page.goto('/changelog/');
    await expect(page.locator('main')).toContainText('v9.9.9');
    await expect(page.locator('main')).toContainText('v1.3.13');
    await expect(page.locator('main')).toContainText('Live edge update verification release');
  });

  test('keeps mobile menu scrollable and language switcher reachable in landscape phone viewport', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 667, height: 375 });
    await page.goto('/');

    const menuButton = page.locator('header button[aria-expanded]');
    await menuButton.click();

    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    const box = await dialog.boundingBox();
    expect(box).not.toBeNull();
    expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(375);

    const enSwitch = dialog.locator('a[href="/en/"]');
    await enSwitch.scrollIntoViewIfNeeded();
    await expect(enSwitch).toBeVisible();
    await enSwitch.click();
    await expect(page).toHaveURL(/\/en\/$/);
  });

  test('keeps all landing sections and showcase panels visible without opacity:0 traps', async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto('/');

    const revealBlocks = page.locator('[data-motion-reveal], [role="tabpanel"] > div');
    const count = await revealBlocks.count();
    expect(count).toBeGreaterThan(10);

    for (let i = 0; i < count; i += 1) {
      const opacity = await revealBlocks
        .nth(i)
        .evaluate((el) => getComputedStyle(el).opacity);
      expect(opacity, `content block #${i} opacity without JS`).toBe('1');
    }

    await context.close();
  });

  test('renders real Hero screenshot and 9:16 promo video with poster', async ({ page, request }) => {
    await page.goto('/');
    const heroImg = page.locator('#overview img');
    await expect(heroImg).toBeVisible();
    const naturalWidth = await heroImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);

    const video = page.locator('#video video');
    await expect(video).toBeVisible();
    await expect(video).toHaveAttribute('poster', '/media/personal-hub-demo-poster.webp');
    await expect(video).toHaveAttribute('preload', 'none');

    const videoRes = await request.head('/media/personal-hub-demo.mp4');
    expect(videoRes.status()).toBe(200);
  });

  test('switches showcase tabs cleanly with pointer and keyboard (WAI-ARIA APG)', async ({ page }) => {
    await page.goto('/');
    const workoutsSection = page.locator('#workouts');
    await workoutsSection.scrollIntoViewIfNeeded();

    const tabs = workoutsSection.locator('[role="tab"]');
    await expect(tabs).toHaveCount(3);
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toHaveAttribute('tabindex', '0');
    await expect(tabs.nth(1)).toHaveAttribute('tabindex', '-1');

    await tabs.nth(1).click();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'false');

    await tabs.nth(1).press('ArrowRight');
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(2)).toBeFocused();

    await tabs.nth(2).press('ArrowRight');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toBeFocused();

    await tabs.nth(0).press('End');
    await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(2)).toBeFocused();

    await tabs.nth(2).press('Home');
    await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true');
    await expect(tabs.nth(0)).toBeFocused();

    await expect(workoutsSection.locator('[role="tabpanel"]')).toBeVisible();
  });

  test('toggles FAQ accordion items', async ({ page }) => {
    await page.goto('/');
    const faqSection = page.locator('#faq');
    await faqSection.scrollIntoViewIfNeeded();
    await expect(faqSection.locator('astro-island')).not.toHaveAttribute('ssr', '');

    const buttons = faqSection.locator('button[aria-expanded]');
    await expect(buttons).toHaveCount(6);
    await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'true');
    await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'false');

    await buttons.nth(1).click();
    await expect(buttons.nth(1)).toHaveAttribute('aria-expanded', 'true');
    await expect(buttons.nth(0)).toHaveAttribute('aria-expanded', 'false');
  });

  test('serves valid robots.txt, sitemap, og:image, and JSON-LD without fake reviews', async ({
    page,
    request,
  }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    const robotsText = await robots.text();
    expect(robotsText).toContain('Allow: /');
    expect(robotsText).toContain('Sitemap:');

    const sitemap = await request.get('/sitemap-index.xml');
    expect(sitemap.status()).toBe(200);
    const sitemapIndexXml = await sitemap.text();
    expect(sitemapIndexXml).toContain('sitemap-0.xml');

    const sitemap0 = await request.get('/sitemap-0.xml');
    expect(sitemap0.status()).toBe(200);
    const sitemapUrls = await sitemap0.text();
    expect(sitemapUrls).toContain('/en/');
    expect(sitemapUrls).toContain('/privacy/');
    expect(sitemapUrls).toContain('/terms/');

    const ogImg = await request.get('/og-image.png');
    expect(ogImg.status()).toBe(200);

    await page.goto('/');
    const ldScripts = await page.locator('script[type="application/ld+json"]').allInnerTexts();
    expect(ldScripts.length).toBeGreaterThanOrEqual(2);
    for (const raw of ldScripts) {
      const parsed = JSON.parse(raw) as Record<string, unknown>;
      expect(parsed['@context']).toBe('https://schema.org');
      expect(parsed).not.toHaveProperty('aggregateRating');
      expect(parsed).not.toHaveProperty('review');
    }
  });

  test('passes WCAG 2.1 AA axe-core checks on home and download pages', async ({ page }) => {
    for (const path of ['/', '/download/']) {
      await page.goto(path);
      // Allow initial MotionReveal transitions in viewport to settle before contrast analysis
      await page.waitForTimeout(500);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious',
      );
      expect(seriousOrCritical, `${path} axe violations`).toEqual([]);
    }
  });

  test('renders all 24 localized pages with correct html lang, og:locale, and working internal links', async ({
    page,
    request,
  }) => {
    const slugs = [
      '',
      'download/',
      'install/',
      'changelog/',
      'faq/',
      'contact/',
      'privacy/',
      'terms/',
    ];
    const locales = [
      { prefix: '', lang: 'uk', ogLocale: 'uk_UA' },
      { prefix: '/en', lang: 'en', ogLocale: 'en_US' },
      { prefix: '/ru', lang: 'ru', ogLocale: 'ru_RU' },
    ];

    for (const loc of locales) {
      for (const slug of slugs) {
        const path = `${loc.prefix}/${slug}`;
        const res = await page.goto(path);
        expect(res?.status(), path).toBe(200);
        await expect(page.locator('html')).toHaveAttribute('lang', loc.lang);
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
          'content',
          loc.ogLocale,
        );
        await expect(page.locator('main h1')).toBeVisible();

        if (slug === 'privacy/' || slug === 'terms/') {
          await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
            'content',
            'index, follow',
          );
          await expect(page.locator('[role="note"]')).toHaveCount(0);
          const pageText = await page.locator('main').innerText();
          expect(pageText).not.toMatch(
            /\(чернетка\)|\(черновик\)|\(Draft\)|owner confirmation|підтвердження власника|подтверждение владельца/i,
          );
        }
      }
    }

    // Verify all internal header & footer links on '/' return HTTP 200
    await page.goto('/');
    const hrefs = await page.evaluate(() => {
      const anchors = Array.from(document.querySelectorAll('header a, footer a'));
      return Array.from(
        new Set(
          anchors
            .map((a) => a.getAttribute('href'))
            .filter((h): h is string => !!h && h.startsWith('/')),
        ),
      );
    });
    expect(hrefs.length).toBeGreaterThan(5);
    for (const href of hrefs) {
      const check = await request.get(href);
      expect(check.status(), href).toBe(200);
    }
  });

  test('switches languages via header switcher', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/download/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'uk');

    await page.locator('header nav a[href="/en/download/"]').click();
    await expect(page).toHaveURL(/\/en\/download\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.locator('header nav a[href="/ru/download/"]').click();
    await expect(page).toHaveURL(/\/ru\/download\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');

    await page.locator('header nav a[href="/download/"]').click();
    await expect(page).toHaveURL(/\/download\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'uk');
  });

  test('renders 404 and 500 error pages with noindex', async ({ page }) => {
    const res404 = await page.goto('/nonexistent-route-check');
    expect(res404?.status()).toBe(404);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.locator('main h1')).toBeVisible();

    await page.goto('/en/404');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.goto('/500');
    await expect(page.locator('html')).toHaveAttribute('lang', 'uk');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');
  });

  test('navigation is accessible at all 11 breakpoints (320px–1440px) including tablet 768–1023px', async ({
    page,
  }) => {
    for (const width of NAV_VIEWPORTS) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');

      const desktopNav = page.locator('header nav[aria-label]').first();
      const mobileMenuBtn = page.locator('header button[aria-expanded]');

      if (width < 1024) {
        await expect(mobileMenuBtn, `mobile menu button at ${width}px`).toBeVisible();
        await expect(desktopNav, `desktop nav hidden at ${width}px`).toBeHidden();
      } else {
        await expect(desktopNav, `desktop nav visible at ${width}px`).toBeVisible();
        await expect(mobileMenuBtn, `mobile menu hidden at ${width}px`).toBeHidden();
      }
    }

    // Verify tablet (768px) drawer interaction, Escape focus return, and language switching
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    const menuButton = page.locator('header button[aria-expanded]');
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const dialog = page.locator('[role="dialog"]');
    await expect(dialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuButton).toBeFocused();

    // Language switch inside tablet drawer
    await menuButton.click();
    await dialog.locator('a[href="/en/"]').click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('has no horizontal overflow at 320px across all 24 localized routes and preserves full SHA-256 on changelog', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const route of ALL_LOCALIZED_ROUTES) {
      await page.goto(route);
      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(metrics.scrollWidth, `320px overflow on ${route}`).toBeLessThanOrEqual(
        metrics.innerWidth,
      );
    }

    await page.goto('/changelog/');
    const changelogReleases = [
      ...(releaseManifest.latest ? [releaseManifest.latest] : []),
      ...releaseManifest.previous,
    ];
    expect(changelogReleases.length).toBeGreaterThan(0);
    for (const rel of changelogReleases) {
      await expect(page.locator('main')).toContainText(rel.tagName);
    }
    if (releaseManifest.latest?.apk.sha256) {
      await expect(page.locator('main')).toContainText(releaseManifest.latest.apk.sha256);
    }
  });

  for (const width of NAV_VIEWPORTS) {
    test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');

      const metrics = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.innerWidth);
    });
  }
});
