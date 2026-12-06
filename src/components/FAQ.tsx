import React, { useState } from 'react';
import { FAQS, FAQItem } from '../data/faq';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-12 sm:py-16 lg:py-20 bg-white border-t border-surface-border relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-soft border border-primary-light text-primary-700 text-xs font-semibold mb-3 sm:mb-4 shadow-soft-sm">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-content-primary">
            Everything you need to know.
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base lg:text-lg text-content-secondary leading-relaxed">
            Find clear, accurate answers about Audio Transcriber, Google Gemini API keys, regional languages, and installation.
          </p>
        </div>

        {/* Accessible Accordion List */}
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4">
          {FAQS.map((faq: FAQItem) => {
            const isOpen = openId === faq.id;

            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-primary-soft/30 border-primary shadow-soft-sm'
                    : 'bg-white border-surface-border hover:border-slate-300'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFAQ(faq.id)}
                    className="w-full px-4 py-4 sm:px-6 sm:py-5 flex items-center justify-between text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${faq.id}`}
                    id={`faq-question-${faq.id}`}
                  >
                    <span className="text-sm sm:text-base lg:text-lg font-bold text-content-primary pr-3 sm:pr-4">
                      {faq.question}
                    </span>
                    <span
                      className={`p-1.5 rounded-xl transition-all duration-200 shrink-0 ${
                        isOpen ? 'bg-primary text-white rotate-180' : 'bg-slate-100 text-slate-500'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-answer-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-question-${faq.id}`}
                  className={`px-4 pb-4 sm:px-6 sm:pb-6 text-xs sm:text-sm lg:text-base text-content-secondary leading-relaxed ${
                    isOpen ? 'block' : 'hidden'
                  }`}
                >
                  <p>{faq.answer}</p>
                  {faq.category && (
                    <div className="mt-3">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-primary px-2 py-0.5 rounded bg-white border border-primary-light">
                        {faq.category}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

