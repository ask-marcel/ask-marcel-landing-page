import localFont from 'next/font/local';

/** Figtree, from this repository. Its licence is beside the file. The page asks no other server for a font. */
export const figtree = localFont({
  src: '../fonts/figtree-latin-wght-normal.woff2',
  weight: '300 900',
  style: 'normal',
  variable: '--font-figtree',
  display: 'swap',
  adjustFontFallback: 'Arial',
});
