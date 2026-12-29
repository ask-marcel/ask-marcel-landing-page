import type { FC } from 'react';
import { LinkButton } from '../../atoms/link-button';
import type { CreateLink } from '../../types';

export type PluginHeroProps = {
  createLink: CreateLink;
  title: string;
  /** What a plugin is, in one sentence. */
  what: string;
  more: string;
  cta: { name: string; href: string };
};

export const PluginHero: FC<PluginHeroProps> = ({ createLink, title, what, more, cta }) => (
  <section id="top" className="mx-auto max-w-310 px-5 pt-7.5 md:px-6 md:pt-[clamp(1.75rem,5vw,4.5rem)]">
    <h1 className="max-w-250 text-display font-medium text-balance">{title}</h1>
    <p className="mt-[clamp(1.4rem,2.6vw,2.25rem)] max-w-160 text-lead text-pretty">
      {what} <span className="text-soft">{more}</span>
    </p>
    <div className="mt-7">
      <LinkButton Link={createLink(cta.href)}>{cta.name}</LinkButton>
    </div>
  </section>
);

PluginHero.displayName = 'PluginHero';
