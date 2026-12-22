import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { DecisionDemo } from '../components/organisms/decision-demo';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />);
const noChange = (): void => undefined;

describe('the page that a visitor gets', () => {
  it('shows the year of the server, so a page built last year does not break in the browser', () => {
    expect(page).toContain('© 2031 Ask Marcel');
  });

  it('has a place on the page for every link that points inside it', () => {
    const targets = [...page.matchAll(/href="\/?#([\w-]+)"/g)].map((match) => match[1]);

    expect(targets).toContain('try');
    expect(targets).toContain('install');
    expect(targets.filter((target) => !page.includes(`id="${target}"`))).toEqual([]);
  });

  it('says for whom it is and where it runs before the first button', () => {
    const beforeButton = page.slice(page.indexOf('<main'), page.indexOf(copy.hero.cta.primary, page.indexOf('<main')));

    expect(beforeButton).toContain('Outlook, Teams and Office');
    expect(beforeButton).toContain('Claude desktop app');
  });

  it('asks to follow on GitHub one time', () => {
    expect(page.split('Follow on GitHub')).toHaveLength(2);
  });

  it('puts the downloads in the first step, before the second one', () => {
    expect(page.indexOf('Apple chip')).toBeGreaterThan(page.indexOf(copy.install.steps[0]!.title));
    expect(page.indexOf('Apple chip')).toBeLessThan(page.indexOf(copy.install.steps[1]!.title));
  });
});

describe('the example decision', () => {
  it.each([0, 1, 2])('shows the work of the option that the visitor chose, option %i', (selected) => {
    const demo = renderToStaticMarkup(<DecisionDemo {...copy.demo} selected={selected} onSelect={noChange} />).replaceAll('&#x27;', "'");

    copy.demo.options.forEach(({ execution }, index) => execution.forEach((item) => expect(demo.includes(item)).toBe(index === selected)));
  });
});
