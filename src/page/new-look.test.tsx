import { describe, expect, it } from 'bun:test';

describe('the font of the page', () => {
  it('is in this repository together with its licence', async () => {
    const licence = await Bun.file(`${import.meta.dir}/../lib/fonts/figtree-OFL.txt`).text();

    expect(licence).toContain('The Figtree Project Authors');
    expect(licence).toContain('SIL OPEN FONT LICENSE Version 1.1');
    expect(await Bun.file(`${import.meta.dir}/../lib/fonts/figtree-latin-wght-normal.woff2`).exists()).toBe(true);
  });
});
