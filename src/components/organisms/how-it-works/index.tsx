import type { AnchorHTMLAttributes, ComponentType, FC } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { SectionHeader } from '../../molecules/section-header';

export type HowItWorksStep = {
  number: string;
  title: string;
  description: string;
  time: string;
};

export type HowItWorksProps = {
  title: string;
  description: string;
  steps: HowItWorksStep[];
  cta: {
    text: string;
    href: string;
    subtext: string;
  };
  CtaLink: ComponentType<AnchorHTMLAttributes<HTMLAnchorElement>>;
};

const HowItWorks: FC<HowItWorksProps> = ({ title, description, steps, cta, CtaLink }) => {
  return (
    <section id="how-it-works" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader title={title} description={description} />
        <div className="mx-auto mt-16 max-w-4xl">
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                {/* Connector line for desktop */}
                {<div className="absolute top-12 left-1/2 hidden h-0.5 w-full -translate-x-1/2 bg-primary-200 md:block" />}
                <div className="relative text-center">
                  {/* Step number badge */}
                  <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary-900 text-2xl font-bold text-white">{step.number}</div>
                  {/* Step content */}
                  <h3 className="mb-2 text-xl font-semibold text-primary-950">{step.title}</h3>
                  <p className="mb-3 text-sm leading-relaxed text-primary-600">{step.description}</p>
                  <span className="inline-block rounded-full bg-primary-100 px-3 py-1 text-xs font-medium text-primary-700">{step.time}</span>
                </div>
              </div>
            ))}
          </div>
          {/* CTA */}
          <div className="mt-12 text-center">
            <LinkButton Link={CtaLink} variant="primary" size="lg">
              {cta.text}
            </LinkButton>
            <p className="mt-3 text-sm text-primary-600">{cta.subtext}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

HowItWorks.displayName = 'HowItWorks';

export default HowItWorks;
