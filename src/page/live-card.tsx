import type { FC } from 'react';
import type { FeatureCardProps } from '../components/molecules/feature-card';
import { FeatureCard } from '../components/molecules/feature-card';
import { useCardStage } from '../lib/hooks/use-card-stage';

/** A card that plays its one movement when it comes on the screen. */
export const LiveCard: FC<Omit<FeatureCardProps, 'stage' | 'place'>> = (card) => {
  const { place, stage } = useCardStage();
  return <FeatureCard {...card} stage={stage} place={place} />;
};

LiveCard.displayName = 'LiveCard';
