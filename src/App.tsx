import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { Features } from './components/Features';
import { Screenshots } from './components/Screenshots';
import { HowItWorks } from './components/HowItWorks';
import { Privacy } from './components/Privacy';
import { DownloadSection } from './components/DownloadSection';
import { InstallationGuide } from './components/InstallationGuide';
import { SocialShare } from './components/SocialShare';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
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
    // If the user is elsewhere on the page, trigger direct download and smoothly scroll to download section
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
    <div className="min-h-screen bg-white text-content-primary flex flex-col selection:bg-primary-100 selection:text-primary-800">
      {/* Navigation */}
      <Navbar
        onDownloadClick={handleDownloadClick}
        isDownloading={downloadState === 'downloading'}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onDownloadClick={handleDownloadClick}
          onExploreFeatures={handleExploreFeatures}
          releaseInfo={releaseInfo}
          isDownloading={downloadState === 'downloading'}
        />

        {/* Accessibility Mission Section */}
        <Mission />

        {/* Core Features */}
        <Features />

        {/* App Screenshots Showcase */}
        <Screenshots />

        {/* How It Works */}
        <HowItWorks />

        {/* Transparency and Privacy */}
        <Privacy />

        {/* Direct APK Download Section */}
        <DownloadSection
          releaseInfo={releaseInfo}
          loading={loading}
          error={error}
          downloadState={downloadState}
          downloadMessage={downloadMessage}
          onDownload={handleDownloadClick}
          onRefresh={refreshRelease}
        />

        {/* APK Installation Guide */}
        <InstallationGuide />

        {/* Social Media Sharing Section */}
        <section className="py-16 bg-white border-t border-surface-border">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <SocialShare />
          </div>
        </section>

        {/* FAQ Section */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer
        onOpenPrivacyModal={() => setIsPrivacyModalOpen(true)}
        onDownloadClick={handleDownloadClick}
      />

      {/* Modals */}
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
    </div>
  );
}

export default App;
