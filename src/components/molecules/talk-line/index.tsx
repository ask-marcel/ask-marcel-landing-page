import type { FC } from 'react';
import { Marcel } from '../../atoms/marcel';
import { lookOf } from '../../look';
import type { Tone } from '../../types';

/** Who speaks, or what Marcel does. */
export type TalkLineKind = 'you' | 'marcel' | 'reading' | 'writing' | 'waiting' | 'done';

export type TalkLineProps = { id: TalkLineKind; text: string; title?: string; tone: Tone; seen: boolean };

const beats = lookOf<Tone>({
  you: 'bg-you',
  mail: 'bg-mail',
  meetings: 'bg-meetings',
  slides: 'bg-slides',
  tasks: 'bg-tasks',
  documents: 'bg-documents',
});

// A line that did not come yet is in the page but not on the screen. With less motion, or with no script,
// no line comes later, so all of them are on the screen.
const shown = (seen: boolean): string => (seen ? 'motion-safe:animate-enter' : 'hidden motion-reduce:block noscript:block');

export const TalkLine: FC<TalkLineProps> = ({ id, text, title, tone, seen }) => {
  if (id === 'reading' || id === 'writing') {
    return (
      <p className={`items-center gap-2.5 px-0.5 py-1 text-base text-soft motion-reduce:hidden noscript:hidden ${seen ? 'flex motion-safe:animate-enter' : 'hidden'}`}>
        <i className={`size-2.5 rounded-full motion-safe:animate-beat ${beats(tone)}`} />
        {text}
      </p>
    );
  }
  if (id === 'waiting' || id === 'done') {
    return (
      <div className={`max-w-[92%] self-start rounded-3xl bg-white py-2.5 pr-5 pl-3 shadow-pill md:max-w-130 ${shown(seen)}`}>
        <div className="flex items-center gap-3.5">
          <Marcel tone={tone} mood={id} className="size-12.5" />
          <p>
            <b className="block font-semibold">{title}</b>
            <span className="text-base text-soft">{text}</span>
          </p>
        </div>
      </div>
    );
  }
  const side = id === 'you' ? 'self-end rounded-br-lg bg-ink text-white' : 'self-start rounded-bl-lg bg-bubble';
  return <p className={`max-w-[92%] rounded-3xl px-4.5 py-3 md:max-w-130 ${side} ${shown(seen)}`}>{text}</p>;
};

TalkLine.displayName = 'TalkLine';
