'use client';

import type { ReactElement } from 'react';
import { AppWindowMockup } from '../components/organisms/app-window-mockup';
import { FrequentlyAskedQuestions } from '../components/organisms/faq';
import Features from '../components/organisms/features';
import Footer from '../components/organisms/footer';
import FooterCTA from '../components/organisms/footer-cta';
import { Hero } from '../components/organisms/hero';
import HowItWorks from '../components/organisms/how-it-works';
import { NavBar } from '../components/organisms/nav-bar';
import Privacy from '../components/organisms/privacy';
import { SettingsMockup } from '../components/organisms/settings-mockup';
import Stats from '../components/organisms/stats';
import type { LandingPageConfig } from '../config/landing-page-config';
import { useNavState } from '../lib/hooks/use-nav-state';
import { createBrandLinkWrapper, createImageWrapper, createLinkWrapper } from '../lib/layout/wrappers';
import StructuredData from '../lib/seo/structured-data';
import type { Translations } from '../types/translations';

export type HomePageProps = {
  translations: Translations;
  landingPageConfig: LandingPageConfig;
};

const HomePage = ({ translations, landingPageConfig }: HomePageProps): ReactElement => {
  const { mobileMenuOpen, handleMobileMenuToggle, closeMobileMenu } = useNavState();
  const { title } = landingPageConfig.hero;

  const BrandImageWrapper = createImageWrapper(landingPageConfig.navBar.brandImage);
  const BrandLinkWrapper = createBrandLinkWrapper(landingPageConfig.navBar.brandHref);

  return (
    <>
      <StructuredData translations={translations} landingPageConfig={landingPageConfig} />
      <NavBar
        createLink={createLinkWrapper}
        brandImage={BrandImageWrapper}
        brandLink={BrandLinkWrapper}
        brandName={landingPageConfig.navBar.brandName}
        navLinkProps={landingPageConfig.navBar.navLinkProps}
        ctaProps={landingPageConfig.navBar.ctaProps}
        mobileMenuButtonLabels={landingPageConfig.navBar.mobileMenuButtonLabels}
        mobileMenuOpen={mobileMenuOpen}
        onMobileMenuToggle={handleMobileMenuToggle}
        onNavigate={closeMobileMenu}
      />
      <main>
        <Hero
          createLink={createLinkWrapper}
          {...landingPageConfig.hero}
          title={{ you: `${title.left} ${title.withGradient}`, marcel: title.right }}
          audience=""
          demoSlot={<AppWindowMockup {...landingPageConfig.hero.mockup} />}
        />
        <Features {...landingPageConfig.features} />
        <HowItWorks {...landingPageConfig.howItWorks} CtaLink={createLinkWrapper(landingPageConfig.howItWorks.cta.href)} />
        <Privacy {...landingPageConfig.privacy} mockupSlot={<SettingsMockup {...landingPageConfig.privacy.mockup} />} />
        <Stats {...landingPageConfig.stats} />
        <FrequentlyAskedQuestions {...landingPageConfig.faq} />
        <FooterCTA createLink={createLinkWrapper} {...landingPageConfig.footerCTA} />
      </main>
      <Footer createLink={createLinkWrapper} {...landingPageConfig.footer} />
    </>
  );
};

HomePage.displayName = 'HomePage';

export default HomePage;
