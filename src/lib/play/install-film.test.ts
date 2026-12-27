import { describe, expect, it } from 'bun:test';
import { filmStills, installFilm } from './install-film';

const message = 'Install this skill.';
const film = installFilm(message, 3);
const frames = film.map(({ frame }) => frame);

describe('the film of the install', () => {
  it('goes through its three words in order: drop, say, done', () => {
    const words = frames.map(({ word }) => word);

    expect([...words].sort()).toEqual(words);
    expect(new Set(words)).toEqual(new Set([0, 1, 2]));
  });

  it('writes the sentence letter by letter, only after the file is in the message box', () => {
    const typing = frames.filter(({ typed }) => typed !== '');

    expect(typing[0]?.typed).toBe('I');
    expect(typing.at(-1)?.typed).toBe(message);
    expect(typing.every(({ zip }) => zip === 'dropped')).toBe(true);
  });

  it('empties the message box when the message is sent', () => {
    expect(frames.filter(({ sent }) => sent).every(({ typed, zip }) => typed === '' && zip === 'gone')).toBe(true);
  });

  it('lets Marcel speak only after each step of the install is done', () => {
    expect(frames.filter(({ marcel }) => marcel !== 'away').every(({ did }) => did === 3)).toBe(true);
    expect(frames.at(-1)?.marcel).toBe('awake');
  });

  it('is short: each round takes less than fifteen seconds', () => {
    expect(film.reduce((total, { wait }) => total + wait, 0)).toBeLessThan(15000);
  });

  it('gives one still picture for each word to a visitor who asks for less motion', () => {
    const [drop, say, done] = filmStills(message, 3);

    expect(drop).toMatchObject({ word: 0, zip: 'near' });
    expect(say).toMatchObject({ word: 1, typed: message, sent: false });
    expect(done).toMatchObject({ word: 2, sent: true, did: 3, marcel: 'awake' });
  });
});
