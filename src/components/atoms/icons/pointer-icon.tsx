import type { FC } from 'react';

export const PointerIcon: FC<{ className?: string }> = ({ className = 'size-7' }) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
    <path d="M5 2l14 11-6.5 1-3.5 6z" strokeWidth="1.5" className="fill-ink stroke-white" />
  </svg>
);

PointerIcon.displayName = 'PointerIcon';
