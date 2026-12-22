import { Code2, Moon, Sun } from 'lucide-react';

interface ChatHeaderProps {
  messageCount: number;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenFlutterCode: () => void;
}

export function ChatHeader({
  messageCount,
  isDark,
  onToggleTheme,
  onOpenFlutterCode,
}: ChatHeaderProps) {
  return (
    <header className="shrink-0 h-16 px-4 sm:px-6 flex items-center justify-between gap-4 bg-white/90 dark:bg-[#131A22]/90 backdrop-blur-md border-b border-[#E4E7EC] dark:border-[#222D3A]">
      <div className="flex items-center gap-3 min-w-0">
        <div
          aria-hidden="true"
          className="h-10 w-10 rounded-full shrink-0 flex items-center justify-center bg-[#E7F2F0] text-[#0F6B5E] dark:bg-[#16312D] dark:text-[#7CE0CF] text-sm font-semibold select-none"
        >
          R
        </div>
        <div className="min-w-0">
          <h1 className="text-[15px] sm:text-base font-semibold tracking-tight text-[#111827] dark:text-[#EEF2F6] truncate">
            Ravi
          </h1>
          <p className="text-xs text-[#667085] dark:text-[#8B98A9] truncate tabular-nums">
            Mini Chat · {messageCount} {messageCount === 1 ? 'message' : 'messages'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={onOpenFlutterCode}
          className="lg:hidden min-h-[44px] min-w-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-medium text-[#344054] dark:text-[#C9D3DF] hover:bg-[#F2F4F7] dark:hover:bg-[#1D2733] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#7CE0CF]"
          aria-label="View Flutter source code"
        >
          <Code2 className="h-[18px] w-[18px]" strokeWidth={1.8} />
          <span className="hidden sm:inline">Flutter code</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          className="min-h-[44px] min-w-[44px] px-3 rounded-xl inline-flex items-center justify-center gap-2 text-sm font-medium text-[#344054] dark:text-[#C9D3DF] hover:bg-[#F2F4F7] dark:hover:bg-[#1D2733] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#7CE0CF]"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Light theme' : 'Dark theme'}
        >
          {isDark ? (
            <Sun className="h-[18px] w-[18px]" strokeWidth={1.8} />
          ) : (
            <Moon className="h-[18px] w-[18px]" strokeWidth={1.8} />
          )}
          <span className="hidden sm:inline">{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </header>
  );
}
