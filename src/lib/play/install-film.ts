import type { InstallFrame } from '../../components/molecules/install-window';

/** One moment of the film and how long it stays, in milliseconds. */
export type FilmStep = { wait: number; frame: InstallFrame };

const empty: InstallFrame = { word: 0, zip: 'far', typed: '', sent: false, did: 0, marcel: 'away' };
const near: InstallFrame = { ...empty, zip: 'near' };
const written = (typed: string): InstallFrame => ({ ...empty, word: 1, zip: 'dropped', typed });
const sent = (did: number, marcel: InstallFrame['marcel'] = 'away'): InstallFrame => ({ ...empty, word: 2, zip: 'gone', sent: true, did, marcel });

/** Drop the file, write the sentence, done. The components draw a moment; the movement between two moments is CSS. */
export const installFilm = (message: string, steps: number): FilmStep[] => [
  { wait: 500, frame: empty },
  { wait: 1700, frame: near },
  { wait: 700, frame: written('') },
  ...Array.from(message, (_, index) => ({ wait: 45, frame: written(message.slice(0, index + 1)) })),
  { wait: 700, frame: written(message) },
  { wait: 600, frame: sent(0) },
  ...Array.from({ length: steps }, (_, index) => ({ wait: 500, frame: sent(index + 1) })),
  { wait: 700, frame: sent(steps, 'asleep') },
  { wait: 3600, frame: sent(steps, 'awake') },
];

export const filmStills = (message: string, steps: number): InstallFrame[] => [near, written(message), sent(steps, 'awake')];
