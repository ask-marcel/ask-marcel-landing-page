import type { FC } from 'react';
import { AnswerPill } from '../../atoms/answer-pill';
import { WindowDots } from '../../atoms/window-dots';
import { after, enters } from '../../motion';

export type SignInScreenProps = { window: string; title: string; button: string };

export const SignInScreen: FC<SignInScreenProps> = ({ window, title, button }) => (
  <div className="overflow-hidden rounded-l-3xl bg-white text-[1.06rem]/snug shadow-screen">
    <div className="flex items-center gap-4.5 bg-side px-5.5 py-3.5 text-[0.95rem] text-soft">
      <WindowDots />
      {window}
    </div>
    <div style={after(400)} className={`grid justify-items-start gap-3.5 px-6 pt-5.5 pb-6.5 ${enters}`}>
      <p className="text-xl/snug font-semibold tracking-tight">{title}</p>
      <i className="h-11 w-4/5 rounded-xl bg-bubble" />
      <AnswerPill label={button} />
    </div>
  </div>
);

SignInScreen.displayName = 'SignInScreen';
