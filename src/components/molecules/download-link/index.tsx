import type { FC } from 'react';
import { ArrowDownIcon } from '../../atoms/icons/arrow-down-icon';
import type { CreateLink } from '../../types';

export type DownloadLinkProps = {
  createLink: CreateLink;
  name: string;
  detail: string;
  label: string;
  /** With no address the card shows the label, and there is nothing to click. */
  href?: string;
};

const card = 'flex h-full items-center justify-between gap-4 rounded-4xl px-7 py-4.5';

export const DownloadLink: FC<DownloadLinkProps> = ({ createLink, name, detail, label, href }) => {
  if (!href) {
    return (
      <li>
        <div className={`${card} bg-card`}>
          <p>
            <b className="block text-[1.4rem]/snug font-medium">{name}</b>
            <span className="text-soft">{detail}</span>
          </p>
          <span className="text-soft">{label}</span>
        </div>
      </li>
    );
  }
  const Link = createLink(href);
  return (
    <li>
      <Link className={`${card} bg-ink text-white transition-colors hover:bg-ink-hover focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink`}>
        <span>
          <b className="block text-[1.4rem]/snug font-medium">{label}</b> <span className="text-rail">{detail}</span>
        </span>
        <ArrowDownIcon className="size-6.5" />
      </Link>
    </li>
  );
};

DownloadLink.displayName = 'DownloadLink';
