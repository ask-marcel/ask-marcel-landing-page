import { describe, expect, it } from 'bun:test';
import { renderToStaticMarkup } from 'react-dom/server';
import pageCopy from '../../data/copy/en.json';
import copy from '../../data/copy/plugins.json';
import { PluginEnd } from '../components/organisms/plugin-end';
import { getPluginsConfig } from '../config/plugins-config';
import { createLinkWrapper } from '../lib/layout/wrappers';

const endOf = (status: string): string => {
  const { end } = getPluginsConfig(pageCopy, { ...copy, end: { ...copy.end, idea: { ...copy.end.idea, status } } });
  return renderToStaticMarkup(<PluginEnd createLink={createLinkWrapper} {...end} />);
};

describe('a visitor who finds no plugin that fits', () => {
  it('can send an idea, and reads what not to write there', () => {
    const end = endOf('ready');

    expect(end).toContain('href="https://github.com/ask-marcel/ask-marcel/issues/new?template=plugin-idea.yml"');
    expect(end).toContain('no names, no company data');
  });

  it.each(['coming', 'soon', ''])('finds no way to a form that does not exist: "%s"', (status) => {
    const end = endOf(status);

    expect(end).toContain(copy.end.desc);
    expect(end).not.toContain('github.com');
    expect(end).not.toContain('no names, no company data');
  });
});
