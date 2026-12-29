import type { FC } from 'react';
import { Marcel } from '../../atoms/marcel';
import type { PauseButtonProps } from '../../atoms/pause-button';
import { PauseButton } from '../../atoms/pause-button';
import { WindowDots } from '../../atoms/window-dots';
import type { TalkLineKind } from '../../molecules/talk-line';
import { TalkLine } from '../../molecules/talk-line';
import type { Mood, Tone } from '../../types';

export type Talk = { id: Tone; name: string; lines: { id: TalkLineKind; text: string; title?: string }[] };

export type AppWindowProps = {
  windowTitle: string;
  /** Says that the talks are invented. */
  note: string;
  /** The name of the group of buttons, for a screen reader. */
  choose: string;
  control: PauseButtonProps['control'];
  speakers: { you: string; marcel: string };
  composer: string;
  talks: Talk[];
  /** The talk on the screen, and its last line that came. */
  talk: number;
  line: number;
  /** The talk that a screen reader gets. It changes only when the visitor chooses one, not while the window plays. */
  spoken: number;
  paused: boolean;
  onTogglePause: () => void;
  onChoose: (talk: number) => void;
};

// Marcel does what the last line says, and he is awake while somebody speaks.
const moodOf = (id: TalkLineKind = 'you'): Mood => (id === 'you' || id === 'marcel' ? 'awake' : id);

// What Marcel is doing goes away when the next line is there. All other lines stay.
const isSeen = (id: TalkLineKind, index: number, line: number): boolean => (id === 'reading' || id === 'writing' ? index === line : index <= line);

const Spoken: FC<Pick<AppWindowProps, 'speakers'> & { talk: Talk }> = ({ speakers, talk }) => (
  <ul data-spoken="true" className="sr-only">
    {talk.lines.map(({ id, title, text }) => (
      <li key={text}>
        {id === 'you' ? speakers.you : speakers.marcel}: {title && `${title}. `}
        {text}
      </li>
    ))}
  </ul>
);

Spoken.displayName = 'Spoken';

/**
 * A drawn desktop AI app. Marcel looks over its edge and does what the talk says. The visitor chooses the
 * kind of work at the side. The window has a fixed height, so no line moves the page. The talk is a drawing:
 * a screen reader gets it one time, complete, as a list.
 */
export const AppWindow: FC<AppWindowProps> = ({ windowTitle, note, choose, control, speakers, composer, talks, talk, line, spoken, paused, onTogglePause, onChoose }) => {
  const shown = talks.at(talk);
  const read = talks.at(spoken);
  const mood = moodOf(shown?.lines.at(line)?.id);
  return (
    <figure className={`relative ${paused ? '**:[animation-play-state:paused]!' : ''}`}>
      <Marcel key={mood} mood={mood} life="always" className="absolute right-[clamp(1rem,5vw,4.5rem)] bottom-full w-26 translate-y-[11%] md:w-[clamp(6.75rem,23vw,18.75rem)]" />
      <div className="relative grid h-157 grid-cols-[4.4rem_minmax(0,1fr)] overflow-hidden rounded-4xl bg-white shadow-window max-[23rem]:h-187 md:h-126 md:grid-cols-[6.5rem_minmax(0,1fr)] md:rounded-[2.25rem]">
        <div role="group" aria-label={choose} className="flex flex-col items-center gap-1.5 bg-side px-1.5 pt-5 md:px-3 md:pt-6">
          <WindowDots />
          <div className="mt-3 grid w-full gap-1.5">
            {talks.map(({ id, name }, index) => (
              <button
                key={id}
                type="button"
                aria-pressed={index === talk}
                onClick={() => onChoose(index)}
                className="grid min-h-11 cursor-pointer justify-items-center rounded-2xl pt-2 pb-1.5 text-xs font-medium text-soft transition-colors hover:bg-card focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ink aria-pressed:bg-picked aria-pressed:text-ink md:text-[0.81rem] not-aria-pressed:noscript:hidden"
              >
                <Marcel tone={id} life="always" className="size-10 md:size-11.5" />
                {name}
              </button>
            ))}
          </div>
        </div>
        <div className="flex min-h-0 flex-col">
          <div className="flex min-h-14 items-center justify-between pt-1.5 pr-1.5 pl-4 text-[0.95rem] text-soft md:pr-3.5 md:pl-7">
            <span aria-hidden="true">{windowTitle}</span>
            <PauseButton control={control} paused={paused} onToggle={onTogglePause} />
          </div>
          {read && <Spoken speakers={speakers} talk={read} />}
          {/* From the bottom up: a long talk loses its first lines, as in a real app, and a short one starts at the top. */}
          <div
            aria-hidden="true"
            className="relative flex min-h-0 flex-1 flex-col-reverse overflow-hidden px-3.5 pb-4 text-[1.06rem]/snug before:absolute before:inset-x-0 before:top-0 before:z-1 before:h-3 before:bg-linear-to-b before:from-white md:px-7 md:pb-5 md:text-lg/snug"
          >
            <div key={talk} className="mb-auto flex flex-col gap-2.5 pt-2.5">
              {shown?.lines.map((item, index) => (
                <TalkLine key={item.text} {...item} tone={shown.id} seen={isSeen(item.id, index, line)} />
              ))}
            </div>
          </div>
          <p aria-hidden="true" className="mx-3 mb-3.5 rounded-full bg-bubble px-5 py-3 text-[1.06rem] text-soft md:mx-5.5 md:mb-5.5">
            {composer}
          </p>
        </div>
      </div>
      <figcaption className="mt-4 text-[0.95rem] text-soft">{note}</figcaption>
    </figure>
  );
};

AppWindow.displayName = 'AppWindow';
