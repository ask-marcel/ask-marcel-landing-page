import { expect, test } from 'bun:test';
import copy from '../../../data/copy/en.json';
import vercel from '../../../vercel.json';
import { toDownloadTarget } from './download-target';

const { platforms, button, coming } = copy.install.downloads;
const texts = { button, coming, releaseFiles: copy.links.releaseFiles };

test('the short download address of a platform goes where the button on the page goes, or to the install steps', () => {
  const expected = platforms.map((platform) => ({
    source: `/download/${platform.id}`,
    destination: toDownloadTarget(platform, texts).href ?? '/#install',
    permanent: false,
  }));

  expect(vercel.redirects).toEqual(expected);
});

test('leaves the publishing of main to Vercel, so the live site does not stop at an old page', () => {
  expect(vercel).not.toHaveProperty('git');
});
