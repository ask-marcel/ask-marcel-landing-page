import type { FC } from 'react';
import { Badge } from '../../atoms/badge';
import { WindowChrome } from '../../atoms/window-chrome';

export type SettingsMockupProps = {
  windowTitle: string;
  tabs: string[];
  activeTab: string;
  rows: { label: string; value: string; badge: string }[];
};

/** Decorative companion to the privacy section: the Settings panel, drawn not screenshotted. */
export const SettingsMockup: FC<SettingsMockupProps> = ({ windowTitle, tabs, activeTab, rows }) => (
  <div aria-hidden="true" className="overflow-hidden rounded-xl border border-primary-200 bg-white shadow-lg">
    <WindowChrome title={windowTitle} />
    <div className="flex items-center gap-1 border-b border-primary-100 px-4 py-2.5">
      {tabs.map((tab) => (
        <span
          key={tab}
          className={tab === activeTab ? 'rounded-md bg-primary-900 px-2.5 py-1 text-[11px] font-medium text-white' : 'rounded-md px-2.5 py-1 text-[11px] text-primary-700'}
        >
          {tab}
        </span>
      ))}
    </div>
    <ul className="divide-y divide-primary-100">
      {rows.map((row) => (
        <li key={row.label} className="flex items-center justify-between gap-4 px-4 py-3.5">
          <div>
            <p className="text-xs font-medium text-primary-950">{row.label}</p>
            <p className="mt-0.5 text-[11px] text-primary-700">{row.value}</p>
          </div>
          <Badge variant="neutral">{row.badge}</Badge>
        </li>
      ))}
    </ul>
  </div>
);

SettingsMockup.displayName = 'SettingsMockup';
