import type { FC } from 'react';
import type { CreateLink } from '../../types';

export type FooterProps = {
  createLink: CreateLink;
  navigation: { name: string; href: string }[];
  copyright: string;
  /** What the website itself counts. */
  visits: string;
};

export const Footer: FC<FooterProps> = ({ navigation, copyright, visits, createLink }) => (
  <footer className="mx-auto flex max-w-310 flex-wrap items-center gap-x-7 gap-y-1 px-5 pt-[clamp(4.4rem,8vw,7.5rem)] pb-6.5 text-soft md:px-6">
    <p className="mr-auto max-md:w-full">{copyright}</p>
    <ul className="flex flex-wrap gap-x-7">
      {navigation.map(({ name, href }) => {
        const Link = createLink(href);
        return (
          <li key={name}>
            <Link className="flex min-h-11 min-w-11 items-center rounded-xl text-ink underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink">
              {name}
            </Link>
          </li>
        );
      })}
    </ul>
    <p className="w-full">{visits}</p>
  </footer>
);

Footer.displayName = 'Footer';
