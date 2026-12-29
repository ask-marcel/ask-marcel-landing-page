import pageCopy from '../../data/copy/en.json';
import pluginsCopy from '../../data/copy/plugins.json';
import file from '../../data/plugins.json';
import type { PluginCardProps } from '../components/molecules/plugin-card';
import type { HabitExampleProps } from '../components/organisms/habit-example';
import type { PluginEndProps } from '../components/organisms/plugin-end';
import type { PluginHeroProps } from '../components/organisms/plugin-hero';
import type { PluginListProps } from '../components/organisms/plugin-list';
import type { PluginStepsProps } from '../components/organisms/plugin-steps';
import type { Tone } from '../components/types';
import type { PageCopy } from '../types/page-copy';

type Card = Omit<PluginCardProps, 'children'> & { name: string; sentence: string; what: string };
export type CopyWords = Pick<(typeof pluginsCopy)['list']['card'], 'copy' | 'copied' | 'failed'>;

export type PluginsConfig = {
  seo: { title: string; description: string };
  hero: Omit<PluginHeroProps, 'createLink'>;
  example: HabitExampleProps;
  steps: PluginStepsProps;
  list: Omit<PluginListProps, 'createLink' | 'groups'> & { groups: { id: string; name: string; tone: Tone; cards: Card[] }[] };
  end: Omit<PluginEndProps, 'createLink'>;
  copyWords: CopyWords;
};

/** The kinds come from the list, so each one gets its colour from its place. */
const tones: Tone[] = ['slides', 'meetings', 'mail', 'tasks', 'documents'];

/** The page of the plugins as component props. The name of the page is the word in the menu, and stands nowhere else. */
export const getPluginsConfig = ({ navBar, links }: PageCopy = pageCopy, words: typeof pluginsCopy = pluginsCopy): PluginsConfig => {
  const { seo, hero, example, steps, list, end } = words;
  const { copy, copied, failed, what, table, ...cardWords } = list.card;
  const cardsOf = (id: string): Card[] =>
    file.plugins
      .filter(({ category }) => category === id)
      .map(({ name, title, gets, before, after, reads, changes, text, say, hasTable }) => ({
        ...{ name, title, gets, before, after, reads, changes, text, words: cardWords },
        sentence: say,
        ...(hasTable && { table }),
        what: what.replace('{title}', title),
      }));
  return {
    seo: { ...seo, title: seo.title.replace('{plugins}', navBar.links.plugins) },
    hero: { ...hero, cta: { name: hero.cta, href: '#list' } },
    example,
    steps,
    list: { ...list, groups: file.categories.map(({ id, title }, index) => ({ id, name: title, tone: tones.at(index % tones.length) ?? 'you', cards: cardsOf(id) })) },
    end: {
      ...{ title: end.title, desc: end.desc, know: end.know, facts: end.facts },
      ...(end.idea.status === 'ready' && { idea: { name: end.idea.name, href: links.pluginIdea, open: end.idea.public } }),
    },
    copyWords: { copy, copied, failed },
  };
};
