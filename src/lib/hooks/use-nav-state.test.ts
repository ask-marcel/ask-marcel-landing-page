import { describe, expect, it } from 'bun:test';
import { leaveMenu } from './use-nav-state';

const after = (key: string): string[] => {
  const done: string[] = [];
  leaveMenu(key, { close: () => done.push('closed'), focusButton: () => done.push('focus on the button') });
  return done;
};

describe('the open menu', () => {
  it('closes with Escape, and the menu button gets the focus back', () => {
    expect(after('Escape')).toEqual(['closed', 'focus on the button']);
  });

  it('stays open with another key', () => {
    expect(after('Tab')).toEqual([]);
  });
});
