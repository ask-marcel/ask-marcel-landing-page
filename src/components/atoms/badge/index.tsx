import type { FC, HTMLAttributes, ReactNode } from 'react';

export type BadgeVariant = 'primary' | 'accent' | 'success' | 'neutral';

export type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
} & HTMLAttributes<HTMLSpanElement>;

const variantStyles: Record<BadgeVariant, string> = {
  primary: 'border-accent-200 bg-accent-100 text-accent-700',
  accent: 'border-accent-300 bg-accent-200 text-accent-800',
  success: 'border-emerald-200 bg-emerald-100 text-emerald-700',
  neutral: 'border-neutral-200 bg-neutral-100 text-neutral-700',
};

export const Badge: FC<BadgeProps> = ({ children, variant = 'primary', className = '', ...props }) => {
  // Glow effect removed for minimal enterprise aesthetic
  // Use switch to avoid object injection sink warning
  const variantClass = ((): string => {
    switch (variant) {
      case 'accent':
        return variantStyles.accent;
      case 'success':
        return variantStyles.success;
      case 'neutral':
        return variantStyles.neutral;
      case 'primary':
      default:
        return variantStyles.primary;
    }
  })();

  return (
    <span className={`inline-block rounded-md border px-3 py-1 text-xs font-semibold tracking-wide uppercase ${variantClass} ${className}`} {...props}>
      {children}
    </span>
  );
};

Badge.displayName = 'Badge';
