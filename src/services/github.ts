import { GitHubRelease, ReleaseInfo } from '../types/release';

export const REPO_OWNER = 'MabelMoncy';
export const REPO_NAME = 'TranscriberAppServerless';
export const GITHUB_RELEASES_API = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/releases`;
export const GITHUB_REPO_URL = `https://github.com/${REPO_OWNER}/${REPO_NAME}`;
export const FALLBACK_RELEASES_PAGE = `https://github.com/${REPO_OWNER}/${REPO_NAME}/releases`;
export const TARGET_APK_FILENAME = 'app-release.apk';

// In-memory cache to prevent hitting GitHub unauthenticated rate limit (60 req/hr)
let cachedReleaseInfo: ReleaseInfo | null = null;
let cacheTimestamp = 0;
const CACHE_DURATION_MS = 5 * 60 * 1000; // 5 minutes

export function formatFileSize(bytes: number): string {
  if (!bytes || bytes <= 0) return 'Unknown size';
  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1)} MB`;
}

export function formatDate(isoString: string): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return 'Recently';
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return 'Recently';
  }
}

/**
 * Parses a GitHubRelease into a structured ReleaseInfo
 */
export function parseRelease(release: GitHubRelease): ReleaseInfo {
  const apkAsset = release.assets?.find(
    (asset) => asset.name.toLowerCase() === TARGET_APK_FILENAME.toLowerCase()
  ) || release.assets?.find((asset) => asset.name.toLowerCase().endsWith('.apk')) || null;

  return {
    version: release.tag_name || 'v3.0.0',
    releaseName: release.name || 'Audio Transcriber Release',
    isPrerelease: !!release.prerelease,
    publishedAt: release.published_at || release.created_at || '',
    formattedDate: formatDate(release.published_at || release.created_at || ''),
    apkAsset,
    apkSizeFormatted: apkAsset ? formatFileSize(apkAsset.size) : '51.3 MB',
    downloadUrl: apkAsset ? apkAsset.browser_download_url : null,
    releasePageUrl: release.html_url || FALLBACK_RELEASES_PAGE,
    rawRelease: release,
  };
}

/**
 * Fetch releases from GitHub API with cache & prerelease support.
 * 
 * Logic:
 * - Excludes draft releases.
 * - By default, if allowPrerelease is true, picks the latest public release
 *   (which may be a pre-release like v3.0.0).
 * - If allowPrerelease is false, looks for the latest non-prerelease first.
 */
export async function fetchLatestRelease(options?: {
  allowPrerelease?: boolean;
  forceRefresh?: boolean;
}): Promise<ReleaseInfo> {
  const allowPrerelease = options?.allowPrerelease ?? true;
  const forceRefresh = options?.forceRefresh ?? false;

  const now = Date.now();
  if (!forceRefresh && cachedReleaseInfo && now - cacheTimestamp < CACHE_DURATION_MS) {
    return cachedReleaseInfo;
  }

  try {
    const response = await fetch(GITHUB_RELEASES_API, {
      headers: {
        Accept: 'application/vnd.github.v3+json',
      },
    });

    if (!response.ok) {
      if (response.status === 403 || response.status === 429) {
        throw new Error('GitHub API rate limit exceeded. Please try again shortly or use direct download.');
      }
      throw new Error(`GitHub API returned status ${response.status}: ${response.statusText}`);
    }

    const releases: GitHubRelease[] = await response.json();

    if (!Array.isArray(releases) || releases.length === 0) {
      throw new Error('No public releases found in the repository.');
    }

    // Filter out drafts
    const validReleases = releases.filter((r) => !r.draft);

    if (validReleases.length === 0) {
      throw new Error('No published releases available.');
    }

    let targetRelease: GitHubRelease | undefined;

    if (!allowPrerelease) {
      // Look for first stable release
      targetRelease = validReleases.find((r) => !r.prerelease);
    }

    // If no stable found or allowPrerelease is true, take the latest valid release
    if (!targetRelease) {
      targetRelease = validReleases[0];
    }

    const info = parseRelease(targetRelease);

    // Save to cache
    cachedReleaseInfo = info;
    cacheTimestamp = now;

    return info;
  } catch (error) {
    // If we have cached info even if expired, return it as fallback
    if (cachedReleaseInfo) {
      return cachedReleaseInfo;
    }
    throw error;
  }
}

/**
 * Direct APK download trigger.
 * Initiates the download in the browser without redirecting away or navigating to GitHub website.
 */
export function triggerDirectDownload(url: string, filename: string = 'app-release.apk'): boolean {
  if (!url) return false;

  try {
    // Method 1: Invisible anchor click with download attribute
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    link.setAttribute('target', '_self');
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();

    // Clean up
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 1000);

    return true;
  } catch (err) {
    console.error('Failed to trigger download via anchor link, trying iframe fallback:', err);
    try {
      // Method 2: Hidden iframe fallback
      const iframe = document.createElement('iframe');
      iframe.style.display = 'none';
      iframe.src = url;
      document.body.appendChild(iframe);
      setTimeout(() => {
        if (document.body.contains(iframe)) {
          document.body.removeChild(iframe);
        }
      }, 5000);
      return true;
    } catch (iframeErr) {
      console.error('Failed iframe download fallback:', iframeErr);
      return false;
    }
  }
}

