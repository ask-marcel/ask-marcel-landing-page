import type { Metadata } from 'next';
import type { FC, ReactNode } from 'react';
import type { Translations } from '../../types/translations';
import { generateMetadataFromSEO } from '../seo/generate-metadata';
import { inter } from '../utils/fonts';

export const createLayout = (translations: Translations, lang: string, canonicalPath: string): { metadata: Metadata; Layout: FC<{ children: ReactNode }> } => {
  const metadata: Metadata = generateMetadataFromSEO({
    seo: translations.seo,
    canonicalPath,
  });

  const Layout: FC<{ children: ReactNode }> = ({ children }) => (
    <html lang={lang} className={inter.variable} data-scroll-behavior="smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );

  return { metadata, Layout };
};
