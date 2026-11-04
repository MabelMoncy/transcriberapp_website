export interface GitHubAsset {
  id: number;
  name: string;
  size: number; // in bytes
  content_type: string;
  state: string;
  browser_download_url: string;
  created_at: string;
  updated_at: string;
  download_count?: number;
}

export interface GitHubRelease {
  id: number;
  tag_name: string;
  name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  created_at: string;
  html_url: string;
  body: string;
  assets: GitHubAsset[];
}

export interface ReleaseInfo {
  version: string;
  releaseName: string;
  isPrerelease: boolean;
  publishedAt: string;
  formattedDate: string;
  apkAsset: GitHubAsset | null;
  apkSizeFormatted: string;
  downloadUrl: string | null;
  releasePageUrl: string;
  rawRelease?: GitHubRelease;
}

export type DownloadState = 
  | 'idle'
  | 'loading_release'
  | 'downloading'
  | 'started'
  | 'error'
  | 'unavailable';

