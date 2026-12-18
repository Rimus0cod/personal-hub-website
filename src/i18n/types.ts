export interface BentoItem {
  id: 'today' | 'workouts' | 'nutrition' | 'progress' | 'android' | 'telegram';
  title: string;
  description: string;
  meta: string;
  span: 'wide' | 'narrow' | 'half';
}

export interface ShowcaseTab {
  id: string;
  label: string;
  caption: string;
  assetSlot: string;
}

export interface ShowcaseCopy {
  eyebrow: string;
  title: string;
  subtitle: string;
  bullets: readonly [string, string, string];
  tabs: readonly [ShowcaseTab, ShowcaseTab, ShowcaseTab];
  pendingAssetLabel: string;
}

export interface VideoChapter {
  time: string;
  title: string;
  description: string;
}

export interface InstallStep {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface Dictionary {
  meta: {
    siteName: string;
    homeTitle: string;
    homeDescription: string;
    notFoundTitle: string;
    notFoundDescription: string;
    serverErrorTitle: string;
    serverErrorDescription: string;
  };
  a11y: {
    skipToContent: string;
    primaryNav: string;
    languageSwitcher: string;
    openMenu: string;
    closeMenu: string;
    mobileMenuTitle: string;
    showcaseTabsLabel: string;
  };
  nav: {
    features: string;
    workouts: string;
    nutrition: string;
    download: string;
    install: string;
    changelog: string;
    faq: string;
    contact: string;
    privacy: string;
    terms: string;
  };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    androidCtaReady: string;
    androidCtaUnavailable: string;
    telegramCtaReady: string;
    telegramCtaPending: string;
    metaVersionLabel: string;
    metaUnavailableLabel: string;
    metaPlatformsValue: string;
    highlights: readonly [string, string, string];
    previewLabel: string;
    previewTitle: string;
    previewCaption: string;
    previewPendingBadge: string;
  };
  bento: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly [
      BentoItem,
      BentoItem,
      BentoItem,
      BentoItem,
      BentoItem,
      BentoItem,
    ];
  };
  showcases: {
    workouts: ShowcaseCopy;
    gymMode: ShowcaseCopy;
    nutrition: ShowcaseCopy;
    progress: ShowcaseCopy;
  };
  video: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pendingTitle: string;
    pendingDescription: string;
    pendingBadge: string;
    chapters: readonly [VideoChapter, VideoChapter, VideoChapter, VideoChapter];
  };
  sync: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hubTitle: string;
    hubSubtitle: string;
    androidTitle: string;
    androidSubtitle: string;
    androidPoints: readonly [string, string, string];
    telegramTitle: string;
    telegramSubtitle: string;
    telegramPoints: readonly [string, string, string];
    flowSteps: readonly [string, string, string];
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    androidCard: {
      badge: string;
      title: string;
      description: string;
      specs: readonly [string, string, string];
      ctaReady: string;
      ctaUnavailable: string;
      releasesLinkLabel: string;
      releasePageLabel: string;
      packageLabel: string;
      versionLabel: string;
      dateLabel: string;
      sizeLabel: string;
      assetLabel: string;
      sha256Label: string;
      sha256Pending: string;
      notesLabel: string;
      noNotesLabel: string;
      previousTitle: string;
      staleNotice: string;
      unavailableTitle: string;
      unavailableDescription: string;
    };
    telegramCard: {
      badge: string;
      title: string;
      description: string;
      specs: readonly [string, string, string];
      ctaReady: string;
      ctaPending: string;
      pendingNote: string;
    };
    integrityNote: string;
  };
  install: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: readonly [InstallStep, InstallStep, InstallStep, InstallStep];
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly [FaqItem, FaqItem, FaqItem, FaqItem, FaqItem, FaqItem];
  };
  finalCta: {
    badge: string;
    title: string;
    subtitle: string;
    githubLabel: string;
  };
  footer: {
    description: string;
    productHeading: string;
    platformsHeading: string;
    languagesHeading: string;
    githubRepoLabel: string;
    githubReleasesLabel: string;
    androidStatusReady: string;
    androidStatusUnconfigured: string;
    telegramStatusReady: string;
    telegramStatusUnconfigured: string;
    stageLabel: string;
  };
  errors: {
    notFound: {
      badge: string;
      title: string;
      description: string;
      homeCta: string;
    };
    serverError: {
      badge: string;
      title: string;
      description: string;
      homeCta: string;
    };
  };
}
