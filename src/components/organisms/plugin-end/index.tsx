import type { FC } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { Marcel } from '../../atoms/marcel';
import type { CreateLink } from '../../types';

export type PluginEndProps = {
  createLink: CreateLink;
  title: string;
  desc: string;
  cta: { name: string; href: string };
  /** The form is public: what the visitor must not write there. */
  open: string;
  know: string;
  facts: string[];
};

export const PluginEnd: FC<PluginEndProps> = ({ createLink, title, desc, cta, open, know, facts }) => (
  <section className="mx-auto grid max-w-310 gap-12 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:grid-cols-[1.3fr_1fr] md:gap-16 md:px-6">
    <div>
      <Marcel mood="waiting" className="mb-5 size-23" />
      <h2 className="text-section font-medium text-balance">{title}</h2>
      <p className="mt-5 mb-7 max-w-130 text-lead text-pretty">{desc}</p>
      <LinkButton Link={createLink(cta.href)} variant="secondary">
        {cta.name}
      </LinkButton>
      <p className="mt-4 max-w-110 text-soft">{open}</p>
    </div>
    <div className="self-end rounded-4xl bg-card p-7 max-md:-mx-1.5 md:rounded-card md:p-9">
      <h3 className="text-title font-medium">{know}</h3>
      <ul className="mt-4 grid gap-3 text-lg/snug text-text">
        {facts.map((fact) => (
          <li key={fact} className="flex items-baseline gap-3">
            <i aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-you" />
            {fact}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

PluginEnd.displayName = 'PluginEnd';
