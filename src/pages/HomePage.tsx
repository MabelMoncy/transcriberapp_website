import React, { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Features } from '../components/Features';
import { Screenshots } from '../components/Screenshots';
import { HowItWorks } from '../components/HowItWorks';
import { Privacy } from '../components/Privacy';
import { DownloadSection } from '../components/DownloadSection';
import { InstallationGuide } from '../components/InstallationGuide';
import { SocialShare } from '../components/SocialShare';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';
import { GitHubAsset, ReleaseInfo, DownloadState } from '../types/release';

interface HomePageProps {
  releaseInfo: ReleaseInfo | null;
  loading: boolean;
  error: string | null;
  downloadState: DownloadState;
  downloadMessage: string | null;
  onDownloadClick: () => void;
  onDownloadAsset: (asset?: GitHubAsset) => void;
  onExploreFeatures: () => void;
  onRefreshRelease: () => Promise<void>;
  onOpenPrivacyModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  releaseInfo,
  loading,
  error,
  downloadState,
  downloadMessage,
  onDownloadClick,
  onDownloadAsset,
  onExploreFeatures,
  onRefreshRelease,
  onOpenPrivacyModal,
}) => {
  useEffect(() => {
    document.title = 'Audio Transcriber — Every Voice Deserves to Be Understood';

    const canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (canonical) {
      canonical.href = 'https://audiotranscriberapp.vercel.app/';
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-content-primary flex flex-col selection:bg-primary-100 selection:text-primary-800">
      {/* Navigation */}
      <Navbar
        onDownloadClick={onDownloadClick}
        isDownloading={downloadState === 'downloading'}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onDownloadClick={onDownloadClick}
          onExploreFeatures={onExploreFeatures}
          releaseInfo={releaseInfo}
          isDownloading={downloadState === 'downloading'}
        />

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
          downloadMessage={downloadMessage || ''}
          onDownload={onDownloadAsset}
          onRefresh={onRefreshRelease}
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
        onOpenPrivacyModal={onOpenPrivacyModal}
        onDownloadClick={onDownloadClick}
      />
    </div>
  );
};
export default HomePage;
