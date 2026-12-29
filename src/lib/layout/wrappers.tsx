import Image from 'next/image';
import Link from 'next/link';
import type { AnchorHTMLAttributes, ComponentType, ImgHTMLAttributes, MouseEvent, ReactElement } from 'react';

/**
 * Creates a Link wrapper component for the given href
 * Handles both internal Next.js links and external URLs with proper rel attributes
 */
export const createLinkWrapper = (href: string): ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>> => {
  const isExternalUrl = href.startsWith('http://') || href.startsWith('https://');

  const LinkWrapper: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>> = ({ children, ...props }) => {
    // External URLs
    if (isExternalUrl) {
      return (
        <Link href={href} target="_blank" rel="noopener noreferrer" {...props}>
          {children}
        </Link>
      );
    }

    // A place on this page: the browser scrolls there on each press, the router only when the address changes
    if (href.startsWith('#')) {
      return (
        <a href={href} {...props}>
          {children}
        </a>
      );
    }

    // Regular internal links
    return (
      <Link href={href} {...props}>
        {children}
      </Link>
    );
  };

  LinkWrapper.displayName = `LinkWrapper(${href})`;
  return LinkWrapper;
};

/**
 * Creates a brand link wrapper with scroll-to-top behavior
 * Used for the brand/logo link that scrolls to top when clicked
 */
export const createBrandLinkWrapper = (href: string): ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>> => {
  const BrandLink: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>> = ({ children, onClick, ...props }) => {
    const handleClick = (e: MouseEvent<HTMLAnchorElement>): void => {
      // If already on home page with no hash, prevent navigation and just scroll to top
      if (globalThis.location.pathname === '/' && !globalThis.location.hash) {
        e.preventDefault();
      }
      globalThis.scrollTo({ top: 0, behavior: 'smooth' });
      // Call original onClick if provided
      onClick?.(e);
    };

    return (
      <Link href={href} onClick={handleClick} {...props}>
        {children}
      </Link>
    );
  };

  BrandLink.displayName = `BrandLink(${href})`;
  return BrandLink;
};

export type ImageConfig = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/**
 * Creates an Image wrapper component with fixed width and height
 * Used for the brand mark in the nav bar
 */
export const createImageWrapper = (config: ImageConfig): ComponentType<ImgHTMLAttributes<HTMLImageElement>> => {
  const ImageWrapper = ({ src: propsSrc, width: propsWidth, height: propsHeight, ...props }: ImgHTMLAttributes<HTMLImageElement>): ReactElement => {
    const src = (propsSrc as unknown as string) ?? config.src;
    const width = (propsWidth as unknown as number) ?? config.width;
    const height = (propsHeight as unknown as number) ?? config.height;
    return <Image src={src} alt={config.alt} width={width} height={height} {...props} />;
  };
  ImageWrapper.displayName = 'ImageWrapper';
  return ImageWrapper;
};
