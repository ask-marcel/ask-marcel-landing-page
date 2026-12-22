import type { FC } from 'react';
import { CheckIcon } from '../../atoms/icons/check-icon';

export type DecisionOption = {
  label: string;
  /** Only the option that the agent proposes has one. */
  advice: string;
  risk: string;
  execution: string[];
};

export type DecisionDemoProps = {
  title: string;
  note: string;
  decisionLabel: string;
  executionLabel: string;
  question: string;
  context: string;
  options: DecisionOption[];
  footnote: string;
  selected: number;
  onSelect: (index: number) => void;
};

/**
 * One decision that the visitor can take. The options are native radio buttons, so the arrow keys work,
 * and the prepared work is a live region, so a screen reader hears what the choice changes.
 */
export const DecisionDemo: FC<DecisionDemoProps> = ({ title, note, decisionLabel, executionLabel, question, context, options, footnote, selected, onSelect }) => (
  <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-primary-300 bg-white text-left shadow-xl">
    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-primary-200 px-5 py-3 sm:px-8 sm:py-4">
      <h2 className="text-base font-semibold text-primary-950">{title}</h2>
      <p className="text-sm text-primary-700">{note}</p>
    </div>
    <div className="grid md:grid-cols-[3fr_2fr]">
      <fieldset className="min-w-0 p-5 sm:p-8">
        <legend className="float-left w-full">
          <span className="block text-sm font-semibold text-accent-600">{decisionLabel}</span>
          <span className="mt-2 block text-xl font-semibold text-balance text-primary-950">{question}</span>
        </legend>
        <p className="clear-both pt-2 text-base leading-relaxed text-primary-700">{context}</p>
        <div className="mt-4 space-y-2">
          {options.map((option, index) => (
            <label
              key={option.label}
              className="flex cursor-pointer gap-3 rounded-md border border-primary-300 px-4 py-3 transition-colors hover:border-primary-600 has-checked:border-primary-950 has-checked:bg-primary-50 has-focus-visible:ring-2 has-focus-visible:ring-primary-900 has-focus-visible:ring-offset-2"
            >
              <input
                type="radio"
                name="decision"
                className="mt-1 size-4 shrink-0 accent-primary-950"
                aria-labelledby={`decision-${index}`}
                aria-describedby={`decision-${index}-risk`}
                checked={index === selected}
                onChange={() => onSelect(index)}
              />
              <span className="min-w-0">
                <span id={`decision-${index}`} className="flex flex-wrap items-baseline gap-x-3 text-base font-semibold text-primary-950">
                  {option.label}
                  {option.advice && <span className="text-sm font-medium text-accent-600">{option.advice}</span>}
                </span>
                <span id={`decision-${index}-risk`} className="block text-sm leading-relaxed text-primary-700">
                  {option.risk}
                </span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col justify-between gap-5 bg-primary-950 p-5 text-white sm:p-8">
        <div aria-live="polite">
          <h3 className="text-sm font-semibold text-primary-300">{executionLabel}</h3>
          <ul className="mt-4 space-y-3 sm:space-y-5">
            {(options.at(selected)?.execution ?? []).map((item) => (
              <li key={item} className="flex gap-3 text-base leading-relaxed">
                <span aria-hidden="true">
                  <CheckIcon className="mt-1 size-5 shrink-0" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="border-t border-primary-700 pt-4 text-sm text-primary-200">{footnote}</p>
      </div>
    </div>
  </div>
);

DecisionDemo.displayName = 'DecisionDemo';
