import type { FC } from 'react';
import type { CreateLink } from '../../types';

export type FooterNavItem = {
  name: string;
  href: string;
};

export type FooterProps = {
  createLink: CreateLink;
  navigation: FooterNavItem[];
  copyright: string;
};

const Footer: FC<FooterProps> = ({ navigation, copyright, createLink }) => (
  <footer className="border-t border-neutral-200 bg-neutral-50">
    <div className="mx-auto max-w-7xl px-4 py-6 md:px-8 md:py-12">
      <div className="flex flex-col items-center justify-between gap-3 md:flex-row md:gap-6">
        <ul className="flex flex-wrap items-center gap-6 text-sm">
          {navigation.map((item) => {
            const LinkComponent = createLink(item.href);
            return (
              <li key={item.name}>
                <LinkComponent className="inline-flex min-h-11 min-w-11 items-center justify-center font-medium text-neutral-600 transition-colors duration-200 hover:text-accent-600">
                  {item.name}
                </LinkComponent>
              </li>
            );
          })}
        </ul>
        <p className="text-sm text-neutral-500">{copyright}</p>
      </div>
    </div>
  </footer>
);

Footer.displayName = 'Footer';

export default Footer;
