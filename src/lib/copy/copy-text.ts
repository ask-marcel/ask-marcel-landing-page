export type CopyState = 'idle' | 'copied' | 'failed';

/** Puts a text on the clipboard. A browser can refuse, or have no clipboard: the visitor then marks the text. */
export const copyText = async (text: string, write: ((text: string) => Promise<void>) | undefined): Promise<CopyState> => {
  if (!write) return 'failed';
  return write(text).then(
    () => 'copied',
    () => 'failed'
  );
};
