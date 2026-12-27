import type { FC } from 'react';
import { Marcel } from '../../atoms/marcel';
import { after, enters } from '../../motion';

export type PathScreenProps = { from: string; marcel: string; to: string; what: string };

/** The way of the mail: from Microsoft, through Marcel, to the company of the AI app. */
export const PathScreen: FC<PathScreenProps> = ({ from, marcel, to, what }) => (
  <div className="rounded-l-3xl bg-white py-5 pl-6 text-[1.06rem]/snug shadow-screen">
    <ul className="relative grid gap-7.5 py-1 before:absolute before:top-6 before:bottom-7 before:left-6 before:w-1.25 before:rounded-full before:bg-card after:absolute after:top-[calc(100%-2.6rem)] after:left-4.75 after:size-3.75 after:rounded-full after:bg-ink after:[animation-delay:500ms] group-data-[stage=playing]/card:motion-safe:after:animate-travel">
      <li style={after(250)} className={`min-h-8.5 pl-16 font-semibold ${enters}`}>
        {from}
      </li>
      <li style={after(510)} className={`relative z-1 min-h-8.5 pl-16 font-semibold ${enters}`}>
        <Marcel life="once" className="absolute -top-3.5 -left-0.5 size-13.5" />
        {marcel}
      </li>
      <li style={after(770)} className={`min-h-8.5 pl-16 ${enters}`}>
        <b className="block font-semibold">{to}</b>
        <span className="text-[0.95rem] text-soft">{what}</span>
      </li>
    </ul>
  </div>
);

PathScreen.displayName = 'PathScreen';
