import { useEffect, useState } from 'react';
import type { CardStage } from '../../components/types';
import { cardInView, nextStage } from '../play/card-stage';

/** Follows a card on its way over the screen and says when its movement starts. */
export const useCardStage = (): { place: (element: HTMLElement | null) => void; stage: CardStage } => {
  const [element, place] = useState<HTMLElement | null>(null);
  const [stage, setStage] = useState<CardStage>('still');

  useEffect(() => {
    if (!element) return;
    const observer = new IntersectionObserver((entries) => setStage((before) => entries.reduce(nextStage, before)), { threshold: [0, cardInView] });
    observer.observe(element);
    return (): void => observer.disconnect();
  }, [element]);

  return { place, stage };
};
