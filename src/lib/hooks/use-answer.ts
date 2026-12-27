import { useState } from 'react';
import type { CardResult } from '../../components/types';

/** The result of the answer that the visitor gave in the example decision, or nothing before an answer. */
export const useAnswer = (): { answer: CardResult | undefined; choose: (answer: CardResult) => void } => {
  const [answer, choose] = useState<CardResult>();
  return { answer, choose };
};
