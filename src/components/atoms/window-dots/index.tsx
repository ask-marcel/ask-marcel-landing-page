import type { FC } from 'react';

const dot = 'size-2.5 rounded-full bg-rail';

/** The three lights of a drawn window. */
export const WindowDots: FC = () => (
  <span aria-hidden="true" className="flex gap-1.5">
    <i className={dot} />
    <i className={dot} />
    <i className={dot} />
  </span>
);

WindowDots.displayName = 'WindowDots';
