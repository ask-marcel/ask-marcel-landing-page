import type { FC } from 'react';
import { after, enters } from '../../motion';
import type { CardResult } from '../../types';
import type { ScreenRow } from '../rows-screen';
import { Rows } from '../rows-screen';

export type DecisionAnswer = CardResult & { label: string };

export type DecisionScreenProps = {
  question: string;
  context: string;
  yes: DecisionAnswer;
  no: DecisionAnswer;
  caption: string;
  rows: ScreenRow[];
  onAnswer: (answer: DecisionAnswer) => void;
};

const button =
  'min-h-11 cursor-pointer rounded-full px-6 font-medium transition-[scale,background-color] active:scale-95 motion-reduce:transition-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink';

/** The one decision that a visitor can really take on the page. */
export const DecisionScreen: FC<DecisionScreenProps> = ({ question, context, yes, no, caption, rows, onAnswer }) => (
  <div className="rounded-l-3xl bg-white py-5 pl-6 text-[1.06rem]/snug shadow-screen">
    <div style={after(200)} className={`mb-5 ${enters}`}>
      <p className="text-xl/snug font-semibold tracking-tight">{question}</p>
      <p className="mt-0.5 pr-5 text-[0.95rem] text-soft">{context}</p>
      <div className="mt-3.5 flex gap-2 noscript:hidden">
        <button type="button" onClick={() => onAnswer(yes)} className={`${button} bg-ink text-white hover:bg-ink-hover`}>
          {yes.label}
        </button>
        <button type="button" onClick={() => onAnswer(no)} className={`${button} bg-card hover:bg-picked`}>
          {no.label}
        </button>
      </div>
    </div>
    <Rows caption={caption} rows={rows} />
  </div>
);

DecisionScreen.displayName = 'DecisionScreen';
