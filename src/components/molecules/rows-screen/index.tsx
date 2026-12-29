import type { FC } from 'react';
import { after, enters } from '../../motion';

export type ScreenRow = { label: string; text: string; tag?: string };

export type RowsProps = { caption: string; rows: ScreenRow[]; /** The words in front are longer, for example a day and a time. */ wide?: boolean };

/** Lines of a calendar or of a note: a word, what it is, and sometimes its state. */
export const Rows: FC<RowsProps> = ({ caption, rows, wide = false }) => (
  <>
    <p className="mb-1 text-[0.95rem] text-soft">{caption}</p>
    <ul>
      {rows.map(({ label, text, tag }, index) => (
        <li key={text} style={after(250 + index * 260)} className={`flex items-baseline gap-3 py-2 pr-4 md:gap-3.5 ${enters}`}>
          <span className={`shrink-0 text-soft ${wide ? 'min-w-23' : 'min-w-15'}`}>{label}</span>
          <b className="font-medium">{text}</b>
          {tag && <em className="ml-auto shrink-0 rounded-full bg-card px-3 py-0.5 text-sm/normal font-medium not-italic max-[26rem]:hidden">{tag}</em>}
        </li>
      ))}
    </ul>
  </>
);

Rows.displayName = 'Rows';

export const RowsScreen: FC<RowsProps> = (props) => (
  <div className="rounded-l-3xl bg-white py-5 pl-6 text-[1.06rem]/snug shadow-screen">
    <Rows {...props} />
  </div>
);

RowsScreen.displayName = 'RowsScreen';
