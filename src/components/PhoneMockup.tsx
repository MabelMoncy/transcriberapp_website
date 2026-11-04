import React, { useState } from 'react';
import { Sparkles, Check, Mic, Volume2 } from 'lucide-react';

interface PhoneMockupProps {
  imageSrc: string;
  altText: string;
  label?: string;
  badge?: string;
  accentColor?: string;
  className?: string;
  priority?: boolean;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  imageSrc,
  altText,
  label = 'App Screen',
  badge,
  accentColor = '#2563EB',
  className = '',
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className={`relative mx-auto max-w-[280px] sm:max-w-[320px] md:max-w-[340px] ${className}`}>
      {/* Outer Phone Shell */}
      <div className="relative rounded-[44px] p-3 sm:p-3.5 bg-slate-900 shadow-2xl ring-1 ring-slate-800/80 shadow-slate-900/20">
        {/* Subtle hardware side buttons */}
        <div className="absolute -left-1 top-24 w-1 h-10 bg-slate-700 rounded-l-sm" aria-hidden="true" />
        <div className="absolute -left-1 top-38 w-1 h-10 bg-slate-700 rounded-l-sm" aria-hidden="true" />
        <div className="absolute -right-1 top-28 w-1 h-14 bg-slate-700 rounded-r-sm" aria-hidden="true" />

        {/* Screen Bezel */}
        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[34px] bg-slate-50 border border-slate-200/50 flex flex-col">
          
          {/* Top Status Bar & Camera Island */}
          <div className="relative z-20 flex h-8 w-full items-center justify-between px-6 bg-white/90 backdrop-blur-sm border-b border-slate-100">
            <span className="text-[11px] font-semibold text-slate-800">9:41</span>
            
            {/* Camera cutout */}
            <div className="h-3.5 w-16 rounded-full bg-slate-900 mx-auto" />
            
            {/* Status icons mock */}
            <div className="flex items-center gap-1.5 text-slate-700">
              <span className="text-[10px] font-medium">5G</span>
              <div className="w-4 h-2 rounded-[2px] border border-slate-700 flex items-center p-[1px]">
                <div className="w-full h-full bg-slate-700 rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Screen Content Container */}
          <div className="relative flex-1 w-full h-full overflow-hidden bg-white">
            {!hasError ? (
              <>
                <img
                  src={imageSrc}
                  alt={altText}
                  loading={priority ? 'eager' : 'lazy'}
                  onLoad={() => setIsLoaded(true)}
                  onError={() => setHasError(true)}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {!isLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-100 animate-pulse">
                    <span className="text-xs text-slate-400 font-medium">Loading preview...</span>
                  </div>
                )}
              </>
            ) : (
              /* Fallback UI if image file fails or is missing */
              <div className="w-full h-full flex flex-col bg-slate-50 p-4">
                {/* App Bar */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white">
                      <Volume2 className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 leading-tight">Audio Transcriber</p>
                      <p className="text-[10px] text-slate-500">v3.0.0 Ready</p>
                    </div>
                  </div>
                  {badge && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-primary-soft text-primary-700 border border-primary-light">
                      {badge}
                    </span>
                  )}
                </div>

                {/* Simulated Audio Card */}
                <div className="my-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-soft-sm">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-medium text-slate-700">WhatsApp Audio</span>
                    <span>0:42 • OPUS</span>
                  </div>
                  <div className="flex items-center gap-2 py-1">
                    <div className="w-8 h-8 rounded-full bg-primary-soft flex items-center justify-center text-primary">
                      <Mic className="w-4 h-4" />
                    </div>
                    {/* Soundwave bars */}
                    <div className="flex-1 flex items-center gap-1 h-6">
                      {[40, 70, 30, 90, 60, 100, 45, 80, 50, 65, 35, 90, 55, 30].map((h, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-primary-200 rounded-full"
                          style={{ height: `${h}%`, backgroundColor: i < 8 ? accentColor : undefined }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simulated Transcription Card */}
                <div className="flex-1 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-soft-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Gemini Transcription</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      "{label === 'Malayalam Transcription' 
                        ? 'നമസ്കാരം, ഞാൻ ഇപ്പോൾ വീട്ടിലെത്തി. നാളത്തെ മീറ്റിംഗ് സമയം മാറ്റിവെച്ചിട്ടുണ്ട്.' 
                        : label === 'Hindi Transcription' 
                        ? 'नमस्ते, मैं घर पहुँच गया हूँ। कृपया मुझे कल की मीटिंग का विवरण भेजें।'
                        : 'Hello, I have received the voice note. Everything is clear and ready for review.'}"
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Transcribed
                    </span>
                    <span className="text-[10px] text-slate-400">Saved to SQLite</span>
                  </div>
                </div>

                {/* Bottom Screen Label */}
                <div className="mt-3 text-center">
                  <p className="text-[11px] font-semibold text-slate-600">{label}</p>
                  <p className="text-[9px] text-slate-400">Placeholder Screen</p>
                </div>
              </div>
            )}

            {/* Bottom Android Pill Bar */}
            <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-900/60 rounded-full z-20 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};

