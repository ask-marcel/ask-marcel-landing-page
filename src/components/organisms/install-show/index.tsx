import type { FC, Ref } from 'react';
import type { PauseButtonProps } from '../../atoms/pause-button';
import { PauseButton } from '../../atoms/pause-button';
import { Disclosure } from '../../molecules/disclosure';
import type { InstallFrame, InstallWindowProps } from '../../molecules/install-window';
import { InstallWindow } from '../../molecules/install-window';

export type InstallShowProps = {
  words: { drop: string; say: string; done: string };
  /** The film in words, for a screen reader. */
  spoken: string;
  /** What the film leaves out. */
  note: string;
  control: PauseButtonProps['control'];
  screen: Omit<InstallWindowProps, 'frame' | 'control'>;
  frame: InstallFrame;
  /** One picture for each word, for a visitor who asks for less motion. */
  stills: InstallFrame[];
  allSteps: string;
  requirements: string;
  steps: { title: string; desc: string }[];
  paused: boolean;
  onTogglePause: () => void;
  place: Ref<HTMLDivElement>;
};

export const InstallShow: FC<InstallShowProps> = ({ words, spoken, note, control, screen, frame, stills, allSteps, requirements, steps, paused, onTogglePause, place }) => {
  const titles = [words.drop, words.say, words.done];
  return (
    <section id="how" className="mx-auto max-w-310 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
      <div className="grid items-center gap-5 rounded-4xl bg-card px-3 pt-6.5 pb-3 motion-reduce:block max-md:-mx-1.5 md:grid-cols-[auto_minmax(0,38rem)] md:justify-between md:gap-12 md:rounded-card md:px-14 md:py-11 noscript:block">
        <h2 className="flex justify-between px-1.5 text-film font-medium motion-reduce:sr-only md:block md:px-0 noscript:sr-only">
          {titles.map((title, index) => (
            <span key={title} className={`block transition-colors duration-300 ${index === frame.word ? 'text-ink' : 'text-dim'}`}>
              {title}{' '}
            </span>
          ))}
        </h2>
        <div ref={place} className={`motion-reduce:hidden noscript:hidden ${paused ? '**:[animation-play-state:paused]!' : ''}`}>
          <InstallWindow {...screen} frame={frame} control={<PauseButton control={control} paused={paused} onToggle={onTogglePause} />} />
        </div>
        <div className="hidden items-start gap-5 motion-reduce:grid min-[68.75rem]:grid-cols-3 noscript:grid">
          {stills.map((still) => (
            <div key={still.word}>
              <p aria-hidden="true" className="mb-3 px-1.5 text-4xl font-medium tracking-tight">
                {titles.at(still.word)}
              </p>
              <InstallWindow {...screen} frame={still} still />
            </div>
          ))}
        </div>
        <p className="sr-only">{spoken}</p>
      </div>
      <p className="mt-5 max-w-190 text-soft">{note}</p>
      <div className="mt-3.5 max-w-190 max-md:-mx-1.5">
        <Disclosure title={allSteps}>
          <p>{requirements}</p>
          <ol className="grid list-decimal gap-3 pl-5">
            {steps.map(({ title, desc }) => (
              <li key={title}>
                <b className="font-semibold text-ink">{title}.</b> {desc}
              </li>
            ))}
          </ol>
        </Disclosure>
      </div>
    </section>
  );
};

InstallShow.displayName = 'InstallShow';
