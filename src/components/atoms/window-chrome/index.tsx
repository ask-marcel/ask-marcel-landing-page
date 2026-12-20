import type { FC } from 'react';

export type WindowChromeProps = {
  title: string;
};

/** The macOS title bar of a mockup window: three traffic lights and a centered title. */
export const WindowChrome: FC<WindowChromeProps> = ({ title }) => (
  <div className="grid grid-cols-[1fr_auto_1fr] items-center border-b border-primary-200 bg-primary-50 px-4 py-3">
    <div className="flex items-center gap-1.5">
      <span className="size-2.5 rounded-full bg-mac-close" />
      <span className="size-2.5 rounded-full bg-mac-minimize" />
      <span className="size-2.5 rounded-full bg-mac-zoom" />
    </div>
    <span className="text-xs font-medium text-primary-700">{title}</span>
    <span />
  </div>
);

WindowChrome.displayName = 'WindowChrome';
