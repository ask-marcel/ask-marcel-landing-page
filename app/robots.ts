import type { MetadataRoute } from 'next';
import { seoConfig } from '../src/config/landing-page-config';

export const dynamic = 'force-static';

const robots = (): MetadataRoute.Robots => {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [],
    },
    sitemap: `${seoConfig.siteUrl}/sitemap.xml`,
  };
};

export default robots;
