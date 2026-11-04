import React, { useState } from 'react';
import { SCREENSHOTS, ScreenshotItem } from '../data/screenshots';
import { PhoneMockup } from './PhoneMockup';
import { ChevronLeft, ChevronRight, Smartphone, Info } from 'lucide-react';

export const Screenshots: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const current = SCREENSHOTS[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? SCREENSHOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === SCREENSHOTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="screenshots" className="py-20 bg-surface-subtle border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-primary-700 text-xs font-semibold mb-4 shadow-soft-sm">
            <Smartphone className="w-3.5 h-3.5" />
            <span>App Interface Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-content-primary">
            Designed for effortless reading and clarity.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-content-secondary leading-relaxed">
            Explore the key screens of the Android app. Interactive controls let you preview how WhatsApp audio is received, transcribed, and archived.
          </p>
        </div>

        {/* Tab Selector Buttons */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {SCREENSHOTS.map((item: ScreenshotItem, index: number) => {
            const isSelected = selectedIndex === index;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedIndex(index)}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-soft-sm'
                    : 'bg-white text-content-secondary border-surface-border hover:border-primary-300 hover:text-content-primary'
                }`}
                aria-selected={isSelected}
                role="tab"
              >
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Main Showcase Stage */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-surface-border shadow-soft-md max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left: Phone Mockup Frame */}
            <div className="lg:col-span-6 flex justify-center relative">
              <div className="relative">
                <PhoneMockup
                  imageSrc={current.imageSrc}
                  altText={current.title}
                  label={current.placeholderLabel}
                  badge={current.badge}
                  accentColor={current.accentColor}
                />
              </div>
            </div>

            {/* Right: Screen Details & Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-primary-soft text-primary-700 border border-primary-light">
                    {current.badge}
                  </span>
                  <span className="text-xs text-content-secondary">
                    Screen {selectedIndex + 1} of {SCREENSHOTS.length}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-content-primary">
                  {current.title}
                </h3>

                <p className="text-base font-semibold text-primary">
                  {current.subtitle}
                </p>

                <p className="text-sm sm:text-base text-content-secondary leading-relaxed">
                  {current.description}
                </p>

                {/* Developer / Asset replacement notice */}
                <div className="p-4 rounded-xl bg-surface-subtle border border-slate-200 text-xs text-content-secondary space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-content-primary">
                    <Info className="w-3.5 h-3.5 text-primary" />
                    <span>Asset Placeholder Location</span>
                  </div>
                  <p className="font-mono text-slate-600 bg-white px-2 py-1 rounded border border-slate-200 inline-block">
                    {current.imageSrc}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    Replace this image file anytime to automatically update this preview.
                  </p>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrev}
                    className="p-2.5 rounded-xl border border-surface-border text-content-secondary hover:text-content-primary hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="p-2.5 rounded-xl border border-surface-border text-content-secondary hover:text-content-primary hover:bg-slate-50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Direct selector indicators */}
                <div className="flex items-center gap-1.5">
                  {SCREENSHOTS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedIndex(i)}
                      className={`h-2 rounded-full transition-all duration-200 ${
                        selectedIndex === i ? 'w-6 bg-primary' : 'w-2 bg-slate-200 hover:bg-slate-300'
                      }`}
                      aria-label={`Jump to screen ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
