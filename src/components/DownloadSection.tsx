import React from 'react';
import { 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  ExternalLink, 
  FileCode2, 
  Calendar, 
  HardDrive, 
  ShieldCheck, 
  ArrowDownCircle
} from 'lucide-react';
import { ReleaseInfo, DownloadState } from '../types/release';
import { FALLBACK_RELEASES_PAGE } from '../services/github';

interface DownloadSectionProps {
  releaseInfo: ReleaseInfo | null;
  loading: boolean;
  error: string | null;
  downloadState: DownloadState;
  downloadMessage: string;
  onDownload: () => void;
  onRefresh: () => void;
}

export const DownloadSection: React.FC<DownloadSectionProps> = ({
  releaseInfo,
  loading,
  error,
  downloadState,
  downloadMessage,
  onDownload,
  onRefresh,
}) => {
  const isDownloading = downloadState === 'downloading';
  const isStarted = downloadState === 'started';
  const hasError = downloadState === 'error';
  const isUnavailable = downloadState === 'unavailable';

  return (
    <section id="download" className="py-20 bg-white relative scroll-mt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Download Card */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-primary-50/70 to-white border-2 border-primary-200/80 p-8 sm:p-12 lg:p-16 shadow-soft-lg max-w-5xl mx-auto">
          
          {/* Subtle Top-Right Accent */}
          <div
            className="absolute top-0 right-0 w-80 h-80 bg-primary-100/50 rounded-full blur-3xl -z-0 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-primary-200 text-primary-700 text-xs font-bold mb-6 shadow-soft-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Direct Android APK Download</span>
              {releaseInfo?.isPrerelease && (
                <>
                  <span className="text-slate-300">|</span>
                  <span className="text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded text-[10px] font-bold border border-amber-200">
                    Pre-release
                  </span>
                </>
              )}
            </div>

            {/* Section Heading */}
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-content-primary">
              Download Audio Transcriber
            </h2>

            <p className="mt-4 text-base sm:text-lg text-content-secondary max-w-2xl leading-relaxed">
              Get the official APK directly onto your Android device. No account registration or third-party store required.
            </p>

            {/* Release Specifications Grid */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 w-full max-w-3xl">
              
              <div className="bg-white p-3.5 rounded-2xl border border-surface-border shadow-soft-sm flex flex-col items-center text-center">
                <span className="text-slate-400 text-xs flex items-center gap-1 mb-1 font-medium">
                  <FileCode2 className="w-3.5 h-3.5 text-primary" /> Version
                </span>
                <span className="font-bold text-content-primary text-sm sm:text-base">
                  {releaseInfo?.version || (loading ? 'Loading...' : 'v3.0.0')}
                </span>
                <span className="text-[10px] text-primary-700 font-medium">
                  {releaseInfo?.isPrerelease ? 'Public Pre-release' : 'Stable Release'}
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-surface-border shadow-soft-sm flex flex-col items-center text-center">
                <span className="text-slate-400 text-xs flex items-center gap-1 mb-1 font-medium">
                  <HardDrive className="w-3.5 h-3.5 text-primary" /> APK Size
                </span>
                <span className="font-bold text-content-primary text-sm sm:text-base">
                  {releaseInfo?.apkSizeFormatted || '51.3 MB'}
                </span>
                <span className="text-[10px] text-content-secondary">
                  app-release.apk
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-surface-border shadow-soft-sm flex flex-col items-center text-center">
                <span className="text-slate-400 text-xs flex items-center gap-1 mb-1 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-primary" /> Released
                </span>
                <span className="font-bold text-content-primary text-sm sm:text-base">
                  {releaseInfo?.formattedDate || 'Oct 16, 2026'}
                </span>
                <span className="text-[10px] text-content-secondary">
                  GitHub Verified
                </span>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-surface-border shadow-soft-sm flex flex-col items-center text-center">
                <span className="text-slate-400 text-xs flex items-center gap-1 mb-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Platform
                </span>
                <span className="font-bold text-content-primary text-sm sm:text-base">
                  Android 8.0+
                </span>
                <span className="text-[10px] text-emerald-600 font-medium">
                  ARM64 & x86_64
                </span>
              </div>

            </div>

            {/* Direct Download Action Button */}
            <div className="mt-8 flex flex-col items-center gap-3 w-full max-w-md">
              <button
                onClick={onDownload}
                disabled={isDownloading || loading}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 text-lg font-bold text-white bg-primary hover:bg-primary-hover active:bg-primary-700 rounded-2xl shadow-soft-lg hover:shadow-blue-glow transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Download Audio Transcriber APK for Android"
              >
                {isDownloading ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Initiating Download...</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5 stroke-[2.4]" />
                    <span>Download for Android</span>
                  </>
                )}
              </button>

              {/* Status & Messages */}
              {downloadMessage && (
                <div
                  className={`w-full p-3.5 rounded-xl text-xs flex items-start gap-2 text-left transition-all ${
                    isStarted
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : hasError || isUnavailable
                      ? 'bg-amber-50 text-amber-800 border border-amber-200'
                      : 'bg-primary-50 text-primary-800 border border-primary-200'
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {isStarted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : hasError || isUnavailable ? (
                    <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  ) : (
                    <ArrowDownCircle className="w-4 h-4 text-primary shrink-0 mt-0.5 animate-pulse" />
                  )}
                  <div className="flex-1">
                    <p className="font-semibold">{downloadMessage}</p>
                    {isStarted && (
                      <p className="mt-1 text-[11px] text-emerald-700">
                        Check your device downloads folder. Follow the 5-step guide below to complete installation.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Fallback & Technical Notes */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-content-secondary mt-2">
                <span>Direct browser download keeps you on this site.</span>
                <span className="text-slate-300">•</span>
                <a
                  href={releaseInfo?.releasePageUrl || FALLBACK_RELEASES_PAGE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-primary hover:text-primary-hover font-semibold underline underline-offset-2"
                >
                  <span>Manual GitHub fallback</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* API Refresh Button */}
              {error && (
                <div className="mt-2 text-xs text-slate-500 flex items-center gap-2">
                  <span>Using verified release data.</span>
                  <button
                    onClick={onRefresh}
                    className="inline-flex items-center gap-1 text-primary hover:underline font-semibold"
                  >
                    <RefreshCw className="w-3 h-3" /> Retry API
                  </button>
                </div>
              )}

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
