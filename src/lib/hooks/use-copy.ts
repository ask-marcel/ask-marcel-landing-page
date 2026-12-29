import { useCallback, useEffect, useState } from 'react';
import type { CopyState } from '../copy/copy-text';
import { copyText } from '../copy/copy-text';

const shownFor = 4000;

/** Copies a text, and says for a short time how that went. */
export const useCopy = (text: string): { state: CopyState; copy: () => void } => {
  const [state, setState] = useState<CopyState>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const timer = setTimeout(() => setState('idle'), shownFor);
    return (): void => clearTimeout(timer);
  }, [state]);

  const copy = useCallback((): void => {
    const { clipboard } = navigator as Partial<Pick<Navigator, 'clipboard'>>;
    void copyText(text, clipboard && ((words): Promise<void> => clipboard.writeText(words))).then(setState);
  }, [text]);

  return { state, copy };
};
