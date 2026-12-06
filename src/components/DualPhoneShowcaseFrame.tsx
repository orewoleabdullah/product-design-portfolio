import React from 'react';

interface DualPhoneShowcaseFrameProps {
  darkImageSrc: string;
  lightImageSrc: string;
  altTitle: string;
  onImageError?: () => void;
}

export function DualPhoneShowcaseFrame({
  darkImageSrc,
  lightImageSrc,
  altTitle,
  onImageError,
}: DualPhoneShowcaseFrameProps) {
  return (
    <div
      data-testid="dhikr-dual-phone-showcase"
      style={{
        background:
          'radial-gradient(circle at 75% 25%, rgba(255, 90, 31, 0.15), transparent 65%), #0B0B0B',
      }}
      className="relative w-full h-full pt-6 pb-4 px-5 sm:px-6 overflow-hidden flex items-center justify-center gap-3 sm:gap-4 select-none"
    >
      {/* Subtle glossy dark-obsidian & burnt-orange geometric accent behind lower-left corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-7 -left-6 w-28 h-28 sm:w-32 sm:h-32 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.14) 0%, rgba(26, 26, 28, 0.96) 42%, rgba(8, 8, 8, 0.98) 76%, rgba(255, 90, 31, 0.35) 100%)',
          boxShadow:
            'inset -8px -10px 24px rgba(255, 90, 31, 0.22), 0 18px 36px rgba(0, 0, 0, 0.65)',
          border: '1px solid rgba(255, 90, 31, 0.2)',
        }}
      />

      {/* Front-Left Phone: Dark Mode */}
      <div className="relative z-20 h-[82%] aspect-[576/1280] -translate-y-1 transition-transform duration-500 ease-out group-hover:-translate-y-2.5">
        <div className="w-full h-full rounded-[18px] sm:rounded-[20px] border border-white/[0.16] bg-[#121212] p-1 sm:p-1.5 shadow-[0_22px_48px_rgba(0,0,0,0.82)] transition-colors duration-500 ease-out group-hover:border-[rgba(255,90,31,0.4)] overflow-hidden">
          <img
            src={darkImageSrc}
            alt={`${altTitle} — Dark Mode screen`}
            referrerPolicy="no-referrer"
            onError={onImageError}
            className="w-full h-full object-cover object-top rounded-[14px] sm:rounded-[15px] select-none"
          />
        </div>
      </div>

      {/* Back-Right Phone: Light Mode */}
      <div className="relative z-10 h-[82%] aspect-[576/1280] translate-y-2.5 transition-transform duration-500 ease-out group-hover:translate-y-1">
        <div className="w-full h-full rounded-[18px] sm:rounded-[20px] border border-white/[0.16] bg-[#121212] p-1 sm:p-1.5 shadow-[0_22px_48px_rgba(0,0,0,0.78)] transition-colors duration-500 ease-out group-hover:border-[rgba(255,90,31,0.4)] overflow-hidden">
          <img
            src={lightImageSrc}
            alt={`${altTitle} — Light Mode screen`}
            referrerPolicy="no-referrer"
            onError={onImageError}
            className="w-full h-full object-cover object-top rounded-[14px] sm:rounded-[15px] select-none"
          />
        </div>
      </div>
    </div>
  );
}
