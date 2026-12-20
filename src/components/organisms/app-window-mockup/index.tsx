import type { FC } from 'react';
import { CheckIcon } from '../../atoms/icons/check-icon';
import { WindowChrome } from '../../atoms/window-chrome';

export type AppWindowMockupProps = {
  windowTitle: string;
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
  composer: {
    placeholder: string;
  };
};

// Each step owns a position in the shared 10s cycle, dispatched through a switch so the
// styling stays a static prop-to-class map rather than an index lookup.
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

/**
 * A still life of the app, drawn rather than screenshotted. Decorative: it carries no
 * interactive elements and is hidden from assistive technology, since every claim it
 * makes visually is also written out in the surrounding copy.
 *
 * The conversation plays itself on a loop: the steps arrive in turn, the last one works
 * and then completes, the reply lands, and the card clears and starts again. An agent
 * narrating its own work is the product's claim, so the demo does the narrating instead
 * of describing it.
 *
 * Nothing here depends on state. The loop is CSS on a shared cycle, and the unanimated
 * state is the finished conversation, so a reduced-motion visitor gets the outcome
 * rather than an empty card.
 */
export const AppWindowMockup: FC<AppWindowMockupProps> = ({ windowTitle, sidebar, question, toolCard, reply, composer }) => (
  <div aria-hidden="true" className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-primary-200 bg-white shadow-xl">
    <WindowChrome title={windowTitle} />
    <div className="flex min-h-[34rem]">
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
                  // Spinner and tick share one grid cell so the swap costs no layout shift.
                  // The tick is the resting state; the spinner is revealed by the loop only
                  // while the step is actually in progress.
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
          <span className="text-sm text-primary-600">{composer.placeholder}</span>
        </div>
      </div>
    </div>
  </div>
);

AppWindowMockup.displayName = 'AppWindowMockup';
