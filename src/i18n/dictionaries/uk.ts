import type { Dictionary } from '../types';

export const uk: Dictionary = {
  meta: {
    siteName: 'Personal Hub',
    homeTitle: 'Personal Hub — Тренування та харчування для Android і Telegram',
    homeDescription:
      'Офіційний сайт Personal Hub: трекер тренувань, активний режим у залі, щоденник КБЖВ, динаміка прогресу та єдиний акаунт для Android і Telegram Mini App.',
    notFoundTitle: '404 — Сторінку не знайдено | Personal Hub',
    notFoundDescription: 'Запитана сторінка не існує або була переміщена.',
    serverErrorTitle: '500 — Помилка сервера | Personal Hub',
    serverErrorDescription: 'Тимчасова помилка під час обробки запиту.',
  },
  a11y: {
    skipToContent: 'Перейти до основного вмісту',
    primaryNav: 'Основна навігація',
    languageSwitcher: 'Вибір мови',
    openMenu: 'Відкрити меню навігації',
    closeMenu: 'Закрити меню навігації',
    mobileMenuTitle: 'Навігація',
    showcaseTabsLabel: 'Екрани модуля',
  },
  nav: {
    features: 'Можливості',
    workouts: 'Тренування',
    nutrition: 'Харчування',
    download: 'Завантажити',
    install: 'Встановлення',
    changelog: 'Зміни',
    faq: 'FAQ',
    contact: 'Контакти',
    privacy: 'Конфіденційність',
    terms: 'Умови використання',
  },
  hero: {
    badge: 'Android і Telegram Mini App',
    title: 'Тренування, харчування та прогрес в одному місці',
    subtitle:
      'Нативний Android-додаток і Telegram Mini App зі спільним акаунтом: тренування з таймером відпочинку, щоденник КБЖВ і динаміка ваги.',
    androidCtaReady: 'Завантажити Android APK',
    androidCtaUnavailable: 'APK тимчасово недоступний',
    telegramCtaReady: 'Відкрити Telegram Mini App',
    telegramCtaPending: 'Telegram Mini App тимчасово недоступний',
    metaVersionLabel: 'Актуальний реліз',
    metaUnavailableLabel: 'Статус релізу: перевірте GitHub Releases',
    metaPlatformsValue: 'Android 6.0+ · Telegram Mini App',
    highlights: [
      'Офлайн-автозбереження активної сесії в залі',
      'Багатомовний каталог продуктів, штрихкоди й рецепти',
      'Спільний акаунт і база між Android та Telegram',
    ],
    previewLabel: 'Слот реального скриншоту · Головний екран «Сьогодні»',
    previewTitle: 'Екран «Сьогодні» на Android',
    previewCaption: 'КБЖВ за день, найближче або активне тренування та актуальна вага тіла.',
    previewPendingBadge: 'Очікує реальний кадр (див. ASSETS_NEEDED.md)',
  },
  bento: {
    eyebrow: 'Архітектура модулів',
    title: 'Усе необхідне для щоденної системи',
    subtitle:
      'П’ять основних розділів і нативні інструменти Android працюють узгоджено без перевантаження інтерфейсу.',
    items: [
      {
        id: 'today',
        title: 'Екран «Сьогодні»',
        description:
          'Швидке зведення дня: спожиті КБЖВ, найближча за розкладом або активна сесія тренування та поточна вага.',
        meta: 'Головний хаб',
        span: 'wide',
      },
      {
        id: 'workouts',
        title: 'Тренування і режим залу',
        description:
          'Бібліотека вправ, шаблони, програми за розкладом, облік підходів, таймер відпочинку й історія.',
        meta: 'Офлайн-чернетки · Повтор синхронізації',
        span: 'narrow',
      },
      {
        id: 'nutrition',
        title: 'Щоденник харчування',
        description:
          'Багатомовний каталог продуктів, сканування штрихкодів або ручне введення, власні рецепти й обране.',
        meta: 'КБЖВ · Штрихкоди · Статистика',
        span: 'narrow',
      },
      {
        id: 'progress',
        title: 'Прогрес, план і нотатки',
        description:
          'Динаміка ваги та тренувань, персональні цілі, щоденний планувальник і нотатки з підтримкою Markdown.',
        meta: 'Аналітика · Планувальник · Markdown',
        span: 'wide',
      },
      {
        id: 'android',
        title: 'Інструменти Android',
        description:
          'Віджети головного екрана, кроки через Health Connect (Android 14+), нативні сповіщення таймера й оновлення в додатку.',
        meta: 'Android 6.0+ (SDK 23–35)',
        span: 'half',
      },
      {
        id: 'telegram',
        title: 'Вхід і доступ через Telegram',
        description:
          'Запуск Mini App через бота без встановлення та безпечне підтвердження входу в Android-додаток за протоколом PKCE.',
        meta: 'Єдиний акаунт і база',
        span: 'half',
      },
    ],
  },
  showcases: {
    workouts: {
      eyebrow: 'Тренування',
      title: 'Програми, шаблони та бібліотека вправ',
      subtitle:
        'Структуруйте тренувальний тиждень за власним графіком: створюйте шаблони, плануйте періодизацію та повертайтеся до історії будь-якої сесії.',
      bullets: [
        'Бібліотека вправ із локалізованими назвами (UK / EN / RU)',
        'Конструктор шаблонів і тижневого розкладу програм',
        'Автоматичне визначення наступного запланованого тренування на екрані «Сьогодні»',
      ],
      pendingAssetLabel: 'Очікує реальний скриншот Android / Mini App',
      tabs: [
        {
          id: 'programs',
          label: 'Програми',
          caption: 'Розклад тренувальних днів і автоматичний вибір наступної сесії.',
          assetSlot: 'public/media/workouts-programs.webp',
        },
        {
          id: 'library',
          label: 'Вправи й шаблони',
          caption: 'Каталог вправ і готові шаблони з плановими підходами та повтореннями.',
          assetSlot: 'public/media/workouts-library.webp',
        },
        {
          id: 'history',
          label: 'Історія',
          caption: 'Журнал завершених тренувань із датами, вправами та робочими вагами.',
          assetSlot: 'public/media/workouts-history.webp',
        },
      ],
    },
    gymMode: {
      eyebrow: 'Активна сесія (Gym Mode)',
      title: 'Фокус у залі навіть без стабільного інтернету',
      subtitle:
        'Під час тренування дані зберігаються локально в чернетці. Додавайте підходи на льоту, контролюйте відпочинок і не втрачайте прогрес при зникненні мережі.',
      bullets: [
        'Динамічне керування підходами з підказками попередніх результатів',
        'Вбудований таймер відпочинку з нативним звуком і сповіщенням на Android',
        'Офлайн-черга автозбереження з автоматичним повтором синхронізації',
      ],
      pendingAssetLabel: 'Очікує реальний скриншот активної сесії',
      tabs: [
        {
          id: 'active-set',
          label: 'Активні підходи',
          caption: 'Швидке введення ваги та повторень із підказкою минулого результату.',
          assetSlot: 'public/media/gym-active-session.webp',
        },
        {
          id: 'rest-timer',
          label: 'Таймер відпочинку',
          caption: 'Відлік паузи між підходами з нативним сповіщенням і сигналом rest_done.',
          assetSlot: 'public/media/gym-rest-timer.webp',
        },
        {
          id: 'offline-sync',
          label: 'Офлайн-захист',
          caption: 'Локальний знімок активного тренування та повтор відправки при відновленні мережі.',
          assetSlot: 'public/media/gym-offline-autosave.webp',
        },
      ],
    },
    nutrition: {
      eyebrow: 'Харчування',
      title: 'Щоденник КБЖВ, штрихкоди та власні рецепти',
      subtitle:
        'Ведіть облік калорій, білків, жирів і вуглеводів у зручних порціях: обирайте з багатомовного каталогу, скануйте штрихкоди або додавайте власні страви.',
      bullets: [
        'Пошук у багатомовному каталозі продуктів (UK / EN / RU)',
        'Сканування штрихкодів камерою з обов’язковим ручним введенням як альтернативою',
        'Власні продукти, складені рецепти, обране та статистика споживання',
      ],
      pendingAssetLabel: 'Очікує реальний скриншот розділу «Харчування»',
      tabs: [
        {
          id: 'diary',
          label: 'Щоденник КБЖВ',
          caption: 'Денний баланс калорій і макронутрієнтів за прийомами їжі.',
          assetSlot: 'public/media/nutrition-diary.webp',
        },
        {
          id: 'barcode',
          label: 'Каталог і штрихкоди',
          caption: 'Швидкий пошук у каталозі та розпізнавання штрихкоду або ручне додавання.',
          assetSlot: 'public/media/nutrition-catalog.webp',
        },
        {
          id: 'recipes',
          label: 'Рецепти й обране',
          caption: 'Конструктор власних рецептів із перерахунком порцій і швидкий доступ до обраного.',
          assetSlot: 'public/media/nutrition-recipes.webp',
        },
      ],
    },
    progress: {
      eyebrow: 'Прогрес і профіль',
      title: 'Динаміка тіла, планувальник і нотатки',
      subtitle:
        'Відстежуйте зміни ваги тіла та тренувального навантаження в часі, керуйте цілями, денним планом і особистими нотатками в одному профілі.',
      bullets: [
        'Графіки та динаміка ваги тіла й виконаних тренувань',
        'Щоденний планувальник справ і налаштування цілей по КБЖВ та вазі',
        'Особистий щоденник і нотатки з підтримкою форматування Markdown',
      ],
      pendingAssetLabel: 'Очікує реальний скриншот розділу «Прогрес»',
      tabs: [
        {
          id: 'weight',
          label: 'Динаміка ваги',
          caption: 'Фіксація маси тіла та візуальне відстеження тренду.',
          assetSlot: 'public/media/progress-weight.webp',
        },
        {
          id: 'workouts-trend',
          label: 'Тренувальна динаміка',
          caption: 'Зведена статистика регулярності та результатів занять.',
          assetSlot: 'public/media/progress-workouts.webp',
        },
        {
          id: 'planner-notes',
          label: 'План і Markdown',
          caption: 'Цілі, щоденний планувальник і нотатки у профілі користувача.',
          assetSlot: 'public/media/progress-planner.webp',
        },
      ],
    },
  },
  video: {
    eyebrow: 'Офіційний огляд',
    title: 'Відео-знайомство з Personal Hub',
    subtitle:
      'Коротка демонстрація реального робочого потоку: від ранкового зведення на екрані «Сьогодні» до активного тренування й щоденника харчування.',
    pendingTitle: 'Місце для офіційного продуктового відео',
    pendingDescription:
      'У вихідному репозиторії ще немає промо-відео. Після додавання файлу в public/media/player тут автоматично з’явиться нативний відеоплеєр.',
    pendingBadge: 'Очікує відеозапис (ASSETS_NEEDED.md)',
    chapters: [
      {
        time: '01',
        title: 'Екран «Сьогодні»',
        description: 'Огляд КБЖВ за день, актуальної ваги та найближчого тренування.',
      },
      {
        time: '02',
        title: 'Активна сесія в залі',
        description: 'Запис підходів, таймер відпочинку та офлайн-автозбереження.',
      },
      {
        time: '03',
        title: 'Харчування і штрихкод',
        description: 'Додавання продукту з каталогу, сканування або вибір власного рецепта.',
      },
      {
        time: '04',
        title: 'Android + Telegram',
        description: 'Підтвердження входу через бота та миттєва синхронізація даних.',
      },
    ],
  },
  sync: {
    eyebrow: 'Єдина екосистема',
    title: 'Спільний акаунт на Android і в Telegram',
    subtitle:
      'Не потрібно переносити дані вручну. Android-додаток і Telegram Mini App підключаються до одного облікового запису та спільної серверної бази.',
    hubTitle: 'Спільний акаунт і база',
    hubSubtitle: 'Усі тренування, харчування, вага, цілі та нотатки синхронізовані.',
    androidTitle: 'Android-додаток',
    androidSubtitle: 'ua.pp.telegramhub.gym · Автономність і нативні функції',
    androidPoints: [
      'Вхід через безпечне підтвердження в Telegram-боті (PKCE)',
      'Віджети головного екрана для харчування та тренувань',
      'Кроки з Health Connect (Android 14+) і перевірка оновлень APK',
    ],
    telegramTitle: 'Telegram Mini App',
    telegramSubtitle: 'Миттєвий доступ усередині Telegram без встановлення',
    telegramPoints: [
      'Відкриття в один дотик прямо з чату з ботом',
      'Ті самі програми тренувань, щоденник КБЖВ і статистика',
      'Зручно перевіряти план чи додавати прийом їжі з будь-якого пристрою',
    ],
    flowSteps: [
      '1. Запустіть вхід у Personal Hub на Android',
      '2. Підтвердіть запит у Telegram-боті',
      '3. Працюйте з тими самими даними на обох платформах',
    ],
  },
  download: {
    eyebrow: 'Центр завантаження',
    title: 'Оберіть зручний спосіб запуску',
    subtitle:
      'Завантажуйте перевірений Android APK безпосередньо або запускайте Telegram Mini App.',
    androidCard: {
      badge: 'Android 6.0+ · APK',
      title: 'Personal Hub для Android',
      description:
        'Повноцінний нативний клієнт на базі Capacitor із таймером відпочинку, віджетами, Health Connect і вбудованою перевіркою оновлень.',
      specs: [
        'Підписаний стабільний реліз із GitHub Releases',
        'Перевірка цілісності SHA-256 та підпису при оновленні',
        'Офлайн-чернетка активного тренування',
      ],
      ctaReady: 'Завантажити APK',
      ctaUnavailable: 'Стабільний APK недоступний',
      releasesLinkLabel: 'Усі релізи на GitHub',
      releasePageLabel: 'Сторінка релізу на GitHub',
      packageLabel: 'Пакет: ua.pp.telegramhub.gym',
      versionLabel: 'Версія',
      dateLabel: 'Дата релізу',
      sizeLabel: 'Розмір APK',
      assetLabel: 'Файл',
      sha256Label: 'SHA-256',
      sha256Pending: 'Контрольна сума не опублікована в метаданих релізу',
      notesLabel: 'Нотатки релізу',
      noNotesLabel: 'Деталі змін доступні на сторінці релізу в GitHub.',
      previousTitle: 'Попередні перевірені версії',
      staleNotice:
        'Дані про реліз кешовані понад 7 днів тому. Перед встановленням перевірте актуальний тег у GitHub Releases.',
      unavailableTitle: 'Немає доступного стабільного релізу APK',
      unavailableDescription:
        'Підтверджений стабільний файл APK наразі відсутній або не пройшов перевірку безпеки. Ми не підміняємо його тестовою Preview-збіркою.',
    },
    telegramCard: {
      badge: 'Telegram Mini App',
      title: 'Запуск у Telegram',
      description:
        'Працює всередині Telegram без встановлення APK. Використовує ваш спільний профіль, історію тренувань і щоденник харчування.',
      specs: [
        'Не потребує завантаження окремого файлу',
        'Адаптивний інтерфейс у темі Telegram',
        'Миттєва синхронізація з Android-додатком',
      ],
      ctaReady: 'Відкрити в Telegram',
      ctaPending: 'Тимчасово недоступно',
      pendingNote:
        'Пряме посилання на Telegram Mini App з’явиться тут після публікації офіційного бота.',
    },
    integrityNote:
      'Ми не розміщуємо фейкові кнопки Google Play чи App Store та ніколи не радимо вимикати Google Play Protect. Усі завантаження ведуть виключно на перевірені HTTPS-релізи GitHub.',
  },
  install: {
    eyebrow: 'Встановлення Android APK',
    title: 'Чотири кроки до старту',
    subtitle: 'Простий процес без складних налаштувань GitHub.',
    steps: [
      {
        step: '01',
        title: 'Завантажте APK',
        description:
          'Натисніть кнопку вище, щоб завантажити файл app-personal.apk або актуальний реліз Personal-Hub-v1.3.4.apk.',
      },
      {
        step: '02',
        title: 'Дозвольте встановлення',
        description:
          'Під час першого запуску APK система Android попросить дозвіл на встановлення з цього джерела (браузера або файлового менеджера).',
      },
      {
        step: '03',
        title: 'Підтвердіть вхід через Telegram',
        description:
          'Натисніть «Увійти» в додатку та підтвердіть запит у Telegram-боті — дані вашого акаунта одразу завантажаться.',
      },
      {
        step: '04',
        title: 'Оновлюйтесь усередині додатка',
        description:
          'Наступні версії Personal Hub перевіряє сам у розділі «Профіль → Оновлення» з перевіркою SHA-256 та підпису.',
      },
    ],
  },
  faq: {
    eyebrow: 'Питання та відповіді',
    title: 'Часті запитання',
    subtitle: 'Лише перевірені факти про роботу додатка та оновлення.',
    items: [
      {
        id: 'sync-account',
        question: 'Чи синхронізуються дані між Android і Telegram Mini App?',
        answer:
          'Так. Обидва клієнти працюють з одним обліковим записом і спільною базою даних. Усе, що ви додаєте в Android або в Mini App, доступне на обох платформах.',
      },
      {
        id: 'offline-workout',
        question: 'Що буде, якщо під час тренування в залі зникне інтернет?',
        answer:
          'Активна сесія використовує локальне автозбереження (офлайн-чернетку) та чергу повторної відправки. Ви можете спокійно фіксувати підходи й користуватися таймером відпочинку — дані синхронізуються після відновлення мережі.',
      },
      {
        id: 'android-updates',
        question: 'Як працюють оновлення Android-версії?',
        answer:
          'У розділі «Профіль → Оновлення» додаток перевіряє маніфест latest.json, завантажує новий APK (автоматично по безлімітній мережі або вручну), перевіряє контрольну суму SHA-256 і підпис сертифіката перед встановленням.',
      },
      {
        id: 'personal-vs-preview',
        question: 'Чим відрізняються збірки Personal і Preview?',
        answer:
          'Основна версія має ідентифікатор ua.pp.telegramhub.gym і підтримує оновлення поверх установленого додатка. Збірка Preview (ua.pp.telegramhub.gym.preview) із CI ставиться поруч як окремий тестовий додаток.',
      },
      {
        id: 'health-connect',
        question: 'Яка версія Android потрібна і як працює Health Connect?',
        answer:
          'Мінімальна підтримувана версія SDK — Android 6.0 (API 23), цільова — Android 15 (API 35). Читання кроків через Health Connect доступне на Android 14+ після надання відповідного дозволу.',
      },
      {
        id: 'languages',
        question: 'Які мови підтримує Personal Hub?',
        answer:
          'Інтерфейс додатка, каталог продуктів, бібліотека вправ і цей офіційний сайт повністю підтримують українську (за замовчуванням), англійську та російську мови.',
      },
    ],
  },
  finalCta: {
    badge: 'Готові почати',
    title: 'Почніть вести тренування та харчування системно вже сьогодні',
    subtitle:
      'Обирайте Android APK для повної автономності на смартфоні або запускайте Telegram Mini App.',
    githubLabel: 'Вихідний код на GitHub',
  },
  footer: {
    description:
      'Особистий трекер тренувань і харчування для Android та Telegram Mini App зі спільним акаунтом.',
    productHeading: 'Розділи',
    platformsHeading: 'Доступ',
    languagesHeading: 'Мови',
    githubRepoLabel: 'Репозиторій GitHub',
    githubReleasesLabel: 'Усі релізи Android',
    androidStatusReady: 'Пряме завантаження APK налаштовано',
    androidStatusUnconfigured: 'APK доступний через GitHub Releases',
    telegramStatusReady: 'Відкрити Telegram Mini App',
    telegramStatusUnconfigured: 'Посилання Telegram Mini App не налаштовано',
    stageLabel: 'Personal Hub · Android і Telegram Mini App',
  },
  errors: {
    notFound: {
      badge: 'Помилка 404',
      title: 'Сторінку не знайдено',
      description:
        'Можливо, адреса містить помилку або запитану сторінку було переміщено.',
      homeCta: 'Повернутися на головну',
    },
    serverError: {
      badge: 'Помилка 500',
      title: 'Виникла тимчасова помилка',
      description:
        'Не вдалося обробити запит. Поверніться на головну сторінку та спробуйте знову.',
      homeCta: 'Повернутися на головну',
    },
  },
};
