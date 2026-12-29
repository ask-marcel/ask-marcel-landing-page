import type { FC, ReactNode } from 'react';
import { ArrowDownIcon } from '../../atoms/icons/arrow-down-icon';

export type PluginCardProps = {
  title: string;
  /** What the visitor gets. */
  gets: string;
  before: string;
  after: string;
  reads: string;
  changes: string;
  /** The whole file, as it is. */
  text: string;
  words: { before: string; after: string; reads: string; changes: string; whole: string; exact: string };
  /** The plugin needs facts of the visitor before it is on. */
  table?: string;
  /** The sentence to copy. */
  children: ReactNode;
};

/** The last card of an odd number takes the full width, with before and after side by side, so no half stays empty. */
export const PluginCard: FC<PluginCardProps> = ({ title, gets, before, after, reads, changes, text, words, table, children }) => (
  <article className="@container flex flex-col rounded-4xl bg-card p-6 md:rounded-card md:p-9 md:last:odd:col-span-2">
    <h4 className="text-title font-medium">{title}</h4>
    <p className="mt-2 text-lg/snug text-pretty text-text md:text-[1.19rem]/snug">{gets}</p>
    <dl className="my-6 grid gap-2 @3xl:grid-cols-2 @3xl:gap-4">
      <div className="mr-8 rounded-3xl rounded-bl-lg border-[1.5px] border-dashed border-edge px-5 py-3 text-soft @3xl:mr-0">
        <dt className="text-sm">{words.before}</dt>
        <dd>{before}</dd>
      </div>
      <div className="ml-8 rounded-3xl rounded-br-lg bg-ink px-5 py-3 text-white @3xl:ml-0">
        <dt className="text-sm text-rail">{words.after}</dt>
        <dd className="font-medium">{after}</dd>
      </div>
    </dl>
    <div className="mt-auto">
      {children}
      {table && <p className="mt-3 px-1 text-[0.95rem]/normal font-medium">{table}</p>}
      <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 px-1 text-[0.95rem]/normal text-soft">
        <dt className="font-medium text-ink">{words.reads}</dt>
        <dd>{reads}</dd>
        <dt className="font-medium text-ink">{words.changes}</dt>
        <dd>{changes}</dd>
      </dl>
      <details className="group mt-1.5">
        <summary className="-mb-2 flex min-h-11 w-fit cursor-pointer list-none items-center gap-2 rounded-xl px-1 text-[0.95rem] font-medium underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink [&::-webkit-details-marker]:hidden">
          {words.whole}
          <ArrowDownIcon className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </summary>
        <p className="mt-5 px-1 text-[0.95rem] font-medium">{words.exact}</p>
        <pre className="mt-2.5 max-w-190 rounded-3xl bg-white p-5 font-sans text-[0.95rem]/relaxed wrap-break-word whitespace-pre-wrap text-text">{text}</pre>
      </details>
    </div>
  </article>
);

PluginCard.displayName = 'PluginCard';
