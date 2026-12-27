import type { FC } from 'react';
import { after, enters } from '../../motion';

export type LessonScreenProps = { correction: string; noted: string; rule: string };

export const LessonScreen: FC<LessonScreenProps> = ({ correction, noted, rule }) => (
  <div className="grid gap-3.5 pr-5 text-lg/snug md:pr-9">
    <p style={after(300)} className={`max-w-[92%] justify-self-end rounded-3xl rounded-br-lg bg-ink px-4.5 py-3 text-white ${enters}`}>
      {correction}
    </p>
    <p style={after(1200)} className={`w-fit rounded-full bg-documents px-4 py-1 text-base font-semibold ${enters}`}>
      {noted}
    </p>
    <p style={after(1600)} className={`-mt-1.5 w-fit max-w-[92%] rounded-3xl rounded-bl-lg bg-white px-4.5 py-3 ${enters}`}>
      {rule}
    </p>
  </div>
);

LessonScreen.displayName = 'LessonScreen';
