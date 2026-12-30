export type PageInfo = {
  path: string;
  /** The day of the last change of the text. A build with no change of the text keeps it. */
  lastModified: Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
};

/**
 * Every page in the sitemap. New routes are added here and the sitemap picks them up automatically.
 */
export const getAllPages = async (): Promise<PageInfo[]> => [
  {
    path: '/',
    lastModified: new Date('2026-12-30'),
    changeFrequency: 'monthly',
    priority: 1,
  },
  {
    path: '/plugins',
    lastModified: new Date('2026-12-30'),
    changeFrequency: 'monthly',
    priority: 0.8,
  },
];
