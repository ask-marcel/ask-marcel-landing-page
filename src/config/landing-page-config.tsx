import { FeatureIcon1, FeatureIcon2, FeatureIcon3, FeatureIcon4, FeatureIcon5, FeatureIcon6 } from '../components/atoms/icons/feature-icons';
import { PrivacyIcon1, PrivacyIcon2, PrivacyIcon3, PrivacyIcon4 } from '../components/atoms/icons/privacy-icons';
import type { AppWindowMockupProps } from '../components/organisms/app-window-mockup';
import type { FrequentlyAskedQuestionsProps } from '../components/organisms/faq';
import type { FeaturesProps } from '../components/organisms/features';
import type { HowItWorksProps } from '../components/organisms/how-it-works';
import type { PrivacyProps } from '../components/organisms/privacy';
import type { SettingsMockupProps } from '../components/organisms/settings-mockup';
import type { StatsProps } from '../components/organisms/stats';
import enTranslations from '../../data/translations/en.json';
import { loadTranslations } from '../lib/i18n/load-translations';

// Language-independent site identity, derived from the English catalog so the
// sitemap, robots and JSON-LD can never drift from the published copy.
export const seoConfig = {
  siteName: enTranslations.seo.siteName,
  siteUrl: enTranslations.seo.siteUrl,
  appVersion: enTranslations.seo.appVersion,
  repositoryUrl: enTranslations.footer.links.github,
  licenseUrl: enTranslations.footer.links.license,
};

export type LandingPageConfig = {
  navBar: {
    brandImage: { src: string; alt: string; width: number; height: number };
    brandName: string;
    brandHref: string;
    navLinkProps: { name: string; href: string }[];
    ctaProps: { name: string; href: string };
    mobileMenuButtonLabels: { open: string; close: string };
  };
  hero: {
    badge: string;
    title: { left: string; withGradient: string; right: string };
    description: string;
    cta1: { name: string; href: string };
    cta2: { name: string; href: string };
    guarantees: string[];
    mockup: AppWindowMockupProps;
  };
  features: FeaturesProps;
  howItWorks: Omit<HowItWorksProps, 'CtaLink'>;
  privacy: Omit<PrivacyProps, 'mockupSlot'> & { mockup: SettingsMockupProps };
  stats: StatsProps;
  faq: FrequentlyAskedQuestionsProps;
  footerCTA: {
    title: string;
    description: string;
    ctaButton: { name: string; href: string };
    note: string;
  };
  footer: {
    navigation: { name: string; href: string }[];
    copyright: string;
  };
};

// Icons are paired with catalog entries by position: copy stays in the catalog,
// the visual stays in the design system, and neither one has to know the other.
const featureIcons = [FeatureIcon1, FeatureIcon2, FeatureIcon3, FeatureIcon4, FeatureIcon5, FeatureIcon6];
const privacyIcons = [PrivacyIcon1, PrivacyIcon2, PrivacyIcon3, PrivacyIcon4];

export const getLandingPageConfig = async (): Promise<LandingPageConfig> => {
  const translations = await loadTranslations();

  return {
    navBar: {
      brandImage: {
        src: translations.seo.images.brandLogo,
        alt: translations.seo.altText.brandLogo.replace('{siteName}', translations.seo.siteName),
        width: 32,
        height: 32,
      },
      brandName: translations.navBar.brandName,
      brandHref: translations.navBar.brandLink,
      navLinkProps: [
        { name: translations.navBar.navLinks.features, href: '#features' },
        { name: translations.navBar.navLinks.howItWorks, href: '#how-it-works' },
        { name: translations.navBar.navLinks.privacy, href: '#privacy' },
        { name: translations.navBar.navLinks.faq, href: '#faq' },
      ],
      ctaProps: {
        name: translations.navBar.cta.name,
        href: translations.navBar.cta.href,
      },
      mobileMenuButtonLabels: {
        open: translations.navBar.mobileMenuButtonLabels.open,
        close: translations.navBar.mobileMenuButtonLabels.close,
      },
    },

    hero: {
      badge: translations.hero.badge,
      title: {
        left: translations.hero.title.left,
        withGradient: translations.hero.title.withGradient,
        right: translations.hero.title.right,
      },
      description: translations.hero.description,
      cta1: {
        name: translations.hero.cta.primary.name,
        href: translations.hero.cta.primary.href,
      },
      cta2: {
        name: translations.hero.cta.secondary,
        href: '#features',
      },
      guarantees: translations.hero.guarantees,
      mockup: translations.hero.mockup,
    },

    features: {
      sectionTitle: translations.features.sectionTitle,
      introText: translations.features.introText,
      features: translations.features.items.map((item, index) => ({
        icon: featureIcons.at(index) ?? FeatureIcon1,
        title: item.title,
        desc: item.desc,
      })),
    },

    howItWorks: {
      title: translations.howItWorks.title,
      description: translations.howItWorks.description,
      steps: translations.howItWorks.steps,
      cta: translations.howItWorks.cta,
    },

    privacy: {
      title: translations.privacy.title,
      description: translations.privacy.description,
      items: translations.privacy.items.map((item, index) => ({
        icon: privacyIcons.at(index) ?? PrivacyIcon1,
        title: item.title,
        desc: item.desc,
      })),
      mockup: translations.privacy.mockup,
    },

    stats: {
      title: translations.stats.title,
      description: translations.stats.description,
      stats: translations.stats.items,
    },

    faq: {
      title: translations.faq.title,
      description: translations.faq.description,
      faqs: translations.faq.categories.flatMap((category) => category.items),
    },

    footerCTA: {
      title: translations.footerCTA.title,
      description: translations.footerCTA.description,
      ctaButton: {
        name: translations.footerCTA.button.name,
        href: translations.footerCTA.button.href,
      },
      note: translations.footerCTA.note,
    },

    footer: {
      navigation: [
        { name: translations.footer.navigation.home, href: '/' },
        { name: translations.footer.navigation.github, href: translations.footer.links.github },
        { name: translations.footer.navigation.license, href: translations.footer.links.license },
      ],
      copyright: translations.footer.copyright.replace('{year}', new Date().getFullYear().toString()),
    },
  };
};
