import type { ReactElement } from 'react';
import copy from '../data/copy/en.json';
import { JsonLd } from '../src/lib/seo/json-ld';
import { buildStructuredData } from '../src/lib/seo/page-structured-data';
import HomePage from '../src/page/home-page';

const Home = (): ReactElement => (
  <>
    <JsonLd entries={buildStructuredData(copy)} />
    <HomePage year={new Date().getFullYear()} />
  </>
);

export default Home;
