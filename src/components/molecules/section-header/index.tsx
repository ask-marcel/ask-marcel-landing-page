import type { FC } from 'react';

export type SectionHeaderAlign = 'left' | 'center';
export type SectionHeaderSpacing = 'default' | 'compact';

export type SectionHeaderProps = {
  title: string;
  description: string;
  align?: SectionHeaderAlign;
  spacing?: SectionHeaderSpacing;
};

export const SectionHeader: FC<SectionHeaderProps> = ({ title, description, align = 'center', spacing = 'default' }) => {
  const spacingClass = spacing === 'compact' ? 'mb-8' : 'mb-8 sm:mb-14';

  return (
    <div className={`mx-auto max-w-2xl ${spacingClass} ${align === 'center' ? 'text-center' : ''}`}>
      <h2 className="text-heading-xl mb-3 font-semibold tracking-tight text-balance text-primary-950">{title}</h2>
      <p className="text-body-lg text-pretty text-primary-700">{description}</p>
    </div>
  );
};

SectionHeader.displayName = 'SectionHeader';
