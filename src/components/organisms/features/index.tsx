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

const Features: FC<FeaturesProps> = ({ sectionTitle, introText, features }) => {
  return (
    <section id="features" className="bg-primary-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader title={sectionTitle} description={introText} />
        <ul className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((item) => (
            <li key={item.title}>
              <div className="h-full rounded-md border border-primary-200 bg-white p-6">
                <div className="mb-4 inline-flex size-12 items-center justify-center rounded-md bg-primary-900 text-white">{item.icon}</div>

                <h3 className="mb-2 text-lg font-semibold text-primary-950">{item.title}</h3>
                <p className="text-sm leading-relaxed text-primary-700">{item.desc}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Features;
