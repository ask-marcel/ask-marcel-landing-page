import type { Metadata } from 'next';
import type { ReactElement } from 'react';
import copy from '../../data/copy/en.json';
import { getPluginsConfig } from '../../src/config/plugins-config';
import { countsVisits } from '../../src/lib/insights/visit-count';
import { generateMetadataFromSEO } from '../../src/lib/seo/generate-metadata';
import PluginsPage from '../../src/page/plugins-page';
import { VisitCount } from '../../src/page/visit-count';

const { seo } = getPluginsConfig();

/** The title names the product already, so the site does not add its name one more time. */
export const metadata: Metadata = { ...generateMetadataFromSEO({ seo: { ...copy.seo, ...seo }, canonicalPath: '/plugins' }), title: { absolute: seo.title } };

const Plugins = (): ReactElement => (
  <>
    <PluginsPage year={new Date().getFullYear()} />
    {countsVisits(process.env) && <VisitCount />}
  </>
);

export default Plugins;
