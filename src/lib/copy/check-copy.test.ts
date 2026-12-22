import { describe, expect, it } from 'bun:test';
import catalog from '../../../data/copy/en.json';
import { countWords, findCopyProblems } from './check-copy';

describe('keeping old claims and jargon off the page', () => {
  it('finds nothing to correct in the published text', () => {
    expect(findCopyProblems(catalog)).toEqual([]);
  });

  it('names the place and the word when the old product name comes back in a list', () => {
    expect(findCopyProblems({ faq: { items: [{ answer: 'Fine' }, { answer: 'Open Ask Marcel Studio.' }] } })).toEqual([{ path: 'faq.items.1.answer', word: 'Studio' }]);
  });

  it.each([
    ['Your data never leaves your computer.', 'never leaves'],
    ['Your data does not leave your computer.', 'never leaves'],
    ['Nothing leaves your computer.', 'never leaves'],
    ['No mail leaves the laptop.', 'never leaves'],
    ['Your mail stays on your computer.', 'stays on your computer'],
    ['Your data stays on your own computer.', 'stays on your computer'],
    ['Your data stays local.', 'stays on your computer'],
    ['Your mail is kept locally.', 'stays on your computer'],
    ['Say first auto-chef run.', 'an old name'],
    ['The Auto Chef skill', 'an old name'],
    ['Start auto-claw.', 'an old name'],
    ['Decant copies your mail.', 'an old name'],
    ['It runs in a sandbox.', 'sandbox'],
    ['It runs in a VM.', 'VM'],
    ['Use the CLI.', 'CLI'],
    ['Paste your token.', 'token'],
    ['Drafts only.', 'drafts only'],
    ['Version 0.1.0', 'a version number'],
    ['Edition 02', 'a version number'],
    ['Fast \u2014 and safe', 'em dash'],
  ])('refuses "%s"', (text, word) => {
    expect(findCopyProblems({ hero: { badge: text } })).toEqual([{ path: 'hero.badge', word }]);
  });

  it('leaves addresses alone, because a visitor does not read them', () => {
    expect(findCopyProblems({ links: { repository: 'https://example.com/cli/v2' } })).toEqual([]);
  });
});

describe('keeping the old names out of the addresses too', () => {
  it('refuses a link that shows an old name when the visitor points at it', () => {
    expect(findCopyProblems({ links: { guide: 'https://example.com/ask-marcel-auto-chef/plugins.md' } })).toEqual([{ path: 'links.guide', word: 'an old name' }]);
  });
});

describe('keeping the page short', () => {
  it('counts the words of each text, and not the addresses', () => {
    expect(countWords({ links: { repository: 'https://example.com' }, hero: { badge: 'Coming soon', list: ['one', 'two three'] } })).toBe(5);
  });

  it('stays under 1160 words, search texts and closed answers included', () => {
    expect(countWords(catalog)).toBeLessThanOrEqual(1160);
  });
});
