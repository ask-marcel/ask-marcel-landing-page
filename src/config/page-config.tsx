import copy from '../../data/copy/en.json';
import { FeatureIcon1 as MailIcon } from '../components/atoms/icons/feature-icons';
import { CalendarIcon, DocumentIcon, ListIcon, PresentationIcon, TrendIcon } from '../components/atoms/icons/work-icons';
import type { FeatureCardProps } from '../components/molecules/feature-card';
import type { InstallWindowProps } from '../components/molecules/install-window';
import type { TalkLineKind } from '../components/molecules/talk-line';
import type { AppWindowProps, Talk } from '../components/organisms/app-window';
import type { CardSectionProps } from '../components/organisms/card-section';
import type { ChatWindowProps } from '../components/organisms/chat-window';
import type { DecisionDemoProps } from '../components/organisms/decision-demo';
import type { FeaturesProps } from '../components/organisms/features';
import type { FooterProps } from '../components/organisms/footer';
import type { GetMarcelProps } from '../components/organisms/get-marcel';
import type { HeroProps } from '../components/organisms/hero';
import type { InstallShowProps } from '../components/organisms/install-show';
import type { NavBarProps } from '../components/organisms/nav-bar';
import type { QuestionsProps } from '../components/organisms/questions';
import type { Tone } from '../components/types';
import { toDownloadTarget } from '../lib/release/download-target';
import { releasePageOf } from '../lib/release/release-page';
import type { PageCopy } from '../types/page-copy';

type Card = Pick<FeatureCardProps, 'title' | 'desc' | 'result' | 'marcel'>;
type Section = Omit<CardSectionProps, 'children'>;

export type PageConfig = {
  navBar: Pick<NavBarProps, 'brandName' | 'label' | 'skip' | 'navLinkProps' | 'ctaProps' | 'mobileMenuButtonLabels'> & {
    brandImage: { src: string; alt: string; width: number; height: number };
    brandHref: string;
  };
  hero: Omit<HeroProps, 'createLink' | 'chatSlot' | 'demoSlot'>;
  chat: Omit<ChatWindowProps, 'paused' | 'onTogglePause'>;
  demo: Omit<DecisionDemoProps, 'selected' | 'onSelect'>;
  app: Pick<AppWindowProps, 'windowTitle' | 'note' | 'choose' | 'control' | 'speakers' | 'composer' | 'talks'>;
  film: Pick<InstallShowProps, 'words' | 'spoken' | 'note' | 'control'> & { screen: Omit<InstallWindowProps, 'frame' | 'control'> };
  work: FeaturesProps;
  safety: { section: Section; items: Record<keyof PageCopy['safety']['items'], Card>; screens: PageCopy['safety']['screens'] };
  install: Pick<GetMarcelProps, 'title' | 'phone' | 'downloads'> & Pick<InstallShowProps, 'steps' | 'allSteps'> & { description: string };
  faq: QuestionsProps;
  footer: Omit<FooterProps, 'createLink' | 'copyright'>;
};

const lineKinds = new Set<string>(['you', 'marcel', 'reading', 'writing', 'waiting', 'done'] satisfies TalkLineKind[]);
const tones = new Set<string>(['mail', 'meetings', 'slides', 'tasks', 'documents'] satisfies Tone[]);
const isLineKind = (id: string): id is TalkLineKind => lineKinds.has(id);
const isTone = (id: string): id is Tone => tones.has(id);

/** The colour of a talk and the kind of a line come from the ids in the catalogue. An id that nobody knows gets the plain look. */
const talkOf = ({ id, name, lines }: { id: string; name: string; lines: { id: string; text: string; title?: string }[] }): Talk => ({
  id: isTone(id) ? id : 'you',
  name,
  lines: lines.map((line) => ({ ...line, id: isLineKind(line.id) ? line.id : 'marcel' })),
});

// Icons are paired with catalogue entries by position: the text stays in the catalogue, the drawing in the design system.
const workIcons = [MailIcon, PresentationIcon, CalendarIcon, DocumentIcon, ListIcon, TrendIcon];

const navBarOf = ({ navBar, seo }: PageCopy): PageConfig['navBar'] => ({
  brandImage: { src: seo.images.brandLogo, alt: navBar.logoAlt, width: 32, height: 32 },
  brandName: navBar.brandName,
  brandHref: '/',
  label: navBar.label,
  skip: { name: navBar.skip, href: '#how' },
  navLinkProps: [
    { name: navBar.links.work, href: '#features' },
    { name: navBar.links.limits, href: '#limits' },
    { name: navBar.links.how, href: '#how' },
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
    ...install,
    downloads: { note, targets, ...(hasFile && { fingerprint: { name: fingerprint, href: releasePageOf(links.releaseFiles) } }) },
  };
};

/** The page text as component props. The published page passes nothing; a test passes a catalogue of its own. */
export const getPageConfig = (pageCopy: PageCopy = copy): PageConfig => {
  const { hero, chat, demo, app, work, safety, faq, footer, links } = pageCopy;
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
    app: { ...app, talks: app.talks.map(talkOf) },
    film: filmOf(pageCopy),
    work: { sectionTitle: work.title, introText: work.description, features: work.items.map((item, index) => ({ ...item, icon: workIcons.at(index) ?? MailIcon })) },
    safety: {
      section: { id: 'limits', title: safety.title, description: safety.description, more: safety.more },
      items: safety.items,
      screens: safety.screens,
    },
    install: installOf(pageCopy),
    faq: { title: faq.title, faqs: faq.items },
    footer: {
      navigation: [
        { name: footer.follow, href: links.repository },
        { name: footer.license, href: links.license },
        { name: footer.top, href: '/' },
      ],
    },
  };
};

/**
 * The year comes from the server render. A year that the browser reads for itself differs from the
 * built page after 31 December, and React then throws the page away.
 */
export const copyrightOf = (year: number): string => copy.footer.copyright.replace('{year}', String(year));
