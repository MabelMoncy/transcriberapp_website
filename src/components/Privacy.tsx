import React from 'react';
import { KeyRound, Database, CheckCircle, Info } from 'lucide-react';

export const Privacy: React.FC = () => {
  return (
    <section id="transparency" className="py-12 sm:py-16 lg:py-20 bg-surface-subtle border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-primary-700 text-xs font-semibold mb-3 sm:mb-4 shadow-soft-sm">
            <KeyRound className="w-3.5 h-3.5" />
            <span>Honest & Clear Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-content-primary">
            Transparency matters.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
            We believe you deserve accurate, unembellished clarity about how your voice notes are processed, where data is stored, and what credentials are used.
          </p>
        </div>

        {/* 2-Column Clarity Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8 max-w-5xl mx-auto">
          
          {/* Card 1: BYOK Architecture */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-surface-border shadow-soft-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-6">
                <KeyRound className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-content-primary mb-3">
                Bring Your Own Key (BYOK) Model
              </h3>

              <p className="text-sm text-content-secondary leading-relaxed mb-6">
                Audio Transcriber does not maintain a centralized backend server or intermediate proxy. Instead, you provide your own Google Gemini API key directly inside the Android app settings.
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5 text-xs text-content-secondary">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Audio files are transmitted to Google Gemini API endpoints solely for transcription processing.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-content-secondary">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Google API quotas, limits, or billing are governed directly by your Google Cloud / Google AI Studio account terms.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-content-secondary">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Free-tier availability depends on Google AI Studio policies at any given time.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <span className="text-xs font-semibold text-primary">
                Direct client-to-API communication • No proprietary middleman
              </span>
            </div>
          </div>

          {/* Card 2: Local SQLite Storage */}
          <div className="bg-white rounded-3xl p-5 sm:p-8 border border-surface-border shadow-soft-sm flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-primary-soft text-primary flex items-center justify-center mb-6">
                <Database className="w-6 h-6" />
              </div>

              <h3 className="text-xl font-bold text-content-primary mb-3">
                Local On-Device SQLite Storage
              </h3>

              <p className="text-sm text-content-secondary leading-relaxed mb-6">
                Once a transcription is generated, your historical transcripts are stored locally on your device in an embedded SQLite database.
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100">
                <div className="flex items-start gap-2.5 text-xs text-content-secondary">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Saved notes and transcript histories remain on your physical phone storage.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-content-secondary">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Past transcripts are instantly accessible offline without an internet connection.</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-content-secondary">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>You retain full control to clear history or delete saved records from the app at any time.</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100">
              <span className="text-xs font-semibold text-primary">
                Local SQLite database • No remote profile databases
              </span>
            </div>
          </div>

        </div>

        {/* What We Do and Do Not Claim Box */}
        <div className="mt-10 max-w-5xl mx-auto p-6 sm:p-8 rounded-3xl bg-white border border-surface-border shadow-soft-sm">
          <div className="flex items-center gap-2 mb-4 text-content-primary">
            <Info className="w-5 h-5 text-primary" />
            <h4 className="text-base font-bold">Our Commitment to Accuracy</h4>
          </div>
          <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
            We believe in honest technology. Audio Transcriber does <span className="font-semibold text-content-primary">not</span> claim end-to-end encryption for AI transcription, because audio data must be submitted over HTTPS to Google Gemini's API to perform AI speech recognition. We also do <span className="font-semibold text-content-primary">not</span> advertise unlimited free transcription; transcription availability is subject to your Gemini API key's tier and quotas.
          </p>
        </div>

      </div>
    </section>
  );
};
