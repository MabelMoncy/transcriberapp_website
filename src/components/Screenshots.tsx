import React, { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import { SCREENSHOTS, ScreenshotItem } from '../data/screenshots';
import { PhoneMockup } from './PhoneMockup';
import { 
  ChevronLeft, 
  ChevronRight, 
  Smartphone, 
  Play, 
  Pause, 
  ArrowRight, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 64 : -64,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 64 : -64,
    opacity: 0,
    scale: 0.96,
  }),
};

const detailsVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 12 : -12,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    y: direction < 0 ? 12 : -12,
    opacity: 0,
  }),
};

export const Screenshots: React.FC = () => {
  const [[selectedIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const current = SCREENSHOTS[selectedIndex];
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Preload all 8 screenshot images so sliding transitions never flicker
  useEffect(() => {
    SCREENSHOTS.forEach((item) => {
      const img = new Image();
      img.src = item.imageSrc;
    });
  }, []);

  const goToIndex = useCallback((nextIndex: number) => {
    setSlide(([prevIndex]) => {
      const dir = nextIndex >= prevIndex ? 1 : -1;
      return [nextIndex, dir];
    });
  }, []);

  const handleNext = useCallback(() => {
    setSlide(([prev]) => [prev === SCREENSHOTS.length - 1 ? 0 : prev + 1, 1]);
  }, []);

  const handlePrev = useCallback(() => {
    setSlide(([prev]) => [prev === 0 ? SCREENSHOTS.length - 1 : prev - 1, -1]);
  }, []);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      handleNext();
      setIsPlaying(false);
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      handlePrev();
      setIsPlaying(false);
    }
  };

  // Auto-play timer
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 4500);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <section id="screenshots" className="py-12 sm:py-16 lg:py-20 bg-surface-subtle border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-primary-700 text-xs font-semibold mb-3 sm:mb-4 shadow-soft-sm">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Interactive Mobile Journey</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-content-primary">
            Step-by-step app experience.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
            Follow the complete user journey from launch and voice note processing to local archive management across all 8 verified screens.
          </p>
        </div>

        {/* Step Flow Navigation (1 to 8) - Scrollable row on mobile, 8-col grid on desktop */}
        <div className="max-w-5xl mx-auto mb-6 sm:mb-8">
          <div className="overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
            <div className="flex gap-1.5 sm:gap-2 min-w-max sm:min-w-0 sm:grid sm:grid-cols-8">
              {SCREENSHOTS.map((item: ScreenshotItem, idx: number) => {
                const isActive = selectedIndex === idx;
                const isPast = selectedIndex > idx;

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      goToIndex(idx);
                      setIsPlaying(false);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-3 sm:px-2 rounded-xl text-center text-xs font-semibold transition-all duration-200 border whitespace-nowrap shrink-0 sm:shrink ${
                      isActive
                        ? 'bg-primary text-white border-primary shadow-soft-sm ring-2 ring-primary/20 scale-[1.02]'
                        : isPast
                        ? 'bg-primary-soft/80 text-primary-800 border-primary-light hover:bg-primary-soft'
                        : 'bg-white text-content-secondary border-surface-border hover:border-slate-300 hover:text-content-primary'
                    }`}
                    aria-selected={isActive}
                    role="tab"
                    title={item.title}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                        isActive
                          ? 'bg-white text-primary'
                          : isPast
                          ? 'bg-primary text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {item.stepNumber}
                    </span>
                    <span className="text-xs">
                      {item.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visual Step Progress Line */}
          <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden mt-3">
            <div
              className="bg-primary h-full transition-all duration-300 ease-out"
              style={{ width: `${((selectedIndex + 1) / SCREENSHOTS.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Main Sliding Showcase Card */}
        <div className="bg-white rounded-3xl p-4 sm:p-8 lg:p-10 border border-surface-border shadow-soft-md max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            
            {/* Left Column: Phone Mockup with Smooth Sliding View & Swipe */}
            <div className="lg:col-span-6 flex flex-col items-center justify-center relative">
              
              {/* Floating Stage Indicator */}
              <div className="absolute top-2 left-2 sm:top-4 sm:left-6 z-20 flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm border border-surface-border shadow-soft-md text-[11px] sm:text-xs font-bold text-content-primary">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span>Screen {selectedIndex + 1} of 8</span>
              </div>

              {/* The Phone Container with Framer Motion Slide + Touch Swipe */}
              <div className="relative w-full flex justify-center py-3 sm:py-4 overflow-hidden touch-pan-y">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.24 },
                      scale: { duration: 0.32, ease: [0.22, 1, 0.36, 1] },
                    }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.2}
                    onDragEnd={handleDragEnd}
                    className="w-full flex justify-center cursor-grab active:cursor-grabbing"
                  >
                    <PhoneMockup
                      imageSrc={current.imageSrc}
                      altText={current.title}
                      label={current.placeholderLabel}
                      badge={current.badge}
                      accentColor={current.accentColor}
                      priority={true}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Carousel Controls directly below phone */}
              <div className="flex items-center gap-4 mt-2">
                <button
                  onClick={() => {
                    handlePrev();
                    setIsPlaying(false);
                  }}
                  className="p-2.5 rounded-xl border border-surface-border bg-white text-content-secondary hover:text-content-primary hover:bg-slate-50 shadow-soft-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Previous screen"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Play / Pause Auto-slide Button */}
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all border ${
                    isPlaying
                      ? 'bg-primary-soft text-primary border-primary-light'
                      : 'bg-white text-content-secondary border-surface-border hover:bg-slate-50'
                  }`}
                  aria-label={isPlaying ? 'Pause auto-slide' : 'Play auto-slide'}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Auto-playing</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>Auto-play</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => {
                    handleNext();
                    setIsPlaying(false);
                  }}
                  className="p-2.5 rounded-xl border border-surface-border bg-white text-content-secondary hover:text-content-primary hover:bg-slate-50 shadow-soft-sm transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  aria-label="Next screen"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

            {/* Right Column: Screen Details & Interactive Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-5 sm:space-y-6">
              
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={detailsVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3 sm:space-y-4"
                >
                  {/* Step Pill */}
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider px-2.5 sm:px-3 py-1 rounded-lg bg-primary-soft text-primary-700 border border-primary-light">
                      {current.badge}
                    </span>
                    <span className="text-xs text-content-secondary font-medium">
                      Step {selectedIndex + 1} of 8
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-content-primary tracking-tight">
                    {current.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-sm sm:text-base font-semibold text-primary flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>{current.subtitle}</span>
                  </p>

                  {/* Description */}
                  <p className="text-xs sm:text-sm lg:text-base text-content-secondary leading-relaxed">
                    {current.description}
                  </p>

                  {/* Tags */}
                  {current.tags && (
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1 sm:pt-2">
                      {current.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[11px] sm:text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200"
                        >
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Step Navigation Actions */}
              <div className="pt-4 sm:pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => {
                    handleNext();
                    setIsPlaying(false);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs sm:text-sm font-semibold shadow-soft-sm hover:shadow-blue-glow transition-all"
                >
                  <span>
                    {selectedIndex === SCREENSHOTS.length - 1
                      ? 'Restart Tour (Screen 1)'
                      : `Next: ${SCREENSHOTS[(selectedIndex + 1) % SCREENSHOTS.length].title}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Dots indicator */}
                <div className="flex items-center gap-1.5">
                  {SCREENSHOTS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        goToIndex(i);
                        setIsPlaying(false);
                      }}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        selectedIndex === i ? 'w-7 bg-primary' : 'w-2 bg-slate-200 hover:bg-slate-300'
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
