import { describe, expect, it } from 'bun:test';
import { copyText } from './copy-text';

describe('a visitor who presses Copy', () => {
  it('has exactly the sentence on the clipboard', async () => {
    const written: string[] = [];
    const state = await copyText('Ask Marcel, add the plugin week-ahead', async (text) => void written.push(text));

    expect(written).toEqual(['Ask Marcel, add the plugin week-ahead']);
    expect(state).toBe('copied');
  });

  it('is told to mark the sentence when the browser refuses, or has no clipboard', async () => {
    expect(await copyText('a', () => Promise.reject(new Error('refused')))).toBe('failed');
    expect(await copyText('a', undefined)).toBe('failed');
  });
});
