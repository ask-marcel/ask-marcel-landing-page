import type { FC } from 'react';
import { lookOf } from '../../look';
import type { Mood, Tone } from '../../types';

/** `always` blinks as long as the film around him plays, `once` blinks in the one movement of a card. */
export type MarcelLife = 'none' | 'once' | 'always';

export type MarcelProps = {
  tone?: Tone;
  mood?: Mood;
  life?: MarcelLife;
  asleep?: boolean;
  /** Only his size and place, given by the component around him. */
  className?: string;
};

const fills = lookOf({
  you: 'fill-you',
  mail: 'fill-mail',
  meetings: 'fill-meetings',
  slides: 'fill-slides',
  tasks: 'fill-tasks',
  documents: 'fill-documents',
});

const looks = lookOf({
  awake: '',
  reading: 'translate(-3 6)',
  writing: 'translate(7 6)',
  waiting: 'translate(3 -6)',
  done: '',
});

const blinks = lookOf({
  none: '',
  once: 'group-data-[stage=playing]/card:motion-safe:animate-blink-once',
  always: 'motion-safe:animate-blink',
});

const nods = lookOf({
  none: '',
  once: 'group-data-[stage=playing]/card:motion-safe:animate-nod',
  always: 'motion-safe:animate-nod',
});

const page = (
  <g transform="rotate(-8 40 160)" strokeWidth="5" className="fill-white stroke-ink">
    <rect x="12" y="128" width="50" height="60" rx="9" />
    <path d="M24 146h26M24 158h26M24 170h15" strokeLinecap="round" />
  </g>
);

const pencil = (
  <g transform="translate(150 134) rotate(35)" strokeWidth="5" className="stroke-ink">
    <rect x="-9" y="-30" width="18" height="58" rx="5" className="fill-white" />
    <path d="M-9 28h18L0 46z" strokeLinejoin="round" className="fill-ink" />
  </g>
);

const question = (
  <g strokeWidth="5" className="stroke-ink">
    <path d="M34 14a25 25 0 1 1-8 48.7L12 68l3-15A25 25 0 0 1 34 14z" strokeLinejoin="round" className="fill-white" />
    <path d="M27 34c0-10 15-9 15 0 0 6-8 6-8 12" strokeLinecap="round" className="fill-none" />
    <circle cx="34" cy="54" r="3" className="fill-ink stroke-none" />
  </g>
);

const openEyes = (
  <>
    <ellipse cx="70" cy="100" rx="8.5" ry="10.6" />
    <ellipse cx="114" cy="100" rx="8.5" ry="10.6" />
  </>
);

/** Marcel: one round head with the raised drop of the logo, and his moustache. He is a drawing, so a screen reader skips him. */
export const Marcel: FC<MarcelProps> = ({ tone = 'you', mood = 'awake', life = 'none', asleep = false, className = '' }) => (
  <svg aria-hidden="true" viewBox="0 0 200 200" className={`block shrink-0 overflow-visible ${className}`}>
    <g className={`origin-[46%_90%] transform-view ${nods(life)}`}>
      <g className={fills(tone)}>
        <circle cx="92" cy="116" r="66" />
        <path d="M112 53Q136 57 143 32L172 58Q150 66 157 104z" />
        <circle cx="160" cy="42" r="20" />
      </g>
      {mood === 'done' ? (
        <path d="M60 104q10-14 20 0M104 104q10-14 20 0" strokeWidth="7" strokeLinecap="round" className="fill-none stroke-ink" />
      ) : (
        <g transform={looks(mood)}>
          <g className={`origin-center fill-ink transition-transform duration-200 transform-fill motion-reduce:transition-none ${asleep ? 'scale-y-[.14]' : blinks(life)}`}>
            {openEyes}
          </g>
        </g>
      )}
      <path d="M92 124c-8-10-26-9-33 3-3 6-9 8-14 7 5 11 20 14 32 8 7-3 11-6 15-10 4 4 8 7 15 10 12 6 27 3 32-8-5 1-11-1-14-7-7-12-25-13-33-3z" className="fill-ink" />
    </g>
    {mood === 'reading' && page}
    {mood === 'writing' && pencil}
    {mood === 'waiting' && question}
  </svg>
);

Marcel.displayName = 'Marcel';
