import { trackEvent } from '@/lib/analytics';

function currentLocale(): string {
  return document.documentElement.lang || 'uk';
}

document.addEventListener('click', (event) => {
  const target = event.target instanceof Element ? event.target.closest('[data-analytics-event]') : null;
  if (!target) return;
  const eventName = target.getAttribute('data-analytics-event');
  if (!eventName || eventName === 'video_play') return;

  const localeTarget = target.getAttribute('data-analytics-locale') ?? undefined;
  trackEvent(eventName, {
    path: window.location.pathname,
    locale: currentLocale(),
    ...(localeTarget ? { target: localeTarget } : {}),
  });
});

document.addEventListener(
  'play',
  (event) => {
    const target = event.target;
    if (!(target instanceof HTMLVideoElement)) return;
    if (target.getAttribute('data-analytics-event') !== 'video_play') return;
    trackEvent('video_play', {
      path: window.location.pathname,
      locale: currentLocale(),
    });
  },
  true,
);
