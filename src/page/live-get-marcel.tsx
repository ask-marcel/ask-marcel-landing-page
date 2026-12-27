import type { FC } from 'react';
import { GetMarcel } from '../components/organisms/get-marcel';
import { getPageConfig } from '../config/page-config';
import { useCardStage } from '../lib/hooks/use-card-stage';
import { createLinkWrapper } from '../lib/layout/wrappers';

const { title, phone, downloads } = getPageConfig().install;

export const LiveGetMarcel: FC = () => {
  const { place, stage } = useCardStage();
  return <GetMarcel createLink={createLinkWrapper} title={title} phone={phone} downloads={downloads} stage={stage} place={place} />;
};

LiveGetMarcel.displayName = 'LiveGetMarcel';
