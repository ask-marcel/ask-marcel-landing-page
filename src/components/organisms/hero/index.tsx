import type { FC, ReactNode } from 'react';
import { Badge } from '../../atoms/badge';
import { CheckIcon } from '../../atoms/icons/check-icon';
import { LinkButton } from '../../atoms/link-button';
import type { CreateLink } from '../../types';

export type HeroProps = {
  createLink: CreateLink;
  badge: string;
  title: { you: string; marcel: string };
  description: string;
  /** For whom it is and where it runs. */
  audience: string;
  cta1: {
    name: string;
    href: string;
  };
  cta2: {
    name: string;
    href: string;
  };
  guarantees: string[];
  /** The chat that plays itself, the first thing that moves. */
  chatSlot?: ReactNode;
  demoSlot?: ReactNode;
};

export const Hero: FC<HeroProps> = ({ badge, title, description, audience, cta1, cta2, guarantees, createLink, chatSlot, demoSlot }) => (
  <section className="bg-white">
    <div className="mx-auto max-w-7xl px-4 pt-4 pb-6 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-4xl text-center">
        <Badge variant="neutral">{badge}</Badge>

        {/* Two sentences, two owners: the space keeps them apart in the accessible name too. */}
        <h1 className="my-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          <span className="block text-primary-950">{title.you}</span> <span className="mt-1 block text-accent-600">{title.marcel}</span>
        </h1>

        <p className="text-body-lg mx-auto max-w-2xl text-pretty text-primary-700">{description}</p>
        <p className="mx-auto mt-4 mb-7 max-w-2xl text-base font-medium text-balance text-primary-950">{audience}</p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <LinkButton Link={createLink(cta1.href)} variant="primary" size="lg">
            {cta1.name}
          </LinkButton>
          <LinkButton Link={createLink(cta2.href)} variant="secondary" size="lg">
            {cta2.name}
          </LinkButton>
        </div>

        <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {guarantees.map((guarantee) => (
            <li key={guarantee} className="flex items-center gap-2 text-sm font-medium text-primary-700">
              <span aria-hidden="true" className="text-accent-700">
                <CheckIcon className="size-4" />
              </span>
              {guarantee}
            </li>
          ))}
        </ul>
      </div>
      {chatSlot && (
        <div id="chat" className="mt-8 sm:mt-14">
          {chatSlot}
        </div>
      )}
      {demoSlot && (
        <div id="try" className="mt-8 scroll-mt-20 sm:mt-14">
          {demoSlot}
        </div>
      )}
    </div>
  </section>
);

Hero.displayName = 'Hero';
