import type { FC } from 'react';
import { RuleMark } from '../../atoms/rule-mark';

export type PluginStepsProps = { title: string; items: { title: string; desc: string }[]; note: string };

export const PluginSteps: FC<PluginStepsProps> = ({ title, items, note }) => (
  <section className="mx-auto max-w-310 px-5 pt-[clamp(5.25rem,9vw,8.5rem)] md:px-6">
    <RuleMark />
    <h2 className="text-section font-medium text-balance">{title}</h2>
    <ol className="mt-8 grid gap-7 md:mt-11 md:grid-cols-3 md:gap-10">
      {items.map((step, index) => (
        <li key={step.title} className="flex gap-5 md:block">
          <span aria-hidden="true" className="grid size-13 shrink-0 place-items-center rounded-full bg-slides text-2xl font-medium">
            {index + 1}
          </span>
          <div className="md:mt-5">
            <h3 className="text-title font-medium">{step.title}</h3>
            <p className="mt-1.5 max-w-90 text-lg/snug text-pretty text-text">{step.desc}</p>
          </div>
        </li>
      ))}
    </ol>
    <p className="mt-8 text-soft">{note}</p>
  </section>
);

PluginSteps.displayName = 'PluginSteps';
