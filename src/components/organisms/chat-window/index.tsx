import type { FC } from 'react';
import { CheckIcon } from '../../atoms/icons/check-icon';
import { WindowChrome } from '../../atoms/window-chrome';

export type ChatWindowProps = {
  windowTitle: string;
  /** Says that the conversation is invented. */
  note: string;
  /** The words on the control, and the rest of its name for a screen reader. */
  control: { pause: string; play: string; what: string };
  paused: boolean;
  onTogglePause: () => void;
  sidebar: {
    header: string;
    items: { label: string; active: boolean }[];
  };
  question: string;
  toolCard: {
    title: string;
    items: { label: string; done: boolean }[];
  };
  reply: string;
  composer: string;
};

// Each step owns a position in the shared 10s cycle. A switch keeps the styling a static
// map from prop to class.
const stepLoopClass = (index: number): string => {
  switch (index) {
    case 0:
      return 'motion-safe:animate-demo-step-1';
    case 1:
      return 'motion-safe:animate-demo-step-2';
    default:
      return 'motion-safe:animate-demo-step-3';
  }
};

type PlayControlProps = Pick<ChatWindowProps, 'control' | 'paused' | 'onTogglePause'>;

const PlayControl: FC<PlayControlProps> = ({ control, paused, onTogglePause }) => (
  <button
    type="button"
    onClick={onTogglePause}
    className="-my-3 -mr-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-md px-2 text-xs font-medium text-primary-700 hover:text-primary-950 focus-visible:ring-2 focus-visible:ring-primary-900 focus-visible:outline-none focus-visible:ring-inset motion-reduce:hidden"
  >
    {paused ? control.play : control.pause}
    <span className="sr-only"> {control.what}</span>
  </button>
);

PlayControl.displayName = 'PlayControl';

/**
 * A drawn chat in a desktop AI app. It plays itself on a loop: the steps arrive in turn, the
 * last one works and then completes, the reply lands, and the card clears and starts again.
 *
 * The loop is CSS on a shared cycle, and the state without movement is the finished
 * conversation, so a visitor who asks for less motion gets the outcome and not an empty
 * card. Only the pause is state, and it comes from outside.
 *
 * The drawing is hidden from assistive technology. The conversation follows it once as text.
 */
export const ChatWindow: FC<ChatWindowProps> = ({ windowTitle, note, control, paused, onTogglePause, sidebar, question, toolCard, reply, composer }) => (
  <figure className={paused ? '**:[animation-play-state:paused]!' : undefined}>
    <div className="relative mx-auto max-w-5xl overflow-hidden rounded-xl border border-primary-200 bg-white text-left shadow-xl">
      <WindowChrome title={windowTitle} action={<PlayControl control={control} paused={paused} onTogglePause={onTogglePause} />} />
      <div aria-hidden="true" className="flex sm:min-h-136">
        <div className="hidden w-56 shrink-0 border-r border-primary-100 bg-primary-50 p-4 sm:block">
          <p className="mb-2 px-2 text-xs font-semibold tracking-wide text-primary-700 uppercase">{sidebar.header}</p>
          <ul className="space-y-1">
            {sidebar.items.map((item) => (
              <li
                key={item.label}
                className={item.active ? 'rounded-md bg-white px-2.5 py-2 text-sm font-medium text-primary-950 shadow-xs' : 'rounded-md px-2.5 py-2 text-sm text-primary-700'}
              >
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-4 p-5">
          <div className="flex justify-end">
            <p className="max-w-[46ch] rounded-2xl rounded-br-sm bg-primary-950 px-4 py-2.5 text-sm text-white">{question}</p>
          </div>

          <div className="rounded-lg border border-primary-200 bg-primary-50 p-4">
            <p className="mb-2.5 text-xs font-semibold text-primary-700">{toolCard.title}</p>
            <ul className="space-y-1.5">
              {toolCard.items.map((item, index) => (
                <li key={item.label} className={`flex items-center gap-2.5 text-sm ${stepLoopClass(index)}`}>
                  {item.done ? (
                    <span className="text-accent-700">
                      <CheckIcon className="size-3.5" />
                    </span>
                  ) : (
                    // Spinner and tick share one grid cell, so the swap moves nothing. The tick is
                    // the resting state; the loop shows the spinner only while the step is at work.
                    <span className="grid size-3.5 shrink-0 place-items-center">
                      <span className="col-start-1 row-start-1 text-accent-700 motion-safe:animate-demo-check">
                        <CheckIcon className="size-3.5" />
                      </span>
                      <span className="col-start-1 row-start-1 opacity-0 motion-safe:animate-demo-spinner">
                        <span className="block size-3.5 rounded-full border-2 border-primary-300 border-t-accent-700 motion-safe:animate-spin" />
                      </span>
                    </span>
                  )}
                  <span className="text-primary-900">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="max-w-[64ch] rounded-2xl rounded-bl-sm border border-primary-200 bg-white px-4 py-2.5 text-sm leading-relaxed text-primary-800 motion-safe:animate-demo-reply">
            {reply}
          </p>

          <div className="mt-1 rounded-lg border border-primary-200 px-4 py-3">
            <span className="text-sm text-primary-600">{composer}</span>
          </div>
        </div>
      </div>

      <div data-spoken="true" className="sr-only">
        <p>{question}</p>
        <ul>
          {toolCard.items.map((item) => (
            <li key={item.label}>{item.label}</li>
          ))}
        </ul>
        <p>{reply}</p>
      </div>
    </div>
    <figcaption className="mt-3 text-center text-sm text-primary-700">{note}</figcaption>
  </figure>
);

ChatWindow.displayName = 'ChatWindow';
