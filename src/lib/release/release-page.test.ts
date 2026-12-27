import { describe, expect, it } from 'bun:test';
import copy from '../../../data/copy/en.json';
import { releasePageOf } from './release-page';

describe('the page on GitHub that shows the fingerprints of the files', () => {
  it('is the page of the test release while the buttons give files of the test release', () => {
    expect(releasePageOf('https://github.com/owner/tool/releases/download/test-1')).toBe('https://github.com/owner/tool/releases/tag/test-1');
  });

  it('is the page of the newest release once the buttons give files of the newest release', () => {
    expect(releasePageOf('https://github.com/owner/tool/releases/latest/download')).toBe('https://github.com/owner/tool/releases/latest');
  });

  it('follows the one address in the catalogue', () => {
    expect(releasePageOf(copy.links.releaseFiles)).toBe(`${copy.links.repository}/releases/tag/test-1`);
  });
});
