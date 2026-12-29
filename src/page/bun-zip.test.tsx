import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import copy from '../../data/copy/en.json';
import { DownloadPanel } from '../components/molecules/download-panel';
import { getPageConfig } from '../config/page-config';
import { createLinkWrapper } from '../lib/layout/wrappers';
import type { PageCopy } from '../types/page-copy';

const withBun = (status: string): PageCopy => ({
  ...copy,
  install: { ...copy.install, downloads: { ...copy.install.downloads, bun: { ...copy.install.downloads.bun, status } } },
});
const panelOf = (status: string): string => {
  const { install } = getPageConfig(withBun(status));
  const { needs, targets, bun } = install.downloads;
  return renderToStaticMarkup(<DownloadPanel createLink={createLinkWrapper} needs={needs} phone={install.phone} targets={targets} {...(bun && { bun })} />);
};
const { question, name } = copy.install.downloads.bun;

describe('a visitor who has Bun', () => {
  it('finds one small line with the zip of the newest release, below the three files', () => {
    const panel = panelOf('ready');

    expect(panel).toContain('href="https://github.com/ask-marcel/ask-marcel/releases/latest/download/ask-marcel-bun.zip"');
    expect(panel.indexOf(question)).toBeGreaterThan(panel.indexOf('ask-marcel-linux-x64.zip'));
    expect(panel).toContain(`>${name}</a>`);
  });

  it.each(['coming', 'soon', ''])('finds no line and no broken link while the zip is not public: "%s"', (status) => {
    expect(panelOf(status)).not.toContain('ask-marcel-bun.zip');
    expect(panelOf(status)).not.toContain(question);
  });
});
