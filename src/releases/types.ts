export interface GitHubAssetPayload {
  name?: unknown;
  size?: unknown;
  content_type?: unknown;
  browser_download_url?: unknown;
  digest?: unknown;
}

export interface GitHubReleasePayload {
  tag_name?: unknown;
  name?: unknown;
  draft?: unknown;
  prerelease?: unknown;
  published_at?: unknown;
  html_url?: unknown;
  body?: unknown;
  assets?: unknown;
}

export interface VerifiedApkAsset {
  name: string;
  sizeBytes: number;
  downloadUrl: string;
  sha256: string | null;
}

export interface VerifiedAndroidRelease {
  version: string;
  tagName: string;
  name: string;
  publishedAt: string;
  releaseUrl: string;
  releaseNotes: string;
  apk: VerifiedApkAsset;
}

export interface ReleaseManifest {
  schemaVersion: 1;
  repository: string;
  fetchedAt: string;
  maxAgeHours: number;
  latest: VerifiedAndroidRelease | null;
  previous: VerifiedAndroidRelease[];
}

export type ReleaseStatus = 'available' | 'stale' | 'unavailable';

export interface ReleaseResolution {
  status: ReleaseStatus;
  reason?:
    | 'no_published_release'
    | 'invalid_manifest'
    | 'stale_metadata'
    | 'api_unavailable';
  latest: VerifiedAndroidRelease | null;
  previous: VerifiedAndroidRelease[];
  fetchedAt: string | null;
  repository: string;
}
