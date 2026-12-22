import { Code2, Languages, Moon, RotateCcw, Sun } from 'lucide-react';

interface ChatSidebarProps {
  messageCount: number;
  lastMessagePreview: string;
  lastMessageTime: string;
  allTranslated: boolean;
  hasTranslatableMessages: boolean;
  isDark: boolean;
  hasCustomMessages: boolean;
  onToggleTranslateAll: () => void;
  onToggleTheme: () => void;
  onResetChat: () => void;
  onOpenFlutterCode: () => void;
}

export function ChatSidebar({
  messageCount,
  lastMessagePreview,
  lastMessageTime,
  allTranslated,
  hasTranslatableMessages,
  isDark,
  hasCustomMessages,
  onToggleTranslateAll,
  onToggleTheme,
  onResetChat,
  onOpenFlutterCode,
}: ChatSidebarProps) {
  return (
    <aside className="hidden lg:flex w-80 shrink-0 flex-col bg-white dark:bg-[#131A22] border-r border-[#E4E7EC] dark:border-[#222D3A]">
      <div className="h-16 px-6 flex items-center border-b border-[#E4E7EC] dark:border-[#222D3A]">
        <span className="text-lg font-bold tracking-tight text-[#111827] dark:text-[#EEF2F6]">
          Mini Chat
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-6 overflow-y-auto chat-scroll">
        <section aria-label="Conversation">
          <p className="px-2 mb-2 text-xs font-medium text-[#667085] dark:text-[#8B98A9]">
            Conversation
          </p>
          <div className="flex items-start gap-3 px-3 py-3 rounded-xl bg-[#F4F5F7] dark:bg-[#1A232E]">
            <div
              aria-hidden="true"
              className="h-10 w-10 rounded-full shrink-0 flex items-center justify-center bg-[#E7F2F0] text-[#0F6B5E] dark:bg-[#16312D] dark:text-[#7CE0CF] text-sm font-semibold select-none"
            >
              R
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-[#111827] dark:text-[#EEF2F6] truncate">
                  Ravi
                </span>
                <span className="text-[11px] text-[#667085] dark:text-[#8B98A9] tabular-nums shrink-0">
                  {lastMessageTime}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[#667085] dark:text-[#8B98A9] truncate">
                {lastMessagePreview}
              </p>
              <p className="mt-1 text-[11px] text-[#667085] dark:text-[#8B98A9] tabular-nums">
                {messageCount} {messageCount === 1 ? 'message' : 'messages'} · Offline data
              </p>
            </div>
          </div>
        </section>

        <section aria-label="Controls" className="flex flex-col gap-1">
          <p className="px-2 mb-1 text-xs font-medium text-[#667085] dark:text-[#8B98A9]">
            Controls
          </p>

          <button
            type="button"
            disabled={!hasTranslatableMessages}
            onClick={onToggleTranslateAll}
            className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium text-[#344054] dark:text-[#C9D3DF] hover:bg-[#F4F5F7] dark:hover:bg-[#1A232E] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
          >
            <Languages className="h-[18px] w-[18px] text-[#667085] dark:text-[#8B98A9]" strokeWidth={1.8} />
            <span className="whitespace-nowrap">
              {allTranslated ? 'Show all in English' : 'Translate all to Telugu'}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium text-[#344054] dark:text-[#C9D3DF] hover:bg-[#F4F5F7] dark:hover:bg-[#1A232E] transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
          >
            {isDark ? (
              <Sun className="h-[18px] w-[18px] text-[#667085] dark:text-[#8B98A9]" strokeWidth={1.8} />
            ) : (
              <Moon className="h-[18px] w-[18px] text-[#667085] dark:text-[#8B98A9]" strokeWidth={1.8} />
            )}
            <span className="whitespace-nowrap">
              {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            </span>
          </button>

          {hasCustomMessages && (
            <button
              type="button"
              onClick={onResetChat}
              className="w-full min-h-[44px] px-3 rounded-xl flex items-center gap-3 text-sm font-medium text-[#344054] dark:text-[#C9D3DF] hover:bg-[#F4F5F7] dark:hover:bg-[#1A232E] transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
            >
              <RotateCcw className="h-[18px] w-[18px] text-[#667085] dark:text-[#8B98A9]" strokeWidth={1.8} />
              <span className="whitespace-nowrap">Reset sample chat</span>
            </button>
          )}
        </section>
      </div>

      <div className="p-4 border-t border-[#E4E7EC] dark:border-[#222D3A]">
        <button
          type="button"
          onClick={onOpenFlutterCode}
          className="w-full min-h-[44px] px-4 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#111827] dark:text-[#EEF2F6] bg-[#F4F5F7] dark:bg-[#1A232E] hover:bg-[#E9ECEF] dark:hover:bg-[#232F3E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
        >
          <Code2 className="h-[18px] w-[18px]" strokeWidth={1.8} />
          <span>Flutter source & README</span>
        </button>
      </div>
    </aside>
  );
}
