import type { FC, ReactNode } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { Marcel } from '../../atoms/marcel';
import { RuleMark } from '../../atoms/rule-mark';
import type { CreateLink, Tone } from '../../types';

export type PluginListProps = {
  createLink: CreateLink;
  title: string;
  description: string;
  more: string;
  note: string;
  /** The name of the short ways to each kind, for a screen reader. */
  jump: string;
  groups: { id: string; name: string; tone: Tone; cards: ReactNode }[];
};

export const PluginList: FC<PluginListProps> = ({ createLink, title, description, more, note, jump, groups }) => (
  <section id="list" className="mx-auto max-w-310 scroll-mt-0 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
    <RuleMark />
    <h2 className="text-section font-medium text-balance">{title}</h2>
    <p className="mt-5.5 max-w-170 text-lead text-pretty">
      {description} <span className="text-soft">{more}</span>
    </p>
    <nav aria-label={jump} className="mt-7 flex flex-wrap gap-2">
      {groups.map(({ id, name }) => (
        <LinkButton key={id} Link={createLink(`#${id}`)} variant="secondary" size="sm">
          {name}
        </LinkButton>
      ))}
    </nav>
    {groups.map(({ id, name, tone, cards }) => (
      <div key={id} id={id} className="pt-12 md:pt-16">
        <h3 className="mb-5 flex items-end gap-3 text-[clamp(1.9rem,3.4vw,2.9rem)]/tight font-medium tracking-[-0.03em]">
          <Marcel tone={tone} className="-my-1 size-14 md:size-17" />
          {name}
        </h3>
        <div className="grid gap-3 max-md:-mx-1.5 md:grid-cols-2 md:gap-4 md:has-[details[open]]:items-start">{cards}</div>
      </div>
    ))}
    <p className="mt-4 text-[0.95rem] text-soft">{note}</p>
  </section>
);

PluginList.displayName = 'PluginList';
