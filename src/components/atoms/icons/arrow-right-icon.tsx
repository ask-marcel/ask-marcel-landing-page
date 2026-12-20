import type { FC } from 'react';

export type ArrowRightIconProps = {
  className?: string;
};

export const ArrowRightIcon: FC<ArrowRightIconProps> = ({ className = 'h-5 w-5' }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
);

ArrowRightIcon.displayName = 'ArrowRightIcon';
