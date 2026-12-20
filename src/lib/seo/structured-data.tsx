import type { FC } from 'react';
import type { LandingPageConfig } from '../../config/landing-page-config';
import { seoConfig } from '../../config/landing-page-config';
import type { Translations } from '../../types/translations';

type StructuredDataProps = {
  translations: Translations;
  landingPageConfig: LandingPageConfig;
};

export const StructuredData: FC<StructuredDataProps> = ({ translations, landingPageConfig }) => {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
    logo: `${seoConfig.siteUrl}${translations.seo.images.brandLogo}`,
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seoConfig.siteName,
    url: seoConfig.siteUrl,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: landingPageConfig.faq.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  const applicationSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: seoConfig.siteName,
    description: translations.seo.description,
    url: seoConfig.siteUrl,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'macOS',
    softwareVersion: seoConfig.appVersion,
    downloadUrl: seoConfig.repositoryUrl,
    license: seoConfig.licenseUrl,
    author: {
      '@type': 'Person',
      name: translations.seo.author,
    },
    offers: {
      '@type': 'Offer',
      price: 0,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(applicationSchema) }} />
    </>
  );
};

StructuredData.displayName = 'StructuredData';

export default StructuredData;
