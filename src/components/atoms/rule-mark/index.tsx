import type { FC } from 'react';

/** The small mark between two parts of the page. */
export const RuleMark: FC = () => (
  <div aria-hidden="true" className="mb-8 flex gap-2.5">
    <i className="h-3 w-11 rounded-full bg-ink" />
    <i className="size-3 rounded-full bg-you" />
  </div>
);

RuleMark.displayName = 'RuleMark';
