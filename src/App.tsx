import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { PrivacyModal } from './components/PrivacyModal';
import { PostDownloadModal } from './components/PostDownloadModal';
import { ApkPickerModal } from './components/ApkPickerModal';
import { useGitHubRelease } from './hooks/useGitHubRelease';
import { GitHubAsset } from './types/release';

export function App() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [isApkPickerOpen, setIsApkPickerOpen] = useState(false);

  const {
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
  } = useGitHubRelease();

  const handleDownloadClick = () => {
    setIsApkPickerOpen(true);
  };

  const handleDownloadAsset = async (asset?: GitHubAsset) => {
    const success = await downloadApk(asset);
    if (!success) {
      const el = document.getElementById('download');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleExploreFeatures = () => {
    const el = document.getElementById('features');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              releaseInfo={releaseInfo}
              loading={loading}
              error={error}
              downloadState={downloadState}
              downloadMessage={downloadMessage}
              onDownloadClick={handleDownloadClick}
              onDownloadAsset={handleDownloadAsset}
              onExploreFeatures={handleExploreFeatures}
              onRefreshRelease={refreshRelease}
              onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
            />
          }
        />
        <Route
          path="/privacy"
          element={
            <PrivacyPage
              onDownloadClick={handleDownloadClick}
              isDownloading={downloadState === 'downloading'}
            />
          }
        />
        <Route
          path="/changelog"
          element={
            <ChangelogPage
              onDownloadClick={handleDownloadClick}
              releaseInfo={releaseInfo}
              isDownloading={downloadState === 'downloading'}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Global Modals */}
      <ApkPickerModal
        isOpen={isApkPickerOpen}
        onClose={() => setIsApkPickerOpen(false)}
        releaseInfo={releaseInfo}
        loading={loading}
        isDownloading={downloadState === 'downloading'}
        onSelectAndDownload={(asset) => handleDownloadAsset(asset)}
      />

      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />

      <PostDownloadModal
        isOpen={showPostDownloadGuide}
        onClose={() => setShowPostDownloadGuide(false)}
        releaseInfo={releaseInfo}
        downloadedAsset={downloadedAsset}
        onRetryDownload={() => downloadApk(downloadedAsset)}
      />
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
