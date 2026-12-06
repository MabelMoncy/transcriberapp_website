import React from 'react';
import { INSTALL_STEPS, InstallStep } from '../data/installSteps';
import { ShieldCheck, AlertTriangle, CheckCircle, Smartphone } from 'lucide-react';

export const InstallationGuide: React.FC = () => {
  return (
    <section id="installation" className="py-12 sm:py-16 lg:py-20 bg-surface-subtle border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-primary-200 text-primary-700 text-xs font-semibold mb-3 sm:mb-4 shadow-soft-sm">
            <Smartphone className="w-3.5 h-3.5" />
            <span>Setup Instructions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-content-primary">
            How to install the APK on Android.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
            Follow these five simple steps to install Audio Transcriber on older or modern Android smartphones.
          </p>
        </div>

        {/* 5-Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 max-w-6xl mx-auto">
          {INSTALL_STEPS.map((step: InstallStep) => {
            const Icon = step.icon;
            return (
              <div
                key={step.stepNumber}
                className="bg-white rounded-2xl p-6 border border-surface-border shadow-soft-sm hover:shadow-soft-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-8 h-8 rounded-xl bg-primary text-white font-bold text-sm flex items-center justify-center">
                      {step.stepNumber}
                    </span>
                    <div className="w-8 h-8 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-sm font-bold text-content-primary mb-2">
                    {step.title}
                  </h3>

                  <p className="text-xs text-content-secondary leading-relaxed mb-3">
                    {step.description}
                  </p>
                </div>

                {step.tip && (
                  <div className="pt-3 border-t border-slate-100">
                    <p className="text-[11px] font-medium text-primary">
                      {step.tip}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Responsible Security Advisory Box */}
        <div className="mt-12 max-w-4xl mx-auto p-6 sm:p-8 rounded-3xl bg-white border border-surface-border shadow-soft-sm">
          <div className="flex items-start gap-4">
            <div className="p-2.5 rounded-2xl bg-amber-50 text-amber-600 shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h4 className="text-sm sm:text-base font-bold text-content-primary">
                Understanding Android's Installation Warning
              </h4>
              <p className="text-xs sm:text-sm text-content-secondary leading-relaxed">
                When installing APK files directly outside the Google Play Store (sideloading), Android displays an alert such as "File might be harmful" or prompts you to allow unknown apps. This is a normal built-in protection designed to safeguard your phone against malicious software.
              </p>
              <div className="pt-2 flex flex-col sm:flex-row gap-4 text-xs font-medium text-slate-700">
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Open-source source code verified on GitHub</span>
                </div>
                <div className="flex items-center gap-1.5 text-slate-600">
                  <CheckCircle className="w-4 h-4 text-primary shrink-0" />
                  <span>Only enable installation permission for your trusted browser</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

