import type { PagesDictionary } from './types';

export const enPages: PagesDictionary = {
  download: {
    metaTitle: 'Download Personal Hub — Android APK & Telegram Mini App',
    metaDescription:
      'Download the verified Personal Hub Android APK (ua.pp.telegramhub.gym) with SHA-256 checksum or open the Telegram Mini App.',
    eyebrow: 'Distribution',
    title: 'Download Personal Hub',
    subtitle:
      'Get the latest verified stable Android APK directly from GitHub Releases or use the Telegram Mini App with one shared account.',
    verifyTitle: 'Verify file integrity',
    verifyDescription:
      'Before installing the APK, you can compare the SHA-256 checksum shown on the release card against your downloaded file.',
    verifyCommandHint: 'The in-app updater also verifies SHA-256 and the signing certificate automatically.',
    installGuideCta: 'Read the installation guide',
  },
  install: {
    metaTitle: 'Installation & Sync Guide — Personal Hub',
    metaDescription:
      'How to install the Android APK, launch the Telegram Mini App, sync your account, and update Personal Hub.',
    eyebrow: 'User guide',
    title: 'Installation, Launch & Updates',
    subtitle:
      'Step-by-step instructions for Android and Telegram Mini App grounded in the actual Personal Hub implementation.',
    telegramTitle: 'How to open the Telegram Mini App',
    telegramSteps: [
      '1. Open the official Personal Hub Telegram bot (once the public URL is configured in site environment).',
      '2. Send /start and tap the Mini App launch button.',
      '3. The interface opens inside Telegram with your shared account and theme.',
    ],
    syncTitle: 'How account synchronization works',
    syncDescription:
      'Both the Android app and Telegram Mini App connect to the same user profile and PostgreSQL database. During initial Android sign-in, the app creates a PKCE challenge that you approve in the Telegram bot, storing Bearer tokens in Android Keystore.',
    updatesTitle: 'How Android updates work',
    updatesDescription:
      'In Profile → Updates, the app checks the latest.json manifest, downloads the new APK (automatically on unmetered Wi-Fi or manually), verifies the SHA-256 hash and signing certificate, and launches Android’s package installer.',
    variantsTitle: 'Personal vs. Preview builds',
    variantsDescription:
      'Use the main Personal build (ua.pp.telegramhub.gym) for daily tracking and in-place updates. The CI Preview build (ua.pp.telegramhub.gym.preview) installs side-by-side as a separate test app.',
  },
  changelog: {
    metaTitle: 'Changelog — Personal Hub',
    metaDescription:
      'Published stable Android releases of Personal Hub: versions, release dates, APK sizes, SHA-256 checksums, and release notes.',
    eyebrow: 'Android Releases',
    title: 'Personal Hub Release History',
    subtitle:
      'Verified stable releases from GitHub Releases — drafts, prereleases, and CI preview builds are excluded.',
    latestBadge: 'Latest stable release',
    previousHeading: 'Previous stable releases',
    emptyTitle: 'No published stable releases',
    emptyDescription:
      'No verified stable APK releases are currently available in the manifest. View tag history directly on GitHub.',
    githubAllReleases: 'All releases on GitHub',
  },
  faq: {
    metaTitle: 'Frequently Asked Questions (FAQ) — Personal Hub',
    metaDescription:
      'Answers about Personal Hub: target audience, offline gym mode, Telegram account sync, Health Connect, and updates.',
    eyebrow: 'Help center',
    title: 'Frequently Asked Questions',
    subtitle:
      'Verified answers about capabilities, synchronization, offline resilience, and security.',
    audienceHeading: 'Who Personal Hub is designed for',
    audienceCards: [
      {
        title: 'Consistent gym training',
        description:
          'Log sets and weights, run a native rest timer, and keep training smoothly thanks to offline autosave.',
      },
      {
        title: 'Daily nutrition & weight tracking',
        description:
          'Use the macro diary with a multilingual food catalog, barcode scanning, custom recipes, and weight trends.',
      },
      {
        title: 'Android & Telegram users',
        description:
          'Pair native Android widgets and Health Connect (Android 14+) with quick access from Telegram Mini App.',
      },
    ],
  },
  contact: {
    metaTitle: 'Contact & Feedback — Personal Hub',
    metaDescription:
      'How to report bugs, request features, or reach the Personal Hub developer.',
    eyebrow: 'Support & feedback',
    title: 'Contact & Bug Reports',
    subtitle:
      'The primary channel for bug reports and feature requests is the source repository’s GitHub Issues tracker.',
    bugCardTitle: 'Report a bug',
    bugCardDescription:
      'If you run into an issue on Android or in Telegram Mini App, open a GitHub Issue with concise reproduction steps.',
    bugCardCta: 'Open a bug report on GitHub',
    featureCardTitle: 'Request a feature',
    featureCardDescription:
      'Have an idea for workouts, the food catalog, widgets, or usability? Share it in the repository issue tracker.',
    featureCardCta: 'Request a feature on GitHub',
    checklistHeading: 'What to include in your report',
    checklistItems: [
      'Platform: Android (device model & OS version) or Telegram Mini App.',
      'App version (e.g. v1.3.4 shown in Profile).',
      'Steps to reproduce the issue and expected behavior.',
      'Screenshots or error message text (never share auth tokens).',
    ],
    ownerPendingTitle: 'Direct developer contact',
    ownerPendingDescription:
      'For support, privacy questions, or account deletion requests, open a GitHub Issue or message the author directly on Telegram: @pashko_bird.',
  },
  privacy: {
    metaTitle: 'Privacy Policy — Personal Hub',
    metaDescription:
      'Personal Hub Privacy Policy covering the Android app, Telegram Mini App, and official website.',
    eyebrow: 'Legal',
    title: 'Privacy Policy',
    subtitle:
      'What data Personal Hub processes on the server and on-device, how authentication works, and how to request data deletion.',
    sections: [
      {
        title: '1. Scope',
        paragraphs: [
          'This notice covers the Personal Hub website, the Android application (ua.pp.telegramhub.gym), and the Telegram Mini App connected to the shared backend.',
        ],
      },
      {
        title: '2. Data Processed on the Server',
        paragraphs: [
          'The PostgreSQL database stores records scoped to your user.id: Telegram identity fields (ID, name, username), body weight entries, food diary meals, favorites, personal foods, custom recipes, workout programs/sessions/sets, planner tasks, and Markdown notes.',
          'When a user confirms adding a scanned barcode item to the shared community_foods catalog, public API responses omit user identifiers.',
        ],
      },
      {
        title: '3. Authentication & Security',
        paragraphs: [
          'Telegram Mini App validates signed Telegram initData on the backend. The Android client uses a PKCE challenge approved via the Telegram bot and stores Bearer tokens in Android Keystore.',
        ],
      },
      {
        title: '4. On-Device Data & Health Connect',
        paragraphs: [
          'The device stores offline active workout drafts, language and theme preferences, and the local APK update cache.',
          'Health Connect (Android 14+) reads step counts strictly locally on the device; step totals are not sent to the server, saved to local storage, or exposed in widgets.',
        ],
      },
      {
        title: '5. Third-Party Services',
        paragraphs: [
          'The app may interact with Telegram (authentication and Mini App), Open Food Facts (optional barcode lookup preview; camera access is optional), GitHub Releases (APK distribution), and Google Health Connect (optional, with user permission).',
        ],
      },
      {
        title: '6. Retention & Deletion',
        paragraphs: [
          'Your workout logs, nutrition diary, body weight history, planner tasks, and notes are retained while your Personal Hub account remains active.',
          'You may request full deletion of your account and associated records at any time by messaging the author on Telegram (@pashko_bird) or submitting a request via GitHub Issues.',
        ],
      },
      {
        title: '7. Project Owner & Contact',
        paragraphs: [
          'Personal Hub is an independent personal project maintained in Ukraine (author: Rimus0cod).',
          'For privacy inquiries or support, contact @pashko_bird on Telegram or open an issue at github.com/Rimus0cod/telegram-personal-hub/issues.',
        ],
      },
    ],
  },
  terms: {
    metaTitle: 'Terms of Use — Personal Hub',
    metaDescription:
      'Terms of Use for the Personal Hub Android app, Telegram Mini App, and official website.',
    eyebrow: 'Legal',
    title: 'Terms of Use',
    subtitle:
      'Rules governing use of the Personal Hub Android application, Telegram Mini App, and this website.',
    sections: [
      {
        title: '1. Service Purpose',
        paragraphs: [
          'Personal Hub is a personal fitness, nutrition, weight, planner, and notes tracker. It is not a medical device and does not provide medical advice.',
        ],
      },
      {
        title: '2. Accounts & Access',
        paragraphs: [
          'Synchronized access uses your Telegram account (directly in the Mini App or via bot approval on Android). You are responsible for securing your Telegram account and device.',
        ],
      },
      {
        title: '3. User Content & Shared Catalog',
        paragraphs: [
          'Your workout logs, food diary, and notes belong to you. Any product confirmed for the shared community catalog should contain accurate information without infringing third-party rights.',
        ],
      },
      {
        title: '4. APK Distribution & Updates',
        paragraphs: [
          'Official stable Android releases are distributed via signed APK files and GitHub Releases. The in-app updater verifies version, SHA-256 checksum, and signing certificate before opening Android’s installer.',
        ],
      },
      {
        title: '5. Availability',
        paragraphs: [
          'Active workout sessions support local offline drafts, while synchronization and external integrations (Telegram, Open Food Facts, GitHub) depend on network connectivity and third-party availability.',
        ],
      },
      {
        title: '6. Project Owner & Governing Law',
        paragraphs: [
          'Personal Hub is an independent personal project maintained in Ukraine (author: Rimus0cod) and is provided on an "as is" basis for personal use.',
          'For support, bug reports, or legal notices, reach out via GitHub Issues (github.com/Rimus0cod/telegram-personal-hub/issues) or Telegram: @pashko_bird.',
        ],
      },
    ],
  },
};
