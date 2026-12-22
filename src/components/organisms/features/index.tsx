import type { FC, JSX } from 'react';
import { SectionHeader } from '../../molecules/section-header';

export type FeatureItem = {
  icon: JSX.Element;
  title: string;
  desc: string;
};

export type FeaturesProps = {
  sectionTitle: string;
  introText: string;
  features: FeatureItem[];
};

const Features: FC<FeaturesProps> = ({ sectionTitle, introText, features }) => (
  <section id="features" className="scroll-mt-16 bg-primary-50 py-12 sm:py-28">
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <SectionHeader title={sectionTitle} description={introText} />
      <ul className="mx-auto grid max-w-6xl gap-x-12 gap-y-4 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
        {features.map((item) => (
          <li key={item.title} className="flex gap-4">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-md bg-primary-900 text-white">{item.icon}</span>
            <div>
              <h3 className="text-lg font-semibold text-primary-950">{item.title}</h3>
              <p className="text-base leading-relaxed text-primary-700">{item.desc}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Features;
