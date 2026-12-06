import { useState, useEffect, useCallback } from 'react';
import { GitHubAsset, ReleaseInfo, DownloadState } from '../types/release';
import { buildApkVariants, fetchLatestRelease, formatFileSize, triggerDirectDownload, FALLBACK_RELEASES_PAGE } from '../services/github';

const FALLBACK_ASSETS: GitHubAsset[] = [
  {
    id: 1,
    name: 'app-arm64-v8a-release.apk',
    size: 19601852,
    content_type: 'application/vnd.android.package-archive',
    state: 'uploaded',
    browser_download_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.2/app-arm64-v8a-release.apk',
    created_at: '2026-12-06T07:24:48Z',
    updated_at: '2026-12-06T07:24:48Z',
  },
  {
    id: 2,
    name: 'app-armeabi-v7a-release.apk',
    size: 17352888,
    content_type: 'application/vnd.android.package-archive',
    state: 'uploaded',
    browser_download_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.2/app-armeabi-v7a-release.apk',
    created_at: '2026-12-06T07:24:48Z',
    updated_at: '2026-12-06T07:24:48Z',
  },
  {
    id: 3,
    name: 'app-release.apk',
    size: 53786102,
    content_type: 'application/vnd.android.package-archive',
    state: 'uploaded',
    browser_download_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.2/app-release.apk',
    created_at: '2026-12-06T07:24:48Z',
    updated_at: '2026-12-06T07:24:48Z',
  },
];

// Known verified fallback details in case GitHub API is unreachable (e.g. offline, rate-limit)
const VERIFIED_FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v3.0.2',
  releaseName: 'Audio Transcriber v3.0.2',
  isPrerelease: true,
  publishedAt: '2026-12-06T07:24:48Z',
  formattedDate: 'Dec 6, 2026',
  apkAsset: FALLBACK_ASSETS[0],
  apkAssets: FALLBACK_ASSETS,
  apkVariants: buildApkVariants(FALLBACK_ASSETS),
  apkSizeFormatted: formatFileSize(FALLBACK_ASSETS[0].size),
  downloadUrl: FALLBACK_ASSETS[0].browser_download_url,
  releasePageUrl: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/tag/v3.0.2',
};

export function useGitHubRelease() {
  const [releaseInfo, setReleaseInfo] = useState<ReleaseInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [downloadState, setDownloadState] = useState<DownloadState>('idle');
  const [downloadMessage, setDownloadMessage] = useState<string>('');
  const [showPostDownloadGuide, setShowPostDownloadGuide] = useState<boolean>(false);
  const [downloadedAsset, setDownloadedAsset] = useState<GitHubAsset | null>(null);

  const refreshRelease = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchLatestRelease({ allowPrerelease: true, forceRefresh: true });
      setReleaseInfo(data);
    } catch (err) {
      console.warn('GitHub API fetch failed, using verified fallback data:', err);
      setReleaseInfo(VERIFIED_FALLBACK_RELEASE);
      setError(err instanceof Error ? err.message : 'Could not refresh latest release metadata.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    fetchLatestRelease({ allowPrerelease: true })
      .then((data) => {
        if (!ignore) {
          setReleaseInfo(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!ignore) {
          console.warn('GitHub API fetch failed, using verified fallback data:', err);
          setReleaseInfo(VERIFIED_FALLBACK_RELEASE);
          setError(err instanceof Error ? err.message : 'Could not refresh latest release metadata.');
          setLoading(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, []);

  /**
   * Triggers direct APK download without navigating away from the website.
   */
  const downloadApk = useCallback(async (selectedAsset?: GitHubAsset | null): Promise<boolean> => {
    setDownloadState('downloading');
    setDownloadMessage('Preparing direct APK download...');

    // If releaseInfo is not loaded yet, try to load it first
    let currentRelease = releaseInfo;
    if (!currentRelease) {
      try {
        currentRelease = await fetchLatestRelease({ allowPrerelease: true });
        setReleaseInfo(currentRelease);
      } catch (err) {
        console.warn('Could not fetch release dynamically on click, falling back to verified release:', err);
        currentRelease = VERIFIED_FALLBACK_RELEASE;
        setReleaseInfo(VERIFIED_FALLBACK_RELEASE);
      }
    }

    const targetAsset = selectedAsset || currentRelease?.apkAsset || null;
    const downloadUrl = targetAsset?.browser_download_url || currentRelease?.downloadUrl;
    const filename = targetAsset?.name || 'app-release.apk';

    if (!downloadUrl) {
      setDownloadState('unavailable');
      setDownloadMessage('No APK asset is currently available for this release.');
      return false;
    }

    try {
      setDownloadState('downloading');
      setDownloadMessage(`Starting download of ${filename}...`);

      const success = triggerDirectDownload(downloadUrl, filename);

      if (success) {
        setDownloadedAsset(targetAsset);
        setDownloadState('started');
        setDownloadMessage('Your APK download has started. Check your browser downloads.');
        setShowPostDownloadGuide(true);
        // Reset state back to idle after a few seconds
        setTimeout(() => {
          setDownloadState('idle');
        }, 8000);
        return true;
      } else {
        throw new Error('Browser blocked the direct download action.');
      }
    } catch (err) {
      setDownloadState('error');
      setDownloadMessage(
        err instanceof Error ? err.message : 'Failed to initiate download. Please use the fallback link.'
      );
      return false;
    }
  }, [releaseInfo]);

  return {
    releaseInfo,
    loading,
    error,
    downloadState,
    downloadMessage,
    showPostDownloadGuide,
    setShowPostDownloadGuide,
    downloadedAsset,
    downloadApk,
    refreshRelease,
    fallbackUrl: releaseInfo?.releasePageUrl || FALLBACK_RELEASES_PAGE,
  };
}

