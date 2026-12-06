import React, { useEffect } from 'react';
import { X, CheckCircle2, Download, AlertTriangle, Smartphone } from 'lucide-react';
import { GitHubAsset, ReleaseInfo } from '../types/release';

interface PostDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  releaseInfo: ReleaseInfo | null;
  downloadedAsset?: GitHubAsset | null;
  onRetryDownload: () => void;
}

export const PostDownloadModal: React.FC<PostDownloadModalProps> = ({
  isOpen,
  onClose,
  releaseInfo,
  downloadedAsset,
  onRetryDownload,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 border border-surface-border shadow-soft-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-content-secondary hover:text-content-primary hover:bg-slate-100 rounded-xl transition-colors"
          aria-label="Close download modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Icon */}
        <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        {/* Title */}
        <h3 id="download-modal-title" className="text-2xl font-bold text-content-primary">
          APK Download Initiated!
        </h3>

        <p className="mt-2 text-sm text-content-secondary leading-relaxed">
          <span className="font-semibold text-content-primary">
            {downloadedAsset?.name || releaseInfo?.apkAsset?.name || 'app-release.apk'}
          </span>{' '}
          is downloading directly in your browser.
        </p>

        {/* Quick Next Steps */}
        <div className="mt-6 p-4 rounded-2xl bg-surface-subtle border border-surface-border space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-content-primary flex items-center gap-1.5">
            <Smartphone className="w-3.5 h-3.5 text-primary" />
            Next Steps on Your Android Device:
          </p>
          <ol className="text-xs text-content-secondary space-y-2 list-decimal list-inside leading-relaxed">
            <li>Pull down your notifications and tap the downloaded APK.</li>
            <li>If prompted, tap <span className="font-semibold text-slate-800">"Settings"</span> and toggle <span className="font-semibold text-slate-800">"Allow from this source"</span>.</li>
            <li>Tap <span className="font-semibold text-slate-800">"Install"</span> to complete setup.</li>
            <li>Open Audio Transcriber and configure your Google Gemini API key.</li>
          </ol>
        </div>

        {/* Safety Note */}
        <div className="mt-4 flex items-start gap-2 text-xs text-amber-700 bg-amber-50 p-3 rounded-xl border border-amber-200">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            Android may show a standard "unknown app" prompt. This is expected for direct APK installs outside Google Play.
          </span>
        </div>

        {/* Actions */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={onRetryDownload}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs text-primary hover:text-primary-hover font-semibold underline underline-offset-2 py-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Didn't start? Click to retry</span>
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-soft-sm"
          >
            Got It
          </button>
        </div>

      </div>
    </div>
  );
};
