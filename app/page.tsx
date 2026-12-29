import type { ReactElement } from 'react';
import copy from '../data/copy/en.json';
import { countsVisits } from '../src/lib/insights/visit-count';
import { JsonLd } from '../src/lib/seo/json-ld';
import { buildStructuredData } from '../src/lib/seo/page-structured-data';
import HomePage from '../src/page/home-page';
import { VisitCount } from '../src/page/visit-count';

const Home = (): ReactElement => (
  <>
    <JsonLd entries={buildStructuredData(copy)} />
    <HomePage year={new Date().getFullYear()} />
    {countsVisits(process.env) && <VisitCount />}
  </>
);

export default Home;
