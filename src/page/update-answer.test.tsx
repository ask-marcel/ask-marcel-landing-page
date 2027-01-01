import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />);

describe('a visitor who asks what the update check tells about them', () => {
  it('reads who is asked, how often, what that server sees, and that it can be switched off', () => {
    expect(page).toContain('What about updates?');
    expect(page).toContain('Daily, or when you ask, he checks GitHub for a newer version. GitHub sees your internet address, we receive nothing. You can switch it off.');
  });
});
