import type { MetadataRoute } from 'next';
import { seo } from '../data/copy/en.json';

export const dynamic = 'force-static';

const robots = (): MetadataRoute.Robots => {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [],
    },
    sitemap: `${seo.siteUrl}/sitemap.xml`,
  };
};

export default robots;
