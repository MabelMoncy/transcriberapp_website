import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ChangelogPage } from './pages/ChangelogPage';
import { PrivacyModal } from './components/PrivacyModal';
import { PostDownloadModal } from './components/PostDownloadModal';
import { useGitHubRelease } from './hooks/useGitHubRelease';

export function App() {
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);

  const {
    releaseInfo,
    loading,
    error,
    downloadState,
    downloadMessage,
    showPostDownloadGuide,
    setShowPostDownloadGuide,
    downloadApk,
    refreshRelease,
  } = useGitHubRelease();

  const handleDownloadClick = async () => {
    const success = await downloadApk();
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
      <PrivacyModal
        isOpen={isPrivacyModalOpen}
        onClose={() => setIsPrivacyModalOpen(false)}
      />

      <PostDownloadModal
        isOpen={showPostDownloadGuide}
        onClose={() => setShowPostDownloadGuide(false)}
        releaseInfo={releaseInfo}
        onRetryDownload={downloadApk}
      />
    </BrowserRouter>
  );
}

export default App;
