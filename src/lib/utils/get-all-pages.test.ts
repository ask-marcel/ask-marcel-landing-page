import { describe, expect, it } from 'bun:test';
import { seoConfig } from '../../config/landing-page-config';
import { getAllPages } from './get-all-pages';

describe('the site identity the sitemap and structured data publish', () => {
  it('is Ask Marcel Studio, not the sibling site it was scaffolded from', () => {
    expect(seoConfig.siteUrl).toBe('https://www.ask-marcel.com');
    expect(seoConfig.siteName).toBe('Ask Marcel Studio');
  });

  it('points visitors at the real repository and its licence', () => {
    expect(seoConfig.repositoryUrl).toBe('https://github.com/ask-marcel/ask-marcel-studio');
    expect(seoConfig.licenseUrl.startsWith(seoConfig.repositoryUrl)).toBe(true);
  });
});

describe('collecting every page for the sitemap', () => {
  it('includes the site root', async () => {
    const paths = (await getAllPages()).map((page) => page.path);
    expect(paths).toContain('/');
  });

  it('publishes a single page, because the site is one landing page', async () => {
    expect(await getAllPages()).toHaveLength(1);
  });

  it('lists every page exactly once, so the sitemap has no duplicates', async () => {
    const paths = (await getAllPages()).map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('gives every page a root-relative path, so the sitemap builds valid urls', async () => {
    (await getAllPages()).forEach((page) => {
      expect(page.path.startsWith('/')).toBe(true);
    });
  });
});
