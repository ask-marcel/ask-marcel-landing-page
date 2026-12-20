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
        className={`bg-white pt-2 md:static md:block md:text-sm ${mobileMenuOpen ? 'fixed inset-x-4 top-0 z-20 mt-2 rounded-xl border border-primary-200 pb-8 shadow-lg md:border-none md:pb-0 md:shadow-none' : 'md:pb-0'}`}
      >
        <div className="mx-auto max-w-7xl items-center gap-x-20 px-4 md:flex md:px-8">
          <NavHeader
            open={mobileMenuOpen}
            mobileMenuButtonOnClick={onMobileMenuToggle}
            brandImage={brandImage}
            brandLink={brandLink}
            brandName={brandName}
            mobileMenuButtonLabels={mobileMenuButtonLabels}
          />
          <div className={`mt-6 flex-1 items-center text-primary-700 md:mt-0 md:flex md:font-medium ${mobileMenuOpen ? 'block' : 'hidden'} `}>
            <ul className="items-center justify-center space-y-2 md:flex md:space-y-0 md:space-x-6">
              {navLinkProps.map((item) => {
                const LinkComponent = createLink(item.href);
                return (
                  <li key={item.name} className="hover:text-primary-950">
                    {/* The sizing lives on the anchor, not the inner div: the anchor is the
                        hit target, and an inline anchor keeps a 17px box however tall its child is. */}
                    <LinkComponent className="flex min-h-11 items-center md:inline-flex" onClick={onNavigate}>
                      <div className="flex w-full items-center justify-between rounded-lg py-3 text-lg font-medium transition-colors hover:bg-primary-50 md:inline-flex md:py-0 md:text-sm md:font-normal md:hover:bg-transparent">
                        <span>{item.name}</span>
                        <ArrowRightIcon className="size-5 text-primary-400 md:hidden" />
                      </div>
                    </LinkComponent>
                  </li>
                );
              })}
            </ul>
            <div className="mt-8 flex-1 items-center justify-end space-y-2 gap-x-6 border-t border-primary-100 pt-6 md:mt-0 md:flex md:space-y-0 md:border-0 md:pt-0">
              {((): ReactElement => {
                const CtaLink = createLink(ctaProps.href);
                return (
                  <LinkButton Link={CtaLink} variant="primary" className="w-full md:w-auto md:px-5 md:py-2 md:text-sm" onClick={onNavigate}>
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
