import type catalog from '../../data/copy/en.json';

/** The shape of the page text, taken from the English catalogue, so a missing key fails the typecheck. */
export type PageCopy = typeof catalog;
