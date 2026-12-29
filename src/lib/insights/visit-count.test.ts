import { describe, expect, it } from 'bun:test';
import { countsVisits, withoutQuery } from './visit-count';

describe('what an address tells Vercel about a visitor', () => {
  it.each([
    ['https://www.ask-marcel.com/?email=invented@example.com', 'https://www.ask-marcel.com/'],
    ['https://www.ask-marcel.com/?utm_source=invented#install', 'https://www.ask-marcel.com/'],
    ['https://www.ask-marcel.com/#how', 'https://www.ask-marcel.com/'],
    ['https://www.ask-marcel.com/', 'https://www.ask-marcel.com/'],
  ])('is only the page: %s goes out as %s', (url, sent) => {
    expect(withoutQuery({ type: 'pageview', url })).toEqual({ type: 'pageview', url: sent });
  });
});

describe('where visits count', () => {
  it('is only the published site', () => {
    expect(countsVisits({ VERCEL_ENV: 'production' })).toBe(true);
  });

  it.each([[{}], [{ VERCEL_ENV: 'preview' }], [{ VERCEL_ENV: 'development' }]])('is not a local build, a test or a preview: %p', (env) => {
    expect(countsVisits(env)).toBe(false);
  });
});
