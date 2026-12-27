import type { FC } from 'react';

export const ZipIcon: FC<{ className?: string }> = ({ className = 'h-6 w-5' }) => (
  <svg aria-hidden="true" viewBox="0 0 44 52" className={`shrink-0 ${className}`}>
    <path d="M8 0h20l16 16v28a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z" className="fill-you" />
    <path d="M28 0l16 16H34a6 6 0 0 1-6-6z" className="fill-you-soft" />
    <path d="M15 8v26" strokeWidth="5" strokeDasharray="4 4" className="stroke-ink" />
    <rect x="10" y="34" width="10" height="11" rx="4" className="fill-ink" />
  </svg>
);

ZipIcon.displayName = 'ZipIcon';
