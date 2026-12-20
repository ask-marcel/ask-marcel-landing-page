import type { FC } from 'react';
import { LinkButton } from '../../atoms/link-button';
import { SectionHeader } from '../../molecules/section-header';
import type { CreateLink } from '../../types';

export type FooterCTAProps = {
  createLink: CreateLink;
  title: string;
  description: string;
  ctaButton: {
    name: string;
    href: string;
  };
  note?: string;
};

const FooterCTA: FC<FooterCTAProps> = ({ title, description, ctaButton, note, createLink }) => {
  const CtaButtonLink = createLink(ctaButton.href);

  return (
    <section className="border-t border-primary-200 bg-primary-50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <SectionHeader title={title} description={description} spacing="compact" />

          <LinkButton Link={CtaButtonLink} variant="primary" size="lg">
            {ctaButton.name}
          </LinkButton>

          {note && <p className="mt-4 text-sm text-primary-700">{note}</p>}
        </div>
      </div>
    </section>
  );
};

FooterCTA.displayName = 'FooterCTA';

export default FooterCTA;
