import type { FC } from 'react';
import type { DecisionDemoProps } from '../components/organisms/decision-demo';
import { DecisionDemo } from '../components/organisms/decision-demo';
import { useSelectedOption } from '../lib/hooks/use-selected-option';

/** Holds the choice here and not in the page, so a click renders the example again and not every section. */
export const LiveDecisionDemo: FC<Omit<DecisionDemoProps, 'selected' | 'onSelect'>> = (demo) => {
  const { selected, select } = useSelectedOption();
  return <DecisionDemo {...demo} selected={selected} onSelect={select} />;
};

LiveDecisionDemo.displayName = 'LiveDecisionDemo';
