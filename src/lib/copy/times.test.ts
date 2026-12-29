import { describe, expect, it } from 'bun:test';
import { findCopyProblems } from './check-copy';

describe('the time of a meeting in a text', () => {
  it.each(['Tue 10:00: two meetings', '07:40 train', 'from 9:00 to 11:05'])('is no version number: "%s"', (text) => {
    expect(findCopyProblems({ text })).toEqual([]);
  });

  it('does not hide a real version number beside it', () => {
    expect(findCopyProblems({ text: 'At 10:00, edition 02' })).toHaveLength(1);
  });
});
