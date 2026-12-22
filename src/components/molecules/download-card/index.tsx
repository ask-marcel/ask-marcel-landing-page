import type { FC } from 'react';
import { Badge } from '../../atoms/badge';
import { LinkButton } from '../../atoms/link-button';
import type { CreateLink } from '../../types';

export type DownloadCardProps = {
  createLink: CreateLink;
  name: string;
  detail: string;
  label: string;
  /** With no address the card shows the label, and there is nothing to click. */
  href?: string;
};

export const DownloadCard: FC<DownloadCardProps> = ({ createLink, name, detail, label, href }) => (
  <li className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-md border border-primary-300 bg-white px-4 py-3 sm:flex-col sm:flex-nowrap sm:items-start sm:gap-4 sm:p-5">
    <div>
      <h4 className="text-lg font-semibold text-primary-950">{name}</h4>
      <p className="text-sm text-primary-700">{detail}</p>
    </div>
    {href ? (
      <LinkButton Link={createLink(href)} size="sm">
        {label}
      </LinkButton>
    ) : (
      <Badge variant="neutral" className="shrink-0 whitespace-nowrap">
        {label}
      </Badge>
    )}
  </li>
);

DownloadCard.displayName = 'DownloadCard';
