import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />);

describe('a visitor who asks what the update check tells about them', () => {
  it('reads who is asked, how often, what that server sees, and that it can be switched off', () => {
    expect(page).toContain('What about updates?');
    expect(page).toContain(
      'When you use it, at most once a day, Ask Marcel asks GitHub if there is a newer version. GitHub sees the internet address of your computer, as at a download. We receive nothing, and you can switch it off.'
    );
  });
});
