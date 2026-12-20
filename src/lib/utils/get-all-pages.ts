export type PageInfo = {
  path: string;
  lastModified?: Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
};

/**
 * Every page in the sitemap. The site is a single landing page, so the list is one
 * entry; new routes are added here and the sitemap picks them up automatically.
 */
export const getAllPages = async (): Promise<PageInfo[]> => [
  {
    path: '/',
    changeFrequency: 'monthly',
    priority: 1,
  },
];
