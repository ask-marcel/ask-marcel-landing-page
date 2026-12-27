import type { FC } from 'react';
import { AnswerPill } from '../../atoms/answer-pill';
import { after, enters } from '../../motion';

export type PluginScreenProps = { caption: string; file: string; text: string; yes: string; no: string };

export const PluginScreen: FC<PluginScreenProps> = ({ caption, file, text, yes, no }) => (
  <div className="rounded-l-3xl bg-white px-6 py-5 text-[1.06rem]/snug shadow-screen">
    <p className="mb-1.5 text-[0.95rem] text-soft">{caption}</p>
    <div style={after(400)} className={`rounded-2xl bg-bubble px-5 py-4 ${enters}`}>
      <p className="font-semibold">{file}</p>
      <p className="text-[0.95rem] text-soft">{text}</p>
    </div>
    <div style={after(1900)} className={`mt-3.5 flex gap-2 ${enters}`}>
      <AnswerPill label={yes} />
      <AnswerPill label={no} kind="no" />
    </div>
  </div>
);

PluginScreen.displayName = 'PluginScreen';
