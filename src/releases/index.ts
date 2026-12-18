import rawManifest from '@/data/release-manifest.json';
import { validateReleaseManifest } from './manifest';
import type { ReleaseResolution } from './types';

export function getAndroidReleaseResolution(nowMs: number = Date.now()): ReleaseResolution {
  return validateReleaseManifest(rawManifest, { nowMs });
}

export * from './types';
export * from './security';
export * from './normalize';
export * from './manifest';
export * from './format';
