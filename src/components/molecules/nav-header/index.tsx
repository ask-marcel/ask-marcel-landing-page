import type { AnchorHTMLAttributes, ComponentType, FC, ImgHTMLAttributes } from 'react';
import { CloseIcon } from '../../atoms/icons/close-icon';
import { MenuIcon } from '../../atoms/icons/menu-icon';

export type NavHeaderProps = {
  brandImage: ComponentType<ImgHTMLAttributes<HTMLImageElement>>;
  brandLink: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;
  brandName: string;
  mobileMenuButtonOnClick: () => void;
  open: boolean;
  mobileMenuButtonLabels: {
    open: string;
    close: string;
  };
};

export const NavHeader: FC<NavHeaderProps> = ({ mobileMenuButtonOnClick, open, brandImage, brandLink, brandName, mobileMenuButtonLabels }) => {
  const BrandLink = brandLink;

  const BrandImage = brandImage;

  return (
    <div className="flex items-center justify-between py-3 lg:block">
      <BrandLink className="flex min-h-11 cursor-pointer items-center gap-2.5">
        <BrandImage />
        <span className="text-base font-semibold tracking-tight text-primary-950">{brandName}</span>
      </BrandLink>
      <div className="lg:hidden">
        <button
          className="-mr-2 flex size-14 items-center justify-center text-primary-600 hover:text-primary-900"
          onClick={() => mobileMenuButtonOnClick()}
          aria-label={open ? mobileMenuButtonLabels.close : mobileMenuButtonLabels.open}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>
    </div>
  );
};
