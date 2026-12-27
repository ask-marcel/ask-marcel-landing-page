'use client';

import type { ReactElement } from 'react';
import { FrequentlyAskedQuestions } from '../components/organisms/faq';
import Features from '../components/organisms/features';
import Footer from '../components/organisms/footer';
import FooterCTA from '../components/organisms/footer-cta';
import { Hero } from '../components/organisms/hero';
import { Install } from '../components/organisms/install';
import { LocalReason } from '../components/organisms/local-reason';
import { NavBar } from '../components/organisms/nav-bar';
import { Plugins } from '../components/organisms/plugins';
import Privacy from '../components/organisms/privacy';
import { copyrightOf, getPageConfig } from '../config/page-config';
import { useNavState } from '../lib/hooks/use-nav-state';
import { createBrandLinkWrapper, createImageWrapper, createLinkWrapper } from '../lib/layout/wrappers';
import { LiveChatWindow } from './live-chat-window';
import { LiveDecisionDemo } from './live-decision-demo';
import { LiveInstallShow } from './live-install-show';

const config = getPageConfig();
const BrandImage = createImageWrapper(config.navBar.brandImage);
const BrandLink = createBrandLinkWrapper(config.navBar.brandHref);

export type HomePageProps = { year: number };

const HomePage = ({ year }: HomePageProps): ReactElement => {
  const { mobileMenuOpen, handleMobileMenuToggle, closeMobileMenu } = useNavState();
  const { navBar } = config;

  return (
    <>
      <NavBar
        createLink={createLinkWrapper}
        brandImage={BrandImage}
        brandLink={BrandLink}
        brandName={navBar.brandName}
        navLinkProps={navBar.navLinkProps}
        ctaProps={navBar.ctaProps}
        mobileMenuButtonLabels={navBar.mobileMenuButtonLabels}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={handleMobileMenuToggle}
        onNavigate={closeMobileMenu}
      />
      <main>
        <Hero createLink={createLinkWrapper} {...config.hero} chatSlot={<LiveChatWindow {...config.chat} />} demoSlot={<LiveDecisionDemo {...config.demo} />} />
        <LiveInstallShow />
        <Features {...config.work} />
        <Install createLink={createLinkWrapper} {...config.install} />
        <LocalReason {...config.local} />
        <Plugins {...config.plugins} />
        <Privacy {...config.safety} />
        <FrequentlyAskedQuestions {...config.faq} />
        <FooterCTA createLink={createLinkWrapper} {...config.footerCTA} />
      </main>
      <Footer createLink={createLinkWrapper} {...config.footer} copyright={copyrightOf(year)} />
    </>
  );
};

HomePage.displayName = 'HomePage';

export default HomePage;
