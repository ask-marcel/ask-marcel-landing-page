'use client';

import type { FC } from 'react';
import { NavBar } from '../components/organisms/nav-bar';
import { getPageConfig } from '../config/page-config';
import { useNavState } from '../lib/hooks/use-nav-state';
import { useScrolled } from '../lib/hooks/use-scrolled';
import { createBrandLinkWrapper, createImageWrapper, createLinkWrapper } from '../lib/layout/wrappers';

const { brandImage, brandHref, navLinkProps, ctaProps, ...navBar } = getPageConfig().navBar;
const BrandImage = createImageWrapper(brandImage);
const BrandLink = createBrandLinkWrapper(brandHref);

/** The menu names places on the first page. From another page the way there starts with its address. */
const from = <Link extends { href: string }>(path: string, link: Link): Link => (path !== '/' && link.href.startsWith('#') ? { ...link, href: `/${link.href}` } : link);

export type SiteHeaderProps = { path: string };

export const SiteHeader: FC<SiteHeaderProps> = ({ path }) => {
  const { mobileMenuOpen, menuButton, handleMobileMenuToggle, closeMobileMenu } = useNavState();
  const scrolled = useScrolled();

  return (
    <NavBar
      {...navBar}
      path={path}
      navLinkProps={navLinkProps.map((link) => from(path, link))}
      ctaProps={from(path, ctaProps)}
      createLink={createLinkWrapper}
      brandImage={BrandImage}
      brandLink={BrandLink}
      mobileMenuOpen={mobileMenuOpen}
      menuButton={menuButton}
      scrolled={scrolled}
      onMobileMenuToggle={handleMobileMenuToggle}
      onNavigate={closeMobileMenu}
    />
  );
};

SiteHeader.displayName = 'SiteHeader';
