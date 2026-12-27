import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { getPageConfig } from '../config/page-config';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />)
  .replaceAll('&#x27;', "'")
  .replaceAll('&quot;', '"');
const part = (id: string): string => page.slice(page.indexOf(`id="${id}"`), page.indexOf('</section>', page.indexOf(`id="${id}"`)));
const readable = (markup: string): string =>
  markup
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

describe('the first screen', () => {
  it('leads the main button to the files, and the second one to the film of the install', () => {
    const { hero, navBar } = getPageConfig();

    expect([hero.cta1.href, navBar.ctaProps.href, hero.cta2.href]).toEqual(['#install', '#install', '#how']);
  });

  it('says beside the buttons that it is a test version with no signature', () => {
    expect(page.slice(page.indexOf(copy.hero.cta.secondary), page.indexOf('<figure'))).toContain('Test version. Not signed yet.');
  });
});

describe('the film of the install', () => {
  it('writes the same sentence as the third step, so a visitor can copy what he saw', () => {
    expect(copy.install.steps[2]!.desc).toContain(`"${copy.film.message}"`);
  });

  it('says that it is shortened and invented, and what it leaves out', () => {
    ['Shortened', 'invented window', 'asks you where to install', 'sign in to Microsoft'].forEach((words) => expect(copy.film.note).toContain(words));
    expect(part('how')).toContain(copy.film.note);
  });

  it('tells a screen reader in one sentence what the drawing shows', () => {
    expect(part('how').split(copy.film.spoken)).toHaveLength(2);
  });

  it('has a still picture for each of its three words, for a visitor who asks for less motion', () => {
    const stills = part('how').split('motion-reduce:grid')[1] ?? '';

    Object.values(copy.film.words).forEach((word) => expect(stills).toContain(word));
  });

  it('gives all four steps and what the visitor needs, closed below the film', () => {
    const steps = part('how').split('<details')[1] ?? '';

    [copy.install.description, ...copy.install.steps.map(({ desc }) => desc)].forEach((text) => expect(steps).toContain(text));
  });
});

describe('the limits of Marcel', () => {
  it.each([
    ['what his own commands cannot do', "Marcel's own commands cannot send a mail, post in Teams or invite a person."],
    ['that Planner tells a colleague', 'If he gives a colleague a Planner task, Planner tells them.'],
    ['that changes start switched off', 'Changes start switched off'],
    ['that each kind of change needs a yes', 'You say yes to each kind of change.'],
    ['the temporary copy in OneDrive', 'To read an attached file, he can put a temporary copy in your OneDrive, then remove it.'],
    ['his rule before a delete', 'Before a delete, his rule: name each item, then wait for your answer.'],
    ['that we receive nothing', 'We receive nothing, not even usage data.'],
    ['what goes to the company of the AI app', 'your AI app sends what a task needs to its own company, under your plan with them.'],
  ])('say %s', (_, sentence) => {
    expect(readable(part('limits'))).toContain(sentence);
  });
});

describe('a visitor on a phone', () => {
  it('reads beside the files that Marcel needs a computer', () => {
    expect(part('install')).toContain(copy.install.phone);
    expect(part('install').indexOf(copy.install.phone)).toBeLessThan(part('install').indexOf('.zip"'));
  });
});

describe('the font of the page', () => {
  it('is in this repository together with its licence', async () => {
    const licence = await Bun.file(`${import.meta.dir}/../lib/fonts/figtree-OFL.txt`).text();

    expect(licence).toContain('The Figtree Project Authors');
    expect(licence).toContain('SIL OPEN FONT LICENSE Version 1.1');
    expect(await Bun.file(`${import.meta.dir}/../lib/fonts/figtree-latin-wght-normal.woff2`).exists()).toBe(true);
  });
});
