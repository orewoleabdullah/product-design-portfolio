import React from 'react';

export function FigmaBadgeIcon() {
  return (
    <svg viewBox="0 0 38 57" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <path d="M9.5 19H19V0H9.5a9.5 9.5 0 0 0 0 19Z" fill="#F24E1E" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M9.5 38H19V19H9.5a9.5 9.5 0 0 0 0 19Z" fill="#A259FF" />
      <circle cx="28.5" cy="28.5" r="9.5" fill="#1ABCFE" />
      <path d="M9.5 57a9.5 9.5 0 0 0 9.5-9.5V38H9.5a9.5 9.5 0 0 0 0 19Z" fill="#0ACF83" />
    </svg>
  );
}

export function Html5BadgeIcon() {
  return (
    <svg viewBox="0 0 32 36" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <path d="M2.9 32.3L0 0h32l-2.9 32.3L16 36l-13.1-3.7Z" fill="#E34F26" />
      <path d="M16 33.2l10.6-3L29 2.6H16v30.6Z" fill="#EF652A" />
      <path
        d="M16 14.5H10.6l-.4-4.1H16V6.4H5.9l1.1 12.1H16v-4Zm0 10.4l-.1.1-4.5-1.2-.3-3.2H7.1l.5 6.3 8.3 2.3.1-.1v-4.2Z"
        fill="#EBEBEB"
      />
      <path
        d="M16 14.5v4h4.9l-.5 5.3-4.4 1.2v4.2l8.3-2.3.9-10.3.2-2.1H16Zm0-8.1v4h9.7l.3-4H16Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function Css3BadgeIcon() {
  return (
    <svg viewBox="0 0 32 36" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <path d="M2.9 32.3L0 0h32l-2.9 32.3L16 36l-13.1-3.7Z" fill="#1572B6" />
      <path d="M16 33.2l10.6-3L29 2.6H16v30.6Z" fill="#33A9DC" />
      <path
        d="M16 14.2h5.3l.4-4H16V6.3h10.1l-.9 10.6-.2 2.1H16v-4.8Z"
        fill="#FFFFFF"
      />
      <path
        d="M16 24.9l-4.5-1.2-.3-3.2H7.2l.5 6.3 8.3 2.3v-4.2Zm-4.9-10.7l-.4-4H16V6.3H6l1.1 11.9H16v-4h-4.9Z"
        fill="#EBEBEB"
      />
      <path d="M20.9 18.2l-.5 5.5-4.4 1.2v4.2l8.3-2.3.9-8.6h-4.3Z" fill="#FFFFFF" />
    </svg>
  );
}

export function PythonBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <path
        d="M15.8 2.2c-6.8 0-6.4 3-6.4 3v3.1h6.5v.9H7.1S2.4 8.7 2.4 16s4.1 6.9 4.1 6.9h2.4v-3.4s-.1-4.1 4-4.1h6.3s3.8.1 3.8-3.7V6.1s.6-3.9-7.2-3.9Zm-3.6 2.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z"
        fill="#3776AB"
      />
      <path
        d="M16.2 29.8c6.8 0 6.4-3 6.4-3v-3.1h-6.5v-.9h8.8s4.7.5 4.7-6.8-4.1-6.9-4.1-6.9h-2.4v3.4s.1 4.1-4 4.1h-6.3s-3.8-.1-3.8 3.7v5.6s-.6 3.9 7.2 3.9Zm3.6-2.2a1.2 1.2 0 1 1 0-2.4 1.2 1.2 0 0 1 0 2.4Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function KotlinBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <defs>
        <linearGradient id="kotlinGrad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E44857" />
          <stop offset="47%" stopColor="#C711E1" />
          <stop offset="100%" stopColor="#7F52FF" />
        </linearGradient>
      </defs>
      <path d="M3 29V3h26L16 16 29 29H3Z" fill="url(#kotlinGrad)" />
    </svg>
  );
}

export function JavaBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      {/* Official Java rising steam flames (#EA2D2E) */}
      <path
        d="M17.2 2c1.7 1.9-.6 3.7-1.6 5.1-1 1.4-.3 2.9 1.2 4.2-2.4-.9-3.6-2.7-2.6-4.7.8-1.6 2.5-2.8 3-4.6Z"
        fill="#EA2D2E"
      />
      <path
        d="M20.4 5c1.1 1.3-.4 2.5-1 3.5-.6.9-.2 2 .8 2.8-1.6-.6-2.5-1.8-1.8-3.1.5-1.1 1.6-1.9 2-3.2Z"
        fill="#EA2D2E"
      />
      {/* Official Java coffee cup body & handle (#5382A1) */}
      <path
        d="M8.5 13.6h12.8v4.5c0 3-2.8 5.2-6.4 5.2s-6.4-2.2-6.4-5.2v-4.5Z"
        fill="#5382A1"
      />
      <path
        d="M21 15h1.9a2.4 2.4 0 0 1 0 4.8H21"
        fill="none"
        stroke="#5382A1"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Official Java saucer ripples (#5382A1) */}
      <path
        d="M6.4 24.6c5 1.8 12.6 1.8 17.6 0-4.4 2.4-13.2 2.4-17.6 0Z"
        fill="#5382A1"
      />
      <path
        d="M4.8 27.6c6 2.1 14.8 2.1 20.8 0-5.2 2.8-15.6 2.8-20.8 0Z"
        fill="#5382A1"
      />
    </svg>
  );
}

export function JavaScriptBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <rect width="32" height="32" rx="5" fill="#F7DF1E" />
      <path
        d="M18.6 24.4c.5.9 1.2 1.6 2.5 1.6 1 0 1.7-.5 1.7-1.2 0-.9-.7-1.2-1.8-1.7l-.6-.3c-1.8-.8-3-1.7-3-3.8 0-1.9 1.4-3.3 3.7-3.3 1.6 0 2.8.6 3.6 2l-2 1.3c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.6l1.8-1.3Zm-8.2.2c.4.7.8 1.3 1.7 1.3.9 0 1.4-.3 1.4-1.7v-9h2.6v9c0 2.7-1.6 4-3.9 4-2.1 0-3.3-1.1-3.9-2.4l2.1-1.2Z"
        fill="#111111"
      />
    </svg>
  );
}

export function GitBadgeIcon() {
  return (
    <svg viewBox="0 0 32 32" className="w-[17px] h-[17px] sm:w-[22px] sm:h-[22px]" aria-hidden="true">
      <path
        d="M30.5 14.6L17.4 1.5a2 2 0 0 0-2.8 0l-2.7 2.7 3.4 3.4a2.4 2.4 0 0 1 3 3l3.3 3.3a2.4 2.4 0 1 1-1.4 1.4l-3.1-3.1v8.1a2.4 2.4 0 1 1-2-.1v-8.2a2.4 2.4 0 0 1-1.3-3.1L10.5 5.6 1.5 14.6a2 2 0 0 0 0 2.8l13.1 13.1a2 2 0 0 0 2.8 0l13.1-13.1a2 2 0 0 0 0-2.8Z"
        fill="#F05032"
      />
    </svg>
  );
}

