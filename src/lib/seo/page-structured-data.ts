import type { PageCopy } from '../../types/page-copy';

const context = 'https://schema.org';

const applicationOf = ({ seo, links, install }: PageCopy): object => {
  const isReleased = install.downloads.platforms.some((platform) => platform.status === 'ready');
  return {
    '@context': context,
    '@type': 'SoftwareApplication',
    name: seo.siteName,
    description: seo.description,
    url: seo.siteUrl,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, macOS, Linux',
    license: links.license,
    author: { '@type': 'Organization', name: seo.author },
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    // A search engine shows this address as a download, so it is absent until a file exists.
    ...(isReleased && { downloadUrl: `${seo.siteUrl}/#install` }),
  };
};

/** What the page tells a search engine, one schema.org object for each script tag. */
export const buildStructuredData = (copy: PageCopy): object[] => [
  { '@context': context, '@type': 'Organization', name: copy.seo.siteName, url: copy.seo.siteUrl, logo: `${copy.seo.siteUrl}${copy.seo.images.brandLogo}` },
  { '@context': context, '@type': 'WebSite', name: copy.seo.siteName, url: copy.seo.siteUrl },
  {
    '@context': context,
    '@type': 'FAQPage',
    mainEntity: copy.faq.items.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
  },
  applicationOf(copy),
];
