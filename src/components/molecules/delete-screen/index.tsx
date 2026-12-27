import type { FC } from 'react';
import { AnswerPill } from '../../atoms/answer-pill';
import { after, enters } from '../../motion';

export type DeleteScreenProps = { question: string; items: string[]; yes: string; no: string };

export const DeleteScreen: FC<DeleteScreenProps> = ({ question, items, yes, no }) => (
  <div style={after(900)} className={`h-full rounded-l-3xl bg-white p-6 text-[1.06rem]/snug shadow-screen ${enters}`}>
    <p className="text-xl/snug font-semibold tracking-tight">{question}</p>
    <ul className="mt-2.5 grid gap-2">
      {items.map((item) => (
        <li key={item} className="rounded-xl bg-bubble px-4 py-2.5">
          {item}
        </li>
      ))}
    </ul>
    <div className="mt-3.5 flex gap-2">
      <AnswerPill label={yes} />
      <AnswerPill label={no} kind="no" />
    </div>
  </div>
);

DeleteScreen.displayName = 'DeleteScreen';
