import React, { useEffect } from 'react';
import { X, Download, ExternalLink } from 'lucide-react';
import { GitHubAsset, ReleaseInfo } from '../types/release';
import { FALLBACK_RELEASES_PAGE } from '../services/github';
import { ApkSelectorList } from './ApkSelectorList';

interface ApkPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  releaseInfo: ReleaseInfo | null;
  loading: boolean;
  isDownloading: boolean;
  onSelectAndDownload: (asset: GitHubAsset) => void;
}

export const ApkPickerModal: React.FC<ApkPickerModalProps> = ({
  isOpen,
  onClose,
  releaseInfo,
  loading,
  isDownloading,
  onSelectAndDownload,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="apk-picker-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 border border-surface-border shadow-soft-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-content-secondary hover:text-content-primary hover:bg-slate-100 rounded-xl transition-colors"
          aria-label="Close download selector"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5 pr-8">
          <div className="w-11 h-11 rounded-2xl bg-primary-soft text-primary flex items-center justify-center shrink-0">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 id="apk-picker-title" className="text-xl font-bold text-content-primary">
                Download Audio Transcriber
              </h3>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-primary-soft text-primary border border-primary-light">
                {releaseInfo?.version || 'Latest'}
              </span>
            </div>
            <p className="text-xs text-content-secondary mt-0.5">
              Select the APK matching your Android smartphone.
            </p>
          </div>
        </div>

        {/* APK Options */}
        <ApkSelectorList
          releaseInfo={releaseInfo}
          loading={loading}
          isDownloading={isDownloading}
          onSelectAndDownload={(asset) => {
            onClose();
            onSelectAndDownload(asset);
          }}
          compact
        />

        {/* Footer link */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-content-secondary">
          <span>Direct download from GitHub Releases</span>
          <a
            href={releaseInfo?.releasePageUrl || FALLBACK_RELEASES_PAGE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:text-primary-hover font-semibold"
          >
            <span>View all release assets</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

