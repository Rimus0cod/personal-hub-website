import type { Locale } from '@/i18n';

export interface MediaAsset {
  src: string | null;
  width: number;
  height: number;
  alt: Record<Locale, string>;
}

export interface VideoAsset {
  src: string | null;
  poster: string | null;
  width: number;
  height: number;
}

export interface MediaManifest {
  hero: MediaAsset;
  workouts: readonly [MediaAsset, MediaAsset, MediaAsset];
  gymMode: readonly [MediaAsset, MediaAsset, MediaAsset];
  nutrition: readonly [MediaAsset, MediaAsset, MediaAsset];
  progress: readonly [MediaAsset, MediaAsset, MediaAsset];
  video: VideoAsset;
}

/**
 * Centralized media manifest populated with real Samsung Galaxy S25 dark-mode captures
 * (540x1170 WebP, preserving original 1080x2340 portrait proportions) and official short promo video.
 */
export const mediaManifest: MediaManifest = {
  hero: {
    src: '/media/hero-today.webp',
    width: 540,
    height: 1170,
    alt: {
      uk: 'Головний екран «Сьогодні» у додатку Personal Hub на Android: КБЖВ, активне тренування та вага тіла',
      en: 'Personal Hub Today screen on Android showing daily macros, active workout, and body weight',
      ru: 'Главный экран «Сегодня» в приложении Personal Hub на Android: КБЖУ, тренировка и вес тела',
    },
  },
  workouts: [
    {
      src: '/media/workouts-programs.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Екран програм тренувань і тижневого розкладу в Personal Hub',
        en: 'Personal Hub workout programs and weekly schedule screen',
        ru: 'Экран программ тренировок и недельного расписания в Personal Hub',
      },
    },
    {
      src: '/media/workouts-library.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Бібліотека вправ із фільтрами за м’язами та обладнанням у Personal Hub',
        en: 'Personal Hub exercise library with muscle and equipment filters',
        ru: 'Библиотека упражнений с фильтрами по мышцам и оборудованию в Personal Hub',
      },
    },
    {
      src: '/media/workouts-history.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Історія завершених тренувань із кількістю підходів і тоннажем у Personal Hub',
        en: 'Personal Hub completed workout history with sets and volume',
        ru: 'История завершённых тренировок с подходами и общим весом в Personal Hub',
      },
    },
  ],
  gymMode: [
    {
      src: '/media/gym-active-session.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Активна сесія тренування (Gym Mode) із підказками минулих результатів у Personal Hub',
        en: 'Personal Hub active Gym Mode session with previous-result hints',
        ru: 'Активная сессия тренировки (Gym Mode) с подсказками прошлых результатов в Personal Hub',
      },
    },
    {
      src: '/media/gym-rest-timer.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Таймер відпочинку між підходами під час активної сесії в Personal Hub',
        en: 'Personal Hub rest timer running between sets during an active workout',
        ru: 'Таймер отдыха между подходами во время активной тренировки в Personal Hub',
      },
    },
    {
      src: '/media/gym-offline-autosave.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Режим офлайн-автозбереження активного тренування та відліку відпочинку в Personal Hub',
        en: 'Personal Hub offline autosave and rest countdown during network interruption',
        ru: 'Режим офлайн-автосохранения активной тренировки и таймера отдыха в Personal Hub',
      },
    },
  ],
  nutrition: [
    {
      src: '/media/nutrition-diary.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Щоденник харчування та денний баланс КБЖВ у Personal Hub',
        en: 'Personal Hub daily food diary and macro breakdown',
        ru: 'Дневник питания и суточный баланс КБЖУ в Personal Hub',
      },
    },
    {
      src: '/media/nutrition-catalog.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Каталог продуктів, пошук за штрихкодом і додавання страв у Personal Hub',
        en: 'Personal Hub food catalog, barcode lookup, and custom food entry',
        ru: 'Каталог продуктов, сканер штрихкодов и добавление блюд в Personal Hub',
      },
    },
    {
      src: '/media/nutrition-recipes.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Власні рецепти та швидке додавання страв до раціону в Personal Hub',
        en: 'Personal Hub custom recipes and quick meal logging',
        ru: 'Собственные рецепты и быстрое добавление блюд в рацион в Personal Hub',
      },
    },
  ],
  progress: [
    {
      src: '/media/progress-weight.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Рекорди робочих ваг і динаміка результатів у розділі «Прогрес» Personal Hub',
        en: 'Personal Hub all-time strength records and progress tracking',
        ru: 'Рекорды рабочих весов и динамика показателей в разделе «Прогресс» Personal Hub',
      },
    },
    {
      src: '/media/progress-workouts.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Графік тренувань за 28 днів, вага тіла та рекорди в Personal Hub',
        en: 'Personal Hub 28-day workout frequency chart, body weight, and records',
        ru: 'График тренировок за 28 дней, вес тела и рекорды в Personal Hub',
      },
    },
    {
      src: '/media/progress-planner.webp',
      width: 540,
      height: 1170,
      alt: {
        uk: 'Тижневий планувальник справ і щоденник нотаток у Personal Hub',
        en: 'Personal Hub weekly task planner and daily journal notes',
        ru: 'Недельный планировщик дел и дневник заметок в Personal Hub',
      },
    },
  ],
  video: {
    src: '/media/personal-hub-demo.mp4',
    poster: '/media/personal-hub-demo-poster.webp',
    width: 1080,
    height: 1920,
  },
};
