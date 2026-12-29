import { describe, expect, it } from 'bun:test';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import type { ReactElement } from 'react';
import { Children } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import HomePage from './home-page';
import { VisitCount } from './visit-count';

type Counter = ReactElement<{ beforeSend: (event: { type: string; url: string }) => { url: string } }>;

const page = renderToStaticMarkup(<HomePage year={2031} />);

describe('the count of visits and the measure of the speed', () => {
  it('both send the address of the page with no query', () => {
    const counters = Children.toArray((VisitCount({}) as ReactElement<{ children: Counter[] }>).props.children) as Counter[];

    expect(counters.map(({ props }) => props.beforeSend({ type: 'pageview', url: 'https://example.com/?name=invented' }).url)).toEqual([
      'https://example.com/',
      'https://example.com/',
    ]);
  });

  it('make no route of their own: the /next variants build one from the names in the query, and beforeSend cannot change it', () => {
    const counters = Children.toArray((VisitCount({}) as ReactElement<{ children: Counter[] }>).props.children) as Counter[];

    expect(counters.map(({ type }) => type)).toEqual([Analytics, SpeedInsights]);
    expect(counters.flatMap(({ props }) => Object.keys(props))).toEqual(['beforeSend', 'beforeSend']);
  });

  it('stand in the footer, apart from what Marcel does', () => {
    expect(copy.footer.visits).toBe('This website, not Marcel, counts visits and measures speed with Vercel. No cookies.');
    expect(page.slice(page.indexOf('<footer'))).toContain(copy.footer.visits);
    expect(page.split(copy.footer.visits)).toHaveLength(2);
  });
});
