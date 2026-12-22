import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />).replaceAll('&#x27;', "'");
const start = page.indexOf('id="chat"');
const chat = page.slice(start, page.indexOf('id="try"'));
const [drawing = '', spoken = ''] = chat.split('data-spoken="true"');
const steps = copy.chat.toolCard.items.map((item) => item.label);

describe('the chat that plays under the headline', () => {
  it('comes after the headline and before the decision to try', () => {
    expect(start).toBeGreaterThan(page.indexOf(copy.hero.title.marcel));
    expect(chat).toContain(copy.chat.question);
    expect(page.indexOf('id="try"')).toBeGreaterThan(start);
  });

  it('names no product in the title of the window', () => {
    expect(copy.chat.windowTitle).not.toMatch(/marcel|studio|claude/i);
    expect(chat).toContain(copy.chat.windowTitle);
  });

  it('says that the reply waits in the drafts, and not that it was sent', () => {
    expect(copy.chat.reply).toContain('waiting in your Outlook drafts');
    expect(copy.chat.reply).not.toMatch(/\bI (have )?(sent|replied)\b/i);
  });

  it('gives a screen reader the conversation one time, and hides the drawing from it', () => {
    [copy.chat.question, ...steps, copy.chat.reply].forEach((text) => expect(spoken.split(text)).toHaveLength(2));
    expect(drawing).toMatch(/<\/label><\/div><\/div><div aria-hidden="true"/);
    expect(spoken).not.toContain('aria-live');
    expect(spoken).not.toContain(copy.chat.composer);
  });

  it('moves only for a visitor who did not ask for less motion, so the others see the finished chat', () => {
    const moving = [...chat.matchAll(/[\w:-]*animate-[\w-]+/g)].map((match) => match[0]);

    expect(new Set(moving).size).toBe(7);
    expect(moving.filter((name) => !name.startsWith('motion-safe:'))).toEqual([]);
  });

  it('can be paused with the keyboard, because it plays without an end', () => {
    expect(chat).toContain('type="checkbox"');
    expect(chat).toContain(copy.chat.pause.more);
  });
});
