import copy from '../../data/copy/en.json';
import type { DownloadPanelProps } from '../components/molecules/download-panel';
import type { FeatureCardProps } from '../components/molecules/feature-card';
import type { InstallWindowProps } from '../components/molecules/install-window';
import type { TalkLineKind } from '../components/molecules/talk-line';
import type { AppWindowProps, Talk } from '../components/organisms/app-window';
import type { CardSectionProps } from '../components/organisms/card-section';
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

export type WorkId = keyof PageCopy['work']['items'];

type Card = Pick<FeatureCardProps, 'title' | 'desc' | 'result' | 'marcel'>;
type Section = Omit<CardSectionProps, 'children'>;

export type PageConfig = {
  navBar: Pick<NavBarProps, 'brandName' | 'label' | 'skip' | 'navLinkProps' | 'ctaProps' | 'mobileMenuButtonLabels'> & {
    brandImage: { src: string; alt: string; width: number; height: number };
    brandHref: string;
  };
  hero: Omit<HeroProps, 'createLink' | 'children'>;
  app: Pick<AppWindowProps, 'windowTitle' | 'note' | 'choose' | 'control' | 'speakers' | 'composer' | 'talks'>;
  film: Pick<InstallShowProps, 'words' | 'spoken' | 'note' | 'control'> & { screen: Omit<InstallWindowProps, 'frame' | 'control'> };
  work: { section: Section; features: (Card & { id: WorkId })[]; plugins: { name: string; href: string }; screens: PageCopy['work']['screens'] };
  safety: { section: Section; items: Record<keyof PageCopy['safety']['items'], Card>; screens: PageCopy['safety']['screens'] };
  install: Pick<GetMarcelProps, 'title' | 'cta'> &
    Pick<InstallShowProps, 'steps' | 'allSteps'> &
    Pick<DownloadPanelProps, 'phone'> & {
      description: string;
      /** The page of the release holds the guide and the fingerprints of the files. */
      downloads: Pick<DownloadPanelProps, 'needs' | 'targets' | 'bun'> & { note: string; fingerprint?: { name: string; href: string } };
    };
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

const featuresOf = ({ work: { items } }: PageCopy): PageConfig['work']['features'] => [
  { id: 'day', ...items.day, marcel: { tone: 'tasks', mood: 'waiting' } },
  { id: 'replies', ...items.replies, marcel: { tone: 'mail', mood: 'writing' } },
  { id: 'meetings', ...items.meetings, marcel: { tone: 'meetings', mood: 'reading' } },
  { id: 'slides', ...items.slides, marcel: { tone: 'slides', mood: 'done' } },
];

const navBarOf = ({ navBar, seo }: PageCopy): PageConfig['navBar'] => ({
  brandImage: { src: seo.images.brandLogo, alt: navBar.logoAlt, width: 32, height: 32 },
  brandName: navBar.brandName,
  brandHref: '/',
  label: navBar.label,
  skip: { name: navBar.skip, href: '#content' },
  navLinkProps: [
    { name: navBar.links.work, href: '#features' },
    { name: navBar.links.limits, href: '#limits' },
    { name: navBar.links.questions, href: '#faq' },
    { name: navBar.links.plugins, href: '/plugins' },
  ],
  ctaProps: { name: navBar.cta, href: '#install' },
  mobileMenuButtonLabels: navBar.menuButton,
});

const filmOf = ({ film }: PageCopy): PageConfig['film'] => {
  const { words, spoken, note, control, windowTitle, file, message, hint, did, ready } = film;
  return { words, spoken, note, control, screen: { windowTitle, file, message, hint, did, ready } };
};

const installOf = ({ hero, install, links }: PageCopy): PageConfig['install'] => {
  const { needs, note, fingerprint, button, coming, platforms, bun } = install.downloads;
  const targets = platforms.map((platform) => toDownloadTarget(platform, { button, coming, releaseFiles: links.releaseFiles }));
  const hasFile = targets.some(({ href }) => href !== undefined);
  return {
    ...install,
    cta: { name: hero.cta.primary, href: '#install' },
    downloads: {
      needs,
      note,
      targets,
      ...(hasFile && bun.status === 'ready' && { bun: { question: bun.question, name: bun.name, href: `${links.releaseFiles}/ask-marcel-bun.zip` } }),
      ...(hasFile && { fingerprint: { name: fingerprint, href: releasePageOf(links.releaseFiles) } }),
    },
  };
};

/** The page text as component props. The published page passes nothing; a test passes a catalogue of its own. */
export const getPageConfig = (pageCopy: PageCopy = copy): PageConfig => {
  const { hero, app, work, safety, faq, footer, links } = pageCopy;
  return {
    navBar: navBarOf(pageCopy),
    hero: {
      title: hero.title,
      audience: hero.audience,
      description: hero.description,
      cta1: { name: hero.cta.primary, href: '#install' },
      cta2: { name: hero.cta.secondary, href: '#how' },
      state: hero.state,
    },
    app: { ...app, talks: app.talks.map(talkOf) },
    film: filmOf(pageCopy),
    work: {
      section: { id: 'features', title: work.title, description: work.description, more: work.more, note: work.note },
      features: featuresOf(pageCopy),
      plugins: { name: work.plugins, href: '/plugins' },
      screens: work.screens,
    },
    safety: {
      section: { id: 'limits', title: safety.title, description: safety.description, more: safety.more },
      items: safety.items,
      screens: safety.screens,
    },
    install: installOf(pageCopy),
    faq: { title: faq.title, faqs: faq.items },
    footer: {
      visits: footer.visits,
      navigation: [
        { name: footer.follow, href: links.repository },
        { name: footer.license, href: links.license },
        { name: footer.top, href: '#top' },
      ],
    },
  };
};

/**
 * The year comes from the server render. A year that the browser reads for itself differs from the
 * built page after 31 December, and React then throws the page away.
 */
export const copyrightOf = (year: number): string => copy.footer.copyright.replace('{year}', String(year));
