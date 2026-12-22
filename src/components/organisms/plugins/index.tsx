import type { FC } from 'react';

export type PluginsProps = {
  title: string;
  description: string;
  planned: string;
  caution: string;
};

/** One short block: how to add a plugin, what is planned, and whom to trust. */
export const Plugins: FC<PluginsProps> = ({ title, description, planned, caution }) => (
  <section id="plugins" className="scroll-mt-16 border-t border-primary-200 bg-white py-12 sm:py-24">
    <div className="mx-auto max-w-2xl px-6 text-center lg:px-8">
      <h2 className="text-heading-xl font-semibold tracking-tight text-balance text-primary-950">{title}</h2>
      <p className="text-body-lg mt-4 text-pretty text-primary-700">{description}</p>
      <p className="mt-4 text-base font-medium text-pretty text-primary-950">{planned}</p>
      <p className="mt-4 text-sm text-pretty text-primary-700">{caution}</p>
    </div>
  </section>
);

Plugins.displayName = 'Plugins';
