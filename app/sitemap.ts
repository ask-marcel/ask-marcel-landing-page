import type { MetadataRoute } from 'next';
import { seo } from '../data/copy/en.json';
import { getAllPages } from '../src/lib/utils/get-all-pages';

export const dynamic = 'force-static';

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const siteUrl = seo.siteUrl;
  const pages = await getAllPages();

  // Convert pages to sitemap entries
  return pages.map((page) => ({
    url: `${siteUrl}${page.path}`,
    lastModified: page.lastModified,
    changeFrequency: page.changeFrequency || 'monthly',
    priority: page.priority || 0.7,
  }));
};

export default sitemap;
