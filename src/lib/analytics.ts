export const ALLOWED_ANALYTICS_EVENTS = [
  'android_download_click',
  'telegram_launch_click',
  'install_guide_open',
  'video_play',
  'language_select',
] as const;

export type AnalyticsEventName = (typeof ALLOWED_ANALYTICS_EVENTS)[number];

const ALLOWED_EVENT_SET = new Set<string>(ALLOWED_ANALYTICS_EVENTS);
const BLOCKED_PROP_KEYS = new Set([
  'email',
  'ip',
  'userid',
  'user_id',
  'token',
  'phone',
  'name',
  'initdata',
]);

export interface AnalyticsPayload {
  event: AnalyticsEventName;
  path: string;
  locale: string;
  target?: string;
}

export function isAllowedAnalyticsEvent(name: unknown): name is AnalyticsEventName {
  return typeof name === 'string' && ALLOWED_EVENT_SET.has(name);
}

export function sanitizeAnalyticsPayload(
  event: string,
  meta: Record<string, unknown> = {},
): AnalyticsPayload | null {
  if (!isAllowedAnalyticsEvent(event)) return null;

  const cleanMeta: Record<string, string> = {};
  for (const [key, value] of Object.entries(meta)) {
    if (BLOCKED_PROP_KEYS.has(key.toLowerCase())) continue;
    if (typeof value === 'string' && value.trim()) {
      cleanMeta[key] = value.trim().slice(0, 120);
    }
  }

  return {
    event,
    path: cleanMeta.path ?? '/',
    locale: cleanMeta.locale ?? 'uk',
    ...(cleanMeta.target ? { target: cleanMeta.target } : {}),
  };
}

export function parseAnalyticsEndpoint(raw?: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

export function trackEvent(
  event: string,
  meta: Record<string, unknown> = {},
  options: { endpoint?: string | null } = {},
): boolean {
  const payload = sanitizeAnalyticsPayload(event, meta);
  if (!payload) return false;

  const endpoint = parseAnalyticsEndpoint(
    options.endpoint ??
      (typeof import.meta !== 'undefined'
        ? import.meta.env?.PUBLIC_ANALYTICS_ENDPOINT
        : undefined),
  );

  if (typeof window === 'undefined') return false;

  const plausible = (
    window as unknown as {
      plausible?: (name: string, opts?: { props?: Record<string, string> }) => void;
    }
  ).plausible;

  if (typeof plausible === 'function') {
    plausible(payload.event, {
      props: {
        path: payload.path,
        locale: payload.locale,
        ...(payload.target ? { target: payload.target } : {}),
      },
    });
    return true;
  }

  if (endpoint && typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    return navigator.sendBeacon(endpoint, blob);
  }

  return false;
}
