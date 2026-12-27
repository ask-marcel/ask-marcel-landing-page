import type { FC } from 'react';

export const ArrowDownIcon: FC<{ className?: string }> = ({ className = 'size-5' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 ${className}`}>
    <path d="M12 5v14m-6-6 6 6 6-6" />
  </svg>
);

ArrowDownIcon.displayName = 'ArrowDownIcon';
