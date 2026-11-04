import { useState, useEffect, useCallback } from 'react';
import { ReleaseInfo, DownloadState } from '../types/release';
import { fetchLatestRelease, triggerDirectDownload, FALLBACK_RELEASES_PAGE } from '../services/github';

// Known verified fallback details in case GitHub API is unreachable (e.g. offline, rate-limit)
const VERIFIED_FALLBACK_RELEASE: ReleaseInfo = {
  version: 'v3.0.0',
  releaseName: 'Whatsapp Voice message Transcriber App - Latest Version Version 3',
  isPrerelease: true,
  publishedAt: '2026-10-16T13:31:17Z',
  formattedDate: 'Oct 16, 2026',
  apkAsset: {
    id: 647427541,
    name: 'app-release.apk',
    size: 53834584,
    content_type: 'application/vnd.android.package-archive',
    state: 'uploaded',
    browser_download_url: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.0/app-release.apk',
    created_at: '2026-10-16T13:29:35Z',
    updated_at: '2026-10-16T13:30:10Z',
  },
  apkSizeFormatted: '51.3 MB',
  downloadUrl: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/download/v3.0.0/app-release.apk',
  releasePageUrl: 'https://github.com/MabelMoncy/TranscriberAppServerless/releases/tag/v3.0.0',
};

export function useGitHubRelease() {
  const [releaseInfo, setReleaseInfo] = useState<ReleaseInfo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [downloadState, setDownloadState] = useState<DownloadState>('idle');
  const [downloadMessage, setDownloadMessage] = useState<string>('');
  const [showPostDownloadGuide, setShowPostDownloadGuide] = useState<boolean>(false);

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
  const downloadApk = useCallback(async (): Promise<boolean> => {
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

    const downloadUrl = currentRelease?.downloadUrl;
    const filename = currentRelease?.apkAsset?.name || 'app-release.apk';

    if (!downloadUrl) {
      setDownloadState('unavailable');
      setDownloadMessage('No APK asset is currently available for this release.');
      return false;
    }

    try {
      setDownloadState('downloading');
      setDownloadMessage(`Starting download of ${filename} (${currentRelease?.apkSizeFormatted})...`);

      const success = triggerDirectDownload(downloadUrl, filename);

      if (success) {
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
    downloadApk,
    refreshRelease,
    fallbackUrl: releaseInfo?.releasePageUrl || FALLBACK_RELEASES_PAGE,
  };
}

