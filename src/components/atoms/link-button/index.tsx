import type { FC, ReactNode } from 'react';
import type { LinkComponent } from '../../types';

export type LinkButtonVariant = 'primary' | 'secondary' | 'premium' | 'ghost';
export type LinkButtonSize = 'sm' | 'md' | 'lg';

export type LinkButtonProps = {
  /** The anchor element, injected by the application so the design system stays framework-free. */
  Link: LinkComponent;
  children: ReactNode;
  variant?: LinkButtonVariant;
  size?: LinkButtonSize;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  /** Optional side effect on activation, e.g. closing the mobile menu that contains it. */
  onClick?: () => void;
};

const variantStyles: Record<LinkButtonVariant, string> = {
  primary: 'bg-primary-950 text-white border border-primary-950 hover:bg-primary-900',
  secondary: 'bg-transparent text-primary-900 border border-primary-300 hover:border-primary-900 hover:bg-primary-50',
  premium: 'bg-accent-800 text-white border border-accent-800 hover:bg-accent-900',
  ghost: 'bg-transparent text-primary-700 hover:text-primary-950',
};

const sizeStyles: Record<LinkButtonSize, string> = {
  sm: 'px-4 py-2 text-sm font-medium',
  md: 'px-6 py-3 text-base font-medium',
  lg: 'px-8 py-4 text-base font-medium',
};

/**
 * A link that looks like a button. The injected anchor IS the styled element, so the control is one
 * tab stop carrying its own focus ring, rather than a button nested inside a link.
 */
export const LinkButton: FC<LinkButtonProps> = ({ Link, children, variant = 'primary', size = 'md', icon, iconPosition = 'right', className = '', onClick }) => {
  // Use switch to avoid object injection sink warning
  const variantClass = ((): string => {
    switch (variant) {
      case 'secondary':
        return variantStyles.secondary;
      case 'premium':
        return variantStyles.premium;
      case 'ghost':
        return variantStyles.ghost;
      case 'primary':
      default:
        return variantStyles.primary;
    }
  })();

  const sizeClass = ((): string => {
    switch (size) {
      case 'sm':
        return sizeStyles.sm;
      case 'lg':
        return sizeStyles.lg;
      case 'md':
      default:
        return sizeStyles.md;
    }
  })();

  return (
    <Link
      onClick={onClick}
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center gap-x-2 rounded-md transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-primary-900 focus-visible:ring-offset-2 focus-visible:outline-none ${variantClass} ${sizeClass} ${className}`}
    >
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
    </Link>
  );
};

LinkButton.displayName = 'LinkButton';
