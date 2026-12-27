import type { FC, ReactNode } from 'react';
import { ArrowDownIcon } from '../../atoms/icons/arrow-down-icon';

export type DisclosureProps = { title: string; children: ReactNode };

/** A title that opens what is below it, with the element that the browser has for this. */
export const Disclosure: FC<DisclosureProps> = ({ title, children }) => (
  <details className="group rounded-3xl bg-card">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 rounded-3xl px-5.5 py-4 text-[1.19rem]/snug font-medium tracking-[-0.012em] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink md:px-6.5 md:py-5 md:text-xl/snug [&::-webkit-details-marker]:hidden">
      {title}
      <ArrowDownIcon className="size-5 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
    </summary>
    <div className="grid max-w-190 gap-3 px-5.5 pb-6 text-lg/normal text-text md:px-6.5">{children}</div>
  </details>
);

Disclosure.displayName = 'Disclosure';
