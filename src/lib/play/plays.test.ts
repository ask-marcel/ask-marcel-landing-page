import { describe, expect, it } from 'bun:test';
import { plays } from './plays';

const visitor = { inView: true, paused: false, calm: false };

describe('a film on the page', () => {
  it('plays for a visitor who can see it', () => {
    expect(plays(visitor)).toBe(true);
  });

  it.each([
    ['is not on the screen', { inView: false }],
    ['is paused', { paused: true }],
    ['is for a visitor who asks for less motion', { calm: true }],
  ])('does not play when it %s', (_, change) => {
    expect(plays({ ...visitor, ...change })).toBe(false);
  });
});
