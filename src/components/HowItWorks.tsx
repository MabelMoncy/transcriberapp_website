import React from 'react';
import { Cpu, MessageSquare, Sparkles, Copy } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      title: 'Share from WhatsApp',
      shortDesc: 'Select any voice note and share to Audio Transcriber',
      fullDesc: 'In your WhatsApp chat, long-press or tap "Share" on any audio message or OPUS voice note, and select Audio Transcriber from Android’s share list. You can also import existing audio files directly inside the app.',
      icon: MessageSquare,
      badge: 'Step 1: Input',
    },
    {
      number: '02',
      title: 'Gemini AI Processes Audio',
      shortDesc: 'Extracts speech and transcribes with regional precision',
      fullDesc: 'Audio Transcriber reads the audio stream and calls Google Gemini models using your configured API key. The speech is accurately transcribed with colloquial context, punctuation, and native script.',
      icon: Sparkles,
      badge: 'Step 2: Processing',
    },
    {
      number: '03',
      title: 'Read, Copy, or Share',
      shortDesc: 'Instantly read text, copy to clipboard, or re-share',
      fullDesc: 'Your transcription appears immediately in clear, readable typography. Copy it to your clipboard with one tap, share it back to WhatsApp, or revisit it later from your local SQLite history.',
      icon: Copy,
      badge: 'Step 3: Outcome',
    },
  ];

  return (
    <section id="how-it-works" className="py-12 sm:py-16 lg:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft border border-primary-light text-primary-700 text-xs font-semibold mb-3 sm:mb-4 shadow-soft-sm">
            <Cpu className="w-3.5 h-3.5" />
            <span>Simple 3-Step Workflow</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-content-primary">
            How Audio Transcriber works.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
            From an incoming voice note to readable text in seconds. No complicated workflows or third-party web portals required.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 relative">
          
          {/* Connecting line on desktop */}
          <div
            className="hidden md:block absolute top-28 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200 -z-0"
            aria-hidden="true"
          />

          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative z-10 flex flex-col bg-surface-subtle hover:bg-white rounded-3xl p-5 sm:p-7 lg:p-8 border border-surface-border hover:border-primary-300 shadow-soft-sm hover:shadow-soft-lg transition-all duration-300"
              >
                {/* Step Number & Icon Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-white border border-primary-100 shadow-soft-sm flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
                    <Icon className="w-7 h-7 stroke-[2]" />
                  </div>
                  <span className="text-3xl font-extrabold text-primary-200">
                    {step.number}
                  </span>
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                  {step.badge}
                </span>

                <h3 className="text-xl font-bold text-content-primary mb-3">
                  {step.title}
                </h3>

                <p className="text-sm font-semibold text-content-primary/80 mb-2">
                  {step.shortDesc}
                </p>

                <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                  {step.fullDesc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
