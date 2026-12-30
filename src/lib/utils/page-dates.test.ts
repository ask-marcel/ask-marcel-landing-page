import { describe, expect, it } from 'bun:test';
import { getAllPages } from './get-all-pages';

describe('the date of a page in the sitemap', () => {
  it('is a fixed day, so a new build of the same text does not look like a change', async () => {
    const before = (await getAllPages()).map((page) => page.lastModified.toISOString());
    expect(before).toEqual(['2026-12-30T00:00:00.000Z', '2026-12-30T00:00:00.000Z']);
  });
});
