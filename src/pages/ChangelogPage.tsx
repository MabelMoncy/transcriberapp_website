import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  GitCommit, 
  Download, 
  ArrowLeft, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  Tag, 
  Calendar,
  Layers,
  Cpu,
  Smartphone
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { GITHUB_REPO_URL, FALLBACK_RELEASES_PAGE } from '../services/github';
import { ReleaseInfo } from '../types/release';

interface ChangelogPageProps {
  onDownloadClick: () => void;
  releaseInfo: ReleaseInfo | null;
  isDownloading: boolean;
}

export const ChangelogPage: React.FC<ChangelogPageProps> = ({
  onDownloadClick,
  releaseInfo,
  isDownloading,
}) => {
  useEffect(() => {
    document.title = 'Changelog & Releases — Audio Transcriber for Android';
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://audiotranscriberapp.vercel.app/changelog';

    return () => {
      if (canonical) {
        canonical.href = 'https://audiotranscriberapp.vercel.app/';
      }
    };
  }, []);

  const releases = [
    {
      version: releaseInfo?.version || 'v3.0.0',
      badge: 'Latest Release',
      isLatest: true,
      date: releaseInfo?.formattedDate || 'Oct 16, 2026',
      headline: 'Major Architecture Overhaul & Multilingual Gemini AI Engine',
      summary: 'Version 3.0.0 introduces direct WhatsApp share-sheet integration, native OPUS audio support, regional language transcription with Google Gemini models, and complete local SQLite archive management.',
      highlights: [
        {
          category: 'WhatsApp Integration',
          title: 'Direct Android Share Sheet Reception',
          desc: 'Seamlessly share voice notes directly from WhatsApp into Audio Transcriber without manual file export.'
        },
        {
          category: 'Audio Engine',
          title: 'Native OPUS Audio File Support',
          desc: 'Added native support for OPUS, M4A, and AAC codecs used by modern messaging platforms.'
        },
        {
          category: 'AI Transcription',
          title: 'Google Gemini Multilingual Models',
          desc: 'Integrated state-of-the-art Gemini models with specialized prompt tuning for regional dialects (Malayalam, Hindi, and more).'
        },
        {
          category: 'Voice Capture',
          title: 'Live In-App Audio Recording',
          desc: 'Direct microphone capture tool for real-time transcription of live in-person conversations and voice memos.'
        },
        {
          category: 'Local Storage',
          title: 'Offline SQLite Database Archive',
          desc: 'Fast, secure local SQLite storage for past transcriptions with instantaneous search and offline reading.'
        },
        {
          category: 'Privacy & Control',
          title: 'Individual & Purge Deletion Screens',
          desc: 'Granular controls allowing users to delete specific voice transcripts or purge the complete local database.'
        },
        {
          category: 'UI / UX',
          title: 'Adaptive Light & Dark Themes',
          desc: 'Refined user interface with high accessibility contrast and customizable color modes.'
        }
      ],
      apkName: 'app-release.apk',
      apkSize: releaseInfo?.apkSizeFormatted || '51.3 MB',
      minAndroid: 'Android 8.0 (Oreo) or higher'
    },
    {
      version: 'v2.1.0',
      badge: 'Previous Milestone',
      isLatest: false,
      date: 'September 2026',
      headline: 'BYOK Architecture & Local SQLite Schema Migration',
      summary: 'Transitioned to a serverless Bring Your Own Key architecture and implemented persistent local SQLite database tables.',
      highlights: [
        {
          category: 'Architecture',
          title: 'Bring Your Own Key (BYOK) Security',
          desc: 'Eliminated central server dependencies, allowing users to connect their own Google AI Studio API key.'
        },
        {
          category: 'Storage',
          title: 'SQLite Database Migration',
          desc: 'Migrated temporary file cache to robust SQLite tables for improved history indexing.'
        }
      ],
      apkName: 'app-release-v2.1.0.apk',
      apkSize: '48.6 MB',
      minAndroid: 'Android 8.0+'
    },
    {
      version: 'v1.0.0',
      badge: 'Initial Release',
      isLatest: false,
      date: 'August 2026',
      headline: 'Initial Accessibility Prototype for Hearing-Impaired Users',
      summary: 'The inaugural version of Audio Transcriber, created to help hearing-impaired users read WhatsApp voice messages in regional languages.',
      highlights: [
        {
          category: 'Accessibility',
          title: 'Initial Speech-to-Text Pipeline',
          desc: 'Core transcription prototype converting voice notes into readable native script text.'
        },
        {
          category: 'Export',
          title: 'Clipboard Copy & Share',
          desc: 'Basic export utilities to copy transcripts and share back to WhatsApp.'
        }
      ],
      apkName: 'app-release-v1.0.0.apk',
      apkSize: '44.2 MB',
      minAndroid: 'Android 8.0+'
    }
  ];

  return (
    <div className="min-h-screen bg-white text-content-primary flex flex-col selection:bg-primary-100 selection:text-primary-800">
      <Navbar onDownloadClick={onDownloadClick} isDownloading={isDownloading} />

      <main className="flex-1 py-12 md:py-20 bg-gradient-to-b from-primary-50/20 via-white to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs font-medium text-content-secondary">
              <li>
                <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Home</span>
                </Link>
              </li>
              <li className="text-slate-300">/</li>
              <li className="text-primary font-semibold" aria-current="page">
                Changelog & Releases
              </li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft border border-primary-light text-primary-700 text-xs font-bold mb-4 shadow-soft-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>Release History & Roadmap</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-content-primary leading-tight">
              Changelog & Updates
            </h1>
            <p className="mt-4 text-base sm:text-lg text-content-secondary leading-relaxed">
              Track improvements, new accessibility features, bug fixes, and release notes for Audio Transcriber for Android.
            </p>
          </header>

          {/* Timeline of Releases */}
          <div className="space-y-12">
            {releases.map((rel) => (
              <article
                key={rel.version}
                className={`p-6 sm:p-10 rounded-3xl border transition-all ${
                  rel.isLatest
                    ? 'bg-white border-primary shadow-soft-lg ring-1 ring-primary/20'
                    : 'bg-surface-subtle/50 border-surface-border'
                }`}
              >
                {/* Release Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold text-content-primary tracking-tight">
                      {rel.version}
                    </span>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full border ${
                        rel.isLatest
                          ? 'bg-primary text-white border-primary'
                          : 'bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      {rel.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-content-secondary">
                    <Calendar className="w-4 h-4 text-primary" />
                    <span>{rel.date}</span>
                  </div>
                </div>

                {/* Release Headline & Summary */}
                <div className="py-6 space-y-3">
                  <h2 className="text-lg sm:text-xl font-bold text-content-primary">
                    {rel.headline}
                  </h2>
                  <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                    {rel.summary}
                  </p>
                </div>

                {/* Features & Improvements Grid */}
                <div className="space-y-3 py-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Key Updates & Enhancements</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {rel.highlights.map((h, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl bg-white border border-surface-border shadow-soft-xs space-y-1"
                      >
                        <div className="flex items-center gap-1.5 text-xs font-bold text-content-primary">
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{h.title}</span>
                        </div>
                        <p className="text-xs text-content-secondary leading-relaxed pl-5">
                          {h.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Release Metadata & Asset Details */}
                <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-4 text-xs text-content-secondary">
                    <div className="flex items-center gap-1">
                      <Smartphone className="w-3.5 h-3.5 text-primary" />
                      <span>{rel.minAndroid}</span>
                    </div>
                    <span className="text-slate-300">•</span>
                    <div className="flex items-center gap-1">
                      <Cpu className="w-3.5 h-3.5 text-primary" />
                      <span>APK: {rel.apkName} ({rel.apkSize})</span>
                    </div>
                  </div>

                  {rel.isLatest ? (
                    <button
                      onClick={onDownloadClick}
                      disabled={isDownloading}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-soft-sm transition-all disabled:opacity-75"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>{isDownloading ? 'Preparing APK...' : `Download ${rel.version}`}</span>
                    </button>
                  ) : (
                    <a
                      href={FALLBACK_RELEASES_PAGE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline font-semibold"
                    >
                      <Tag className="w-3.5 h-3.5" />
                      <span>View GitHub Release Asset</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* GitHub Commit Link Card */}
          <div className="mt-12 p-6 rounded-3xl bg-surface-subtle border border-surface-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white border border-surface-border flex items-center justify-center text-primary shadow-soft-sm">
                <GitCommit className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-content-primary">Looking for raw commit diffs?</p>
                <p className="text-xs text-content-secondary">View the complete commit history and code changes on GitHub.</p>
              </div>
            </div>

            <a
              href={`${GITHUB_REPO_URL}/commits/main`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-surface-border text-content-primary hover:text-primary hover:border-primary-300 text-xs font-semibold shadow-soft-sm transition-colors shrink-0"
            >
              <span>GitHub Commit Log</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </a>
          </div>

          {/* Bottom Back Button */}
          <div className="mt-12 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-surface-border bg-white hover:bg-slate-50 text-content-primary text-sm font-semibold shadow-soft-sm transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Audio Transcriber Home</span>
            </Link>
          </div>

        </div>
      </main>

      <Footer onOpenPrivacyModal={() => {}} onDownloadClick={onDownloadClick} />
    </div>
  );
};
export default ChangelogPage;
