import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import copy from '../../data/copy/en.json';
import { getPluginsConfig } from '../../src/config/plugins-config';
import { countsVisits } from '../../src/lib/insights/visit-count';
import { generateMetadataFromSEO } from '../../src/lib/seo/generate-metadata';
import PluginsPage from '../../src/page/plugins-page';
import { VisitCount } from '../../src/page/visit-count';

export const metadata: Metadata = generateMetadataFromSEO({ seo: { ...copy.seo, ...getPluginsConfig().seo }, canonicalPath: '/plugins' });

const Plugins = (): ReactElement => (
  <>
    <PluginsPage year={new Date().getFullYear()} />
    {countsVisits(process.env) && <VisitCount />}
  </>
);

export default Plugins;
