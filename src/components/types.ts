import type { AnchorHTMLAttributes, ComponentType } from 'react';

/** A link element supplied by the application, typed against plain HTML anchor attributes. */
export type LinkComponent = ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;

/**
 * Builds a link component for an href. Injected by the page shell so the design system
 * renders navigation without knowing which router or framework provides it.
 */
export type CreateLink = (href: string) => LinkComponent;
