import type { FC } from 'react';
import { DeleteScreen } from '../components/molecules/delete-screen';
import { PathScreen } from '../components/molecules/path-screen';
import { PermissionScreen } from '../components/molecules/permission-screen';
import { SignInScreen } from '../components/molecules/sign-in-screen';
import { CardSection } from '../components/organisms/card-section';
import { ScreenPair } from '../components/molecules/screen-pair';
import { getPageConfig } from '../config/page-config';
import { LiveCard } from './live-card';

const { section, items, screens } = getPageConfig().safety;

/** The limits of Marcel. */
export const SafetySection: FC = () => (
  <CardSection {...section}>
    <LiveCard {...items.changes} size="wide">
      <ScreenPair>
        <PermissionScreen {...screens.changes} />
        <DeleteScreen {...screens.delete} />
      </ScreenPair>
    </LiveCard>
    <LiveCard {...items.server}>
      <PathScreen {...screens.server} />
    </LiveCard>
    <LiveCard {...items.signIn}>
      <SignInScreen {...screens.signIn} />
    </LiveCard>
  </CardSection>
);

SafetySection.displayName = 'SafetySection';
