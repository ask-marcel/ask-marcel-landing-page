import type { FC } from 'react';

export type ChevronDownIconProps = {
  className?: string;
  isOpen?: boolean;
};

export const ChevronDownIcon: FC<ChevronDownIconProps> = ({ className = 'h-4 w-4', isOpen = false }) => (
  <svg className={`transition-transform ${isOpen ? 'rotate-180' : ''} ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

ChevronDownIcon.displayName = 'ChevronDownIcon';
