import type { AnchorHTMLAttributes, ComponentType, FC, ImgHTMLAttributes, ReactElement } from 'react';
import { ArrowRightIcon } from '../../atoms/icons/arrow-right-icon';
import { LinkButton } from '../../atoms/link-button';
import { NavHeader } from '../../molecules/nav-header';
import type { CreateLink } from '../../types';

export type NavBarProps = {
  createLink: CreateLink;
  brandImage: ComponentType<ImgHTMLAttributes<HTMLImageElement>>;
  brandLink: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;
  brandName: string;
  navLinkProps: { name: string; href: string }[];
  ctaProps: { name: string; href: string };
  mobileMenuButtonLabels: { open: string; close: string };
  mobileMenuOpen: boolean;
  onMobileMenuToggle: () => void;
  /** Called when the visitor picks a destination, so the panel does not stay over the page. */
  onNavigate: () => void;
};

export const NavBar: FC<NavBarProps> = ({
  createLink,
  navLinkProps,
  brandImage,
  brandLink,
  brandName,
  ctaProps,
  mobileMenuButtonLabels,
  mobileMenuOpen,
  onMobileMenuToggle,
  onNavigate,
}) => {
  return (
    <header className="sticky top-0 z-50">
      <nav
        id="mobile-menu"
        className={`bg-white pt-2 lg:static lg:block lg:text-sm ${mobileMenuOpen ? 'fixed inset-x-4 top-0 z-20 mt-2 rounded-xl border border-primary-200 pb-8 shadow-lg lg:border-none lg:pb-0 lg:shadow-none' : 'lg:pb-0'}`}
      >
        <div className="mx-auto max-w-7xl items-center gap-x-20 px-4 lg:flex lg:px-8">
          <NavHeader
            open={mobileMenuOpen}
            mobileMenuButtonOnClick={onMobileMenuToggle}
            brandImage={brandImage}
            brandLink={brandLink}
            brandName={brandName}
            mobileMenuButtonLabels={mobileMenuButtonLabels}
          />
          <div className={`mt-6 flex-1 items-center text-primary-700 lg:mt-0 lg:flex lg:font-medium ${mobileMenuOpen ? 'block' : 'hidden'} `}>
            <ul className="items-center justify-center space-y-2 lg:flex lg:space-y-0 lg:space-x-6">
              {navLinkProps.map((item) => {
                const LinkComponent = createLink(item.href);
                return (
                  <li key={item.name} className="hover:text-primary-950">
                    {/* The sizing lives on the anchor, not the inner div: the anchor is the
                        hit target, and an inline anchor keeps a 17px box however tall its child is. */}
                    <LinkComponent className="flex min-h-11 items-center lg:inline-flex lg:min-w-11 lg:justify-center" onClick={onNavigate}>
                      <div className="flex w-full items-center justify-between rounded-lg py-3 text-lg font-medium transition-colors hover:bg-primary-50 lg:inline-flex lg:py-0 lg:text-sm lg:font-normal lg:hover:bg-transparent">
                        <span>{item.name}</span>
                        <ArrowRightIcon className="size-5 text-primary-400 lg:hidden" />
                      </div>
                    </LinkComponent>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex-1 items-center justify-end space-y-2 gap-x-6 border-t border-primary-100 pt-6 lg:mt-0 lg:flex lg:space-y-0 lg:border-0 lg:pt-0">
              {((): ReactElement => {
                const CtaLink = createLink(ctaProps.href);
                return (
                  <LinkButton Link={CtaLink} variant="primary" className="w-full lg:w-auto lg:px-5 lg:py-2 lg:text-sm" onClick={onNavigate}>
                    {ctaProps.name}
                  </LinkButton>
                );
              })()}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
