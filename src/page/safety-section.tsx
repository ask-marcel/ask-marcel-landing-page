import type { FC } from 'react';
import { PathScreen } from '../components/molecules/path-screen';
import { PermissionScreen } from '../components/molecules/permission-screen';
import { CardSection } from '../components/organisms/card-section';
import { getPageConfig } from '../config/page-config';
import { LiveCard } from './live-card';

const { section, items, screens } = getPageConfig().safety;

/** The limits of Marcel. */
export const SafetySection: FC = () => (
  <CardSection {...section}>
    <LiveCard {...items.changes}>
      <PermissionScreen {...screens.changes} />
    </LiveCard>
    <LiveCard {...items.server}>
      <PathScreen {...screens.server} />
    </LiveCard>
  </CardSection>
);

SafetySection.displayName = 'SafetySection';
