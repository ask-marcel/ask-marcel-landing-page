import type { FC } from 'react';
import { Marcel } from '../../atoms/marcel';
import type { RowsProps } from '../../molecules/rows-screen';
import { Rows } from '../../molecules/rows-screen';

export type HabitExampleProps = { title: string; rule: string; before: RowsProps; after: RowsProps };

const screen = 'rounded-3xl py-5 pl-6 text-[1.06rem]/snug';

/** The same Monday two times, with the one line of the plugin between them. */
export const HabitExample: FC<HabitExampleProps> = ({ title, rule, before, after }) => (
  <section className="relative mx-auto max-w-310 px-5 pt-26 md:px-6 md:pt-22">
    <Marcel tone="slides" mood="writing" life="always" className="absolute top-2 right-9 w-28 md:-top-54 md:right-20 md:w-86" />
    <div className="relative rounded-4xl bg-card px-4 pt-7 pb-5 max-md:-mx-1.5 md:rounded-card md:px-14 md:py-12">
      <h2 className="text-section font-medium text-balance max-md:px-2">{title}</h2>
      <div className="mt-7 grid items-center gap-5 md:mt-10 md:grid-cols-2 md:gap-x-10">
        <div className={`${screen} border-[1.5px] border-dashed border-edge text-soft **:font-normal`}>
          <Rows {...before} wide />
        </div>
        <div className="grid gap-5">
          <div className="flex items-end gap-3">
            <Marcel tone="slides" mood="reading" className="size-17 md:size-21" />
            <p className="mb-2 rounded-3xl rounded-bl-lg bg-ink px-5 py-3 text-lg/snug font-medium text-pretty text-white">{rule}</p>
          </div>
          <div className={`${screen} bg-white shadow-screen`}>
            <Rows {...after} />
          </div>
        </div>
      </div>
    </div>
  </section>
);

HabitExample.displayName = 'HabitExample';
