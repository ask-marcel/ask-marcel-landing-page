import { describe, expect, it } from 'bun:test';
import enTranslations from '../../data/translations/en.json';
import { getLandingPageConfig } from './landing-page-config';

const repositoryUrl = 'https://github.com/ask-marcel/ask-marcel-studio';

describe('what the landing page asks a visitor to do', () => {
  it('sends the primary call to action to the repository, since there is no installer yet', async () => {
    const { hero, navBar, footerCTA } = await getLandingPageConfig();

    expect(hero.cta1.href).toBe(repositoryUrl);
    expect(navBar.ctaProps.href).toBe(repositoryUrl);
    expect(footerCTA.ctaButton.href).toBe(repositoryUrl);
  });

  it('sends the secondary call to action down the page to the features', async () => {
    const { hero } = await getLandingPageConfig();
    expect(hero.cta2.href).toBe('#features');
  });

  it('bounds what the agent can do before the visitor has to scroll, naming drafts, key storage and the licence', async () => {
    const { hero } = await getLandingPageConfig();
    const guarantees = hero.guarantees.join(' ').toLowerCase();

    expect(hero.guarantees).toHaveLength(3);
    expect(guarantees).toContain('never sends');
    expect(guarantees).toContain('safestorage');
    expect(guarantees).toContain('mit');
  });

  it('says the mac build is still coming, in the hero and again at the foot of the page', async () => {
    const { hero, footerCTA } = await getLandingPageConfig();

    expect(hero.badge.toLowerCase()).toContain('dmg');
    expect(footerCTA.note.toLowerCase()).toContain('dmg');
  });
});

describe('navigating a single page site', () => {
  it('keeps every nav link an in-page anchor, so nothing points at a route that does not exist', async () => {
    const { navBar } = await getLandingPageConfig();

    expect(navBar.navLinkProps.map((link) => link.href)).toEqual(['#features', '#how-it-works', '#privacy', '#faq']);
  });

  it('offers the repository and its licence in the footer', async () => {
    const { footer } = await getLandingPageConfig();
    const hrefs = footer.navigation.map((item) => item.href);

    expect(hrefs).toContain('/');
    expect(hrefs).toContain(repositoryUrl);
    expect(hrefs).toContain(`${repositoryUrl}/blob/main/LICENSE`);
  });

  it('shows a copyright year rather than the placeholder from the catalog', async () => {
    const { footer } = await getLandingPageConfig();

    expect(footer.copyright).not.toContain('{year}');
    expect(footer.copyright).toContain(new Date().getFullYear().toString());
  });
});

describe('the sections built from the catalog', () => {
  it('gives every feature its own icon, one per catalog entry', async () => {
    const { features } = await getLandingPageConfig();

    expect(features.features).toHaveLength(enTranslations.features.items.length);
    expect(features.features.map((feature) => feature.title)).toEqual(enTranslations.features.items.map((item) => item.title));
    expect(new Set(features.features.map((feature) => feature.icon)).size).toBe(features.features.length);
  });

  it('gives every privacy guarantee its own icon, one per catalog entry', async () => {
    const { privacy } = await getLandingPageConfig();

    expect(privacy.items).toHaveLength(enTranslations.privacy.items.length);
    expect(new Set(privacy.items.map((item) => item.icon)).size).toBe(privacy.items.length);
  });

  it('flattens every question of every faq category, so none is silently dropped', async () => {
    const { faq } = await getLandingPageConfig();
    const questionCount = enTranslations.faq.categories.reduce((total, category) => total + category.items.length, 0);

    expect(faq.faqs).toHaveLength(questionCount);
  });

  it('publishes the four headline numbers, including the command count and the licence', async () => {
    const { stats } = await getLandingPageConfig();

    expect(stats.stats).toHaveLength(4);
    expect(stats.stats.map((stat) => stat.data)).toContain('~190');
    expect(stats.stats.map((stat) => stat.data)).toContain('MIT');
  });

  it('walks a new user through the three setup steps in order', async () => {
    const { howItWorks } = await getLandingPageConfig();

    expect(howItWorks.steps.map((step) => step.number)).toEqual(['1', '2', '3']);
    expect(howItWorks.cta.href).toBe(repositoryUrl);
  });
});
