import type { FC } from 'react';
import { lookOf } from '../../look';

export type AnswerPillProps = { label: string; kind?: 'yes' | 'no' };

const looks = lookOf({ yes: 'bg-ink text-white', no: 'bg-card text-ink' });

/** A button inside a drawn screen. It is a picture of a button, so nobody can press it. */
export const AnswerPill: FC<AnswerPillProps> = ({ label, kind = 'yes' }) => (
  <span className={`inline-flex min-h-11 items-center rounded-full px-6 font-medium ${looks(kind)}`}>{label}</span>
);

AnswerPill.displayName = 'AnswerPill';
