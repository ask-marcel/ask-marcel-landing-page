import type { FC, ReactNode } from 'react';
import { lookOf } from '../../look';
import type { LinkComponent } from '../../types';

export type LinkButtonVariant = 'primary' | 'secondary';
export type LinkButtonSize = 'sm' | 'md';

export type LinkButtonProps = {
  /** The anchor element, injected by the application so the design system stays framework-free. */
  Link: LinkComponent;
  children: ReactNode;
  variant?: LinkButtonVariant;
  size?: LinkButtonSize;
  /** Optional side effect on activation, e.g. closing the mobile menu. */
  onClick?: () => void;
};

const variantStyles = lookOf({
  primary: 'border-ink bg-ink text-white hover:border-ink-hover hover:bg-ink-hover',
  secondary: 'border-edge bg-transparent text-ink hover:border-ink',
});

const sizeStyles = lookOf({
  sm: 'min-h-11.5 px-5 text-base',
  md: 'min-h-13.5 px-6 text-lg md:px-7',
});

/**
 * A link that looks like a button. The injected anchor IS the styled element, so the control is one
 * tab stop carrying its own focus ring, rather than a button nested inside a link.
 */
export const LinkButton: FC<LinkButtonProps> = ({ Link, children, variant = 'primary', size = 'md', onClick }) => (
  <Link
    onClick={onClick}
    className={`inline-flex items-center justify-center rounded-full border-[1.5px] font-medium whitespace-nowrap transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink ${variantStyles(variant)} ${sizeStyles(size)}`}
  >
    {children}
  </Link>
);

LinkButton.displayName = 'LinkButton';
