import copy from '../../data/copy/en.json';
import { FeatureIcon1 as MailIcon } from '../components/atoms/icons/feature-icons';
import { PrivacyIcon2 as ShieldIcon, PrivacyIcon3 as LockIcon, PrivacyIcon4 as ComputerIcon } from '../components/atoms/icons/privacy-icons';
import { CalendarIcon, DocumentIcon, ListIcon, NoEntryIcon, PresentationIcon, TrendIcon } from '../components/atoms/icons/work-icons';
import type { InstallWindowProps } from '../components/molecules/install-window';
import type { ChatWindowProps } from '../components/organisms/chat-window';
import type { DecisionDemoProps } from '../components/organisms/decision-demo';
import type { FrequentlyAskedQuestionsProps } from '../components/organisms/faq';
import type { FeaturesProps } from '../components/organisms/features';
import type { FooterProps } from '../components/organisms/footer';
import type { FooterCTAProps } from '../components/organisms/footer-cta';
import type { HeroProps } from '../components/organisms/hero';
import type { InstallProps } from '../components/organisms/install';
import type { InstallShowProps } from '../components/organisms/install-show';
import type { LocalReasonProps } from '../components/organisms/local-reason';
import type { PluginsProps } from '../components/organisms/plugins';
import type { PrivacyProps } from '../components/organisms/privacy';
import { toDownloadTarget } from '../lib/release/download-target';
import { releasePageOf } from '../lib/release/release-page';
import type { PageCopy } from '../types/page-copy';

export type PageConfig = {
  navBar: {
    brandImage: { src: string; alt: string; width: number; height: number };
    brandName: string;
    brandHref: string;
    navLinkProps: { name: string; href: string }[];
    ctaProps: { name: string; href: string };
    mobileMenuButtonLabels: { open: string; close: string };
  };
  hero: Omit<HeroProps, 'createLink' | 'chatSlot' | 'demoSlot'>;
  chat: Omit<ChatWindowProps, 'paused' | 'onTogglePause'>;
  demo: Omit<DecisionDemoProps, 'selected' | 'onSelect'>;
  film: Pick<InstallShowProps, 'words' | 'spoken' | 'note' | 'control'> & { screen: Omit<InstallWindowProps, 'frame' | 'control'> };
  work: FeaturesProps;
  safety: PrivacyProps;
  install: Omit<InstallProps, 'createLink'> & Pick<InstallShowProps, 'allSteps'>;
  local: LocalReasonProps;
  plugins: PluginsProps;
  faq: FrequentlyAskedQuestionsProps;
  footerCTA: Omit<FooterCTAProps, 'createLink'>;
  footer: Omit<FooterProps, 'createLink' | 'copyright'>;
};

// Icons are paired with catalogue entries by position: the text stays in the catalogue, the drawing in the design system.
const workIcons = [MailIcon, PresentationIcon, CalendarIcon, DocumentIcon, ListIcon, TrendIcon];
const safetyIcons = [NoEntryIcon, LockIcon, ShieldIcon, ComputerIcon];

const navBarOf = ({ navBar, seo }: PageCopy): PageConfig['navBar'] => ({
  brandImage: { src: seo.images.brandLogo, alt: navBar.logoAlt, width: 32, height: 32 },
  brandName: navBar.brandName,
  brandHref: '/',
  navLinkProps: [
    { name: navBar.links.work, href: '#features' },
    { name: navBar.links.install, href: '#install' },
    { name: navBar.links.local, href: '#local' },
    { name: navBar.links.plugins, href: '#plugins' },
    { name: navBar.links.questions, href: '#faq' },
  ],
  ctaProps: { name: navBar.cta, href: '#try' },
  mobileMenuButtonLabels: navBar.menuButton,
});

const filmOf = ({ film }: PageCopy): PageConfig['film'] => {
  const { words, spoken, note, control, windowTitle, file, message, hint, did, ready } = film;
  return { words, spoken, note, control, screen: { windowTitle, file, message, hint, did, ready } };
};

const installOf = ({ install, links }: PageCopy): PageConfig['install'] => {
  const { note, fingerprint, button, coming, platforms } = install.downloads;
  const targets = platforms.map((platform) => toDownloadTarget(platform, { button, coming, releaseFiles: links.releaseFiles }));
  const hasFile = targets.some(({ href }) => href !== undefined);
  return {
    title: install.title,
    description: install.description,
    steps: install.steps,
    allSteps: install.allSteps,
    downloads: { note, targets, ...(hasFile && { fingerprint: { name: fingerprint, href: releasePageOf(links.releaseFiles) } }) },
  };
};

const footerOf = ({ footer, links }: PageCopy): PageConfig['footer'] => ({
  navigation: [
    { name: footer.home, href: '/' },
    { name: footer.github, href: links.repository },
    { name: footer.license, href: links.license },
  ],
});

/** The page text as component props. The published page passes nothing; a test passes a catalogue of its own. */
export const getPageConfig = (pageCopy: PageCopy = copy): PageConfig => {
  const { hero, chat, demo, work, local, plugins, safety, faq, footerCTA, links } = pageCopy;
  return {
    navBar: navBarOf(pageCopy),
    hero: {
      badge: hero.badge,
      title: hero.title,
      description: hero.description,
      audience: hero.audience,
      cta1: { name: hero.cta.primary, href: '#try' },
      cta2: { name: hero.cta.secondary, href: '#install' },
      guarantees: hero.guarantees,
    },
    chat,
    demo,
    film: filmOf(pageCopy),
    work: { sectionTitle: work.title, introText: work.description, features: work.items.map((item, index) => ({ ...item, icon: workIcons.at(index) ?? MailIcon })) },
    safety: { title: safety.title, description: safety.description, items: safety.items.map((item, index) => ({ ...item, icon: safetyIcons.at(index) ?? ShieldIcon })) },
    install: installOf(pageCopy),
    local,
    plugins,
    faq: { title: faq.title, description: faq.description, faqs: faq.items },
    footerCTA: { title: footerCTA.title, description: footerCTA.description, ctaButton: { name: footerCTA.button, href: links.repository } },
    footer: footerOf(pageCopy),
  };
};

/**
 * The year comes from the server render. A year that the browser reads for itself differs from the
 * built page after 31 December, and React then throws the page away.
 */
export const copyrightOf = (year: number): string => copy.footer.copyright.replace('{year}', String(year));
