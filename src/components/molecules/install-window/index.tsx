import type { FC, ReactNode } from 'react';
import { ArrowDownIcon } from '../../atoms/icons/arrow-down-icon';
import { PointerIcon } from '../../atoms/icons/pointer-icon';
import { ZipIcon } from '../../atoms/icons/zip-icon';
import { Marcel } from '../../atoms/marcel';
import { WindowDots } from '../../atoms/window-dots';
import { lookOf } from '../../look';

/** One moment of the install film. */
export type InstallFrame = {
  /** Which of the three words of the headline is on. */
  word: 0 | 1 | 2;
  /** The file: far from the box, over it, in it, or sent. */
  zip: 'far' | 'near' | 'dropped' | 'gone';
  typed: string;
  sent: boolean;
  /** How many steps of the install are done. */
  did: number;
  marcel: 'away' | 'asleep' | 'awake';
};

export type InstallWindowProps = {
  windowTitle: string;
  file: string;
  message: string;
  hint: string;
  did: string[];
  ready: string;
  frame: InstallFrame;
  /** A still picture of a window with no talk yet is lower. The window that plays keeps one height. */
  still?: boolean;
  /** The pause button, in the window that plays. */
  control?: ReactNode;
};

const flights = lookOf<InstallFrame['zip']>({
  far: 'translate-x-[min(20rem,55cqw)] -translate-y-14 rotate-9 opacity-0',
  near: 'opacity-100 transition-[translate,rotate,opacity] duration-1300 ease-in-out',
  dropped: 'opacity-0',
  gone: 'opacity-0',
});

const come = 'transition-[opacity,translate] duration-300 motion-reduce:transition-none';
const seenIf = (seen: boolean): string => (seen ? 'opacity-100' : 'translate-y-3 opacity-0');

const FileChip: FC<{ file: string }> = ({ file }) => (
  <span className="flex w-max items-center gap-2 rounded-xl bg-white py-1.5 pr-3 pl-2 text-[0.95rem] font-semibold text-ink">
    <ZipIcon className="h-5.5 w-4.5" />
    {file}
  </span>
);

FileChip.displayName = 'FileChip';

/**
 * The drawn window of the install. Its height never changes. The message box starts in the middle, as in an
 * app with no talk yet, and goes down when the message is sent, so the window has no large empty part.
 */
export const InstallWindow: FC<InstallWindowProps> = ({ windowTitle, file, message, hint, did, ready, frame, still = false, control }) => {
  const { zip, typed, sent, marcel } = frame;
  return (
    <div className="@container overflow-hidden rounded-3xl bg-white shadow-screen md:rounded-4xl">
      <div className="grid min-h-13 grid-cols-[1fr_auto_1fr] items-center pr-1.5 pl-5 text-[0.95rem] text-soft">
        <WindowDots />
        <span aria-hidden="true">{windowTitle}</span>
        <div className="flex justify-end">{control}</div>
      </div>
      <div aria-hidden="true" className={`relative h-91 text-base/snug @max-[18.5rem]:h-110 @md:h-76 ${still && !sent ? 'h-50!' : ''}`}>
        <div className="absolute inset-x-4 top-1 flex flex-col gap-3">
          <div className={`grid max-w-[92%] gap-2 self-end rounded-3xl rounded-br-lg bg-ink py-2.5 pr-4.5 pl-3 text-white ${come} ${seenIf(sent)}`}>
            <FileChip file={file} />
            <span className="pl-1.5">{message}</span>
          </div>
          <ul className="flex flex-wrap gap-x-4 gap-y-0.5 pl-1 text-soft">
            {did.map((step, index) => (
              <li key={step} className={`${come} ${seenIf(index < frame.did)}`}>
                {step}
              </li>
            ))}
          </ul>
          <div className={`flex items-center gap-3 ${come} ${seenIf(marcel !== 'away')}`}>
            <Marcel key={marcel} asleep={marcel === 'asleep'} life={marcel === 'awake' ? 'always' : 'none'} className="size-16 @md:size-18" />
            <p className={`rounded-3xl rounded-bl-lg bg-bubble px-4 py-2.5 font-semibold ${come} ${seenIf(marcel === 'awake')}`}>{ready}</p>
          </div>
        </div>

        <div
          className={`absolute inset-x-4 flex items-end gap-3 rounded-3xl p-3 transition-[bottom,height,background-color,box-shadow] duration-500 motion-reduce:transition-none ${sent ? 'bottom-4 h-17' : 'bottom-[calc(50%-3.5rem)] h-31 @max-[18.5rem]:h-37'} ${zip === 'near' ? 'bg-you-soft inset-ring-3 inset-ring-you' : 'bg-bubble'}`}
        >
          <div className="grid min-h-11 flex-1 content-end gap-2 pb-2">
            {zip === 'dropped' && <FileChip file={file} />}
            <p className={`pl-1.5 ${typed ? 'text-ink' : 'text-soft'}`}>
              {typed || hint}
              {zip === 'dropped' && <i className="ml-0.5 inline-block h-[1.1em] w-0.5 bg-ink align-[-0.2em]" />}
            </p>
          </div>
          <span className={`grid size-11 shrink-0 place-items-center rounded-full text-white transition-colors ${zip === 'dropped' ? 'bg-ink' : 'bg-rail'}`}>
            <ArrowDownIcon className="size-5 rotate-180" />
          </span>
        </div>

        <div
          className={`absolute bottom-[calc(50%-1.5rem)] left-8 grid justify-items-center gap-1.5 rounded-3xl bg-white px-4 pt-3.5 pb-2.5 text-[0.95rem] font-semibold shadow-pill ${flights(zip)}`}
        >
          <ZipIcon className="h-14 w-12" />
          {file}
          <PointerIcon className="absolute -right-2 -bottom-3.5 size-7.5" />
        </div>
      </div>
    </div>
  );
};

InstallWindow.displayName = 'InstallWindow';
