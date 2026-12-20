import type { MetadataRoute } from 'next';
import { seoConfig } from '../src/config/landing-page-config';
import { getAllPages } from '../src/lib/utils/get-all-pages';

export const dynamic = 'force-static';

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const siteUrl = seoConfig.siteUrl;
  const pages = await getAllPages();

  // Convert pages to sitemap entries
  return pages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: page.lastModified || new Date(),
    changeFrequency: page.changeFrequency || 'monthly',
    priority: page.priority || 0.7,
  }));
};

export default sitemap;
