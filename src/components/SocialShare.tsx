import React, { useState } from 'react';
import { 
  Share2, 
  Copy, 
  Check, 
  MessageCircle, 
  Send, 
  ExternalLink 
} from 'lucide-react';

interface SocialShareProps {
  className?: string;
  variant?: 'inline' | 'card' | 'compact';
}

export const SocialShare: React.FC<SocialShareProps> = ({
  className = '',
  variant = 'card',
}) => {
  const [copied, setCopied] = useState(false);

  const websiteUrl = 'https://audiotranscriberapp.vercel.app/';
  const shareTitle = 'Audio Transcriber — Every voice deserves to be understood';
  const shareText = 'Understand WhatsApp voice messages in your language! Free & open-source accessibility Android app converting voice notes to readable text:';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(websiteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: shareTitle,
          text: `${shareText}\n\n`,
          url: websiteUrl,
        });
      } catch (err) {
        // User cancelled or share failed, silent fallback
        console.log('Share dismissed', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const shareLinks = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${websiteUrl}`)}`,
      bg: 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200',
    },
    {
      name: 'Telegram',
      icon: Send,
      url: `https://t.me/share/url?url=${encodeURIComponent(websiteUrl)}&text=${encodeURIComponent(shareText)}`,
      bg: 'bg-sky-50 text-sky-700 hover:bg-sky-100 border-sky-200',
    },
    {
      name: 'X (Twitter)',
      icon: ExternalLink,
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(websiteUrl)}&hashtags=Accessibility,WhatsApp,Android`,
      bg: 'bg-slate-100 text-slate-800 hover:bg-slate-200 border-slate-200',
    },
    {
      name: 'LinkedIn',
      icon: ExternalLink,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(websiteUrl)}`,
      bg: 'bg-blue-50 text-blue-700 hover:bg-blue-100 border-blue-200',
    },
  ];

  if (variant === 'compact') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {shareLinks.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`p-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all shadow-soft-sm ${item.bg}`}
            aria-label={`Share on ${item.name}`}
          >
            <item.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{item.name}</span>
          </a>
        ))}
        <button
          onClick={handleNativeShare}
          className="p-2 rounded-xl border border-primary-200 bg-primary-soft text-primary-700 hover:bg-primary-100 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-soft-sm"
          aria-label="Share via device"
        >
          <Share2 className="w-4 h-4" />
          <span className="hidden sm:inline">Share</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`rounded-3xl bg-white border border-surface-border p-5 sm:p-8 shadow-soft-md ${className}`}>
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary mb-1">
            <Share2 className="w-3.5 h-3.5" />
            <span>Spread Accessibility</span>
          </div>
          <h3 className="text-lg sm:text-2xl font-extrabold text-content-primary">
            Share Audio Transcriber
          </h3>
          <p className="text-xs sm:text-sm text-content-secondary mt-1">
            Help friends, family, and communities understand voice messages in regional languages.
          </p>
        </div>

        {/* Primary Share Action */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleNativeShare}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-soft-sm transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Share App</span>
            </button>
          )}

          <button
            onClick={handleCopyLink}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-surface-subtle hover:bg-slate-100 border border-surface-border text-content-primary text-xs font-semibold shadow-soft-sm transition-all"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span className="text-emerald-700 font-bold">Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-500" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Share Platform Buttons Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {shareLinks.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl border text-xs font-bold transition-all shadow-soft-sm ${item.bg}`}
          >
            <item.icon className="w-4 h-4" />
            <span>{item.name}</span>
          </a>
        ))}
      </div>

      {/* Social Media Link Preview Card (what others see on WhatsApp & Instagram) */}
      <div className="mt-6 pt-6 border-t border-slate-100">
        <p className="text-xs font-semibold text-content-secondary mb-3 flex items-center gap-1.5">
          <span>Social Media Link Preview (WhatsApp / Instagram / Twitter):</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 p-3.5 rounded-2xl bg-surface-subtle border border-slate-200">
          <div className="w-full sm:w-36 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
            <img
              src="/images/og-image.jpeg"
              alt="Audio Transcriber Preview"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-1 text-left w-full">
            <p className="text-xs font-bold text-content-primary leading-tight">
              Audio Transcriber — Every Voice Deserves to Be Understood
            </p>
            <p className="text-[11px] text-content-secondary line-clamp-2">
              Turn WhatsApp voice messages and audio files into readable text in your language. Free, open-source Android app.
            </p>
            <p className="text-[10px] text-primary font-mono font-medium">
              audiotranscriberapp.vercel.app
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

