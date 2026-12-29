import type { FC } from 'react';
import type { CreateLink } from '../../types';
import type { DownloadLinkProps } from '../download-link';
import { DownloadLink } from '../download-link';

export type DownloadPanelProps = {
  createLink: CreateLink;
  /** What the visitor must have, and must know, before a download. */
  needs: string[];
  /** For a visitor on a phone or a tablet, which cannot run Marcel. */
  phone: string;
  targets: Omit<DownloadLinkProps, 'createLink'>[];
  /** One more zip, for the few who run it with their own Bun. Absent while it is not public. */
  bun?: { question: string; name: string; href: string };
};

type BunLineProps = Pick<DownloadPanelProps, 'createLink'> & NonNullable<DownloadPanelProps['bun']>;

const BunLine: FC<BunLineProps> = ({ createLink, question, name, href }) => {
  const Link = createLink(href);
  return (
    <p className="mt-2 text-soft max-md:px-1.5 md:mt-3">
      {question}{' '}
      <Link className="inline-flex min-h-11 items-center rounded-xl text-ink underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink">
        {name}
      </Link>
    </p>
  );
};

BunLine.displayName = 'BunLine';

/** The facts, then the files. The files stand in one column where the film is beside them, else in a row. */
export const DownloadPanel: FC<DownloadPanelProps> = ({ createLink, needs, phone, targets, bun }) => (
  <div className="max-md:px-1.5">
    <ul className="grid gap-x-10 gap-y-2 text-lg/snug md:max-lg:grid-cols-2">
      {needs.map((need) => (
        <li key={need} className="flex items-baseline gap-3">
          <i aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-you" />
          {need}
        </li>
      ))}
    </ul>
    <p className="mt-5 hidden text-lg/snug font-medium pointer-coarse:block">{phone}</p>
    <ul className="mt-6 grid gap-2.5 max-md:-mx-1.5 md:motion-reduce:grid-cols-3 md:max-lg:grid-cols-3 md:noscript:grid-cols-3">
      {targets.map((target) => (
        <DownloadLink key={target.name} createLink={createLink} {...target} />
      ))}
    </ul>
    {bun && <BunLine createLink={createLink} {...bun} />}
  </div>
);

DownloadPanel.displayName = 'DownloadPanel';
