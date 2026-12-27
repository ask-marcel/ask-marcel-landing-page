import { describe, expect, it } from 'bun:test';
import { nextStage } from './card-stage';

const off = { isIntersecting: false, intersectionRatio: 0 };
const edge = { isIntersecting: true, intersectionRatio: 0.05 };
const seen = { isIntersecting: true, intersectionRatio: 0.6 };

describe('the one movement of a card', () => {
  it('starts when enough of the card is on the screen, and not at its first line', () => {
    expect(nextStage('waiting', edge)).toBe('waiting');
    expect(nextStage('waiting', seen)).toBe('playing');
  });

  it('gets ready again when the card is off the screen, so it plays when the visitor comes back', () => {
    expect(nextStage('playing', edge)).toBe('playing');
    expect(nextStage('playing', off)).toBe('waiting');
  });

  it('leaves a card alone that is on the screen when the page opens, so nothing on it goes away again', () => {
    expect(nextStage('still', seen)).toBe('still');
    expect(nextStage('still', off)).toBe('waiting');
  });
});
