import React from 'react';
import { Download, Smartphone, Cpu, Layers, HelpCircle } from 'lucide-react';
import { ApkVariantOption, GitHubAsset, ReleaseInfo } from '../types/release';

interface ApkSelectorListProps {
  releaseInfo: ReleaseInfo | null;
  loading?: boolean;
  isDownloading?: boolean;
  onSelectAndDownload: (asset: GitHubAsset) => void;
  compact?: boolean;
}

export const ApkSelectorList: React.FC<ApkSelectorListProps> = ({
  releaseInfo,
  loading = false,
  isDownloading = false,
  onSelectAndDownload,
  compact = false,
}) => {
  const variants: ApkVariantOption[] = releaseInfo?.apkVariants || [];

  const getVariantIcon = (id: ApkVariantOption['id']) => {
    switch (id) {
      case 'arm64-v8a':
        return Smartphone;
      case 'armeabi-v7a':
        return Cpu;
      default:
        return Layers;
    }
  };

  if (loading && variants.length === 0) {
    return (
      <div className="w-full space-y-3 text-left">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="h-20 rounded-2xl bg-slate-100 animate-pulse border border-surface-border"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="w-full text-left">
      <div className="flex items-center gap-2 mb-3">
        <HelpCircle className="w-4 h-4 text-primary shrink-0" />
        <h3 className="text-sm font-bold text-content-primary">
          Which APK Should I Download?
        </h3>
      </div>

      <div className={compact ? 'space-y-2.5' : 'space-y-3'}>
        {variants.map((variant) => {
          const Icon = getVariantIcon(variant.id);
          const isRec = !!variant.isRecommended;

          return (
            <div
              key={variant.asset.name}
              className={`rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                compact ? 'p-3.5' : 'p-4 sm:p-5'
              } ${
                isRec
                  ? 'bg-primary-soft/70 border-primary-300 shadow-soft-sm'
                  : 'bg-white border-surface-border hover:border-primary-200 shadow-soft-sm'
              }`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    isRec
                      ? 'bg-primary text-white'
                      : 'bg-surface-subtle text-primary border border-surface-border'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs sm:text-sm font-bold text-content-primary break-all">
                      {variant.asset.name}
                    </span>
                    {variant.badge && (
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                          isRec
                            ? 'bg-primary text-white border-primary'
                            : 'bg-slate-100 text-slate-700 border-slate-200'
                        }`}
                      >
                        {variant.badge}
                      </span>
                    )}
                    <span className="text-[11px] font-semibold text-content-secondary">
                      (~{variant.sizeFormatted})
                    </span>
                  </div>
                  <p className="text-xs text-content-secondary mt-1 leading-relaxed">
                    {variant.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelectAndDownload(variant.asset)}
                disabled={isDownloading}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer disabled:opacity-70 ${
                  isRec
                    ? 'bg-primary hover:bg-primary-hover text-white shadow-soft-sm hover:shadow-blue-glow'
                    : 'bg-white hover:bg-primary-soft text-primary border border-primary-light hover:border-primary-300'
                }`}
                aria-label={`Download ${variant.asset.name}`}
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

