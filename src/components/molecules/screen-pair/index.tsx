import type { FC, ReactNode } from 'react';

/** Two screens in one wide card: side by side, and one below the other on a phone. */
export const ScreenPair: FC<{ children: ReactNode }> = ({ children }) => <div className="grid items-stretch gap-3 md:grid-cols-2 md:gap-5">{children}</div>;

ScreenPair.displayName = 'ScreenPair';
