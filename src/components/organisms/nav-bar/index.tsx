import type { AnchorHTMLAttributes, ComponentType, FC, ImgHTMLAttributes, Ref } from 'react';
import { CloseIcon } from '../../atoms/icons/close-icon';
import { MenuIcon } from '../../atoms/icons/menu-icon';
import { LinkButton } from '../../atoms/link-button';
import { SkipLink } from '../../atoms/skip-link';
import type { CreateLink } from '../../types';

export type NavBarProps = {
  createLink: CreateLink;
  brandImage: ComponentType<ImgHTMLAttributes<HTMLImageElement>>;
  brandLink: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;
  brandName: string;
  /** The name of the navigation, for a screen reader. */
  label: string;
  skip: { name: string; href: string };
  /** The address of the page around the menu. */
  path: string;
  navLinkProps: { name: string; href: string }[];
  ctaProps: { name: string; href: string };
  mobileMenuButtonLabels: { open: string; close: string };
  mobileMenuOpen: boolean;
  menuButton: Ref<HTMLButtonElement>;
  /** The button is black when the first button of the page is no longer in view. */
  scrolled: boolean;
  onMobileMenuToggle: () => void;
  /** Called when the visitor picks a destination, so the panel does not stay over the page. */
  onNavigate: () => void;
};

const focus = 'rounded-xl focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink';

export const NavBar: FC<NavBarProps> = ({
  createLink,
  brandImage: BrandImage,
  brandLink: BrandLink,
  brandName,
  label,
  skip,
  path,
  navLinkProps,
  ctaProps,
  mobileMenuButtonLabels,
  mobileMenuOpen,
  menuButton,
  scrolled,
  onMobileMenuToggle,
  onNavigate,
}) => (
  <>
    <SkipLink href={skip.href} label={skip.name} />
    <header className="sticky top-0 z-50 bg-ground/93 backdrop-blur-md">
      <div className="mx-auto flex min-h-17 max-w-310 items-center gap-2.5 px-5 md:min-h-18 md:px-6">
        <BrandLink className={`mr-auto flex min-h-11 min-w-11 items-center gap-2.5 ${focus}`}>
          <BrandImage />
          <span className="text-[1.19rem] font-semibold tracking-tight max-[22.5rem]:sr-only">{brandName}</span>
        </BrandLink>
        <nav
          id="mobile-menu"
          aria-label={label}
          className={`max-md:absolute max-md:inset-x-0 max-md:top-full max-md:max-h-[calc(100dvh-4.25rem)] max-md:overflow-y-auto max-md:bg-ground max-md:px-5 max-md:pt-1.5 max-md:pb-6 max-md:shadow-window md:mr-5 md:block ${mobileMenuOpen ? '' : 'max-md:hidden'}`}
        >
          <ul className="md:flex md:gap-7">
            {navLinkProps.map(({ name, href }) => {
              const Link = createLink(href);
              return (
                <li key={href}>
                  <Link
                    onClick={onNavigate}
                    aria-current={href === path ? 'page' : undefined}
                    className={`flex min-h-14 items-center text-2xl font-medium tracking-tight underline-offset-5 hover:underline aria-[current=page]:underline md:min-h-11 md:min-w-11 md:justify-center md:text-base md:tracking-normal ${focus}`}
                  >
                    {name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <LinkButton Link={createLink(ctaProps.href)} size="sm" variant={scrolled ? 'primary' : 'secondary'} onClick={onNavigate}>
          {ctaProps.name}
        </LinkButton>
        <button
          ref={menuButton}
          type="button"
          onClick={onMobileMenuToggle}
          aria-label={mobileMenuOpen ? mobileMenuButtonLabels.close : mobileMenuButtonLabels.open}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
          className={`-mr-2 grid size-11.5 cursor-pointer place-items-center md:hidden noscript:hidden ${focus}`}
        >
          {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </header>
  </>
);

NavBar.displayName = 'NavBar';
