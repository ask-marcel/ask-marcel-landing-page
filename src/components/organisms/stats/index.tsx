import type { FC } from 'react';
import { SectionHeader } from '../../molecules/section-header';

export type StatItem = {
  data: string;
  desc: string;
};

export type StatsProps = {
  title: string;
  description: string;
  stats: StatItem[];
};

const Stats: FC<StatsProps> = ({ title, description, stats }) => (
  <section className="py-16 lg:py-20">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <SectionHeader title={title} description={description} />
      <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item) => (
          <li key={item.data}>
            <div className="rounded-md bg-white p-8">
              <h3 className="mb-4 text-5xl font-bold text-accent-800 md:text-6xl">{item.data}</h3>
              <p className="text-sm leading-relaxed text-primary-700">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

Stats.displayName = 'Stats';

export default Stats;
