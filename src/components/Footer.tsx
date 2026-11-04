import React from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { Github, Heart, ExternalLink, ArrowUp } from 'lucide-react';
import { GITHUB_REPO_URL, FALLBACK_RELEASES_PAGE } from '../services/github';

interface FooterProps {
  onOpenPrivacyModal: () => void;
  onDownloadClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenPrivacyModal,
  onDownloadClick,
}) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-subtle border-t border-surface-border text-content-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Logo size="md" />
            
            <p className="text-sm text-content-secondary max-w-sm leading-relaxed">
              Every voice deserves to be understood. Audio Transcriber makes WhatsApp voice messages accessible by converting audio notes into readable text in your language.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={GITHUB_REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-surface-border text-content-primary hover:text-primary hover:border-primary-300 text-xs font-semibold shadow-soft-sm transition-colors"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Repository</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>

              <a
                href={FALLBACK_RELEASES_PAGE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white border border-surface-border text-content-primary hover:text-primary hover:border-primary-300 text-xs font-semibold shadow-soft-sm transition-colors"
                aria-label="GitHub Releases"
              >
                <span>Releases</span>
                <ExternalLink className="w-3 h-3 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-content-primary">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-content-secondary">
              <li>
                <a href="/#features" className="hover:text-primary transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/#screenshots" className="hover:text-primary transition-colors">
                  App Screenshots
                </a>
              </li>
              <li>
                <a href="/#how-it-works" className="hover:text-primary transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/#transparency" className="hover:text-primary transition-colors">
                  Transparency
                </a>
              </li>
              <li>
                <a href="/#faq" className="hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <Link to="/changelog" className="hover:text-primary transition-colors">
                  Changelog & Updates
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Download & Resources */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-content-primary">
              Download & Community
            </h4>
            <p className="text-xs text-content-secondary leading-relaxed">
              Audio Transcriber is an open-source accessibility project for Android. Built to break language and hearing barriers.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={onDownloadClick}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-soft-sm transition-all"
              >
                <span>Download APK for Android</span>
              </button>
              <button
                onClick={onOpenPrivacyModal}
                className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-white border border-surface-border hover:border-primary-300 text-content-secondary hover:text-content-primary text-xs font-semibold transition-all"
              >
                <span>View Privacy Architecture</span>
              </button>

              <div className="pt-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Share on Social Media:
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href="https://api.whatsapp.com/send?text=Understand%20WhatsApp%20voice%20messages%20in%20your%20language!%20Check%20out%20Audio%20Transcriber:%20https://audiotranscriberapp.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 text-xs font-semibold transition-colors"
                  >
                    WhatsApp
                  </a>
                  <a
                    href="https://t.me/share/url?url=https://audiotranscriberapp.vercel.app/&text=Understand%20WhatsApp%20voice%20messages%20in%20your%20language!%20Check%20out%20Audio%20Transcriber"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 text-xs font-semibold transition-colors"
                  >
                    Telegram
                  </a>
                  <a
                    href="https://twitter.com/intent/tweet?text=Understand%20WhatsApp%20voice%20messages%20in%20your%20language!%20Check%20out%20Audio%20Transcriber:%20https://audiotranscriberapp.vercel.app/&hashtags=Accessibility,WhatsApp,Android"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 text-xs font-semibold transition-colors"
                  >
                    X
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-content-secondary">
          <p className="flex items-center gap-1">
            <span>© {currentYear} Audio Transcriber. Built with</span>
            <Heart className="w-3.5 h-3.5 text-primary fill-primary/30" />
            <span>for accessibility.</span>
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/privacy"
              className="hover:text-primary underline-offset-4 hover:underline transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-300">•</span>
            <Link
              to="/changelog"
              className="hover:text-primary underline-offset-4 hover:underline transition-colors"
            >
              Changelog
            </Link>
            <span className="text-slate-300">•</span>
            <a
              href={`${GITHUB_REPO_URL}/issues`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary underline-offset-4 hover:underline transition-colors inline-flex items-center gap-1"
            >
              <span>Report Issue</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
            <span className="text-slate-300">•</span>
            <button
              onClick={scrollToTop}
              className="hover:text-primary flex items-center gap-1 transition-colors"
              aria-label="Scroll to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

