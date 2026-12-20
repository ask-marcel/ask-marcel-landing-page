import type { FC, ReactNode } from 'react';
import { Badge } from '../../atoms/badge';
import { CheckIcon } from '../../atoms/icons/check-icon';
import { LinkButton } from '../../atoms/link-button';
import type { CreateLink } from '../../types';

export type HeroProps = {
  createLink: CreateLink;
  badge: string;
  title: { right: string; withGradient: string; left: string };
  description: string;
  cta1: {
    name: string;
    href: string;
  };
  cta2: {
    name: string;
    href: string;
  };
  guarantees: string[];
  mockupSlot?: ReactNode;
};

export const Hero: FC<HeroProps> = ({ badge, title, description, cta1, cta2, guarantees, createLink, mockupSlot }) => {
  const Cta1Link = createLink(cta1.href);
  const Cta2Link = createLink(cta2.href);

  return (
    <section className="relative overflow-hidden bg-white">
      {/* The demo leads. It is the only thing on the page that shows the product
          working rather than describing it, and it plays itself, so putting it first
          means a visitor sees the product do its job before reading a claim about it.
          The copy follows, centred and short, with its opening lines still in view. */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        {mockupSlot}

        <div className="mx-auto mt-14 max-w-3xl text-center lg:mt-16">
          <Badge variant="neutral">{badge}</Badge>

          <h1 className="my-6 text-4xl font-semibold tracking-tight text-balance text-primary-950 sm:text-5xl lg:text-6xl">
            {title.left} <span className="bg-linear-to-br from-accent-500 via-accent-700 to-primary-950 bg-clip-text text-transparent">{title.withGradient}</span>{' '}
            {/* Explicit space: the next span is a block, so JSX would otherwise strip the
                newline and the accessible name would read "365and never sends". */}
            <span className="mt-2 block">{title.right}</span>
          </h1>

          {/* Held to a narrower measure than the headline: 48rem of 18px text runs past
              85 characters a line, which is beyond comfortable reading. */}
          <p className="text-body-lg mx-auto mb-8 max-w-2xl text-primary-700">{description}</p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <LinkButton Link={Cta1Link} variant="primary" size="lg">
              {cta1.name}
            </LinkButton>
            <LinkButton Link={Cta2Link} variant="secondary" size="lg">
              {cta2.name}
            </LinkButton>
          </div>

          {/* The three bounds on what the agent can do, stated before the visitor has to scroll for them. */}
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {guarantees.map((guarantee) => (
              <li key={guarantee} className="flex items-center gap-2 text-sm font-medium text-primary-700">
                <span className="text-accent-700">
                  <CheckIcon className="size-4" />
                </span>
                {guarantee}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Minimal Grid Background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[4rem_4rem]"></div>
    </section>
  );
};
