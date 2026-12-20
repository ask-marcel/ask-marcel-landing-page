import type enTranslations from '../../data/translations/en.json';

/**
 * The shape of a translation catalog, taken from the English file as the source of truth.
 * Every language must provide every key: `load-translations.ts` imports each catalog
 * statically and types it as Translations, so a missing or renamed section fails `tsc`
 * rather than silently rendering English copy.
 */
export type Translations = typeof enTranslations;
