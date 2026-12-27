import type { FC } from 'react';
import { AnswerPill } from '../../atoms/answer-pill';
import { after, enters } from '../../motion';

export type DraftScreenProps = { caption: string; hello: string; lines: string[]; button: string };

const typed = 'whitespace-nowrap group-data-[stage=playing]/card:motion-safe:not-print:animate-type group-data-[stage=waiting]/card:motion-safe:not-print:opacity-0';

export const DraftScreen: FC<DraftScreenProps> = ({ caption, hello, lines, button }) => (
  <div className="rounded-l-3xl bg-white py-5 pl-6 text-[1.06rem]/normal shadow-screen">
    <p className="mb-1.5 text-[0.95rem] text-soft">{caption}</p>
    <p style={after(300)} className={`mb-2 ${typed}`}>
      {hello}
    </p>
    {lines.map((line, index) => (
      <p key={line} style={after(750 + index * 450)} className={typed}>
        {line}
      </p>
    ))}
    <div style={after(1900)} className={`mt-4.5 ${enters}`}>
      <AnswerPill label={button} />
    </div>
  </div>
);

DraftScreen.displayName = 'DraftScreen';
