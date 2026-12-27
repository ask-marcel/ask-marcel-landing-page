import type { Metadata } from 'next';
import type { FC, ReactNode } from 'react';
import type { PageCopy } from '../../types/page-copy';
import { generateMetadataFromSEO } from '../seo/generate-metadata';
import { figtree } from '../utils/fonts';

export const createLayout = ({ seo }: Pick<PageCopy, 'seo'>, lang: string, canonicalPath: string): { metadata: Metadata; Layout: FC<{ children: ReactNode }> } => {
  const metadata: Metadata = generateMetadataFromSEO({ seo, canonicalPath });

  const Layout: FC<{ children: ReactNode }> = ({ children }) => (
    <html lang={lang} className={figtree.variable} data-scroll-behavior="smooth">
      <body className={figtree.className}>{children}</body>
    </html>
  );

  return { metadata, Layout };
};
