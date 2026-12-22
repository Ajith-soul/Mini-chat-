import { Languages } from 'lucide-react';
import { ChatMessage } from '../types/chat';

interface MessageBubbleProps {
  message: ChatMessage;
  onToggleTranslate: (id: string) => void;
}

export function MessageBubble({ message, onToggleTranslate }: MessageBubbleProps) {
  const isMe = message.sender === 'Me';
  const hasTranslation = Boolean(message.teluguText);
  const displayedText =
    message.showTelugu && message.teluguText ? message.teluguText : message.englishText;

  return (
    <article
      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'} ${
        message.isNew ? 'bubble-enter' : ''
      }`}
    >
      <div
        className={`flex items-end gap-2.5 max-w-[85%] sm:max-w-[74%] md:max-w-[66%] ${
          isMe ? 'flex-row-reverse' : 'flex-row'
        }`}
      >
        {!isMe && (
          <div
            aria-hidden="true"
            className="h-7 w-7 mb-0.5 rounded-full shrink-0 flex items-center justify-center bg-[#E7F2F0] text-[#0F6B5E] dark:bg-[#16312D] dark:text-[#7CE0CF] text-xs font-semibold select-none"
          >
            R
          </div>
        )}

        <div
          className={`px-4 py-3 text-[15px] leading-relaxed break-words ${
            isMe
              ? 'bg-[#0F6B5E] dark:bg-[#168071] text-white rounded-2xl rounded-br-sm'
              : 'bg-white dark:bg-[#1A232E] text-[#111827] dark:text-[#EEF2F6] border border-[#E4E7EC] dark:border-[#263241] rounded-2xl rounded-bl-sm'
          }`}
        >
          <p className={message.showTelugu ? 'tracking-normal' : ''}>{displayedText}</p>
        </div>
      </div>

      <div
        className={`mt-1.5 flex items-center gap-2 text-xs text-[#667085] dark:text-[#8B98A9] ${
          isMe ? 'justify-end pr-0.5' : 'justify-start pl-9.5'
        }`}
      >
        <span className="font-medium text-[#475467] dark:text-[#A3B0C0]">{message.sender}</span>
        <span aria-hidden="true">·</span>
        <time className="tabular-nums">{message.timestamp}</time>

        {hasTranslation && (
          <>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => onToggleTranslate(message.id)}
              className="inline-flex items-center gap-1 py-1 px-1.5 -my-1 rounded-md font-medium text-[#0F6B5E] dark:text-[#66D4C2] hover:bg-[#E7F2F0] dark:hover:bg-[#16312D] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
              aria-label={
                message.showTelugu
                  ? `Show English text for message from ${message.sender}`
                  : `Translate message from ${message.sender} to Telugu`
              }
            >
              <Languages className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>{message.showTelugu ? 'English' : 'Translate'}</span>
            </button>
          </>
        )}
      </div>
    </article>
  );
}
