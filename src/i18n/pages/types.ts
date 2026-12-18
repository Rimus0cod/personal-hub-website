export interface LegalSection {
  title: string;
  paragraphs: readonly string[];
  ownerConfirmationItems?: readonly string[];
}

export interface LegalDraftCopy {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  sections: readonly LegalSection[];
}

export interface PagesDictionary {
  download: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    verifyTitle: string;
    verifyDescription: string;
    verifyCommandHint: string;
    installGuideCta: string;
  };
  install: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    telegramTitle: string;
    telegramSteps: readonly [string, string, string];
    syncTitle: string;
    syncDescription: string;
    updatesTitle: string;
    updatesDescription: string;
    variantsTitle: string;
    variantsDescription: string;
  };
  changelog: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    latestBadge: string;
    previousHeading: string;
    emptyTitle: string;
    emptyDescription: string;
    githubAllReleases: string;
  };
  faq: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    audienceHeading: string;
    audienceCards: readonly [
      { title: string; description: string },
      { title: string; description: string },
      { title: string; description: string },
    ];
  };
  contact: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    bugCardTitle: string;
    bugCardDescription: string;
    bugCardCta: string;
    featureCardTitle: string;
    featureCardDescription: string;
    featureCardCta: string;
    checklistHeading: string;
    checklistItems: readonly [string, string, string, string];
    ownerPendingTitle: string;
    ownerPendingDescription: string;
  };
  privacy: LegalDraftCopy;
  terms: LegalDraftCopy;
}
