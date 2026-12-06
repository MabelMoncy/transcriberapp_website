import React, { useState } from 'react';
import { Volume2, Sparkles, Check, Mic } from 'lucide-react';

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
  const [erroredSrc, setErroredSrc] = useState<string | null>(null);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);

  const hasError = erroredSrc === imageSrc;
  const isLoaded = loadedSrc === imageSrc;

  return (
    <div className={`relative mx-auto w-full max-w-[240px] sm:max-w-[290px] md:max-w-[320px] ${className}`}>
      {/* Outer Phone Shell */}
      <div className="relative rounded-[38px] sm:rounded-[46px] p-2 sm:p-3 bg-slate-900 shadow-2xl ring-1 ring-slate-800 shadow-slate-900/25">
        {/* Subtle hardware side buttons */}
        <div className="absolute -left-1 top-20 sm:top-24 w-1 h-8 sm:h-9 bg-slate-700 rounded-l-sm" aria-hidden="true" />
        <div className="absolute -left-1 top-32 sm:top-36 w-1 h-8 sm:h-9 bg-slate-700 rounded-l-sm" aria-hidden="true" />
        <div className="absolute -right-1 top-24 sm:top-28 w-1 h-12 sm:h-14 bg-slate-700 rounded-r-sm" aria-hidden="true" />

        {/* Screen Bezel */}
        <div className="relative aspect-[592/1282] w-full overflow-hidden rounded-[30px] sm:rounded-[36px] bg-slate-950 flex flex-col">
          
          {/* Subtle Front Camera Island Hole-punch */}
          <div className="absolute top-2 sm:top-2.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-slate-900 ring-1 ring-slate-800 z-30 pointer-events-none" />

          {/* Screen Content Container */}
          <div className="relative w-full h-full overflow-hidden bg-slate-950">
            {!hasError ? (
              <>
                <img
                  src={imageSrc}
                  alt={altText}
                  loading={priority ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  onLoad={() => setLoadedSrc(imageSrc)}
                  onError={() => setErroredSrc(imageSrc)}
                  className={`w-full h-full object-cover select-none transition-opacity duration-200 ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {!isLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-900 animate-pulse">
                    <span className="text-xs text-slate-400 font-medium">Loading preview...</span>
                  </div>
                )}
              </>
            ) : (
              /* Fallback UI if image file fails or is missing */
              <div className="w-full h-full flex flex-col bg-slate-50 p-4">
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

                <div className="my-3 p-3 rounded-2xl bg-white border border-slate-200 shadow-soft-sm">
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                    <span className="font-medium text-slate-700">WhatsApp Audio</span>
                    <span>0:42 • OPUS</span>
                  </div>
                  <div className="flex items-center gap-2 py-1">
                    <div className="w-8 h-8 rounded-full bg-primary-soft flex items-center justify-center text-primary">
                      <Mic className="w-4 h-4" />
                    </div>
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

                <div className="flex-1 p-3.5 rounded-2xl bg-white border border-slate-200 shadow-soft-sm flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-primary mb-2">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Gemini Transcription</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed font-medium">
                      "Speech transcription processed successfully."
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" /> Transcribed
                    </span>
                    <span className="text-[10px] text-slate-400">Saved to SQLite</span>
                  </div>
                </div>

                <div className="mt-3 text-center">
                  <p className="text-[11px] font-semibold text-slate-600">{label}</p>
                </div>
              </div>
            )}

            {/* Bottom Android Gesture Bar */}
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/40 rounded-full z-20 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
};
