import React from 'react';
import { Download, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { PhoneMockup } from './PhoneMockup';
import { ReleaseInfo } from '../types/release';

interface HeroProps {
  onDownloadClick: () => void;
  onExploreFeatures: () => void;
  releaseInfo: ReleaseInfo | null;
  isDownloading: boolean;
}

export const Hero: React.FC<HeroProps> = ({
  onDownloadClick,
  onExploreFeatures,
  releaseInfo,
  isDownloading,
}) => {
  return (
    <section className="relative overflow-hidden pt-6 pb-12 sm:pt-10 sm:pb-16 md:pt-14 md:pb-24 bg-gradient-to-b from-white via-primary-50/30 to-white">
      {/* Background Decorative Circles */}
      <div
        className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-primary-100/40 rounded-full blur-3xl -z-10 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Mission & Core Value */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            
            {/* Mission & Release Pill */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-primary-soft border border-primary-light text-primary-700 text-[11px] sm:text-xs font-semibold mb-4 sm:mb-6 shadow-soft-sm">
              <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
              <span>Accessibility-First Android App</span>
              <span className="text-slate-300">|</span>
              <span className="text-primary-800">
                {releaseInfo?.version || 'v3.0.2'}
                {releaseInfo?.isPrerelease ? ' (Pre-release)' : ''}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-[1.85rem] sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-content-primary leading-[1.15] sm:leading-[1.12]">
              Every voice deserves to be <span className="text-primary">understood.</span>
            </h1>

            {/* Supporting Text */}
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg lg:text-xl text-content-secondary max-w-2xl leading-relaxed">
              Turn WhatsApp voice messages into readable text and understand conversations in your language. 
              Designed with empathy to eliminate hearing and regional communication barriers.
            </p>

            {/* CTAs */}
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 w-full sm:w-auto">
              <button
                onClick={onDownloadClick}
                disabled={isDownloading}
                className="inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white bg-primary hover:bg-primary-hover active:bg-primary-700 rounded-2xl shadow-soft-md hover:shadow-blue-glow transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-80"
              >
                <Download className={`w-4 h-4 sm:w-5 sm:h-5 ${isDownloading ? 'animate-bounce' : ''}`} />
                <span>{isDownloading ? 'Preparing Download...' : 'Download for Android'}</span>
              </button>

              <button
                onClick={onExploreFeatures}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-primary bg-white hover:bg-primary-soft/80 border border-primary-light hover:border-primary-200 rounded-2xl shadow-soft-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Explore Features</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Release specs row */}
            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 text-[11px] sm:text-xs text-content-secondary">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Direct APK Download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Older & Modern Android Smartphones</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>100% Free & Open Source</span>
              </div>
            </div>

            {/* Quick Highlights Badge */}
            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-200/80 w-full grid grid-cols-3 gap-2 sm:gap-4 text-center lg:text-left">
              <div>
                <p className="text-base sm:text-xl lg:text-2xl font-bold text-content-primary">WhatsApp</p>
                <p className="text-[11px] sm:text-xs text-content-secondary mt-0.5">Native OPUS Voice Notes</p>
              </div>
              <div>
                <p className="text-base sm:text-xl lg:text-2xl font-bold text-content-primary">Regional</p>
                <p className="text-[11px] sm:text-xs text-content-secondary mt-0.5">Malayalam, Hindi & More</p>
              </div>
              <div>
                <p className="text-base sm:text-xl lg:text-2xl font-bold text-content-primary">Gemini AI</p>
                <p className="text-[11px] sm:text-xs text-content-secondary mt-0.5">State-of-the-Art Precision</p>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Smartphone Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            {/* Subtle glow backdrop behind phone */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-primary-100/30 to-transparent rounded-full filter blur-2xl transform scale-95" />
            
            <div className="relative">
              {/* Floating feature pills for visual context */}
              <div className="hidden sm:flex absolute -left-12 top-20 z-20 items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-2xl shadow-soft-lg border border-surface-border text-xs font-semibold text-content-primary animate-bounce duration-1000">
                <span className="p-1 rounded-lg bg-emerald-50 text-emerald-600">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </span>
                <span>WhatsApp Audio Shared</span>
              </div>

              <div className="hidden sm:flex absolute -right-8 bottom-28 z-20 items-center gap-2 bg-white/95 backdrop-blur-sm px-3.5 py-2 rounded-2xl shadow-soft-lg border border-surface-border text-xs font-semibold text-content-primary">
                <span className="p-1 rounded-lg bg-primary-soft text-primary">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span>Gemini Multilingual AI</span>
              </div>

              <PhoneMockup
                imageSrc="/images/home_screen.jpeg"
                altText="Audio Transcriber App Home Screen"
                label="Home Screen"
                badge="Main Interface"
                priority={true}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

