import type { Metadata, Viewport } from 'next';

type SEOData = {
  siteName: string;
  siteUrl: string;
  locale: string;
  title: string;
  description: string;
  keywords: string | string[];
  author: string;
  images: {
    socialImage: string;
    brandLogo: string;
  };
};

type GenerateMetadataOptions = {
  seo: SEOData;
  canonicalPath?: string;
};

/**
 * The favicon is owned by the `app/icon.svg` file convention, so no `icons` block is
 * declared here: two sources would emit duplicate icon links into every page head.
 */
export const generateMetadataFromSEO = ({ seo, canonicalPath = '/' }: GenerateMetadataOptions): Metadata => {
  const keywords = Array.isArray(seo.keywords) ? seo.keywords : [seo.keywords];

  return {
    title: {
      default: seo.title,
      template: `%s | ${seo.siteName}`,
    },
    description: seo.description,
    keywords,
    authors: [{ name: seo.author }],
    creator: seo.author,
    metadataBase: new URL(seo.siteUrl),
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'website',
      locale: seo.locale,
      url: `${seo.siteUrl}${canonicalPath}`,
      siteName: seo.siteName,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: `${seo.siteUrl}${seo.images.socialImage}`,
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      images: [`${seo.siteUrl}${seo.images.socialImage}`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
};

export const viewportConfig: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
};
