import React, { useState } from 'react';
import { FEATURES, Feature } from '../data/features';
import { Check, Sparkles } from 'lucide-react';

export const Features: React.FC = () => {
  const [activeFeature, setActiveFeature] = useState<string>(FEATURES[0].id);

  return (
    <section id="features" className="py-12 sm:py-16 lg:py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft border border-primary-light text-primary-700 text-xs font-semibold mb-3 sm:mb-4 shadow-soft-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Verified Core Capabilities</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-content-primary">
            Built for everyday clarity and effortless communication.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
            Every feature in Audio Transcriber has been purposefully engineered to solve real audio accessibility challenges without bloat.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {FEATURES.map((feature: Feature) => {
            const IconComponent = feature.icon;
            const isSelected = activeFeature === feature.id;

            return (
              <div
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className={`group relative flex flex-col justify-between p-5 sm:p-6 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-primary-soft/40 border-primary shadow-soft-md ring-1 ring-primary/20'
                    : 'bg-white border-surface-border hover:border-primary-300 hover:shadow-soft-md'
                }`}
              >
                <div>
                  {/* Top Row: Icon & Tag */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-primary text-white shadow-soft-sm'
                          : 'bg-primary-soft text-primary group-hover:bg-primary group-hover:text-white'
                      }`}
                    >
                      <IconComponent className="w-6 h-6 stroke-[2]" />
                    </div>
                    {feature.tag && (
                      <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                        {feature.tag}
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-content-primary mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-content-secondary leading-relaxed mb-4">
                    {feature.description}
                  </p>
                </div>

                {/* Sub-bullets */}
                <div className="pt-4 border-t border-slate-100 space-y-2">
                  {feature.details.map((detail, index) => (
                    <div key={index} className="flex items-start gap-2 text-xs text-slate-600">
                      <Check className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Clarification Callout */}
        <div className="mt-12 max-w-3xl mx-auto p-4 rounded-2xl bg-surface-subtle border border-surface-border text-center">
          <p className="text-xs sm:text-sm text-content-secondary">
            <span className="font-semibold text-content-primary">Theme Note:</span> Audio Transcriber Android app supports both dark and light UI themes for your personal visual comfort, while this official website remains in a clean light theme.
          </p>
        </div>

      </div>
    </section>
  );
};

