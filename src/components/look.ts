/** Turns a table of classes into a lookup, so a typed prop finds its look in one place. */
export const lookOf = <Key extends string>(looks: Readonly<Record<Key, string>>): ((key: Key) => string) => {
  const byKey = new Map<string, string>(Object.entries<string>(looks));
  return (key) => byKey.get(key) ?? '';
};
