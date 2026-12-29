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
  it('has at most 700 words, closed answers included and drawn pictures left out', () => {
    const { hero, install, faq, footer, film, work, safety } = copy;
    const { screens: workPictures, ...workText } = work;
    const { screens: limitPictures, ...limitText } = safety;

    expect(countWords({ hero, install, faq, footer, note: film.note, workText, limitText })).toBeLessThanOrEqual(700);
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

    ['Microsoft 365 work account', 'AI agent that can start programs on your computer. Tried with Claude (paid plan)', 'Ask your IT team first', 'It is new'].forEach((words) =>
      expect(above).toContain(words)
    );
  });
});

describe('the download and the install', () => {
  const install = part('install');
  const between = install.slice(install.lastIndexOf('.zip"'), install.indexOf('id="how"'));

  it('are one part of the page, right after the first film: the files, the film, then the steps', () => {
    const places = ['.zip"', 'id="how"', copy.film.note, copy.install.steps[0]!.desc, copy.install.steps[3]!.desc].map((words) => install.indexOf(words));

    expect(places).not.toContain(-1);
    expect([...places].sort((a, b) => a - b)).toEqual(places);
    expect(page.indexOf('id="install"')).toBeLessThan(page.indexOf('id="features"'));
  });

  it('have nothing to read or to press between the last file and the film', () => {
    expect(between).toContain('</a>');
    expect(between).not.toMatch(/<(p|a|button)[ >]/);
  });

  it('stand on the page one time: the end has one button, and it goes up to them', () => {
    const end = page.slice(page.indexOf(copy.install.title.keep), page.indexOf('</main>'));

    [...copy.install.steps.map(({ desc }) => desc), ...copy.install.downloads.needs].forEach((text) => expect(page.split(text)).toHaveLength(2));
    expect([...end.matchAll(/href="\/?([^"]+)"/g)].map(([, href]) => href)).toEqual(['#install']);
    expect(end).toContain(`>${copy.hero.cta.primary}</a>`);
  });

  it('have one way in from the menu', () => {
    const menu = page.slice(page.indexOf('<header'), page.indexOf('</header>'));

    expect([...menu.matchAll(/#(install|how)"/g)].map(([, id]) => id)).toEqual(['install']);
  });

  it('give more help from the end of the closed steps, and never speak of fingerprints', () => {
    const steps = install.slice(install.indexOf('<details'), install.indexOf('</details>'));

    expect(steps.slice(steps.indexOf(copy.install.steps[3]!.desc))).toMatch(/href="[^"]+\/releases\/latest"[^>]*>More help: read the guide<\/a>/);
    expect(page).not.toMatch(/fingerprint/i);
  });
});

describe('the way back up', () => {
  it('is a place on the page, so it also works when the address does not change', () => {
    const link = page.slice(page.lastIndexOf('<a ', page.indexOf(`${copy.footer.top}</a>`)));

    expect(link).toStartWith('<a href="#top"');
    expect(page.indexOf('id="top"')).toBeGreaterThan(page.indexOf('</header>'));
    expect(page.indexOf('id="top"')).toBeLessThan(page.indexOf('<h1'));
  });
});

describe('the install as it really goes', () => {
  it('checks the files before it copies them', () => {
    expect(copy.film.did).toEqual(['Zip opened', 'Files checked', 'Copied to your folder']);
  });

  it('starts the first run in the folder of the install', () => {
    expect(copy.install.steps[3]!.desc).toContain('Open a new session in the same folder and say: "first Ask Marcel run".');
  });
});

describe('the temporary copy in OneDrive', () => {
  it('is something that he tries to remove, because a removal can fail', () => {
    expect(copy.safety.items.changes.desc).toEndWith('he can put a temporary copy in your OneDrive, then tries to remove it.');
  });
});

describe('the AI agents that Marcel works with', () => {
  it('are those that can start programs on the computer, on the first screen and beside the files', () => {
    [copy.hero.state, copy.install.downloads.needs.join(' ')].forEach((text) => {
      expect(text).toContain('that can start programs on your computer');
      ['Claude', 'Hermes', 'Kimi Code'].forEach((name) => expect(text).toContain(name));
    });
  });

  it('are named as tried only when somebody tried them', () => {
    expect(copy.install.downloads.needs.join(' ')).toContain('Tried with Claude (paid plan); Hermes and Kimi Code should work too');
    expect(texts.filter((text) => /\btested\b/i.test(text))).toEqual([]);
    expect(texts.filter((text) => /\bruns? in\b.*\b(Hermes|Kimi)\b/i.test(text))).toEqual([]);
  });

  it('are not a web chat, Cowork or an agent in the cloud', () => {
    expect(copy.install.description).toContain('Cowork, web chats and cloud agents do not work.');
  });

  it('send the work to the company behind the AI model, which is not always the maker of the agent', () => {
    expect(texts.filter((text) => /its own company|AI (desktop )?app\b/.test(text))).toEqual([]);
    expect(copy.faq.items[0]!.answer).toContain('Your AI agent sends what a task needs to the company behind its AI model.');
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
