import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import pageCopy from '../../data/copy/en.json';
import copy from '../../data/copy/plugins.json';
import file from '../../data/plugins.json';
import { getPluginsConfig } from '../config/plugins-config';
import { countWords, findCopyProblems } from '../lib/copy/check-copy';
import PluginsPage from './plugins-page';

const { categories, plugins } = file;
const plain = (markup: string): string => markup.replaceAll('&#x27;', "'").replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
const page = plain(renderToStaticMarkup(<PluginsPage year={2031} />));
const cards = page.split('<article').slice(1);
const card = (index: number): string => cards.at(index) ?? '';

describe('a visitor who does not know what a plugin is', () => {
  it('reads it in one sentence below the headline, then sees one example, then the cards', () => {
    const places = [copy.hero.title, copy.hero.what, copy.example.title, copy.steps.title, copy.list.title, '<article'].map((words) => page.indexOf(words));

    expect(places).not.toContain(-1);
    expect([...places].sort((a, b) => a - b)).toEqual(places);
  });

  it('reads at most 350 words around the cards', () => {
    expect(countWords(copy)).toBeLessThanOrEqual(350);
  });

  it('sees in the example a rule that really is in the plugin', () => {
    expect(plugins.find(({ name }) => name === 'week-ahead')!.text).toContain(copy.example.rule);
  });
});

describe('the cards', () => {
  it('come from the list in its order, each kind under its own title', () => {
    expect(file.format).toBe(1);
    expect(getPluginsConfig().list.groups.map(({ id, name, cards: group }) => [id, name, group.map(({ name: plugin }) => plugin)])).toEqual(
      categories.map(({ id, title }) => [id, title, plugins.filter(({ category }) => category === id).map(({ name }) => name)])
    );
    expect(cards).toHaveLength(plugins.length);
    categories.forEach(({ id }) => expect(page).toContain(`href="#${id}"`));
  });

  it('say what the visitor gets, what the plugin reads and what it may change', () => {
    plugins.forEach(({ title, gets, before, after, reads, changes }, index) => {
      [title, gets, before, after, reads, changes].forEach((words) => expect(card(index)).toContain(words));
    });
  });

  it('say so when Marcel needs facts of the visitor first', () => {
    expect(cards.map((markup) => markup.includes(copy.list.card.table))).toEqual(plugins.map(({ hasTable }) => hasTable));
  });

  it('give the sentence and the whole text with no script: only the button to copy needs one', () => {
    plugins.forEach(({ say, text }, index) => {
      expect(card(index)).toContain(`${say}</p>`);
      expect(card(index).split('<details')[1]).toContain(text);
      expect(card(index)).toMatch(/<button[^>]*noscript:hidden/);
    });
  });

  it('say in plain words, right above the whole text, what this text is', () => {
    cards.forEach((markup) => expect(markup).toMatch(/This is exactly what Marcel reads\.<\/p><pre/));
  });

  it('have a button that says to a screen reader which sentence it copies', () => {
    expect(card(0)).toContain(`${copy.list.card.copy}</span><span class="sr-only"> the sentence for ${plugins[0]!.title}</span>`);
  });
});

describe('what the page says honestly', () => {
  it('warns of plugins from other people, and names the limits', () => {
    ['only from people you trust', 'a rule, not a lock', 'not for a single question', 'Say "Ask Marcel, switch off week-ahead", and it is off.'].forEach((words) =>
      expect(page).toContain(words)
    );
    expect(page).toContain('All examples are invented.');
  });

  it('uses no word that the first page may not use, and none on a signature', () => {
    expect(findCopyProblems(copy)).toEqual([]);
    expect(findCopyProblems(file.plugins)).toEqual([]);
    expect(page).not.toMatch(/\b(un)?signed\b|signature|fingerprint|certificate/i);
  });
});

describe('the way to the page and back', () => {
  it('has its name in one place: the menu, the title and the heading of the tab follow it', () => {
    const renamed = { ...pageCopy, navBar: { ...pageCopy.navBar, links: { ...pageCopy.navBar.links, plugins: 'Marketplace' } } };

    expect(JSON.stringify(copy)).not.toMatch(/\bPlugins (for|page)\b/);
    expect(getPluginsConfig(renamed).seo.title).toStartWith('Marketplace for Ask Marcel');
  });

  it('has a place on the page for each link that points inside it', () => {
    const targets = [...page.matchAll(/href="#([\w-]+)"/g)].map(([, id]) => id);

    expect(targets.filter((id) => !page.includes(`id="${id}"`))).toEqual([]);
  });
});
