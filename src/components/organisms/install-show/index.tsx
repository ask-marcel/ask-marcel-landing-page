import type { FC, ReactNode, Ref } from 'react';
import type { PauseButtonProps } from '../../atoms/pause-button';
import { PauseButton } from '../../atoms/pause-button';
import { Disclosure } from '../../molecules/disclosure';
import type { InstallFrame, InstallWindowProps } from '../../molecules/install-window';
import { InstallWindow } from '../../molecules/install-window';
import type { LinkComponent } from '../../types';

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
  /** The facts and the files, before the film. */
  children?: ReactNode;
  /** A short warning on the files. */
  filesNote?: string;
  /** The quiet link at the end of the steps. Absent while there is no release. */
  help?: { name: string; Link: LinkComponent };
};

/**
 * The files, the film and the steps, in one part of the page. Where there is room the film stands beside the
 * files. On a phone it comes directly below them. The three stills need the full width, so they stand below too.
 */
export const InstallShow: FC<InstallShowProps> = (props) => {
  const { words, spoken, note, control, screen, frame, stills, allSteps, requirements, steps, paused, onTogglePause, place, children, filesNote, help } = props;
  const titles = [words.drop, words.say, words.done];
  return (
    <section id="install" className="mx-auto max-w-310 -scroll-mt-16 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:-scroll-mt-24 md:px-6">
      <div className="rounded-4xl bg-card px-3 pt-6.5 pb-5 max-md:-mx-1.5 md:rounded-card md:px-14 md:py-11">
        <h2 className="mb-5 flex justify-between px-1.5 text-film font-medium md:mb-8 md:justify-start md:gap-[0.28em] md:px-0 md:text-section">
          {titles.map((title, index) => (
            <span key={title} className={`block transition-colors duration-300 motion-reduce:text-ink noscript:text-ink ${index === frame.word ? 'text-ink' : 'text-dim'}`}>
              {title}{' '}
            </span>
          ))}
        </h2>
        <div className="grid gap-x-12 gap-y-4 motion-reduce:grid-cols-1! lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)] lg:grid-rows-[auto_1fr] noscript:grid-cols-1!">
          {children}
          <div
            id="how"
            className="mt-2 motion-reduce:mt-6! lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:motion-reduce:col-auto lg:motion-reduce:row-auto noscript:mt-6! lg:noscript:col-auto lg:noscript:row-auto"
          >
            <div ref={place} className={`motion-reduce:hidden noscript:hidden ${paused ? '**:[animation-play-state:paused]!' : ''}`}>
              <InstallWindow {...screen} frame={frame} control={<PauseButton control={control} paused={paused} onToggle={onTogglePause} />} />
            </div>
            <div className="hidden items-start gap-5 motion-reduce:grid min-[68.75rem]:grid-cols-3 noscript:grid">
              {stills.map((still) => (
                <div key={still.word}>
                  <p aria-hidden="true" className="mb-3 px-1.5 text-3xl font-medium tracking-tight">
                    {titles.at(still.word)}
                  </p>
                  <InstallWindow {...screen} frame={still} still />
                </div>
              ))}
            </div>
            <p className="sr-only">{spoken}</p>
            <p className="mt-4 text-soft max-md:px-1.5">{note}</p>
          </div>
          {filesNote && <p className="text-soft max-md:px-1.5">{filesNote}</p>}
        </div>
      </div>
      <div className="mt-2 max-md:-mx-1.5">
        <Disclosure title={allSteps}>
          <p>{requirements}</p>
          <ol className="grid list-decimal gap-3 pl-5">
            {steps.map(({ title, desc }) => (
              <li key={title}>
                <b className="font-semibold text-ink">{title}.</b> {desc}
              </li>
            ))}
          </ol>
          {help && (
            <p>
              <help.Link className="inline-flex min-h-11 items-center rounded-xl text-ink underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink">
                {help.name}
              </help.Link>
            </p>
          )}
        </Disclosure>
      </div>
    </section>
  );
};

InstallShow.displayName = 'InstallShow';
