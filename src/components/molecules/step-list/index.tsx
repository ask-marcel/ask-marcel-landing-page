import type { FC, ReactNode } from 'react';

export type Step = { title: string; desc: string };

export type StepListProps = {
  steps: Step[];
  /** What the visitor needs for the first step, shown inside it. */
  firstStepSlot?: ReactNode;
};

/** Numbered steps. The list is an ordered list, so a screen reader gives the numbers; the drawn ones are hidden from it. */
export const StepList: FC<StepListProps> = ({ steps, firstStepSlot }) => (
  <ol className="space-y-6 sm:space-y-8">
    {steps.map((step, index) => (
      <li key={step.title} className="flex gap-4 sm:gap-6">
        <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-950 text-base font-semibold text-white">
          {index + 1}
        </span>
        <div className="min-w-0 flex-1 pt-1">
          <h3 className="text-lg font-semibold text-primary-950">{step.title}</h3>
          <p className="mt-1 text-base leading-relaxed text-primary-700">{step.desc}</p>
          {index === 0 && firstStepSlot}
        </div>
      </li>
    ))}
  </ol>
);

StepList.displayName = 'StepList';
