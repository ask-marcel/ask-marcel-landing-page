import type { FC, ReactNode } from 'react';
import { RuleMark } from '../../atoms/rule-mark';
import type { LinkComponent } from '../../types';

export type CardSectionProps = {
  id: string;
  title: string;
  description: string;
  /** The second half of the lead, in a softer colour. */
  more: string;
  note?: string;
  /** A way to more of the same, below the cards. */
  link?: { name: string; Link: LinkComponent };
  /** The cards. */
  children: ReactNode;
};

export const CardSection: FC<CardSectionProps> = ({ id, title, description, more, note, link, children }) => (
  <section id={id} className="mx-auto max-w-310 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
    <RuleMark />
    <h2 className="text-section font-medium text-balance">{title}</h2>
    <p className="mt-5.5 max-w-170 text-lead text-pretty">
      {description} <span className="text-soft">{more}</span>
    </p>
    <div className="mt-[clamp(2.25rem,4vw,3.5rem)] grid gap-3 max-md:-mx-1.5 md:grid-cols-2 md:gap-4">{children}</div>
    {link && (
      <p className="mt-7 text-lead">
        <link.Link className="inline-flex min-h-11 items-center rounded-xl underline underline-offset-6 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink">
          {link.name}
        </link.Link>
      </p>
    )}
    {note && <p className="mt-4 text-[0.95rem] text-soft">{note}</p>}
  </section>
);

CardSection.displayName = 'CardSection';
