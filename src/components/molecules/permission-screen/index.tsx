import type { FC } from 'react';
import { after, enters } from '../../motion';

export type PermissionScreenProps = {
  caption: string;
  /** The one kind of change that the visitor switched on in this example. */
  on: string;
  off: string[];
};

const row = 'flex items-center justify-between gap-4 py-2.5 pr-6';
const track = 'relative h-7.5 w-12.5 shrink-0 rounded-full';
const knob = 'absolute top-0.75 left-0.75 size-6 rounded-full bg-white';

export const PermissionScreen: FC<PermissionScreenProps> = ({ caption, on, off }) => (
  <div className="rounded-l-3xl bg-white py-5 pl-6 text-[1.06rem]/snug shadow-screen md:rounded-3xl">
    <p className="mb-1 text-[0.95rem] text-soft">{caption}</p>
    <ul>
      <li style={after(250)} className={`${row} ${enters}`}>
        <b className="font-medium">{on}</b>
        <i style={after(1500)} className={`${track} bg-tasks group-data-[stage=playing]/card:motion-safe:animate-track`}>
          <i style={after(1500)} className={`${knob} transform-[translateX(1.25rem)] group-data-[stage=playing]/card:motion-safe:animate-knob`} />
        </i>
      </li>
      {off.map((name, index) => (
        <li key={name} style={after(510 + index * 260)} className={`${row} ${enters}`}>
          <b className="font-medium">{name}</b>
          <i className={`${track} bg-rail`}>
            <i className={knob} />
          </i>
        </li>
      ))}
    </ul>
  </div>
);

PermissionScreen.displayName = 'PermissionScreen';
