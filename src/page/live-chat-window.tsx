import type { FC } from 'react';
import type { ChatWindowProps } from '../components/organisms/chat-window';
import { ChatWindow } from '../components/organisms/chat-window';
import { usePause } from '../lib/hooks/use-pause';

/** Holds the pause here and not in the page, so a click renders the chat again and not every section. */
export const LiveChatWindow: FC<Omit<ChatWindowProps, 'paused' | 'onTogglePause'>> = (chat) => {
  const { paused, toggle } = usePause();
  return <ChatWindow {...chat} paused={paused} onTogglePause={toggle} />;
};

LiveChatWindow.displayName = 'LiveChatWindow';
