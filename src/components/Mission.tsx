import React from 'react';
import { Heart, VolumeX, MessageSquareText, ShieldCheck, Sparkles, Check } from 'lucide-react';

export const Mission: React.FC = () => {
  return (
    <section id="mission" className="py-20 bg-surface-soft border-y border-primary-100/60 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-primary-700 text-xs font-semibold mb-4 shadow-soft-sm">
            <Heart className="w-3.5 h-3.5 text-primary fill-primary/20" />
            <span>Our Accessibility Mission</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-content-primary">
            Bridging the gap between spoken voice and readable text.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-content-secondary leading-relaxed">
            Voice messaging has become the preferred way millions communicate every day. But for people who cannot hear or struggle with audio clarity, every voice note is an invisible wall.
          </p>
        </div>

        {/* Editorial Story Card */}
        <div className="mt-12 max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-surface-border shadow-soft-md">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            <div className="md:col-span-8 space-y-4 text-content-secondary leading-relaxed">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Sparkles className="w-4 h-4" />
                <span>The Origin Story</span>
              </div>
              
              <blockquote className="text-lg sm:text-xl font-semibold text-content-primary border-l-4 border-primary pl-4 py-1 italic">
                “This project began with a simple goal: helping my father, who is hearing impaired, understand voice messages more easily.”
              </blockquote>

              <p className="text-sm sm:text-base">
                When family and friends sent WhatsApp voice messages, he couldn’t listen to them comfortably. Standard built-in tools either lacked regional language support or failed on casual conversational accents.
              </p>

              <p className="text-sm sm:text-base">
                Audio Transcriber was created to address this fundamental communication barrier. By pairing WhatsApp’s native OPUS audio files with state-of-the-art Google Gemini models, it turns audio into clear, readable text in regional scripts like Malayalam and Hindi.
              </p>
            </div>

            {/* Right Side Stats / Principles */}
            <div className="md:col-span-4 bg-surface-subtle p-6 rounded-2xl border border-slate-200/80 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-content-primary">
                Guiding Principles
              </h3>

              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-primary-soft text-primary mt-0.5 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-content-primary">Dignity First</h4>
                    <p className="text-xs text-content-secondary">Enabling self-reliance without depending on others to listen.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-primary-soft text-primary mt-0.5 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-content-primary">Regional Equity</h4>
                    <p className="text-xs text-content-secondary">First-class support for languages often ignored by mainstream tools.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="p-1 rounded-md bg-primary-soft text-primary mt-0.5 shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-content-primary">Open & Honest</h4>
                    <p className="text-xs text-content-secondary">Transparent Bring Your Own Key architecture with local history.</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3 Pillars of Accessibility */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-soft-sm">
            <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-4">
              <VolumeX className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-content-primary mb-2">Hearing Impairment</h3>
            <p className="text-sm text-content-secondary leading-relaxed">
              Replaces the frustration of inaudible or muffled voice notes with legible, formatted text you can read at your own pace.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-soft-sm">
            <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-4">
              <MessageSquareText className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-content-primary mb-2">Quiet Environments</h3>
            <p className="text-sm text-content-secondary leading-relaxed">
              Perfect for meetings, libraries, and public transport when you cannot play loud voice messages out loud.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-surface-border shadow-soft-sm">
            <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-content-primary mb-2">Local SQLite Privacy</h3>
            <p className="text-sm text-content-secondary leading-relaxed">
              Your transcription notes are stored inside a local SQLite database on your device rather than a shared cloud server.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};

