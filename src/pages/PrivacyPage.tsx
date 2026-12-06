import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  KeyRound, 
  Database, 
  Lock, 
  Trash2, 
  Mic, 
  FileAudio, 
  CheckCircle2, 
  ArrowLeft, 
  ExternalLink,
  Info
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { GITHUB_REPO_URL } from '../services/github';

interface PrivacyPageProps {
  onDownloadClick: () => void;
  isDownloading: boolean;
}

export const PrivacyPage: React.FC<PrivacyPageProps> = ({
  onDownloadClick,
  isDownloading,
}) => {
  useEffect(() => {
    document.title = 'Privacy Policy & Transparency Architecture — Audio Transcriber';
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Update canonical link
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = 'https://audiotranscriberapp.vercel.app/privacy';

    return () => {
      if (canonical) {
        canonical.href = 'https://audiotranscriberapp.vercel.app/';
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-content-primary flex flex-col selection:bg-primary-100 selection:text-primary-800">
      <Navbar onDownloadClick={onDownloadClick} isDownloading={isDownloading} />

      <main className="flex-1 py-8 sm:py-14 lg:py-20 bg-gradient-to-b from-primary-50/20 via-white to-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-6 sm:mb-8">
            <ol className="flex items-center gap-2 text-xs font-medium text-content-secondary">
              <li>
                <Link to="/" className="hover:text-primary transition-colors flex items-center gap-1">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Home</span>
                </Link>
              </li>
              <li className="text-slate-300">/</li>
              <li className="text-primary font-semibold" aria-current="page">
                Privacy Policy
              </li>
            </ol>
          </nav>

          {/* Page Header */}
          <header className="mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-soft border border-primary-light text-primary-700 text-xs font-bold mb-3 sm:mb-4 shadow-soft-sm">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>Transparency First</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-content-primary leading-tight">
              Privacy Policy & Security Architecture
            </h1>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
              Audio Transcriber is built from the ground up on transparency, local autonomy, and zero intermediate servers.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-content-secondary pt-3 border-t border-slate-100">
              <span><strong>Effective Date:</strong> October 16, 2026</span>
              <span className="text-slate-300">•</span>
              <span><strong>Last Updated:</strong> November 4, 2026</span>
              <span className="text-slate-300">•</span>
              <span><strong>App Version:</strong> 3.0.0</span>
            </div>
          </header>

          {/* Privacy Core Highlights Box */}
          <section className="mb-12 p-6 sm:p-8 rounded-3xl bg-primary-soft/60 border border-primary-light shadow-soft-sm">
            <h2 className="text-lg font-bold text-primary-900 mb-3 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-primary" />
              <span>Core Architectural Guarantee</span>
            </h2>
            <p className="text-sm text-primary-950 leading-relaxed">
              Audio Transcriber operates without a centralized application database, backend collector, or tracking server. All speech recognition takes place directly through your personal Google Gemini API key over encrypted HTTPS connections. Your audio notes and generated transcripts never pass through any developer-owned proxy servers.
            </p>
          </section>

          {/* Policy Sections */}
          <article className="space-y-10 text-content-secondary leading-relaxed">

            {/* Section 1: Bring Your Own Key */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">1</span>
                <span>Bring Your Own Key (BYOK) Model</span>
              </h2>
              <p className="text-sm sm:text-base">
                To transcribe audio with state-of-the-art Google Gemini models, Audio Transcriber utilizes a Bring Your Own Key (BYOK) architecture:
              </p>
              <ul className="space-y-2 text-sm pl-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>Your Google Gemini API key is stored strictly on your local Android device using secure Android SharedPreferences storage.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>The API key is never transmitted to us or any secondary server. It communicates strictly between your device and Google's official Gemini API endpoints.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>You retain 100% control over your API key limits, quotas, and permissions directly through Google AI Studio.</span>
                </li>
              </ul>
            </section>

            {/* Section 2: Audio Processing */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">2</span>
                <span>WhatsApp Voice Notes & Audio Processing</span>
              </h2>
              <p className="text-sm sm:text-base">
                When you share a voice message from WhatsApp or import an OPUS/M4A/MP3 file into Audio Transcriber:
              </p>
              <ul className="space-y-2 text-sm pl-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>Audio files are processed locally or packaged directly for upload to the Gemini API endpoint via HTTPS transport.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>No audio is stored on our servers because we operate zero server infrastructure for this application.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span>Cached temporary audio files created during sharing are automatically removed by Android cache cleaning routines.</span>
                </li>
              </ul>
            </section>

            {/* Section 3: Local SQLite Storage */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">3</span>
                <span>Local SQLite Database Storage</span>
              </h2>
              <p className="text-sm sm:text-base">
                All transcription history, timestamps, and saved text records are stored solely within an embedded SQLite database inside the private internal sandbox of the app on your Android device:
              </p>
              <div className="p-4 rounded-2xl bg-surface-subtle border border-surface-border text-sm space-y-2">
                <div className="flex items-center gap-2 text-content-primary font-semibold">
                  <Database className="w-4 h-4 text-primary" />
                  <span>No Remote Cloud Backup</span>
                </div>
                <p className="text-xs text-content-secondary">
                  Your transcription archive remains accessible offline. It is not synced to Google Drive, Firebase, AWS, or any remote database unless you manually copy and paste or export the text using Android's share menu.
                </p>
              </div>
            </section>

            {/* Section 4: Data Purge & Deletion */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">4</span>
                <span>Complete User Control & Data Deletion</span>
              </h2>
              <p className="text-sm sm:text-base">
                You possess absolute control over your stored history:
              </p>
              <ul className="space-y-2 text-sm pl-4">
                <li className="flex items-start gap-2">
                  <Trash2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span><strong>Individual Deletion:</strong> Tap the delete button on any transcript entry in your history screen to immediately purge that specific entry.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Trash2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span><strong>Clear All History:</strong> Access the Deletion & Privacy settings screen to wipe the entire SQLite history table in one tap.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Trash2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <span><strong>App Uninstall:</strong> Uninstalling Audio Transcriber from Android immediately wipes the app's internal sandbox, SQLite database, and SharedPreferences completely.</span>
                </li>
              </ul>
            </section>

            {/* Section 5: Permissions */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">5</span>
                <span>Android Permissions Explained</span>
              </h2>
              <p className="text-sm sm:text-base">
                Audio Transcriber requests minimal runtime permissions strictly aligned with accessibility utility functions:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl border border-surface-border bg-white shadow-soft-sm">
                  <div className="flex items-center gap-2 font-bold text-content-primary mb-1">
                    <Mic className="w-4 h-4 text-primary" />
                    <span>RECORD_AUDIO</span>
                  </div>
                  <p className="text-content-secondary">
                    Required only when you tap the in-app live microphone recording button. Never accessed in the background.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-surface-border bg-white shadow-soft-sm">
                  <div className="flex items-center gap-2 font-bold text-content-primary mb-1">
                    <FileAudio className="w-4 h-4 text-primary" />
                    <span>READ_MEDIA_AUDIO</span>
                  </div>
                  <p className="text-content-secondary">
                    Required on Android 13+ to allow you to select and import locally saved audio notes from your device storage.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-surface-border bg-white shadow-soft-sm">
                  <div className="flex items-center gap-2 font-bold text-content-primary mb-1">
                    <Lock className="w-4 h-4 text-primary" />
                    <span>INTERNET</span>
                  </div>
                  <p className="text-content-secondary">
                    Required to send audio directly to Google Gemini's speech-to-text API endpoints over encrypted HTTPS.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl border border-surface-border bg-white shadow-soft-sm">
                  <div className="flex items-center gap-2 font-bold text-content-primary mb-1">
                    <Info className="w-4 h-4 text-primary" />
                    <span>Zero Background Location / Contacts</span>
                  </div>
                  <p className="text-content-secondary">
                    The app does NOT request or access location, contacts, camera, call logs, SMS, or telephony data.
                  </p>
                </div>
              </div>
            </section>

            {/* Section 6: Third-Party Telemetry & Tracking */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">6</span>
                <span>Zero Trackers, Advertising, or Analytics SDKs</span>
              </h2>
              <ul className="space-y-2 text-sm pl-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span><strong>No Ad Networks:</strong> Audio Transcriber contains zero advertising SDKs (no Google AdMob, Unity Ads, Meta Audience Network, etc.).</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span><strong>No Behavioral Analytics:</strong> We do not bundle Firebase Analytics, Mixpanel, Amplitude, or any telemetry tracking SDKs.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span><strong>No Sale of Data:</strong> We never sell, rent, monetize, or harvest voice notes or personal transcription data under any circumstances.</span>
                </li>
              </ul>
            </section>

            {/* Section 7: Google Gemini API Disclaimers */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">7</span>
                <span>Google Cloud & Gemini Terms of Service</span>
              </h2>
              <p className="text-sm sm:text-base">
                Because transcription requests are fulfilled by Google Gemini using your personal API key, Google’s prevailing API Terms of Service and Privacy Policy govern the handling of data transmitted to their API endpoints. Users are encouraged to review Google's API Data Governance terms on Google AI Studio.
              </p>
            </section>

            {/* Section 8: Open Source Auditing */}
            <section className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-content-primary flex items-center gap-2">
                <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary text-white text-xs font-bold">8</span>
                <span>Open Source Verification</span>
              </h2>
              <p className="text-sm sm:text-base">
                Trust is verified through transparent code. Audio Transcriber's entire codebase is publicly available on GitHub for independent audit, security review, and contribution.
              </p>
              <div className="pt-2">
                <a
                  href={GITHUB_REPO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary-soft hover:bg-primary-100 border border-primary-light text-primary font-semibold text-xs shadow-soft-sm transition-colors"
                >
                  <span>Review Source Code on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </section>

          </article>

          {/* Action CTAs */}
          <div className="mt-16 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-surface-border bg-white hover:bg-slate-50 text-content-primary text-sm font-semibold shadow-soft-sm transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Audio Transcriber Home</span>
            </Link>

            <button
              onClick={onDownloadClick}
              disabled={isDownloading}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-sm font-semibold shadow-soft-sm transition-all disabled:opacity-75"
            >
              <span>{isDownloading ? 'Preparing APK...' : 'Download for Android'}</span>
            </button>
          </div>

        </div>
      </main>

      <Footer onOpenPrivacyModal={() => {}} onDownloadClick={onDownloadClick} />
    </div>
  );
};
export default PrivacyPage;

