import React from 'react';

interface BrowserShowcaseFrameProps {
  imageSrc: string;
  imageAlt: string;
  urlLabel?: string;
  variant?: 'card' | 'modal';
  cropScrollbarEdge?: boolean;
  viewportBgClass?: string;
  onImageError?: () => void;
}

export function BrowserShowcaseFrame({
  imageSrc,
  imageAlt,
  urlLabel = 'campuspath.app',
  variant = 'card',
  cropScrollbarEdge = false,
  viewportBgClass = 'bg-[#121212]',
  onImageError,
}: BrowserShowcaseFrameProps) {
  const isModal = variant === 'modal';

  return (
    <div
      data-testid={
        urlLabel === 'campuspath.app'
          ? 'campuspath-browser-showcase'
          : 'browser-showcase-frame'
      }
      style={{
        background:
          'radial-gradient(circle at 80% 20%, rgba(255, 90, 31, 0.16), transparent 64%), #080808',
      }}
      className={`relative w-full h-full flex items-center justify-center overflow-hidden select-none ${
        isModal ? 'p-4 sm:p-7' : 'p-4 sm:p-5'
      }`}
    >
      {/* Subtle glossy dark-obsidian & burnt-orange geometric accent behind lower-left corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 -left-6 w-28 h-28 sm:w-36 sm:h-36 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.14) 0%, rgba(26, 26, 28, 0.96) 42%, rgba(8, 8, 8, 0.98) 76%, rgba(255, 90, 31, 0.35) 100%)',
          boxShadow:
            'inset -8px -10px 24px rgba(255, 90, 31, 0.22), 0 18px 36px rgba(0, 0, 0, 0.65)',
          border: '1px solid rgba(255, 90, 31, 0.2)',
        }}
      />

      {/* Elevated macOS-style dark browser window frame */}
      <div
        className={`relative z-10 w-full overflow-hidden rounded-[14px] border border-white/[0.14] bg-[#121212] shadow-[0_22px_50px_rgba(0,0,0,0.75)] transition-all duration-500 ease-out ${
          isModal
            ? cropScrollbarEdge
              ? 'max-w-[780px]'
              : 'max-w-[300px] sm:max-w-[500px] md:max-w-[610px]'
            : 'group-hover:scale-[1.03] group-hover:border-[rgba(255,90,31,0.35)]'
        }`}
      >
        {/* Minimal dark browser top chrome bar */}
        <div className="h-7 px-3 flex items-center justify-between bg-[#141414] border-b border-white/[0.1]">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-1.5 h-1.5 rounded-full bg-[#333333]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#333333]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#333333]" />
          </div>

          <span className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] leading-none text-[#737373] tracking-wide">
            {urlLabel}
          </span>

          <span className="w-7" aria-hidden="true" />
        </div>

        {/* Uncropped faithful application viewport */}
        {cropScrollbarEdge ? (
          <div className="relative w-full aspect-[1880/905] overflow-hidden bg-[#F6F5F0]">
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={onImageError}
              className="w-[101.2%] max-w-none h-auto block object-left-top select-none"
            />
          </div>
        ) : (
          <div className={`relative w-full overflow-hidden ${viewportBgClass}`}>
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              onError={onImageError}
              className="w-full h-auto block select-none"
            />
          </div>
        )}
      </div>
    </div>
  );
}
