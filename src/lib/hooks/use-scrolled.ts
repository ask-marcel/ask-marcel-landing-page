import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void): (() => void) => {
  globalThis.addEventListener('scroll', onChange, { passive: true });
  return (): void => globalThis.removeEventListener('scroll', onChange);
};

/** Whether the visitor left the top of the page. */
export const useScrolled = (): boolean =>
  useSyncExternalStore(
    subscribe,
    () => globalThis.scrollY > 60,
    () => false
  );
