import type { ReactElement } from 'react';
import { getLandingPageConfig } from '../src/config/landing-page-config';
import { loadTranslations } from '../src/lib/i18n/load-translations';
import HomePage from '../src/page/home-page';

const Home = async (): Promise<ReactElement> => {
  const translations = await loadTranslations();
  const landingPageConfig = await getLandingPageConfig();

  return <HomePage translations={translations} landingPageConfig={landingPageConfig} />;
};

export default Home;
