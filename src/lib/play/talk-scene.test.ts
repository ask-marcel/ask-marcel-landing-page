import { describe, expect, it } from 'bun:test';
import { chooseTalk, nextScene, shownScene, waitOf } from './talk-scene';

const talks = [{ lines: [{ id: 'you' }, { id: 'reading' }, { id: 'waiting' }] }, { lines: [{ id: 'you' }, { id: 'done' }] }];
const next = nextScene(talks);
const start = { talk: 0, line: 0, chosen: false };

describe('the example talks that play in the app window', () => {
  it('show one line after the other, then go on with the next kind of work', () => {
    const scenes = [start];
    for (let step = 0; step < 5; step += 1) scenes.push(next(scenes.at(-1)!));

    expect(scenes.map(({ talk, line }) => [talk, line])).toEqual([
      [0, 0],
      [0, 1],
      [0, 2],
      [1, 0],
      [1, 1],
      [0, 0],
    ]);
  });

  it('stay with the kind of work that the visitor chose', () => {
    expect(next({ talk: 0, line: 2, chosen: true })).toEqual({ talk: 0, line: 0, chosen: true });
  });

  it('start with the first line of the chosen talk while they play', () => {
    expect(chooseTalk(talks, 1, true)).toEqual({ talk: 1, line: 0, chosen: true });
  });

  it('show the whole chosen talk when nothing plays, because no later line comes', () => {
    expect(chooseTalk(talks, 1, false)).toEqual({ talk: 1, line: 1, chosen: true });
  });

  it('are complete for a visitor who asks for less motion, and go line by line for all others', () => {
    expect(shownScene(talks, start, true)).toEqual({ talk: 0, line: 2, chosen: false });
    expect(shownScene(talks, start, false)).toEqual(start);
  });

  it('leave the finished talk on the screen for longer than one line, so there is time to read it', () => {
    const wait = waitOf(talks);

    expect(wait({ talk: 0, line: 2, chosen: false })).toBeGreaterThan(2 * wait({ talk: 0, line: 1, chosen: false }));
  });
});
