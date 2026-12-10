import React from 'react';

export const SparkleMark: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 1.5C12.7 7.7 16.3 11.3 22.5 12C16.3 12.7 12.7 16.3 12 22.5C11.3 16.3 7.7 12.7 1.5 12C7.7 11.3 11.3 7.7 12 1.5Z" />
  </svg>
);

export const LeafLineIcon: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M10 38C10 21.5 21 10.5 39 9C37.5 27 26.5 38 10 38Z" />
    <path d="M10 38L27.5 20.5" />
    <path d="M18.5 29.5V22" />
    <path d="M23.5 24.5H30.5" />
    <path d="M15 33H22.5" />
  </svg>
);

export const RecycleLineIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M13.5 9.5L18 4.5L22.5 9.5" />
    <path d="M18 4.5L13 13" />
    <path d="M23.2 14L29.5 23.5H22.5" />
    <path d="M25.5 20.5L22.5 23.5L25.5 26.5" />
    <path d="M15.5 23.5H6.5L10.8 16" />
    <path d="M7.2 17.5L10.8 16L12 19.8" />
    <path d="M19.5 7.5L24.2 15.2" />
  </svg>
);

export const GlobeLineIcon: React.FC<{ className?: string }> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <circle cx="18" cy="18" r="11.5" />
    <ellipse cx="18" cy="18" rx="5.5" ry="11.5" />
    <path d="M6.8 18H29.2" />
    <path d="M9.5 11.8H26.5" />
    <path d="M9.5 24.2H26.5" />
  </svg>
);

export const FacebookGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
  </svg>
);

export const BotanicalSprigSvg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 220" fill="none" aria-hidden="true" className={className}>
    <path
      d="M115 215C118 165 130 105 162 42"
      stroke="#5A6B52"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M128 158C105 144 82 126 68 100C96 104 118 122 128 158Z"
      fill="#7A8A6E"
      fillOpacity="0.88"
    />
    <path
      d="M138 138C159 124 186 112 214 102C200 130 172 146 138 138Z"
      fill="#65755A"
      fillOpacity="0.85"
    />
    <path
      d="M145 104C126 86 112 64 106 38C132 48 146 72 145 104Z"
      fill="#6C7C60"
      fillOpacity="0.88"
    />
    <path
      d="M154 88C173 72 195 56 218 46C208 72 184 88 154 88Z"
      fill="#7C8D6F"
      fillOpacity="0.82"
    />
    <path
      d="M161 48C164 28 174 14 190 4C186 24 176 38 161 48Z"
      fill="#5B6C51"
      fillOpacity="0.9"
    />
  </svg>
);
