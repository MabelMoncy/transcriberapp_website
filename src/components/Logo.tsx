import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  textClassName?: string;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  textClassName = '',
}) => {
  const [imageError, setImageError] = useState(false);

  // Size configurations
  const dimensions = {
    sm: { height: 'h-8', iconSize: 'w-8 h-8', text: 'text-base', badge: 'text-[10px]' },
    md: { height: 'h-10', iconSize: 'w-10 h-10', text: 'text-lg', badge: 'text-xs' },
    lg: { height: 'h-12', iconSize: 'w-12 h-12', text: 'text-xl', badge: 'text-xs' },
  }[size];

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* 
        Official Logo Image Placeholder.
        Target asset: public/images/logo.png
        When the user provides their official logo image, dropping it into public/images/logo.png
        will automatically update everywhere. If missing or fails to load, the elegant fallback renders.
      */}
      {!imageError ? (
        <div className={`relative flex items-center justify-center shrink-0 ${dimensions.height} overflow-hidden rounded-xl`}>
          <img
            src="/images/logo.png"
            alt="Audio Transcriber"
            className={`${dimensions.height} w-auto object-contain transition-transform duration-200`}
            onError={() => setImageError(true)}
          />
        </div>
      ) : (
        /* Fallback icon if logo.png is missing or unreadable */
        <div
          className={`${dimensions.iconSize} rounded-xl bg-gradient-to-br from-primary to-primary-hover flex items-center justify-center text-white shadow-soft-sm shrink-0`}
          aria-hidden="true"
        >
          <Volume2 className="w-5 h-5 text-white stroke-[2.2]" />
        </div>
      )}

      {showText && (
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className={`font-bold tracking-tight text-content-primary ${dimensions.text} ${textClassName}`}>
              Audio Transcriber
            </span>
            <span className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-primary-soft text-primary-700 border border-primary-light">
              Android
            </span>
          </div>
          <span className="text-[11px] font-medium text-content-secondary leading-none hidden sm:block">
            Voice to text accessibility
          </span>
        </div>
      )}
    </div>
  );
};

