import type { Dictionary } from '../types';

export const en: Dictionary = {
  meta: {
    siteName: 'Personal Hub',
    homeTitle: 'Personal Hub — Fitness & Nutrition for Android and Telegram',
    homeDescription:
      'Official Personal Hub website: workout tracker, active Gym Mode, macro diary, progress dynamics, and one shared account for Android and Telegram Mini App.',
    notFoundTitle: '404 — Page Not Found | Personal Hub',
    notFoundDescription: 'The requested page does not exist or has been moved.',
    serverErrorTitle: '500 — Server Error | Personal Hub',
    serverErrorDescription: 'A temporary error occurred while processing the request.',
  },
  a11y: {
    skipToContent: 'Skip to main content',
    primaryNav: 'Primary navigation',
    languageSwitcher: 'Language selector',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
    mobileMenuTitle: 'Navigation',
    showcaseTabsLabel: 'Module screens',
  },
  nav: {
    features: 'Features',
    workouts: 'Workouts',
    nutrition: 'Nutrition',
    download: 'Download',
    install: 'Install',
    changelog: 'Changelog',
    faq: 'FAQ',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
  },
  hero: {
    badge: 'Android & Telegram Mini App',
    title: 'Workouts, nutrition, and progress in one hub',
    subtitle:
      'Native Android app and Telegram Mini App sharing one account: gym sessions with a rest timer, macro diary, and weight trends.',
    androidCtaReady: 'Download Android APK',
    androidCtaUnavailable: 'APK temporarily unavailable',
    telegramCtaReady: 'Open Telegram Mini App',
    telegramCtaPending: 'Telegram Mini App temporarily unavailable',
    metaVersionLabel: 'Verified release',
    metaUnavailableLabel: 'Release status: check GitHub Releases',
    metaPlatformsValue: 'Android 6.0+ · Telegram Mini App',
    highlights: [
      'Offline autosave for active gym sessions',
      'Multilingual food catalog, barcode scanner & recipes',
      'Shared account and database across Android & Telegram',
    ],
    previewLabel: 'Real screenshot slot · Today screen',
    previewTitle: 'Today Hub on Android',
    previewCaption: 'Daily macros (KBJU), next or active workout, and latest body weight.',
    previewPendingBadge: 'Awaiting real device capture (see ASSETS_NEEDED.md)',
  },
  bento: {
    eyebrow: 'Module architecture',
    title: 'Everything needed for daily consistency',
    subtitle:
      'Five core modules and native Android utilities work together in a calm, distraction-free interface.',
    items: [
      {
        id: 'today',
        title: 'Today Overview',
        description:
          'Instant daily summary: consumed calories and macros, upcoming scheduled or active workout, and current body weight.',
        meta: 'Daily command center',
        span: 'wide',
      },
      {
        id: 'workouts',
        title: 'Workouts & Gym Mode',
        description:
          'Exercise library, templates, scheduled programs, live set tracking, rest timer, and full session history.',
        meta: 'Offline drafts · Sync retry',
        span: 'narrow',
      },
      {
        id: 'nutrition',
        title: 'Nutrition Diary',
        description:
          'Multilingual food catalog, camera barcode scanning with manual entry, custom recipes, favorites, and stats.',
        meta: 'Macros · Barcodes · Recipes',
        span: 'narrow',
      },
      {
        id: 'progress',
        title: 'Progress, Planner & Notes',
        description:
          'Body weight and workout dynamics, personal goals, daily planner, and Markdown journal notes.',
        meta: 'Trends · Planner · Markdown',
        span: 'wide',
      },
      {
        id: 'android',
        title: 'Native Android Tools',
        description:
          'Home screen widgets, Health Connect step sync (Android 14+), native timer notifications, and in-app APK updates.',
        meta: 'Android 6.0+ (SDK 23–35)',
        span: 'half',
      },
      {
        id: 'telegram',
        title: 'Telegram Integration',
        description:
          'Launch the Mini App directly from the bot without installing anything, and approve Android logins via PKCE.',
        meta: 'One account & database',
        span: 'half',
      },
    ],
  },
  showcases: {
    workouts: {
      eyebrow: 'Workouts',
      title: 'Programs, templates, and exercise library',
      subtitle:
        'Structure your training week around your own schedule: build reusable templates, plan periodization, and review past sessions anytime.',
      bullets: [
        'Localized exercise library (UK / EN / RU)',
        'Workout template builder and weekly program schedules',
        'Automatic detection of the next scheduled workout on Today',
      ],
      pendingAssetLabel: 'Awaiting real Android / Mini App screenshot',
      tabs: [
        {
          id: 'programs',
          label: 'Programs',
          caption: 'Weekly training schedule with automatic next-workout detection.',
          assetSlot: 'public/media/workouts-programs.webp',
        },
        {
          id: 'library',
          label: 'Exercises & Templates',
          caption: 'Exercise catalog and reusable templates with planned sets and reps.',
          assetSlot: 'public/media/workouts-library.webp',
        },
        {
          id: 'history',
          label: 'History',
          caption: 'Completed workout log with dates, exercises, and recorded loads.',
          assetSlot: 'public/media/workouts-history.webp',
        },
      ],
    },
    gymMode: {
      eyebrow: 'Active Session (Gym Mode)',
      title: 'Built for the gym floor, even offline',
      subtitle:
        'Active workouts autosave to a local draft. Adjust sets dynamically, run your rest timer with native alerts, and keep training if gym Wi-Fi drops.',
      bullets: [
        'Dynamic set management with previous-session result hints',
        'Built-in rest timer with native Android sound and notification',
        'Offline autosave queue with automatic retry on reconnect',
      ],
      pendingAssetLabel: 'Awaiting real active session screenshot',
      tabs: [
        {
          id: 'active-set',
          label: 'Live Sets',
          caption: 'Fast weight and rep logging with previous performance context.',
          assetSlot: 'public/media/gym-active-session.webp',
        },
        {
          id: 'rest-timer',
          label: 'Rest Timer',
          caption: 'Countdown between sets with native Android notification and sound.',
          assetSlot: 'public/media/gym-rest-timer.webp',
        },
        {
          id: 'offline-sync',
          label: 'Offline Resilience',
          caption: 'Local workout snapshot and automatic background sync recovery.',
          assetSlot: 'public/media/gym-offline-autosave.webp',
        },
      ],
    },
    nutrition: {
      eyebrow: 'Nutrition',
      title: 'Macro diary, barcode scanner, and custom recipes',
      subtitle:
        'Track calories, protein, carbs, and fat in real servings: search the multilingual catalog, scan barcodes, or compose your own recipes.',
      bullets: [
        'Multilingual food catalog search (UK / EN / RU)',
        'Camera barcode scanning with reliable manual entry fallback',
        'Personal foods, composed recipes, favorites, and nutrition stats',
      ],
      pendingAssetLabel: 'Awaiting real Nutrition screenshot',
      tabs: [
        {
          id: 'diary',
          label: 'Macro Diary',
          caption: 'Daily calorie and macro breakdown organized by meals.',
          assetSlot: 'public/media/nutrition-diary.webp',
        },
        {
          id: 'barcode',
          label: 'Catalog & Barcodes',
          caption: 'Fast food catalog search, barcode scan, or manual product entry.',
          assetSlot: 'public/media/nutrition-catalog.webp',
        },
        {
          id: 'recipes',
          label: 'Recipes & Favorites',
          caption: 'Custom recipe builder with serving calculation and favorite foods.',
          assetSlot: 'public/media/nutrition-recipes.webp',
        },
      ],
    },
    progress: {
      eyebrow: 'Progress & Profile',
      title: 'Body dynamics, daily planner, and Markdown notes',
      subtitle:
        'Follow body weight and workout trends over time while keeping your nutrition targets, daily tasks, and journal notes in one profile.',
      bullets: [
        'Body weight and workout volume/consistency dynamics',
        'Daily planner and customizable macro/weight goals',
        'Personal journal and notes with Markdown rendering',
      ],
      pendingAssetLabel: 'Awaiting real Progress screenshot',
      tabs: [
        {
          id: 'weight',
          label: 'Body Weight',
          caption: 'Log body weight entries and monitor long-term direction.',
          assetSlot: 'public/media/progress-weight.webp',
        },
        {
          id: 'workouts-trend',
          label: 'Workout Trends',
          caption: 'Consolidated view of completed sessions and training consistency.',
          assetSlot: 'public/media/progress-workouts.webp',
        },
        {
          id: 'planner-notes',
          label: 'Planner & Markdown',
          caption: 'Goals, daily task planner, and Markdown notes in your profile.',
          assetSlot: 'public/media/progress-planner.webp',
        },
      ],
    },
  },
  video: {
    eyebrow: 'Official walkthrough',
    title: 'See Personal Hub in action',
    subtitle:
      'A concise walkthrough of the real daily workflow: from the Today overview to an active gym session and nutrition logging.',
    pendingTitle: 'Official product video slot',
    pendingDescription:
      'No promotional video exists in the source repository yet. Once added to public/media/, this container renders the native HTML5 video player automatically.',
    pendingBadge: 'Awaiting video capture (ASSETS_NEEDED.md)',
    chapters: [
      {
        time: '01',
        title: 'Today Hub',
        description: 'Review daily macros, current body weight, and next scheduled workout.',
      },
      {
        time: '02',
        title: 'Active Gym Session',
        description: 'Log sets, start the rest timer, and rely on offline autosave.',
      },
      {
        time: '03',
        title: 'Nutrition & Barcodes',
        description: 'Search the catalog, scan a barcode, or log a custom recipe.',
      },
      {
        time: '04',
        title: 'Android + Telegram',
        description: 'Approve mobile login via the Telegram bot and sync seamlessly.',
      },
    ],
  },
  sync: {
    eyebrow: 'Unified ecosystem',
    title: 'One shared account across Android and Telegram',
    subtitle:
      'No manual exports or duplicate accounts. Both the Android client and Telegram Mini App connect to the exact same user profile and database.',
    hubTitle: 'Shared Account & Database',
    hubSubtitle: 'Workouts, nutrition diary, body weight, goals, and notes stay in sync.',
    androidTitle: 'Android App',
    androidSubtitle: 'ua.pp.telegramhub.gym · Native utilities & offline resilience',
    androidPoints: [
      'Telegram bot login confirmation using PKCE challenge',
      'Home screen widgets for nutrition and workouts',
      'Health Connect steps (Android 14+) and in-app APK update checks',
    ],
    telegramTitle: 'Telegram Mini App',
    telegramSubtitle: 'Instant access inside Telegram with zero installation',
    telegramPoints: [
      'Open in one tap directly from the Telegram bot chat',
      'Identical workout programs, macro diary, and progress charts',
      'Quickly check your plan or log a meal from any device',
    ],
    flowSteps: [
      '1. Start sign-in inside Personal Hub on Android',
      '2. Approve the login request in the Telegram bot',
      '3. Access identical data on both platforms',
    ],
  },
  download: {
    eyebrow: 'Download center',
    title: 'Choose how you want to run Personal Hub',
    subtitle:
      'Install the verified Android APK directly or open the Telegram Mini App.',
    androidCard: {
      badge: 'Android 6.0+ · APK',
      title: 'Personal Hub for Android',
      description:
        'Full Capacitor-powered Android client featuring native rest timer alerts, home screen widgets, Health Connect steps, and SHA-256 verified updates.',
      specs: [
        'Signed stable release from GitHub Releases',
        'SHA-256 checksum & certificate verification on updates',
        'Offline active workout draft persistence',
      ],
      ctaReady: 'Download APK',
      ctaUnavailable: 'Stable APK unavailable',
      releasesLinkLabel: 'All GitHub Releases',
      releasePageLabel: 'View release on GitHub',
      packageLabel: 'Package: ua.pp.telegramhub.gym',
      versionLabel: 'Version',
      dateLabel: 'Release date',
      sizeLabel: 'APK size',
      assetLabel: 'Asset',
      sha256Label: 'SHA-256',
      sha256Pending: 'Checksum not published in release metadata',
      notesLabel: 'Release notes',
      noNotesLabel: 'See full details on the GitHub release page.',
      previousTitle: 'Previous verified versions',
      staleNotice:
        'Cached release metadata is older than 7 days. Verify the latest tag on GitHub Releases before installing.',
      unavailableTitle: 'No verified stable APK available',
      unavailableDescription:
        'A verified production APK is currently unavailable or failed metadata validation. Preview CI builds are never silently substituted.',
    },
    telegramCard: {
      badge: 'Telegram Mini App',
      title: 'Launch in Telegram',
      description:
        'Runs directly inside Telegram without installing an APK. Shares your exact profile, workout history, and nutrition diary.',
      specs: [
        'Zero APK download required',
        'Adapts cleanly to your Telegram theme',
        'Real-time parity with the Android client',
      ],
      ctaReady: 'Open in Telegram',
      ctaPending: 'Temporarily unavailable',
      pendingNote:
        'The direct Telegram Mini App link will appear here once the official bot link is published.',
    },
    integrityNote:
      'We never display fake Google Play or App Store badges and never instruct users to disable Google Play Protect. All Android downloads point strictly to verified HTTPS GitHub Releases.',
  },
  install: {
    eyebrow: 'Android APK installation',
    title: 'Four steps to get started',
    subtitle: 'Straightforward installation without needing to navigate GitHub.',
    steps: [
      {
        step: '01',
        title: 'Download the APK',
        description:
          'Use the button above to download app-personal.apk or the verified Personal-Hub-v1.3.4.apk release.',
      },
      {
        step: '02',
        title: 'Allow installation',
        description:
          'When opening the APK for the first time, Android will ask you to allow installs from your browser or file manager.',
      },
      {
        step: '03',
        title: 'Approve sign-in via Telegram',
        description:
          'Tap Sign In inside the app and confirm the prompt in the Telegram bot to load your account.',
      },
      {
        step: '04',
        title: 'Update directly in-app',
        description:
          'Future updates are checked inside Profile → Updates with SHA-256 and signing certificate verification.',
      },
    ],
  },
  faq: {
    eyebrow: 'Questions & answers',
    title: 'Frequently asked questions',
    subtitle: 'Verified details about sync, offline workouts, and Android updates.',
    items: [
      {
        id: 'sync-account',
        question: 'Do Android and Telegram Mini App share the same data?',
        answer:
          'Yes. Both clients connect to the same authenticated account and backend database. Any workout, meal, or body weight entry appears on both platforms.',
      },
      {
        id: 'offline-workout',
        question: 'What happens if I lose internet connection in the gym?',
        answer:
          'Active workout sessions autosave locally in an offline draft and use a retry queue. You can keep logging sets and using the rest timer; changes sync once connectivity returns.',
      },
      {
        id: 'android-updates',
        question: 'How do Android updates work outside Google Play?',
        answer:
          'In Profile → Updates, the app checks the latest.json manifest, downloads the APK (automatically on unmetered Wi-Fi or manually), and verifies both SHA-256 hash and signing certificate before installing.',
      },
      {
        id: 'personal-vs-preview',
        question: 'What is the difference between Personal and Preview builds?',
        answer:
          'Personal (ua.pp.telegramhub.gym) is the main build that supports in-place updates. Preview (ua.pp.telegramhub.gym.preview) from CI installs alongside it as a separate test app.',
      },
      {
        id: 'health-connect',
        question: 'Which Android versions are supported for Health Connect?',
        answer:
          'The app supports Android 6.0+ (API 23, target API 35). Reading step counts via Health Connect requires Android 14+ and explicit user permission.',
      },
      {
        id: 'languages',
        question: 'Which languages does Personal Hub support?',
        answer:
          'The application UI, food catalog, exercise library, and this website support Ukrainian (default), English, and Russian.',
      },
    ],
  },
  finalCta: {
    badge: 'Ready to start',
    title: 'Bring structure to your training and nutrition today',
    subtitle:
      'Download the Android APK for full native features or open the Telegram Mini App.',
    githubLabel: 'Source code on GitHub',
  },
  footer: {
    description:
      'Personal workout and nutrition tracker for Android and Telegram Mini App sharing one account.',
    productHeading: 'Sections',
    platformsHeading: 'Access',
    languagesHeading: 'Languages',
    githubRepoLabel: 'GitHub Repository',
    githubReleasesLabel: 'Android Releases',
    androidStatusReady: 'Direct APK download configured',
    androidStatusUnconfigured: 'APK distributed via GitHub Releases',
    telegramStatusReady: 'Open Telegram Mini App',
    telegramStatusUnconfigured: 'Telegram Mini App URL not configured',
    stageLabel: 'Personal Hub · Android & Telegram Mini App',
  },
  errors: {
    notFound: {
      badge: 'Error 404',
      title: 'Page not found',
      description:
        'The address may be mistyped, or the requested page has been moved.',
      homeCta: 'Back to home',
    },
    serverError: {
      badge: 'Error 500',
      title: 'Something went wrong',
      description:
        'We encountered a temporary error while rendering this page. Return to the home page and try again.',
      homeCta: 'Back to home',
    },
  },
};
