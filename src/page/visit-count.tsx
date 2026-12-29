'use client';

import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import type { FC } from 'react';
import { withoutQuery } from '../lib/insights/visit-count';

/** Counts a visit and measures the speed of the page, with Vercel. The two scripts set no cookie. The `/next` variants would also send the names in the query, as a route. */
export const VisitCount: FC = () => (
  <>
    <Analytics beforeSend={withoutQuery} />
    <SpeedInsights beforeSend={withoutQuery} />
  </>
);

VisitCount.displayName = 'VisitCount';
