import type { FC } from 'react';
import type { DecisionAnswer } from '../components/molecules/decision-screen';
import { DecisionScreen } from '../components/molecules/decision-screen';
import { DraftScreen } from '../components/molecules/draft-screen';
import { LessonScreen } from '../components/molecules/lesson-screen';
import { PluginScreen } from '../components/molecules/plugin-screen';
import { RowsScreen } from '../components/molecules/rows-screen';
import { SlidesScreen } from '../components/molecules/slides-screen';
import { CardSection } from '../components/organisms/card-section';
import type { CardResult } from '../components/types';
import type { WorkId } from '../config/page-config';
import { getPageConfig } from '../config/page-config';
import { useAnswer } from '../lib/hooks/use-answer';
import { LiveCard } from './live-card';

const { section, features, screens } = getPageConfig().work;

/** The piece of a screen that shows one kind of work. */
const WorkScreen: FC<{ id: WorkId; onAnswer: (answer: DecisionAnswer) => void }> = ({ id, onAnswer }) => {
  switch (id) {
    case 'day':
      return <DecisionScreen {...screens.day} onAnswer={onAnswer} />;
    case 'replies':
      return <DraftScreen {...screens.replies} />;
    case 'meetings':
      return <RowsScreen {...screens.meetings} />;
    case 'slides':
      return <SlidesScreen {...screens.slides} />;
    case 'learning':
      return <LessonScreen {...screens.learning} />;
    case 'plugin':
      return <PluginScreen {...screens.plugin} />;
  }
};

WorkScreen.displayName = 'WorkScreen';

export type WorkCardsProps = { answer?: CardResult | undefined; onAnswer: (answer: DecisionAnswer) => void };

/** The six cards. The first one shows the result of the visitor's answer, and a screen reader reads it out. */
export const WorkCards: FC<WorkCardsProps> = ({ answer, onAnswer }) => (
  <CardSection {...section}>
    {features.map(({ id, result, ...card }) => (
      <LiveCard key={id} {...card} live={id === 'day'} result={(id === 'day' && answer) || result}>
        <WorkScreen id={id} onAnswer={onAnswer} />
      </LiveCard>
    ))}
  </CardSection>
);

WorkCards.displayName = 'WorkCards';

/** What Marcel prepares. The visitor can answer the decision in the first card. */
export const WorkSection: FC = () => {
  const { answer, choose } = useAnswer();
  return <WorkCards answer={answer} onAnswer={choose} />;
};

WorkSection.displayName = 'WorkSection';
