import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />);

describe('the page that a visitor gets', () => {
  it('shows the year of the server, so a page built last year does not break in the browser', () => {
    expect(page).toContain('© 2031 Ask Marcel');
  });

  it('has a place on the page for every link that points inside it', () => {
    const targets = [...page.matchAll(/href="\/?#([\w-]+)"/g)].map((match) => match[1]);

    expect(targets).toContain('how');
    expect(targets).toContain('install');
    expect(targets.filter((target) => !page.includes(`id="${target}"`))).toEqual([]);
  });

  it('says for whom it is and where it runs on the first screen, before the app window', () => {
    const firstScreen = page.slice(page.indexOf('<main'), page.indexOf('<figure'));

    expect(firstScreen).toContain('Outlook, Teams and Office');
    expect(firstScreen).toContain('AI agents that can start programs on your computer');
  });

  it('asks to follow on GitHub one time', () => {
    expect(page.split('Follow on GitHub')).toHaveLength(2);
  });
});
