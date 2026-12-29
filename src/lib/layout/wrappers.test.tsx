import { describe, expect, it } from 'bun:test';
import type { AnchorHTMLAttributes, FC, ReactElement } from 'react';
import { createLinkWrapper } from './wrappers';

const drawn = (href: string): ReactElement => (createLinkWrapper(href) as FC<AnchorHTMLAttributes<HTMLAnchorElement>>)({ children: 'Download' }) as ReactElement;

describe('a link to a place on the same page', () => {
  it('is a link of the browser, so a second press scrolls again when the address already ends in that place', () => {
    expect(drawn('#install').type).toBe('a');
    expect(drawn('#install').props).toMatchObject({ href: '#install' });
  });

  it('is not what a link to another page gets', () => {
    expect(drawn('/').type).not.toBe('a');
  });
});
