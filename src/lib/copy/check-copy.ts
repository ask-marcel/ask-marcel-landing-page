export type CopyProblem = { path: string; word: string };

/** Names that the product had before. A link shows its address, so they are refused there too. */
const oldNames = /auto[- ]?(chef|claw)|decant/i;

/**
 * Words that must not come back to the page: names of other products, words that a visitor does not
 * know, and claims that are not true. The reasons are in PRODUCT.md, "Claims".
 */
const bannedWords: readonly { word: string; pattern: RegExp }[] = [
  { word: 'Studio', pattern: /\bstudio\b/i },
  { word: 'sandbox', pattern: /\bsandbox/i },
  { word: 'VM', pattern: /\bvms?\b/i },
  { word: 'CLI', pattern: /\bcli\b/i },
  { word: 'token', pattern: /\btokens?\b/i },
  { word: 'never leaves', pattern: /\b(never|not) leaves?\b|\bleaves? (your|the) (own )?(computer|laptop|machine|mac|pc)\b/i },
  { word: 'stays on your computer', pattern: /\bstays? (only )?(on|in) (your|the) (own )?(computer|laptop|machine|mac|pc)\b|\b(stays?|remains?|kept) local(ly)?\b/i },
  { word: 'drafts only', pattern: /\bdrafts only\b/i },
  { word: 'a version number', pattern: /\b(version|v) ?\d|(?<!:)\b0\d\b(?!:)|\b\d+\.\d+\.\d+\b/i },
  { word: 'em dash', pattern: /\u2014/ },
];

type CopyText = { path: string; text: string };

/** Each text of a catalogue with its path, for example `hero.badge` or `faq.items.0.answer`. */
export const copyTexts = (value: unknown, path = ''): CopyText[] => {
  if (typeof value === 'string') return [{ path, text: value }];
  if (typeof value !== 'object' || value === null) return [];
  return Object.entries(value).flatMap(([key, child]) => copyTexts(child, path === '' ? key : `${path}.${key}`));
};

/** An address or an id is not text that a visitor reads. */
const isRead = ({ path }: CopyText): boolean => !/^links\.|\.(id|status|siteUrl|locale|socialImage|brandLogo)$/.test(path);

export const findCopyProblems = (catalog: unknown): CopyProblem[] =>
  copyTexts(catalog).flatMap((entry) => [
    ...(oldNames.test(entry.text) ? [{ path: entry.path, word: 'an old name' }] : []),
    ...(isRead(entry) ? bannedWords : []).filter(({ pattern }) => pattern.test(entry.text)).map(({ word }) => ({ path: entry.path, word })),
  ]);

export const countWords = (catalog: unknown): number =>
  copyTexts(catalog)
    .filter(isRead)
    .reduce((total, { text }) => total + text.split(/\s+/).filter(Boolean).length, 0);
