import React, { useEffect } from 'react';
import { X, ShieldCheck, KeyRound, CheckCircle2 } from 'lucide-react';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyModal: React.FC<PrivacyModalProps> = ({ isOpen, onClose }) => {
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
      aria-labelledby="privacy-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl p-6 sm:p-8 border border-surface-border shadow-soft-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 id="privacy-modal-title" className="text-xl font-bold text-content-primary">
                Privacy Policy & Transparency Architecture
              </h3>
              <p className="text-xs text-content-secondary">Audio Transcriber for Android</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-content-secondary hover:text-content-primary hover:bg-slate-100 rounded-xl transition-colors"
            aria-label="Close privacy modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="py-6 space-y-6 text-sm text-content-secondary leading-relaxed">
          
          <div className="p-4 rounded-2xl bg-primary-soft border border-primary-light">
            <h4 className="font-bold text-primary-800 text-sm mb-1 flex items-center gap-1.5">
              <KeyRound className="w-4 h-4" />
              Bring Your Own Key (BYOK) Principle
            </h4>
            <p className="text-xs text-primary-900 leading-normal">
              Audio Transcriber is designed without a centralized user tracking server. You provide your personal Google Gemini API key, giving you complete visibility and control over your API usage.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-content-primary text-base">1. Audio Processing</h4>
            <p>
              When you share a voice message from WhatsApp or record audio within the application, the audio data is sent directly to Google Gemini's API endpoints via encrypted HTTPS for speech recognition. Audio Transcriber does not route your voice notes through any intermediary proxy servers.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-content-primary text-base">2. Transcription History</h4>
            <p>
              Generated text transcripts are saved locally in an SQLite database on your Android device. You can review, search, copy, or purge your transcription history at any time directly in the app. Your history is not uploaded to our servers or stored in any remote cloud database.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-content-primary text-base">3. Google Gemini API Terms</h4>
            <p>
              Because transcription utilizes Google Gemini API services under your personal API key, Google’s API terms of service and privacy policies govern the processing of data transmitted to the Gemini API. Please review Google Cloud's data governance policies regarding API keys.
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-content-primary text-base">4. What We Do Not Do</h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>We do not run tracking cookies or third-party ad SDKs in the application.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>We do not sell, rent, or monetize your voice recordings or transcription notes.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <span>We do not claim end-to-end encryption for AI transcription, as audio is processed by Google's API.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors shadow-soft-sm"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
};
