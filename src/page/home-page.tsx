'use client';

import type { ReactElement } from 'react';
import { Footer } from '../components/organisms/footer';
import { Hero } from '../components/organisms/hero';
import { Questions } from '../components/organisms/questions';
import { copyrightOf, getPageConfig } from '../config/page-config';
import { createLinkWrapper } from '../lib/layout/wrappers';
import { LiveAppWindow } from './live-app-window';
import { LiveGetMarcel } from './live-get-marcel';
import { LiveInstallShow } from './live-install-show';
import { SafetySection } from './safety-section';
import { SiteHeader } from './site-header';
import { WorkSection } from './work-section';

const config = getPageConfig();

export type HomePageProps = { year: number };

const HomePage = ({ year }: HomePageProps): ReactElement => (
  <>
    <SiteHeader path="/" />
    <main id="content">
      <Hero createLink={createLinkWrapper} {...config.hero}>
        <LiveAppWindow />
      </Hero>
      <LiveInstallShow />
      <WorkSection />
      <SafetySection />
      <Questions {...config.faq} />
      <LiveGetMarcel />
    </main>
    <Footer createLink={createLinkWrapper} {...config.footer} copyright={copyrightOf(year)} />
  </>
);

HomePage.displayName = 'HomePage';

export default HomePage;
