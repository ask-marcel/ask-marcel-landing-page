import { describe, expect, it } from 'bun:test';
import enTranslations from '../../../data/translations/en.json';
import { generateMetadataFromSEO } from './generate-metadata';

const metadata = generateMetadataFromSEO({ seo: enTranslations.seo, canonicalPath: '/' });

describe('the metadata a crawler reads from the landing page', () => {
  it('resolves relative urls against the published site url', () => {
    expect(metadata.metadataBase?.toString()).toBe('https://www.ask-marcel.com/');
    expect(metadata.alternates?.canonical).toBe('/');
  });

  it('gives social cards an absolute image url, because relative ones are not fetched', () => {
    expect(metadata.openGraph?.images).toEqual([
      {
        url: 'https://www.ask-marcel.com/og-image.png',
        width: 1200,
        height: 630,
        alt: enTranslations.seo.title,
      },
    ]);
    expect(metadata.twitter?.images).toEqual(['https://www.ask-marcel.com/og-image.png']);
  });

  it('titles inner pages with the site name appended', () => {
    expect(metadata.title).toEqual({
      default: enTranslations.seo.title,
      template: '%s | Ask Marcel Studio',
    });
  });

  it('leaves the favicon to the app/icon.svg file convention, so no duplicate icon link is emitted', () => {
    expect(metadata.icons).toBeUndefined();
  });

  it('invites indexing, since the whole point is to be found', () => {
    expect(metadata.robots).toMatchObject({ index: true, follow: true });
  });
});
