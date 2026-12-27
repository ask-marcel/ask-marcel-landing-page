import type { FC } from 'react';
import { after, enters } from '../../motion';

export type SlidesScreenProps = { title: string; from: string; to: string; next: string; gap: string };

const slide = 'rounded-l-3xl px-6.5 py-5.5 shadow-screen';

/** Two slides of a first draft. The second one shows a fact that is missing as a gap. */
export const SlidesScreen: FC<SlidesScreenProps> = ({ title, from, to, next, gap }) => (
  <div>
    <div style={after(200)} className={`${slide} bg-slides ${enters}`}>
      <p className="text-[1.3rem]/snug font-semibold tracking-tight">{title}</p>
      <div className="relative mt-4.5 mb-1.5 h-5 before:absolute before:inset-x-0 before:inset-y-1.75 before:rounded-full before:bg-white/60">
        <i style={after(800)} className="absolute right-0 size-5 rounded-full bg-ink group-data-[stage=playing]/card:motion-safe:animate-slide" />
      </div>
      <p className="flex justify-between text-[0.95rem]">
        <span>{from}</span> <span>{to}</span>
      </p>
    </div>
    <div style={after(800)} className={`mt-3 ml-9 ${slide} bg-white ${enters}`}>
      <p className="mb-3 text-[1.3rem]/snug font-semibold tracking-tight">{next}</p>
      <p className="w-fit rounded-xl border-2 border-dashed border-edge px-4.5 py-3 text-soft">{gap}</p>
    </div>
  </div>
);

SlidesScreen.displayName = 'SlidesScreen';
