import { FormEvent, useRef, useState } from 'react';
import { Send } from 'lucide-react';

interface MessageInputBarProps {
  onSendMessage: (text: string) => void;
}

export function MessageInputBar({ onSendMessage }: MessageInputBarProps) {
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const trimmed = draft.trim();
  const canSend = trimmed.length > 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSend) {
      return;
    }
    onSendMessage(trimmed);
    setDraft('');
    inputRef.current?.focus();
  };

  return (
    <footer className="shrink-0 px-4 sm:px-6 md:px-8 py-3 sm:py-4 bg-white dark:bg-[#131A22] border-t border-[#E4E7EC] dark:border-[#222D3A]">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl mx-auto flex items-center gap-2.5"
        noValidate
      >
        <label htmlFor="chat-message-input" className="sr-only">
          Type a message
        </label>
        <input
          id="chat-message-input"
          ref={inputRef}
          type="text"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Write a message..."
          autoComplete="off"
          className="flex-1 min-w-0 min-h-[46px] px-4 rounded-xl bg-[#F4F5F7] dark:bg-[#1A232E] text-[15px] text-[#111827] dark:text-[#EEF2F6] placeholder:text-[#667085] dark:placeholder:text-[#7E8C9E] border border-[#E4E7EC] dark:border-[#263241] focus:outline-none focus:border-[#0F6B5E] dark:focus:border-[#66D4C2] focus:ring-2 focus:ring-[#0F6B5E]/15 dark:focus:ring-[#66D4C2]/20 transition-colors"
        />

        <button
          type="submit"
          disabled={!canSend}
          className="min-h-[46px] min-w-[46px] px-4 sm:px-5 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 bg-[#0F6B5E] text-white hover:bg-[#0B564B] active:scale-[0.98] disabled:bg-[#E4E7EC] disabled:text-[#8A94A6] disabled:cursor-not-allowed dark:bg-[#168071] dark:text-white dark:hover:bg-[#126C5F] dark:disabled:bg-[#1F2937] dark:disabled:text-[#64748B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" strokeWidth={2} />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </footer>
  );
}
