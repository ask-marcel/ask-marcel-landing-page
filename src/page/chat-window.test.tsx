import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { ChatWindow } from '../components/organisms/chat-window';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />).replaceAll('&#x27;', "'");
const start = page.indexOf('id="chat"');
const chat = page.slice(start, page.indexOf('id="try"'));
const [drawing = '', spoken = ''] = chat.split('data-spoken="true"');
const noChange = (): void => undefined;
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

  it('leaves the decision to the visitor: the reply asks, and agrees to nothing', () => {
    expect(copy.chat.reply).toContain('A reply that asks her');
    expect(copy.chat.reply).not.toMatch(/confirm|accept|agree|you will/i);
  });

  it('says that it is invented, as the card below does', () => {
    expect(chat).toContain('<figcaption');
    expect(chat.split(copy.chat.note)).toHaveLength(2);
    expect(copy.chat.note).toBe(copy.demo.note);
  });

  it('gives a screen reader the conversation one time, and hides the drawing from it', () => {
    [copy.chat.question, ...steps, copy.chat.reply].forEach((text) => expect(spoken.split(text)).toHaveLength(2));
    expect(drawing).toMatch(/<\/button><\/div><\/div><div aria-hidden="true"/);
    expect(spoken).not.toContain('aria-live');
    expect(spoken).not.toContain(copy.chat.composer);
  });

  it('moves only for a visitor who did not ask for less motion, so the others see the finished chat', () => {
    const moving = [...chat.matchAll(/[\w:-]*animate-[\w-]+/g)].map((match) => match[0]);

    expect(new Set(moving).size).toBe(7);
    expect(moving.filter((name) => !name.startsWith('motion-safe:'))).toEqual([]);
  });

  it('can be paused with the keyboard, because it plays without an end', () => {
    expect(chat).toContain('<button type="button"');
    expect(chat).toContain(`>${copy.chat.control.pause}<`);
  });

  it.each([
    [false, copy.chat.control.pause, copy.chat.control.play],
    [true, copy.chat.control.play, copy.chat.control.pause],
  ])('names what the control does next, also for a screen reader, when paused is %p', (paused, shown, other) => {
    const markup = renderToStaticMarkup(<ChatWindow {...copy.chat} paused={paused} onTogglePause={noChange} />);
    const control = markup.slice(markup.indexOf('<button'), markup.indexOf('</button>'));

    expect(control).toContain(`>${shown}<span class="sr-only"> ${copy.chat.control.what}</span>`);
    expect(control).not.toContain(`>${other}<`);
    expect(markup.includes('[animation-play-state:paused]')).toBe(paused);
  });
});
