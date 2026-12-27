import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

const subscribe = (onChange: () => void): (() => void) => {
  const media = globalThis.matchMedia(query);
  media.addEventListener('change', onChange);
  return (): void => media.removeEventListener('change', onChange);
};

/** Whether the visitor asked the computer for less motion. */
export const useCalm = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => globalThis.matchMedia(query).matches,
    () => false
  );
