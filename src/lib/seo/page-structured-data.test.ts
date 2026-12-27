import { describe, expect, it } from 'bun:test';
import copy from '../../../data/copy/en.json';
import { buildStructuredData } from './page-structured-data';

const ofType = (type: string, source = copy): object | undefined => buildStructuredData(source).find((entry) => '@type' in entry && entry['@type'] === type);

describe('what a search engine reads about the product', () => {
  it('names the three systems and offers no download before a release', () => {
    const application = ofType('SoftwareApplication', { ...copy, install: { ...copy.install, downloads: { ...copy.install.downloads, platforms: [] } } });

    expect(application).toMatchObject({ name: 'Ask Marcel', operatingSystem: 'Windows, macOS, Linux' });
    expect(application).not.toHaveProperty('downloadUrl');
    expect(application).not.toHaveProperty('softwareVersion');
  });

  it('gives the install section as the download address once one platform is released', () => {
    const [windows, ...others] = copy.install.downloads.platforms;
    const released = { ...copy, install: { ...copy.install, downloads: { ...copy.install.downloads, platforms: [{ ...windows!, status: 'ready' }, ...others] } } };

    expect(ofType('SoftwareApplication', released)).toHaveProperty('downloadUrl', 'https://www.ask-marcel.com/#install');
  });

  it('repeats every question and answer of the page', () => {
    expect(ofType('FAQPage')).toHaveProperty('mainEntity.length', copy.faq.items.length);
  });
});
