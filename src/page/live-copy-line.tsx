'use client';

import type { FC } from 'react';
import { CopyLine } from '../components/molecules/copy-line';
import { lookOf } from '../components/look';
import type { CopyWords } from '../config/plugins-config';
import { useCopy } from '../lib/hooks/use-copy';

export type LiveCopyLineProps = { sentence: string; what: string; words: CopyWords };

export const LiveCopyLine: FC<LiveCopyLineProps> = ({ sentence, what, words }) => {
  const labels = lookOf({ idle: words.copy, copied: words.copied, failed: words.failed });
  const { state, copy } = useCopy(sentence);
  return <CopyLine sentence={sentence} what={what} label={labels(state)} done={state === 'copied'} onCopy={copy} />;
};

LiveCopyLine.displayName = 'LiveCopyLine';
