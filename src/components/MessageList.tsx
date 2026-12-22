import { useEffect, useRef } from 'react';
import { ChatMessage } from '../types/chat';
import { MessageBubble } from './MessageBubble';

interface MessageListProps {
  messages: ChatMessage[];
  onToggleTranslate: (id: string) => void;
}

export function MessageList({ messages, onToggleTranslate }: MessageListProps) {
  const endRef = useRef<HTMLDivElement | null>(null);
  const previousCountRef = useRef<number>(messages.length);

  useEffect(() => {
    const isInitialMount = previousCountRef.current === messages.length;
    endRef.current?.scrollIntoView({
      behavior: isInitialMount ? 'auto' : 'smooth',
      block: 'end',
    });
    previousCountRef.current = messages.length;
  }, [messages.length]);

  return (
    <main
      aria-label="Conversation messages"
      className="flex-1 overflow-y-auto chat-scroll px-4 sm:px-6 md:px-8 py-6"
    >
      <div className="max-w-3xl mx-auto flex flex-col gap-5">
        <div className="text-center pb-1">
          <span className="text-xs font-medium text-[#667085] dark:text-[#8B98A9]">Today</span>
        </div>

        {messages.map((message) => (
          <MessageBubble
            key={message.id}
            message={message}
            onToggleTranslate={onToggleTranslate}
          />
        ))}

        <div ref={endRef} aria-hidden="true" className="h-1 shrink-0" />
      </div>
    </main>
  );
}
