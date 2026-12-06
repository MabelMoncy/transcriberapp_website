import { GitHubAsset, GitHubRelease, ReleaseInfo, ApkVariantOption } from '../types/release';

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
 * Builds structured APK variant options from a release's assets
 */
export function buildApkVariants(assets: GitHubAsset[] = []): ApkVariantOption[] {
  const apkAssets = assets.filter((asset) => asset.name.toLowerCase().endsWith('.apk'));

  const getVariantMeta = (asset: GitHubAsset): Omit<ApkVariantOption, 'asset' | 'sizeFormatted'> & { order: number } => {
    const lower = asset.name.toLowerCase();
    if (lower.includes('arm64-v8a')) {
      return {
        id: 'arm64-v8a',
        title: 'Modern Android (64-bit)',
        badge: 'Recommended',
        description: 'Recommended for almost all modern Android phones.',
        isRecommended: true,
        order: 1,
      };
    }
    if (lower.includes('armeabi-v7a')) {
      return {
        id: 'armeabi-v7a',
        title: 'Older Android (32-bit)',
        badge: 'Older Devices',
        description: 'For older 32-bit Android devices.',
        isRecommended: false,
        order: 2,
      };
    }
    if (lower === TARGET_APK_FILENAME.toLowerCase() || lower.includes('universal')) {
      return {
        id: 'universal',
        title: 'Universal APK',
        badge: 'All Architectures',
        description: 'Universal APK (works on all Android architectures).',
        isRecommended: false,
        order: 3,
      };
    }
    return {
      id: 'other',
      title: asset.name,
      description: 'Android installation package.',
      isRecommended: false,
      order: 4,
    };
  };

  return apkAssets
    .map((asset) => {
      const meta = getVariantMeta(asset);
      return {
        id: meta.id,
        asset,
        title: meta.title,
        badge: meta.badge,
        description: meta.description,
        sizeFormatted: formatFileSize(asset.size),
        isRecommended: meta.isRecommended,
        _order: meta.order,
      };
    })
    .sort((a, b) => a._order - b._order)
    .map(({ _order: _, ...variant }) => variant);
}

/**
 * Parses a GitHubRelease into a structured ReleaseInfo
 */
export function parseRelease(release: GitHubRelease): ReleaseInfo {
  const apkAssets = (release.assets || []).filter((asset) =>
    asset.name.toLowerCase().endsWith('.apk')
  );
  const apkVariants = buildApkVariants(release.assets || []);

  const apkAsset =
    apkVariants.find((v) => v.id === 'arm64-v8a')?.asset ||
    apkAssets.find((asset) => asset.name.toLowerCase() === TARGET_APK_FILENAME.toLowerCase()) ||
    apkAssets[0] ||
    null;

  return {
    version: release.tag_name || 'v3.0.2',
    releaseName: release.name || 'Audio Transcriber Release',
    isPrerelease: !!release.prerelease,
    publishedAt: release.published_at || release.created_at || '',
    formattedDate: formatDate(release.published_at || release.created_at || ''),
    apkAsset,
    apkAssets,
    apkVariants,
    apkSizeFormatted: apkAsset ? formatFileSize(apkAsset.size) : 'Unknown size',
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
      cache: 'no-store',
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

    // Filter out drafts and sort newest first by published_at / created_at
    const validReleases = releases
      .filter((r) => !r.draft)
      .sort((a, b) => {
        const timeA = new Date(a.published_at || a.created_at || 0).getTime();
        const timeB = new Date(b.published_at || b.created_at || 0).getTime();
        return timeB - timeA;
      });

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

