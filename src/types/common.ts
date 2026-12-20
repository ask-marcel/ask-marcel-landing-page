import type { AnchorHTMLAttributes, ComponentType, ImgHTMLAttributes } from 'react';

/**
 * Common type for link buttons used across multiple components
 * Used in CTA, Hero, Pricing, Footer, NavBar components
 */
export type LinkButton = {
  name: string;
  Link: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;
};

/**
 * Common type for section content (title + description)
 * Used in Features, Pricing, Stats, FAQ, CTA, FooterCTA components
 */
export type SectionContent = {
  title: string;
  description: string;
};

/**
 * Type for image wrapper components
 */
export type ImageWrapper = ComponentType<ImgHTMLAttributes<HTMLImageElement>>;
