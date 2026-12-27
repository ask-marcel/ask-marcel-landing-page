import type { FC } from 'react';

export type SkipLinkProps = { href: string; label: string };

/** The first stop of the keyboard. It shows itself only then. */
export const SkipLink: FC<SkipLinkProps> = ({ href, label }) => (
  <a
    href={href}
    className="absolute -top-24 left-4 z-60 rounded-xl bg-ink px-5 py-3 text-white focus:top-3 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
  >
    {label}
  </a>
);

SkipLink.displayName = 'SkipLink';
