import { useState } from 'react';

/** Whether the visitor paused an animation. It plays until the visitor stops it. */
export const usePause = (): { paused: boolean; toggle: () => void } => {
  const [paused, setPaused] = useState(false);
  return { paused, toggle: () => setPaused((before) => !before) };
};
