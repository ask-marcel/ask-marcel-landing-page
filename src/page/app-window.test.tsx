import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { AppWindow } from '../components/organisms/app-window';
import { getPageConfig } from '../config/page-config';
import HomePage from './home-page';

const plain = (markup: string): string => markup.replaceAll('&#x27;', "'").replaceAll('&quot;', '"');
const page = plain(renderToStaticMarkup(<HomePage year={2031} />));
const noChange = (): void => undefined;
const { app } = getPageConfig();
const still = { ...app, talk: 0, line: 0, spoken: 0, paused: false, onTogglePause: noChange, onChoose: noChange };
const draw = (props: Partial<typeof still>): string => plain(renderToStaticMarkup(<AppWindow {...still} {...props} />));
const texts = app.talks.flatMap(({ lines }) => lines.flatMap(({ title = '', text }) => [title, text]));
const mail = app.talks[0]!;

describe('the app window that plays under the headline', () => {
  it('comes after the headline and before the install', () => {
    const start = page.indexOf('<figure');

    expect(start).toBeGreaterThan(page.indexOf(copy.hero.title.marcel));
    expect(page.indexOf('id="how"')).toBeGreaterThan(start);
  });

  it('names no product in its title, because Marcel has no app of his own', () => {
    expect(app.windowTitle).not.toMatch(/marcel|studio|claude/i);
    expect(draw({})).toContain(app.windowTitle);
  });

  it('never says that something was sent: each talk ends with work that the visitor sends or checks', () => {
    texts.forEach((text) => expect(text).not.toMatch(/\bI (have )?(sent|replied)\b|\bsent (it|her|him|them)\b/i));
    app.talks.forEach(({ lines }) => expect(['waiting', 'done']).toContain(lines.at(-1)!.id));
  });

  it('leaves the decision to the visitor: the reply asks, and agrees to nothing', () => {
    const answers = mail.lines.filter(({ id }) => id !== 'you').map(({ text }) => text);

    expect(answers.join(' ')).toContain('a short reply asking for');
    expect(answers.join(' ')).not.toMatch(/confirm|accept|agree|you will/i);
    expect(mail.lines.at(-1)).toMatchObject({ id: 'waiting', title: 'Your draft is in Outlook', text: 'You press send.' });
  });

  it('says one time that it is invented', () => {
    const [, caption = ''] = draw({}).split('<figcaption');

    expect(caption).toContain(app.note);
    expect(app.note).toMatch(/invented/);
  });

  it('gives a screen reader the whole talk one time, and hides the drawing from it', () => {
    const markup = draw({ line: mail.lines.length - 1 });
    const spoken = markup.slice(markup.indexOf('data-spoken'), markup.indexOf('</ul>', markup.indexOf('data-spoken')));
    const afterwards = markup.slice(markup.indexOf('</ul>', markup.indexOf('data-spoken')) + 5);

    mail.lines.forEach(({ text }) => expect(spoken.split(text)).toHaveLength(2));
    expect(afterwards).toStartWith('<div aria-hidden="true"');
    expect(markup).not.toContain('aria-live');
  });

  it('keeps the talk of a screen reader when the window goes on by itself', () => {
    const markup = draw({ talk: 2 });
    const spoken = markup.slice(markup.indexOf('data-spoken'), markup.indexOf('</ul>', markup.indexOf('data-spoken')));

    expect(spoken).toContain(mail.lines[0]!.text);
  });

  it.each(app.talks.map(({ name }, index) => [index, name] as const))('marks the chosen kind of work, number %i (%s), and shows its talk', (talk, name) => {
    const markup = draw({ talk });
    const pressed = markup.slice(markup.indexOf('aria-pressed="true"'), markup.indexOf('</button>', markup.indexOf('aria-pressed="true"')));

    expect(markup.split('aria-pressed="true"')).toHaveLength(2);
    expect(pressed).toEndWith(name);
    expect(markup.slice(markup.indexOf('</ul>'))).toContain(app.talks.at(talk)!.lines[0]!.text);
  });

  it('shows what Marcel is doing only until his answer is there', () => {
    const lookOf = (line: number): string => {
      const markup = draw({ line });
      return markup.slice(0, markup.lastIndexOf(mail.lines[1]!.text)).split('<p class="').at(-1)!.split('"')[0]!;
    };

    expect(lookOf(1).split(' ')).toContain('flex');
    expect(lookOf(2).split(' ')).toContain('hidden');
  });

  it.each([
    [false, app.control.pause, app.control.play],
    [true, app.control.play, app.control.pause],
  ])('names what the pause button does next, also for a screen reader, when paused is %p', (paused, shown, other) => {
    const markup = draw({ paused });
    const control = markup.slice(markup.lastIndexOf('<button type="button"'), markup.lastIndexOf('</button>'));

    expect(control).toContain(`>${shown}<span class="sr-only"> ${app.control.what}</span>`);
    expect(control).not.toContain(`>${other}<`);
    expect(markup.includes('[animation-play-state:paused]')).toBe(paused);
  });
});

describe('movement on the page', () => {
  it('is only for a visitor who did not ask for less motion', () => {
    const moving = [...page.matchAll(/[^\s"]*animate-[\w-]+/g)].map((match) => match[0]);

    expect(new Set(moving).size).toBeGreaterThan(8);
    expect(moving.filter((name) => !name.includes('motion-safe:'))).toEqual([]);
  });

  it('that has no end stands beside a pause button', () => {
    const endless = [...page.matchAll(/animate-(blink|beat)(?=[\s"])/g)].map((match) => match.index);
    const how = page.slice(page.indexOf('id="how"'));

    expect(endless.length).toBeGreaterThan(0);
    expect(endless.filter((index) => index > page.indexOf('id="features"'))).toEqual([]);
    expect(page.slice(0, page.indexOf('id="how"'))).toContain(app.control.what);
    expect(how).toContain(copy.film.control.what);
  });
});
