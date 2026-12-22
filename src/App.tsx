import { useEffect, useState } from 'react';
import { ChatHeader } from './components/ChatHeader';
import { ChatSidebar } from './components/ChatSidebar';
import { FlutterCodeDrawer } from './components/FlutterCodeDrawer';
import { MessageInputBar } from './components/MessageInputBar';
import { MessageList } from './components/MessageList';
import { formatCurrentTime, INITIAL_MESSAGES } from './data/sampleMessages';
import { ChatMessage } from './types/chat';

const THEME_STORAGE_KEY = 'mini-chat-theme';

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [isCodeDrawerOpen, setIsCodeDrawerOpen] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    } else {
      root.classList.remove('dark');
      window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    }
  }, [isDark]);

  const handleSendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const newMessage: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'Me',
      englishText: trimmed,
      timestamp: formatCurrentTime(),
      showTelugu: false,
      isNew: true,
    };

    setMessages((current) => [...current, newMessage]);
  };

  const handleToggleTranslate = (messageId: string) => {
    setMessages((current) =>
      current.map((message) =>
        message.id === messageId && message.teluguText
          ? { ...message, showTelugu: !message.showTelugu }
          : message
      )
    );
  };

  const translatableMessages = messages.filter((message) => Boolean(message.teluguText));
  const allTranslated =
    translatableMessages.length > 0 &&
    translatableMessages.every((message) => message.showTelugu);

  const handleToggleTranslateAll = () => {
    const nextValue = !allTranslated;
    setMessages((current) =>
      current.map((message) =>
        message.teluguText ? { ...message, showTelugu: nextValue } : message
      )
    );
  };

  const handleResetChat = () => {
    setMessages(INITIAL_MESSAGES.map((message) => ({ ...message, showTelugu: false })));
  };

  const lastMessage = messages[messages.length - 1];
  const lastMessagePreview = lastMessage
    ? lastMessage.showTelugu && lastMessage.teluguText
      ? lastMessage.teluguText
      : lastMessage.englishText
    : '';
  const hasCustomMessages = messages.length > INITIAL_MESSAGES.length;

  return (
    <div className="h-[100dvh] w-full flex overflow-hidden bg-[#F4F5F7] dark:bg-[#0C1117]">
      <ChatSidebar
        messageCount={messages.length}
        lastMessagePreview={lastMessagePreview}
        lastMessageTime={lastMessage?.timestamp ?? ''}
        allTranslated={allTranslated}
        hasTranslatableMessages={translatableMessages.length > 0}
        isDark={isDark}
        hasCustomMessages={hasCustomMessages}
        onToggleTranslateAll={handleToggleTranslateAll}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onResetChat={handleResetChat}
        onOpenFlutterCode={() => setIsCodeDrawerOpen(true)}
      />

      <div className="flex-1 min-w-0 flex flex-col h-full">
        <ChatHeader
          messageCount={messages.length}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenFlutterCode={() => setIsCodeDrawerOpen(true)}
        />

        <MessageList
          messages={messages}
          onToggleTranslate={handleToggleTranslate}
        />

        <MessageInputBar onSendMessage={handleSendMessage} />
      </div>

      <FlutterCodeDrawer
        isOpen={isCodeDrawerOpen}
        onClose={() => setIsCodeDrawerOpen(false)}
      />
    </div>
  );
}
