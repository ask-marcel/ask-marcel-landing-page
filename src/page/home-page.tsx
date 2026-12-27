'use client';

import type { ReactElement } from 'react';
import Features from '../components/organisms/features';
import { Footer } from '../components/organisms/footer';
import { Hero } from '../components/organisms/hero';
import { LocalReason } from '../components/organisms/local-reason';
import { NavBar } from '../components/organisms/nav-bar';
import { Plugins } from '../components/organisms/plugins';
import { Questions } from '../components/organisms/questions';
import { copyrightOf, getPageConfig } from '../config/page-config';
import { useNavState } from '../lib/hooks/use-nav-state';
import { useScrolled } from '../lib/hooks/use-scrolled';
import { createBrandLinkWrapper, createImageWrapper, createLinkWrapper } from '../lib/layout/wrappers';
import { LiveChatWindow } from './live-chat-window';
import { LiveDecisionDemo } from './live-decision-demo';
import { LiveGetMarcel } from './live-get-marcel';
import { LiveInstallShow } from './live-install-show';
import { SafetySection } from './safety-section';

const config = getPageConfig();
const { brandImage, brandHref, ...navBar } = config.navBar;
const BrandImage = createImageWrapper(brandImage);
const BrandLink = createBrandLinkWrapper(brandHref);

export type HomePageProps = { year: number };

const Header = (): ReactElement => {
  const { mobileMenuOpen, menuButton, handleMobileMenuToggle, closeMobileMenu } = useNavState();
  const scrolled = useScrolled();

  return (
    <NavBar
      {...navBar}
      createLink={createLinkWrapper}
      brandImage={BrandImage}
      brandLink={BrandLink}
      mobileMenuOpen={mobileMenuOpen}
      menuButton={menuButton}
      scrolled={scrolled}
      onMobileMenuToggle={handleMobileMenuToggle}
      onNavigate={closeMobileMenu}
    />
  );
};

Header.displayName = 'Header';

const HomePage = ({ year }: HomePageProps): ReactElement => (
  <>
    <Header />
    <main>
      <Hero createLink={createLinkWrapper} {...config.hero} chatSlot={<LiveChatWindow {...config.chat} />} demoSlot={<LiveDecisionDemo {...config.demo} />} />
      <LiveInstallShow />
      <Features {...config.work} />
      <LocalReason {...config.local} />
      <Plugins {...config.plugins} />
      <SafetySection />
      <Questions {...config.faq} />
      <LiveGetMarcel />
    </main>
    <Footer createLink={createLinkWrapper} {...config.footer} copyright={copyrightOf(year)} />
  </>
);

HomePage.displayName = 'HomePage';

export default HomePage;
