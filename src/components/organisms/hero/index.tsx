import type { FC, ReactNode } from 'react';
import { LinkButton } from '../../atoms/link-button';
import type { CreateLink } from '../../types';

export type HeroProps = {
  createLink: CreateLink;
  title: { you: string; marcel: string };
  /** For whom it is. */
  audience: string;
  description: string;
  cta1: { name: string; href: string };
  cta2: { name: string; href: string };
  /** What is not finished yet, and where it runs. */
  state: string;
  /** The app window that plays. */
  children: ReactNode;
};

export const Hero: FC<HeroProps> = ({ createLink, title, audience, description, cta1, cta2, state, children }) => (
  <section id="top" className="mx-auto max-w-310 px-5 pt-7.5 md:px-6 md:pt-[clamp(1.75rem,5vw,4.5rem)]">
    {/* Two sentences, two owners: the space keeps them apart in the accessible name too. */}
    <h1 className="text-display font-medium text-balance">
      <span className="block">{title.you}</span> <span className="block">{title.marcel}</span>
    </h1>
    <p className="mt-[clamp(1.4rem,2.6vw,2.25rem)] max-w-160 text-lead text-pretty">
      {audience} <span className="text-soft">{description}</span>
    </p>
    <div className="mt-7 flex flex-wrap gap-2.5">
      <LinkButton Link={createLink(cta1.href)}>{cta1.name}</LinkButton>
      <LinkButton Link={createLink(cta2.href)} variant="secondary">
        {cta2.name}
      </LinkButton>
    </div>
    <p className="mt-4 max-w-160 text-pretty text-soft">{state}</p>
    <div className="mt-22 max-md:-mx-1.5 md:mt-13">{children}</div>
  </section>
);

Hero.displayName = 'Hero';
