import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import pageCopy from '../../data/copy/en.json';
import HomePage from './home-page';
import PluginsPage from './plugins-page';

const page = renderToStaticMarkup(<PluginsPage year={2031} />);
const home = renderToStaticMarkup(<HomePage year={2031} />);

describe('the menu on both pages', () => {
  it('is in the menu of both pages, and the first page has one sentence on it', () => {
    expect(home.slice(0, home.indexOf('</header>'))).toContain('href="/plugins"');
    expect(home.slice(home.indexOf('id="features"'), home.indexOf('id="limits"'))).toContain(`>${pageCopy.work.plugins}</a>`);
    expect(page.slice(0, page.indexOf('</header>'))).toMatch(/href="\/plugins"[^>]*aria-current="page"|aria-current="page"[^>]*href="\/plugins"/);
  });

  it('leads each other link of the menu to the first page', () => {
    const menu = page.slice(page.indexOf('<header'), page.indexOf('</header>'));

    expect([...menu.matchAll(/href="([^"]+)"/g)].map(([, href]) => href)).toEqual(['/', '/#features', '/#limits', '/#faq', '/plugins', '/#install']);
  });
});
