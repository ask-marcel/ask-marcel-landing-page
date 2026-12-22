import type { FC, ReactNode } from 'react';

export type WindowChromeProps = {
  title: string;
  /** A control at the right end of the bar. */
  action?: ReactNode;
};

/** The title bar of a drawn window: three lights, a centered title and room for one control. */
export const WindowChrome: FC<WindowChromeProps> = ({ title, action }) => (
  <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-primary-200 bg-primary-50 px-4 py-3">
    <div aria-hidden="true" className="flex items-center gap-1.5">
      <span className="size-2.5 rounded-full bg-mac-close" />
      <span className="size-2.5 rounded-full bg-mac-minimize" />
      <span className="size-2.5 rounded-full bg-mac-zoom" />
    </div>
    <span aria-hidden="true" className="text-xs font-medium text-primary-700">
      {title}
    </span>
    <div className="flex justify-end">{action}</div>
  </div>
);

WindowChrome.displayName = 'WindowChrome';
