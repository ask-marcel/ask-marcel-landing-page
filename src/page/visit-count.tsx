'use client';

import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { FC } from 'react';
import { withoutQuery } from '../lib/insights/visit-count';

/** Counts a visit and measures the speed of the page, with Vercel. The two scripts set no cookie. */
export const VisitCount: FC = () => (
  <>
    <Analytics beforeSend={withoutQuery} />
    <SpeedInsights beforeSend={withoutQuery} />
  </>
);

VisitCount.displayName = 'VisitCount';
