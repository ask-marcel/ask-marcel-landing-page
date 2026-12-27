import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import type { PageCopy } from '../types/page-copy';
import { getPageConfig } from '../config/page-config';
import HomePage from './home-page';

const page = renderToStaticMarkup(<HomePage year={2031} />);
const install = page.slice(page.indexOf('id="install"'), page.indexOf('id="local"'));
const downloads = copy.install.downloads;
const testRelease = 'https://github.com/ask-marcel/ask-marcel/releases/download/test-1';

const withStatus = (status: string): PageCopy => ({
  ...copy,
  install: { ...copy.install, downloads: { ...downloads, platforms: downloads.platforms.map((platform) => ({ ...platform, status })) } },
});

describe('a visitor who downloads the test version', () => {
  it.each(['win-x64', 'macos-arm64', 'linux-x64'])('gets the file for %s from the test release, and not from the newest one', (id) => {
    expect(install).toContain(`href="${testRelease}/ask-marcel-${id}.zip"`);
    expect(page).not.toContain('/releases/latest');
  });

  it('finds no other outside link on the page than the product, its licence, the files and their fingerprints', () => {
    const outside = new Set([...page.matchAll(/href="(https:[^"]+)"/g)].map((match) => match[1]));

    expect([...outside].sort()).toEqual(
      [
        copy.links.repository,
        copy.links.license,
        `${copy.links.repository}/releases/tag/test-1`,
        ...downloads.platforms.map(({ id }) => `${testRelease}/ask-marcel-${id}.zip`),
      ].sort()
    );
  });

  it('reads beside the buttons what is not finished, and whom to ask', () => {
    const beside = install.slice(install.lastIndexOf('.zip"'), install.indexOf(copy.install.steps[1]!.title));

    ['test version', 'no signature', 'warning', 'real Mac', 'Ask your IT team first'].forEach((words) => expect(beside).toContain(words));
  });

  it('finds the fingerprints of the files from there', () => {
    expect(install).toContain('href="https://github.com/ask-marcel/ask-marcel/releases/tag/test-1"');
    expect(install).toContain(downloads.fingerprint);
  });

  it('is told to keep the folder out of OneDrive, because it gets a copy of the mail', () => {
    expect(copy.install.steps[1]!.desc).toContain('not in OneDrive');
  });

  it('learns from the name of the link that there is a guide', () => {
    expect(downloads.fingerprint).toMatch(/guide/i);
  });

  it('gets the sentence that tells the installer about the missing signature', () => {
    expect(copy.install.steps[2]!.desc).toContain('"Install this skill. It is a test zip with no signature."');
  });

  it('knows that a computer with neither Edge nor Chrome can get a browser, and how large it is', () => {
    expect(copy.install.description).toContain('Edge or Chrome');
    expect(copy.install.description).toContain('about 300 MB');
  });
});

describe('the link to the fingerprints', () => {
  it('is there only when there is a file to check', () => {
    expect(getPageConfig(withStatus('coming')).install.downloads.fingerprint).toBeUndefined();
    expect(getPageConfig(withStatus('ready')).install.downloads.fingerprint).toEqual({
      name: downloads.fingerprint,
      href: 'https://github.com/ask-marcel/ask-marcel/releases/tag/test-1',
    });
  });
});
