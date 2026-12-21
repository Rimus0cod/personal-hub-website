import { formatApkSize, formatReleaseDate } from '@/releases/format';
import { validateReleaseManifest } from '@/releases/manifest';
import type { VerifiedAndroidRelease } from '@/releases/types';
import { DEFAULT_LOCALE, LOCALES, type Locale } from '@/i18n/config';

interface ChangelogLabels {
  asset: string;
  size: string;
  sha256: string;
  sha256Pending: string;
  noNotes: string;
  ctaReady: string;
  releasePage: string;
  latestBadge: string;
}

function getPageLocale(): Locale {
  const lang = document.documentElement.lang;
  return (LOCALES as readonly string[]).includes(lang) ? (lang as Locale) : DEFAULT_LOCALE;
}

function createEl<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function setLink(el: Element | null, href: string): void {
  if (el instanceof HTMLAnchorElement) {
    el.href = href;
  }
}

function updateCta(el: Element | null, href: string, tagName: string): void {
  setLink(el, href);
  const label = el?.querySelector('[data-release-cta-label]');
  if (label) {
    const base = label.getAttribute('data-release-cta-base') ?? '';
    label.textContent = `${base} (${tagName})`;
  }
}

function buildPreviousItem(prev: VerifiedAndroidRelease, locale: Locale): HTMLLIElement {
  const li = createEl('li', 'flex items-center justify-between gap-2');
  const link = createEl(
    'a',
    'font-mono text-text-secondary hover:text-accent',
    `${prev.tagName} · ${prev.apk.name}`,
  );
  link.href = prev.apk.downloadUrl;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';

  li.append(link, createEl('span', 'text-text-muted', formatApkSize(prev.apk.sizeBytes, locale)));
  return li;
}

function buildChangelogCard(
  rel: VerifiedAndroidRelease,
  index: number,
  locale: Locale,
  labels: ChangelogLabels,
): HTMLElement {
  const surface =
    index === 0 ? 'border-border-strong bg-surface-elevated' : 'border-border bg-surface';
  const card = createEl('div', `min-w-0 space-y-4 rounded-2xl border p-5 sm:p-6 ${surface}`);

  const header = createEl('div', 'flex flex-wrap items-center justify-between gap-3');
  const titleWrap = createEl('div', 'flex flex-wrap items-center gap-3');
  titleWrap.append(createEl('h2', 'font-mono text-xl font-bold text-text-primary', rel.tagName));

  if (index === 0 && labels.latestBadge) {
    titleWrap.append(
      createEl(
        'span',
        'inline-flex items-center rounded-full border border-accent/30 bg-accent-soft px-2.5 py-0.5 text-xs font-medium text-accent',
        labels.latestBadge,
      ),
    );
  }
  header.append(titleWrap, createEl('span', 'text-sm text-text-secondary', formatReleaseDate(rel.publishedAt, locale)));

  const meta = createEl(
    'div',
    'grid min-w-0 gap-3 rounded-xl border border-border bg-bg/75 p-4 text-xs sm:grid-cols-3',
  );

  const assetBox = createEl('div', 'min-w-0');
  assetBox.append(
    createEl('p', 'text-text-muted', labels.asset),
    createEl('p', 'mt-0.5 [overflow-wrap:anywhere] font-mono text-text-primary', rel.apk.name),
  );

  const sizeBox = createEl('div', 'min-w-0');
  sizeBox.append(
    createEl('p', 'text-text-muted', labels.size),
    createEl('p', 'mt-0.5 font-medium text-text-primary', formatApkSize(rel.apk.sizeBytes, locale)),
  );

  const shaBox = createEl('div', 'min-w-0 sm:col-span-3');
  shaBox.append(createEl('p', 'text-text-muted', labels.sha256));
  if (rel.apk.sha256) {
    shaBox.append(
      createEl(
        'code',
        'mt-1 block break-all rounded bg-surface px-2 py-1.5 font-mono text-[11px] text-accent',
        rel.apk.sha256,
      ),
    );
  } else {
    shaBox.append(createEl('p', 'mt-1 text-text-secondary', labels.sha256Pending));
  }
  meta.append(assetBox, sizeBox, shaBox);

  const notes = createEl(
    'p',
    'text-sm leading-relaxed [overflow-wrap:anywhere] text-text-secondary',
    rel.releaseNotes || labels.noNotes,
  );

  const actions = createEl('div', 'flex flex-wrap items-center gap-3 pt-1');

  const downloadBtn = createEl(
    'a',
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-[#080D16] transition-colors hover:bg-accent-hover',
    labels.ctaReady,
  );
  downloadBtn.href = rel.apk.downloadUrl;
  downloadBtn.target = '_blank';
  downloadBtn.rel = 'noopener noreferrer';
  downloadBtn.setAttribute('data-analytics-event', 'android_download_click');

  const releaseBtn = createEl(
    'a',
    'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2 text-sm font-semibold text-text-primary transition-colors hover:border-border-strong',
    labels.releasePage,
  );
  releaseBtn.href = rel.releaseUrl;
  releaseBtn.target = '_blank';
  releaseBtn.rel = 'noopener noreferrer';

  actions.append(downloadBtn, releaseBtn);
  card.append(header, meta, notes, actions);
  return card;
}

async function hydrateReleases(): Promise<void> {
  const hasHooks = Boolean(
    document.querySelector(
      '[data-release-footer], [data-release-download], [data-release-changelog], [data-release-hero-cta], [data-release-final-cta]',
    ),
  );
  if (!hasHooks) return;

  try {
    const res = await fetch('/api/releases.json', { cache: 'no-store' });
    if (!res.ok) return;

    const raw: unknown = await res.json();
    const state = validateReleaseManifest(raw);
    if (!state.latest) return;

    const latest = state.latest;
    const locale = getPageLocale();
    const versionMarker = document.querySelector('[data-release-version-current]');
    const changelogRoot = document.querySelector('[data-release-changelog]');
    const currentVersion = versionMarker?.getAttribute('data-release-version-current');
    const currentCount = Number(changelogRoot?.getAttribute('data-release-count') ?? -1);
    const allReleases = [latest, ...state.previous];

    if (
      currentVersion === latest.version &&
      (currentCount < 0 || currentCount === allReleases.length)
    ) {
      return;
    }

    updateCta(document.querySelector('[data-release-hero-cta]'), latest.apk.downloadUrl, latest.tagName);
    const heroTag = document.querySelector('[data-release-hero-tag]');
    if (heroTag) heroTag.textContent = latest.tagName;

    updateCta(document.querySelector('[data-release-final-cta]'), latest.apk.downloadUrl, latest.tagName);

    const footer = document.querySelector('[data-release-footer]');
    if (footer) {
      const siteName = footer.getAttribute('data-site-name') ?? 'Personal Hub';
      const packageId = footer.getAttribute('data-package-id') ?? 'ua.pp.telegramhub.gym';
      footer.textContent = `${siteName} · v${latest.version} (${packageId})`;
    }

    const dlRoot = document.querySelector('[data-release-download]');
    if (dlRoot) {
      const setText = (selector: string, value: string) => {
        const el = dlRoot.querySelector(selector);
        if (el) el.textContent = value;
      };
      setText('[data-release-tag]', latest.tagName);
      setText('[data-release-version]', `v${latest.version}`);
      setText('[data-release-date]', formatReleaseDate(latest.publishedAt, locale));
      setText('[data-release-size]', formatApkSize(latest.apk.sizeBytes, locale));

      const assetEl = dlRoot.querySelector('[data-release-asset]');
      if (assetEl) {
        assetEl.textContent = latest.apk.name;
        assetEl.setAttribute('title', latest.apk.name);
      }

      if (latest.apk.sha256) {
        setText('[data-release-sha256]', latest.apk.sha256);
      }

      const notesEl = dlRoot.querySelector('[data-release-notes]');
      if (notesEl) {
        notesEl.textContent =
          latest.releaseNotes || notesEl.getAttribute('data-release-notes-fallback') || '';
      }

      updateCta(dlRoot.querySelector('[data-release-download-btn]'), latest.apk.downloadUrl, latest.tagName);
      setLink(dlRoot.querySelector('[data-release-page-link]'), latest.releaseUrl);

      const prevList = dlRoot.querySelector('[data-release-previous-list]');
      if (prevList && state.previous.length > 0) {
        prevList.replaceChildren(
          ...state.previous.slice(0, 3).map((prev) => buildPreviousItem(prev, locale)),
        );
      }
    }

    if (changelogRoot) {
      const labels: ChangelogLabels = {
        asset: changelogRoot.getAttribute('data-label-asset') ?? 'Asset',
        size: changelogRoot.getAttribute('data-label-size') ?? 'Size',
        sha256: changelogRoot.getAttribute('data-label-sha256') ?? 'SHA-256',
        sha256Pending: changelogRoot.getAttribute('data-label-sha256-pending') ?? '',
        noNotes: changelogRoot.getAttribute('data-label-no-notes') ?? '',
        ctaReady: changelogRoot.getAttribute('data-label-cta') ?? 'Download APK',
        releasePage: changelogRoot.getAttribute('data-label-release-page') ?? 'GitHub Release',
        latestBadge: changelogRoot.getAttribute('data-label-latest') ?? '',
      };

      changelogRoot.replaceChildren(
        ...allReleases.map((rel, idx) => buildChangelogCard(rel, idx, locale, labels)),
      );
      changelogRoot.setAttribute('data-release-count', String(allReleases.length));
    }

    versionMarker?.setAttribute('data-release-version-current', latest.version);
  } catch {
    // Keep statically verified release manifest when offline or on local preview without Worker.
  }
}

void hydrateReleases();
