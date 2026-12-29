import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { copyTexts, countWords } from '../lib/copy/check-copy';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />)
  .replaceAll('&#x27;', "'")
  .replaceAll('&quot;', '"');
const part = (id: string): string => page.slice(page.indexOf(`id="${id}"`), page.indexOf('</section>', page.indexOf(`id="${id}"`)));
const texts = copyTexts(copy).map(({ text }) => text);

describe('a page that a visitor reads in two minutes', () => {
  it('has at most 650 words, closed answers included and drawn pictures left out', () => {
    const { hero, install, faq, footer, film, work, safety } = copy;
    const { screens: workPictures, ...workText } = work;
    const { screens: limitPictures, ...limitText } = safety;

    expect(countWords({ hero, install, faq, footer, note: film.note, workText, limitText })).toBeLessThanOrEqual(650);
    expect(countWords({ workPictures, limitPictures })).toBeLessThanOrEqual(120);
  });

  it('names four things that Marcel prepares: the day, the replies, the meetings and the documents', () => {
    expect(Object.values(copy.work.items).map(({ title }) => title)).toEqual(['Your day', 'Your replies', 'Your meetings', 'Your documents']);
    expect(part('features').split('<article')).toHaveLength(5);
  });

  it('answers six questions', () => {
    expect(part('faq').split('<details')).toHaveLength(7);
  });
});

describe('what a visitor must know before the download', () => {
  it('stands above the buttons: the account, the app, the IT team, and that it is new', () => {
    const above = part('install').slice(0, part('install').indexOf('.zip"'));

    ['Microsoft 365 work account', 'Claude desktop app, with a paid plan', 'Ask your IT team first', 'It is new'].forEach((words) => expect(above).toContain(words));
  });
});

describe('the background work and the app', () => {
  it('needs a yes, can open a window, is new, and can be switched off', () => {
    const answer = copy.faq.items.find(({ question }) => question.includes('background'))?.answer;

    ['After your yes', 'A sign-in window can open about once a day', 'few people have tried it', 'you can switch it off'].forEach((words) => expect(answer).toContain(words));
    expect(answer).toContain('Plans and drafts need the app open and the computer awake.');
  });
});

describe('the signature of the files', () => {
  it('is no subject of the page: it says nothing about it, and promises nothing', () => {
    expect(texts.filter((text) => /\b(un)?signed\b|signature|certificate|verified|approved by|\bsafe\b/i.test(text))).toEqual([]);
  });
});
