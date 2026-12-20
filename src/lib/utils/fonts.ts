import { Inter } from 'next/font/google';

// Only load font weights that are actually used: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
export const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-family-sans',
  display: 'swap',
  adjustFontFallback: true, // Reduces CLS by matching fallback font metrics
});
