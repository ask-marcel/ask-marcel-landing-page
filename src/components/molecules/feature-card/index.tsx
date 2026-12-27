import type { FC, ReactNode, Ref } from 'react';
import { Marcel } from '../../atoms/marcel';
import { after, enters } from '../../motion';
import type { CardResult, CardStage, Mood, Tone } from '../../types';

export type FeatureCardProps = {
  title: string;
  desc: string;
  /** Marcel in the corner of the card, in the colour of the work. */
  marcel?: { tone: Tone; mood: Mood };
  result: CardResult;
  /** A result that changes with an answer of the visitor is read out. */
  live?: boolean;
  /** A wide card has room for two screens side by side. */
  size?: 'half' | 'wide';
  stage?: CardStage;
  place?: Ref<HTMLElement>;
  /** The piece of a screen that shows what the title says. */
  children: ReactNode;
};

export const FeatureCard: FC<FeatureCardProps> = ({ title, desc, marcel, result, live = false, size = 'half', stage = 'still', place, children }) => (
  <article
    ref={place}
    data-stage={stage}
    className={`group/card flex flex-col overflow-hidden rounded-4xl bg-card py-7 pl-6 md:rounded-card md:py-9 md:pl-10 ${size === 'wide' ? 'md:col-span-2' : ''}`}
  >
    <div className="flex justify-between gap-4 pr-5 md:pr-8">
      <h3 className="max-w-100 text-title font-medium text-balance">{title}</h3>
      {marcel && <Marcel {...marcel} life="once" className="-mt-2 -mb-4 size-17 md:-mt-3 md:-mb-5 md:size-21" />}
    </div>
    <p className={`mt-3 mr-6 mb-6 text-lg/snug text-pretty text-text md:mr-10 md:text-[1.19rem]/snug ${size === 'wide' ? 'max-w-160' : 'max-w-108'}`}>{desc}</p>
    <div className="mb-6">{children}</div>
    <p aria-live={live ? 'polite' : undefined} style={after(2100)} className={`mt-auto mr-4 w-fit rounded-3xl bg-white px-5 py-2.5 shadow-pill ${enters}`}>
      <b className="font-semibold">{result.strong}</b> <span className="text-soft">{result.soft}</span>
    </p>
  </article>
);

FeatureCard.displayName = 'FeatureCard';
