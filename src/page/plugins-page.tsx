import type { ReactElement } from 'react';
import { PluginCard } from '../components/molecules/plugin-card';
import { Footer } from '../components/organisms/footer';
import { HabitExample } from '../components/organisms/habit-example';
import { PluginEnd } from '../components/organisms/plugin-end';
import { PluginHero } from '../components/organisms/plugin-hero';
import { PluginList } from '../components/organisms/plugin-list';
import { PluginSteps } from '../components/organisms/plugin-steps';
import { copyrightOf, getPageConfig } from '../config/page-config';
import { getPluginsConfig } from '../config/plugins-config';
import { createLinkWrapper } from '../lib/layout/wrappers';
import { LiveCopyLine } from './live-copy-line';
import { SiteHeader } from './site-header';

const { hero, example, steps, list, end, copyWords } = getPluginsConfig();
const { footer } = getPageConfig();

const groups = list.groups.map(({ cards, ...group }) => ({
  ...group,
  cards: cards.map(({ name, sentence, what, ...card }) => (
    <PluginCard key={name} {...card}>
      <LiveCopyLine sentence={sentence} what={what} words={copyWords} />
    </PluginCard>
  )),
}));

export type PluginsPageProps = { year: number };

/** The server makes this page. Only the menu and the buttons to copy need a script. */
const PluginsPage = ({ year }: PluginsPageProps): ReactElement => (
  <>
    <SiteHeader path="/plugins" />
    <main id="content">
      <PluginHero createLink={createLinkWrapper} {...hero} />
      <HabitExample {...example} />
      <PluginSteps {...steps} />
      <PluginList {...list} createLink={createLinkWrapper} groups={groups} />
      <PluginEnd createLink={createLinkWrapper} {...end} />
    </main>
    <Footer createLink={createLinkWrapper} {...footer} copyright={copyrightOf(year)} />
  </>
);

PluginsPage.displayName = 'PluginsPage';

export default PluginsPage;
