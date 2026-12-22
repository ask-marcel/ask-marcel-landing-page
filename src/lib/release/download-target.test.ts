import { describe, expect, it } from 'bun:test';
import { toDownloadTarget } from './download-target';

const texts = { button: 'Download for {name}', coming: 'Coming soon', releaseFiles: 'https://example.com/latest' };
const windows = { id: 'win-x64', name: 'Windows', detail: '64-bit' };

describe('offering a download only when its file exists', () => {
  it('shows a label with no address while the release of a platform is not published', () => {
    expect(toDownloadTarget({ ...windows, status: 'coming' }, texts)).toEqual({ name: 'Windows', detail: '64-bit', label: 'Coming soon' });
  });

  it('treats a status that it does not know as not published', () => {
    expect(toDownloadTarget({ ...windows, status: 'Ready?' }, texts).href).toBeUndefined();
  });

  it('links the file of the platform once its release is published', () => {
    expect(toDownloadTarget({ ...windows, status: 'ready' }, texts)).toEqual({
      name: 'Windows',
      detail: '64-bit',
      label: 'Download for Windows',
      href: 'https://example.com/latest/ask-marcel-win-x64.zip',
    });
  });
});
