import type { FC, JSX, ReactNode } from 'react';
import { SectionHeader } from '../../molecules/section-header';

export type PrivacyItem = {
  icon: JSX.Element;
  title: string;
  desc: string;
};

export type PrivacyProps = {
  title: string;
  description: string;
  items: PrivacyItem[];
  mockupSlot?: ReactNode;
};

const Privacy: FC<PrivacyProps> = ({ title, description, items, mockupSlot }) => (
  <section id="privacy" className="border-t border-primary-200 bg-primary-50 py-12 sm:py-28">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <SectionHeader title={title} description={description} />
      <div className={`mx-auto max-w-6xl ${mockupSlot ? 'grid items-center gap-12 lg:grid-cols-2 lg:gap-16' : ''}`}>
        <ul className={mockupSlot ? 'space-y-8' : 'grid gap-x-16 gap-y-6 sm:gap-y-10 md:grid-cols-2'}>
          {items.map((item) => (
            <li key={item.title} className="flex gap-4">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md border border-primary-200 bg-white text-primary-900">{item.icon}</span>
              <div>
                <h3 className="mb-1 text-base font-semibold text-primary-950">{item.title}</h3>
                <p className="text-base leading-relaxed text-primary-700">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
        {mockupSlot}
      </div>
    </div>
  </section>
);

Privacy.displayName = 'Privacy';

export default Privacy;
