import type { FC } from 'react';

export type PauseButtonProps = {
  /** The words on the button, and what it stops, for a screen reader. */
  control: { pause: string; play: string; what: string };
  paused: boolean;
  onToggle: () => void;
};

/** Stops a film that plays without an end. With less motion, or with no script, nothing plays, so there is no button. */
export const PauseButton: FC<PauseButtonProps> = ({ control, paused, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    className="min-h-11 min-w-16 cursor-pointer rounded-xl px-2.5 text-[0.95rem] font-medium text-ink focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-ink motion-reduce:hidden noscript:hidden"
  >
    {paused ? control.play : control.pause}
    <span className="sr-only"> {control.what}</span>
  </button>
);

PauseButton.displayName = 'PauseButton';
