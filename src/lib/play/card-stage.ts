import type { CardStage } from '../../components/types';

/** The part of a card that must be on the screen before its movement starts. */
export const cardInView = 0.25;

type Sight = Pick<IntersectionObserverEntry, 'isIntersecting' | 'intersectionRatio'>;

/** A card is finished until it leaves the screen one time: a page with no script shows every card complete. */
export const nextStage = (stage: CardStage, { isIntersecting, intersectionRatio }: Sight): CardStage => {
  if (!isIntersecting) return 'waiting';
  return stage === 'waiting' && intersectionRatio >= cardInView ? 'playing' : stage;
};
