import { describe, expect, it } from 'bun:test';
import copy from '../../data/copy/en.json';
import type { PageCopy } from '../types/page-copy';
import { copyrightOf, getPageConfig } from './page-config';

const allHrefs = (value: unknown): string[] => {
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).flatMap(([key, child]) => (/href$/i.test(key) && typeof child === 'string' ? [child] : allHrefs(child)));
};

const withPlatformStatus = (status: string): PageCopy => ({
  ...copy,
  install: { ...copy.install, downloads: { ...copy.install.downloads, platforms: copy.install.downloads.platforms.map((platform) => ({ ...platform, status })) } },
});

describe('a visitor who wants to install before the first release', () => {
  it('can do something today from the main button, and finds no link to a file that does not exist', () => {
    const config = getPageConfig(withPlatformStatus('coming'));

    expect([config.hero.cta1.href, config.navBar.ctaProps.href, config.hero.cta2.href]).toEqual(['#try', '#try', '#install']);
    expect(allHrefs(config).filter((href) => href.includes('/releases'))).toEqual([]);
    expect(config.install.downloads.targets.map((target) => target.label)).toEqual(['Coming soon', 'Coming soon', 'Coming soon']);
  });

  it('reads four install steps', () => {
    expect(getPageConfig().install.steps).toHaveLength(4);
  });
});

describe('a visitor who comes after the release', () => {
  it('gets one file for each platform that the build makes', () => {
    const hrefs = getPageConfig(withPlatformStatus('ready')).install.downloads.targets.map((target) => target.href);

    expect(hrefs).toEqual(['win-x64', 'macos-arm64', 'linux-x64'].map((id) => `https://github.com/ask-marcel/ask-marcel/releases/download/test-1/ask-marcel-${id}.zip`));
  });
});

describe('finding the way on the page', () => {
  it('points the navigation at the sections of the page', () => {
    expect(getPageConfig().navBar.navLinkProps.map((link) => link.href)).toEqual(['#features', '#install', '#local', '#plugins', '#faq']);
  });

  it('sends every outside link to the product or its licence', () => {
    const outside = new Set(allHrefs(getPageConfig(withPlatformStatus('coming'))).filter((href) => href.startsWith('https://')));
    expect([...outside].sort()).toEqual([copy.links.repository, copy.links.license].sort());
  });
});

describe('what the page says about events marked private', () => {
  it('says that he reads and prepares them, and what a calendar block for one shows', () => {
    const { work, faq } = getPageConfig();
    const answer = faq.faqs.find(({ question }) => question.includes('private events'))?.answer;

    expect(answer).toStartWith('Yes');
    expect(answer).toContain('never the subject');
    expect(answer).toContain('the company behind your AI app');
    expect(work.features.filter(({ desc }) => /private/i.test(desc))).toEqual([]);
  });
});

describe('what the page says about the sign-in', () => {
  it('names both Microsoft websites that the sign-in opens, and sends the reader to the IT team', () => {
    const answer = getPageConfig().faq.faqs.find(({ question }) => question.includes('my company'))?.answer;

    expect(answer).toContain("through the sign-in of Microsoft's own Teams and Microsoft 365 websites");
    expect(answer).toContain('Ask your IT team before you install.');
  });
});

describe('the example decision', () => {
  it('proposes one option, puts it first, and prepares work for each option', () => {
    const { options } = getPageConfig().demo;

    expect(options.map((option) => option.advice !== '')).toEqual([true, false, false]);
    options.forEach((option) => expect(option.execution.length).toBeGreaterThan(0));
  });
});

describe('the sections built from the catalogue', () => {
  it('gives each kind of work and each limit an icon of its own', () => {
    const { work, safety } = getPageConfig();

    expect(new Set(work.features.map((item) => item.icon)).size).toBe(copy.work.items.length);
    expect(new Set(safety.items.map((item) => item.icon)).size).toBe(copy.safety.items.length);
  });

  it('writes the year that it is given in the copyright line', () => {
    expect(copyrightOf(2031)).toBe('© 2031 Ask Marcel contributors. MIT license.');
  });
});
