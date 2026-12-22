import type { FC } from 'react';
import { CheckIcon } from '../../atoms/icons/check-icon';
import { CloseIcon } from '../../atoms/icons/close-icon';
import { SectionHeader } from '../../molecules/section-header';

type Side = { title: string; items: string[] };

export type LocalReasonProps = {
  title: string;
  description: string;
  away: Side;
  here: Side;
};

/** Why the product needs the visitor's own computer: the two places side by side. */
export const LocalReason: FC<LocalReasonProps> = ({ title, description, away, here }) => (
  <section id="local" className="scroll-mt-16 border-t border-primary-200 bg-primary-50 py-12 sm:py-28">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <SectionHeader title={title} description={description} />
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-primary-300 p-5 sm:p-8">
          <h3 className="text-lg font-semibold text-primary-950">{away.title}</h3>
          <ul className="mt-3 space-y-3 sm:mt-5">
            {away.items.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed text-primary-700">
                <CloseIcon className="mt-1 size-5 shrink-0 text-primary-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-primary-950 p-5 sm:p-8">
          <h3 className="text-lg font-semibold text-white">{here.title}</h3>
          <ul className="mt-3 space-y-3 sm:mt-5">
            {here.items.map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed text-primary-100">
                <span aria-hidden="true">
                  <CheckIcon className="mt-1 size-5 shrink-0 text-white" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </section>
);

LocalReason.displayName = 'LocalReason';
