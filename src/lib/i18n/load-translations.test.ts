import { describe, expect, it } from 'bun:test';
import { loadTranslations } from './load-translations';

describe('loading the copy the page renders', () => {
  it('returns the English catalog', async () => {
    const translations = await loadTranslations();
    expect(translations.seo.siteName).toBe('Ask Marcel Studio');
  });

  it('carries a site url with no trailing slash, so metadata and the sitemap concatenate cleanly', async () => {
    const translations = await loadTranslations();
    expect(translations.seo.siteUrl.endsWith('/')).toBe(false);
  });

  it('keeps every social and brand image root-relative, so absolute urls can be built from the site url', async () => {
    const { images } = (await loadTranslations()).seo;
    expect(images.socialImage.startsWith('/')).toBe(true);
    expect(images.brandLogo.startsWith('/')).toBe(true);
  });
});
