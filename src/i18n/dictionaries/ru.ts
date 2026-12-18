import type { Dictionary } from '../types';

export const ru: Dictionary = {
  meta: {
    siteName: 'Personal Hub',
    homeTitle: 'Personal Hub — Тренировки и питание для Android и Telegram',
    homeDescription:
      'Официальный сайт Personal Hub: трекер тренировок, активный режим в зале, дневник КБЖУ, динамика прогресса и единый аккаунт для Android и Telegram Mini App.',
    notFoundTitle: '404 — Страница не найдена | Personal Hub',
    notFoundDescription: 'Запрошенная страница не существует или была перемещена.',
    serverErrorTitle: '500 — Ошибка сервера | Personal Hub',
    serverErrorDescription: 'Временная ошибка при обработке запроса.',
  },
  a11y: {
    skipToContent: 'Перейти к основному содержимому',
    primaryNav: 'Основная навигация',
    languageSwitcher: 'Выбор языка',
    openMenu: 'Открыть меню навигации',
    closeMenu: 'Закрыть меню навигации',
    mobileMenuTitle: 'Навигация',
    showcaseTabsLabel: 'Экраны модуля',
  },
  nav: {
    features: 'Возможности',
    workouts: 'Тренировки',
    nutrition: 'Питание',
    download: 'Скачать',
    install: 'Установка',
    changelog: 'Изменения',
    faq: 'FAQ',
    contact: 'Контакты',
    privacy: 'Конфиденциальность',
    terms: 'Условия использования',
  },
  hero: {
    badge: 'Android и Telegram Mini App',
    title: 'Тренировки, питание и прогресс в одном месте',
    subtitle:
      'Нативное Android-приложение и Telegram Mini App с общим аккаунтом: тренировки с таймером отдыха, дневник КБЖУ и динамика веса.',
    androidCtaReady: 'Скачать Android APK',
    androidCtaUnavailable: 'APK временно недоступен',
    telegramCtaReady: 'Открыть Telegram Mini App',
    telegramCtaPending: 'Telegram Mini App временно недоступен',
    metaVersionLabel: 'Актуальный релиз',
    metaUnavailableLabel: 'Статус релиза: проверьте GitHub Releases',
    metaPlatformsValue: 'Android 6.0+ · Telegram Mini App',
    highlights: [
      'Офлайн-автосохранение активной сессии в зале',
      'Мультиязычный каталог продуктов, штрихкоды и рецепты',
      'Единый аккаунт и база между Android и Telegram',
    ],
    previewLabel: 'Слот реального скриншота · Главный экран «Сегодня»',
    previewTitle: 'Экран «Сегодня» на Android',
    previewCaption: 'КБЖУ за день, ближайшая или активная тренировка и актуальный вес тела.',
    previewPendingBadge: 'Ожидает реальный кадр (см. ASSETS_NEEDED.md)',
  },
  bento: {
    eyebrow: 'Архитектура модулей',
    title: 'Всё необходимое для регулярной системы',
    subtitle:
      'Пять основных разделов и нативные инструменты Android работают согласованно без перегрузки интерфейса.',
    items: [
      {
        id: 'today',
        title: 'Экран «Сегодня»',
        description:
          'Быстрая сводка дня: потреблённые КБЖУ, ближайшая по расписанию или активная тренировка и текущий вес.',
        meta: 'Главный хаб',
        span: 'wide',
      },
      {
        id: 'workouts',
        title: 'Тренировки и режим зала',
        description:
          'Библиотека упражнений, шаблоны, программы по расписанию, учёт подходов, таймер отдыха и история.',
        meta: 'Офлайн-черновики · Повтор синхронизации',
        span: 'narrow',
      },
      {
        id: 'nutrition',
        title: 'Дневник питания',
        description:
          'Мультиязычный каталог продуктов, сканирование штрихкодов или ручной ввод, собственные рецепты и избранное.',
        meta: 'КБЖУ · Штрихкоды · Статистика',
        span: 'narrow',
      },
      {
        id: 'progress',
        title: 'Прогресс, план и заметки',
        description:
          'Динамика веса и тренировок, персональные цели, ежедневный планировщик и заметки с поддержкой Markdown.',
        meta: 'Аналитика · Планировщик · Markdown',
        span: 'wide',
      },
      {
        id: 'android',
        title: 'Инструменты Android',
        description:
          'Виджеты главного экрана, шаги через Health Connect (Android 14+), нативные уведомления таймера и обновления в приложении.',
        meta: 'Android 6.0+ (SDK 23–35)',
        span: 'half',
      },
      {
        id: 'telegram',
        title: 'Вход и доступ через Telegram',
        description:
          'Запуск Mini App через бота без установки и безопасное подтверждение входа в Android-приложение по протоколу PKCE.',
        meta: 'Единый аккаунт и база',
        span: 'half',
      },
    ],
  },
  showcases: {
    workouts: {
      eyebrow: 'Тренировки',
      title: 'Программы, шаблоны и библиотека упражнений',
      subtitle:
        'Структурируйте тренировочную неделю под свой график: создавайте шаблоны, планируйте периодизацию и возвращайтесь к истории любой сессии.',
      bullets: [
        'Библиотека упражнений с локализованными названиями (UK / EN / RU)',
        'Конструктор шаблонов и недельного расписания программ',
        'Автоматическое определение следующей запланированной тренировки на экране «Сегодня»',
      ],
      pendingAssetLabel: 'Ожидает реальный скриншот Android / Mini App',
      tabs: [
        {
          id: 'programs',
          label: 'Программы',
          caption: 'Расписание тренировочных дней и автоматический выбор следующей сессии.',
          assetSlot: 'public/media/workouts-programs.webp',
        },
        {
          id: 'library',
          label: 'Упражнения и шаблоны',
          caption: 'Каталог упражнений и готовые шаблоны с плановыми подходами и повторениями.',
          assetSlot: 'public/media/workouts-library.webp',
        },
        {
          id: 'history',
          label: 'История',
          caption: 'Журнал завершённых тренировок с датами, упражнениями и рабочими весами.',
          assetSlot: 'public/media/workouts-history.webp',
        },
      ],
    },
    gymMode: {
      eyebrow: 'Активная сессия (Gym Mode)',
      title: 'Фокус в зале даже без стабильного интернета',
      subtitle:
        'Во время тренировки данные сохраняются локально в черновике. Добавляйте подходы на лету, контролируйте отдых и не теряйте прогресс при обрыве связи.',
      bullets: [
        'Динамическое управление подходами с подсказками прошлых результатов',
        'Встроенный таймер отдыха с нативным звуком и уведомлением на Android',
        'Офлайн-очередь автосохранения с автоматическим повтором синхронизации',
      ],
      pendingAssetLabel: 'Ожидает реальный скриншот активной сессии',
      tabs: [
        {
          id: 'active-set',
          label: 'Активные подходы',
          caption: 'Быстрый ввод веса и повторений с подсказкой прошлого результата.',
          assetSlot: 'public/media/gym-active-session.webp',
        },
        {
          id: 'rest-timer',
          label: 'Таймер отдыха',
          caption: 'Отсчёт паузы между подходами с нативным уведомлением и сигналом rest_done.',
          assetSlot: 'public/media/gym-rest-timer.webp',
        },
        {
          id: 'offline-sync',
          label: 'Офлайн-защита',
          caption: 'Локальный снимок активной тренировки и повтор отправки при восстановлении сети.',
          assetSlot: 'public/media/gym-offline-autosave.webp',
        },
      ],
    },
    nutrition: {
      eyebrow: 'Питание',
      title: 'Дневник КБЖУ, штрихкоды и собственные рецепты',
      subtitle:
        'Ведите учёт калорий, белков, жиров и углеводов в удобных порциях: выбирайте из мультиязычного каталога, сканируйте штрихкоды или добавляйте свои блюда.',
      bullets: [
        'Поиск в мультиязычном каталоге продуктов (UK / EN / RU)',
        'Сканирование штрихкодов камерой с обязательным ручным вводом как альтернативой',
        'Свои продукты, составные рецепты, избранное и статистика потребления',
      ],
      pendingAssetLabel: 'Ожидает реальный скриншот раздела «Питание»',
      tabs: [
        {
          id: 'diary',
          label: 'Дневник КБЖУ',
          caption: 'Дневной баланс калорий и макронутриентов по приёмам пищи.',
          assetSlot: 'public/media/nutrition-diary.webp',
        },
        {
          id: 'barcode',
          label: 'Каталог и штрихкоды',
          caption: 'Быстрый поиск в каталоге и распознавание штрихкода или ручное добавление.',
          assetSlot: 'public/media/nutrition-catalog.webp',
        },
        {
          id: 'recipes',
          label: 'Рецепты и избранное',
          caption: 'Конструктор собственных рецептов с пересчётом порций и быстрый доступ к избранному.',
          assetSlot: 'public/media/nutrition-recipes.webp',
        },
      ],
    },
    progress: {
      eyebrow: 'Прогресс и профиль',
      title: 'Динамика тела, планировщик и заметки',
      subtitle:
        'Отслеживайте изменения веса тела и тренировочной нагрузки во времени, управляйте целями, дневным планом и личными заметками в одном профиле.',
      bullets: [
        'Графики и динамика веса тела и выполненных тренировок',
        'Ежедневный планировщик задач и настройка целей по КБЖУ и весу',
        'Личный дневник и заметки с поддержкой форматирования Markdown',
      ],
      pendingAssetLabel: 'Ожидает реальный скриншот раздела «Прогресс»',
      tabs: [
        {
          id: 'weight',
          label: 'Динамика веса',
          caption: 'Фиксация массы тела и визуальное отслеживание тренда.',
          assetSlot: 'public/media/progress-weight.webp',
        },
        {
          id: 'workouts-trend',
          label: 'Динамика тренировок',
          caption: 'Сводная статистика регулярности и результатов занятий.',
          assetSlot: 'public/media/progress-workouts.webp',
        },
        {
          id: 'planner-notes',
          label: 'План и Markdown',
          caption: 'Цели, ежедневный планировщик и заметки в профиле пользователя.',
          assetSlot: 'public/media/progress-planner.webp',
        },
      ],
    },
  },
  video: {
    eyebrow: 'Официальный обзор',
    title: 'Видео-знакомство с Personal Hub',
    subtitle:
      'Короткая демонстрация реального рабочего потока: от утренней сводки на экране «Сегодня» до активной тренировки и дневника питания.',
    pendingTitle: 'Место для официального продуктового видео',
    pendingDescription:
      'В исходном репозитории пока нет промо-видео. После добавления файла в public/media/ здесь автоматически появится нативный видеоплеер.',
    pendingBadge: 'Ожидает видеозапись (ASSETS_NEEDED.md)',
    chapters: [
      {
        time: '01',
        title: 'Экран «Сегодня»',
        description: 'Обзор КБЖУ за день, актуального веса и ближайшей тренировки.',
      },
      {
        time: '02',
        title: 'Активная сессия в зале',
        description: 'Запись подходов, таймер отдыха и офлайн-автосохранение.',
      },
      {
        time: '03',
        title: 'Питание и штрихкод',
        description: 'Добавление продукта из каталога, сканирование или выбор своего рецепта.',
      },
      {
        time: '04',
        title: 'Android + Telegram',
        description: 'Подтверждение входа через бота и мгновенная синхронизация данных.',
      },
    ],
  },
  sync: {
    eyebrow: 'Единая экосистема',
    title: 'Общий аккаунт на Android и в Telegram',
    subtitle:
      'Не нужно переносить данные вручную. Android-приложение и Telegram Mini App подключаются к одной учётной записи и общей серверной базе.',
    hubTitle: 'Общий аккаунт и база',
    hubSubtitle: 'Все тренировки, питание, вес, цели и заметки синхронизированы.',
    androidTitle: 'Android-приложение',
    androidSubtitle: 'ua.pp.telegramhub.gym · Автономность и нативные функции',
    androidPoints: [
      'Вход через безопасное подтверждение в Telegram-боте (PKCE)',
      'Виджеты главного экрана для питания и тренировок',
      'Шаги из Health Connect (Android 14+) и проверка обновлений APK',
    ],
    telegramTitle: 'Telegram Mini App',
    telegramSubtitle: 'Мгновенный доступ внутри Telegram без установки',
    telegramPoints: [
      'Открытие в одно касание прямо из чата с ботом',
      'Те же программы тренировок, дневник КБЖУ и статистика',
      'Удобно проверять план или добавлять приём пищи с любого устройства',
    ],
    flowSteps: [
      '1. Запустите вход в Personal Hub на Android',
      '2. Подтвердите запрос в Telegram-боте',
      '3. Работайте с теми же данными на обеих платформах',
    ],
  },
  download: {
    eyebrow: 'Центр загрузки',
    title: 'Выберите удобный способ запуска',
    subtitle:
      'Скачивайте проверенный Android APK напрямую или запускайте Telegram Mini App.',
    androidCard: {
      badge: 'Android 6.0+ · APK',
      title: 'Personal Hub для Android',
      description:
        'Полноценный нативный клиент на базе Capacitor с таймером отдыха, виджетами, Health Connect и встроенной проверкой обновлений.',
      specs: [
        'Подписанный стабильный релиз из GitHub Releases',
        'Проверка целостности SHA-256 и подписи при обновлении',
        'Офлайн-черновик активной тренировки',
      ],
      ctaReady: 'Скачать APK',
      ctaUnavailable: 'Стабильный APK недоступен',
      releasesLinkLabel: 'Все релизы на GitHub',
      releasePageLabel: 'Страница релиза на GitHub',
      packageLabel: 'Пакет: ua.pp.telegramhub.gym',
      versionLabel: 'Версия',
      dateLabel: 'Дата релиза',
      sizeLabel: 'Размер APK',
      assetLabel: 'Файл',
      sha256Label: 'SHA-256',
      sha256Pending: 'Контрольная сумма не опубликована в метаданных релиза',
      notesLabel: 'Заметки релиза',
      noNotesLabel: 'Подробности изменений доступны на странице релиза в GitHub.',
      previousTitle: 'Предыдущие проверенные версии',
      staleNotice:
        'Кэшированные данные о релизе старше 7 дней. Перед установкой проверьте актуальный тег в GitHub Releases.',
      unavailableTitle: 'Нет доступного стабильного релиза APK',
      unavailableDescription:
        'Подтверждённый стабильный файл APK сейчас отсутствует или не прошёл проверку безопасности. Тестовая Preview-сборка никогда не подставляется вместо него.',
    },
    telegramCard: {
      badge: 'Telegram Mini App',
      title: 'Запуск в Telegram',
      description:
        'Работает внутри Telegram без установки APK. Использует ваш общий профиль, историю тренировок и дневник питания.',
      specs: [
        'Не требует загрузки отдельного файла',
        'Адаптивный интерфейс в теме Telegram',
        'Мгновенная синхронизация с Android-приложением',
      ],
      ctaReady: 'Открыть в Telegram',
      ctaPending: 'Временно недоступно',
      pendingNote:
        'Прямая ссылка на Telegram Mini App появится здесь после публикации официального бота.',
    },
    integrityNote:
      'Мы не размещаем фейковые кнопки Google Play или App Store и никогда не советуем отключать Google Play Protect. Все загрузки ведут исключительно на проверенные HTTPS-релизы GitHub.',
  },
  install: {
    eyebrow: 'Установка Android APK',
    title: 'Четыре шага до старта',
    subtitle: 'Простой процесс без необходимости разбираться в GitHub.',
    steps: [
      {
        step: '01',
        title: 'Скачайте APK',
        description:
          'Нажмите кнопку выше, чтобы скачать файл app-personal.apk или актуальный релиз Personal-Hub-v1.3.4.apk.',
      },
      {
        step: '02',
        title: 'Разрешите установку',
        description:
          'При первом открытии APK система Android попросит разрешение на установку из этого источника (браузера или файлового менеджера).',
      },
      {
        step: '03',
        title: 'Подтвердите вход через Telegram',
        description:
          'Нажмите «Войти» в приложении и подтвердите запрос в Telegram-боте — данные вашего аккаунта сразу загрузятся.',
      },
      {
        step: '04',
        title: 'Обновляйтесь внутри приложения',
        description:
          'Следующие версии Personal Hub проверяет сам в разделе «Профиль → Обновления» с проверкой SHA-256 и подписи.',
      },
    ],
  },
  faq: {
    eyebrow: 'Вопросы и ответы',
    title: 'Частые вопросы',
    subtitle: 'Только проверенные факты о работе приложения и обновлениях.',
    items: [
      {
        id: 'sync-account',
        question: 'Синхронизируются ли данные между Android и Telegram Mini App?',
        answer:
          'Да. Оба клиента работают с одной учётной записью и общей базой данных. Всё, что вы добавляете в Android или в Mini App, доступно на обеих платформах.',
      },
      {
        id: 'offline-workout',
        question: 'Что будет, если во время тренировки в зале пропадёт интернет?',
        answer:
          'Активная сессия использует локальное автосохранение (офлайн-черновик) и очередь повторной отправки. Вы можете спокойно фиксировать подходы и пользоваться таймером отдыха — данные синхронизируются после восстановления сети.',
      },
      {
        id: 'android-updates',
        question: 'Как работают обновления Android-версии?',
        answer:
          'В разделе «Профиль → Обновления» приложение проверяет манифест latest.json, скачивает новый APK (автоматически по безлимитной сети или вручную), проверяет контрольную сумму SHA-256 и подпись сертификата перед установкой.',
      },
      {
        id: 'personal-vs-preview',
        question: 'Чем отличаются сборки Personal и Preview?',
        answer:
          'Основная версия имеет идентификатор ua.pp.telegramhub.gym и поддерживает обновления поверх установленного приложения. Сборка Preview (ua.pp.telegramhub.gym.preview) из CI ставится рядом как отдельное тестовое приложение.',
      },
      {
        id: 'health-connect',
        question: 'Какая версия Android нужна и как работает Health Connect?',
        answer:
          'Минимальная поддерживаемая версия SDK — Android 6.0 (API 23), целевая — Android 15 (API 35). Чтение шагов через Health Connect доступно на Android 14+ после выдачи соответствующего разрешения.',
      },
      {
        id: 'languages',
        question: 'Какие языки поддерживает Personal Hub?',
        answer:
          'Интерфейс приложения, каталог продуктов, библиотека упражнений и этот официальный сайт полностью поддерживают украинский (по умолчанию), английский и русский языки.',
      },
    ],
  },
  finalCta: {
    badge: 'Готовы начать',
    title: 'Начните вести тренировки и питание системно уже сегодня',
    subtitle:
      'Выбирайте Android APK для полной автономности на смартфоне или запускайте Telegram Mini App.',
    githubLabel: 'Исходный код на GitHub',
  },
  footer: {
    description:
      'Личный трекер тренировок и питания для Android и Telegram Mini App с общим аккаунтом.',
    productHeading: 'Разделы',
    platformsHeading: 'Доступ',
    languagesHeading: 'Языки',
    githubRepoLabel: 'Репозиторий GitHub',
    githubReleasesLabel: 'Все релизы Android',
    androidStatusReady: 'Прямая загрузка APK настроена',
    androidStatusUnconfigured: 'APK доступен через GitHub Releases',
    telegramStatusReady: 'Открыть Telegram Mini App',
    telegramStatusUnconfigured: 'Ссылка Telegram Mini App не настроена',
    stageLabel: 'Personal Hub · Android и Telegram Mini App',
  },
  errors: {
    notFound: {
      badge: 'Ошибка 404',
      title: 'Страница не найдена',
      description:
        'Возможно, адрес введён с опечаткой или запрошенная страница была перемещена.',
      homeCta: 'Вернуться на главную',
    },
    serverError: {
      badge: 'Ошибка 500',
      title: 'Произошла временная ошибка',
      description:
        'Не удалось обработать запрос. Вернитесь на главную страницу и попробуйте снова.',
      homeCta: 'Вернуться на главную',
    },
  },
};
