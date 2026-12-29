import type { FC } from 'react';

export type CopyLineProps = {
  sentence: string;
  /** What the button says now. */
  label: string;
  /** What the button copies, for a screen reader. */
  what: string;
  done: boolean;
  onCopy: () => void;
};

/** A sentence to say to the agent. One click marks all of it, so it can be copied by hand too. A button with long words goes below. */
export const CopyLine: FC<CopyLineProps> = ({ sentence, label, what, done, onCopy }) => (
  <div className="flex flex-wrap items-center gap-x-3 rounded-3xl bg-white p-2 pl-5 shadow-pill">
    <p className="min-w-26 flex-1 py-2 text-[1.06rem]/snug font-medium select-all">{sentence}</p>
    <button
      type="button"
      onClick={onCopy}
      className={`ml-auto min-h-11.5 shrink-0 cursor-pointer rounded-[1.1rem] px-5 font-medium transition-colors focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink noscript:hidden ${done ? 'bg-tasks text-ink' : 'bg-ink text-white hover:bg-ink-hover'}`}
    >
      <span aria-live="polite">{label}</span>
      <span className="sr-only"> {what}</span>
    </button>
  </div>
);

CopyLine.displayName = 'CopyLine';
