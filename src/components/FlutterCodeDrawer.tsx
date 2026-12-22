import { useEffect, useState } from 'react';
import { Check, Copy, Download, FolderArchive, X } from 'lucide-react';
import { FLUTTER_PROJECT_FILES } from '../data/flutterProject';
import { downloadFlutterProjectZip } from '../utils/downloadFlutterZip';

interface FlutterCodeDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FlutterCodeDrawer({ isOpen, onClose }: FlutterCodeDrawerProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [isZipping, setIsZipping] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  const activeFile = FLUTTER_PROJECT_FILES[selectedIndex];
  const isCopied = copiedPath === activeFile.path;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedPath(activeFile.path);
      window.setTimeout(() => {
        setCopiedPath((prev) => (prev === activeFile.path ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be unavailable in restricted frames
    }
  };

  const handleDownloadFile = () => {
    const blob = new Blob([activeFile.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeFile.label;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadZip = async () => {
    if (isZipping) return;
    setIsZipping(true);
    try {
      await downloadFlutterProjectZip();
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Flutter source code and README"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl h-full flex flex-col bg-white dark:bg-[#111821] border-l border-[#E4E7EC] dark:border-[#222D3A] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="shrink-0 h-16 px-5 sm:px-6 flex items-center justify-between gap-3 border-b border-[#E4E7EC] dark:border-[#222D3A]">
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-[#111827] dark:text-[#EEF2F6] truncate">
              Flutter Source & ZIP
            </h2>
            <p className="text-xs text-[#667085] dark:text-[#8B98A9] truncate">
              Clean source files without build folders
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="min-h-[40px] px-3.5 rounded-xl inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0F6B5E] hover:bg-[#0B564B] dark:bg-[#168071] dark:hover:bg-[#126C5F] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
            >
              <FolderArchive className="h-4 w-4" strokeWidth={1.8} />
              <span>{isZipping ? 'Creating...' : 'Download ZIP'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] min-w-[44px] rounded-xl inline-flex items-center justify-center text-[#344054] dark:text-[#C9D3DF] hover:bg-[#F2F4F7] dark:hover:bg-[#1D2733] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
              aria-label="Close Flutter source drawer"
            >
              <X className="h-5 w-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>

        <div className="shrink-0 flex overflow-x-auto chat-scroll border-b border-[#E4E7EC] dark:border-[#222D3A] px-3 sm:px-4 gap-1 py-2 bg-[#F8F9FA] dark:bg-[#0D131A]">
          {FLUTTER_PROJECT_FILES.map((file, index) => {
            const active = index === selectedIndex;
            return (
              <button
                key={file.path}
                type="button"
                onClick={() => setSelectedIndex(index)}
                className={`min-h-[36px] px-3 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2] ${
                  active
                    ? 'bg-white dark:bg-[#1A232E] text-[#111827] dark:text-[#EEF2F6] border border-[#E4E7EC] dark:border-[#2A3646]'
                    : 'text-[#667085] dark:text-[#8B98A9] hover:text-[#111827] dark:hover:text-[#EEF2F6]'
                }`}
              >
                {file.label}
              </button>
            );
          })}
        </div>

        <div className="shrink-0 px-5 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7EC] dark:border-[#222D3A]">
          <div className="min-w-0">
            <p className="font-mono text-xs font-medium text-[#111827] dark:text-[#EEF2F6] truncate">
              {activeFile.path}
            </p>
            <p className="text-xs text-[#667085] dark:text-[#8B98A9] mt-0.5">
              {activeFile.description}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[38px] px-3.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#344054] dark:text-[#C9D3DF] bg-[#F4F5F7] dark:bg-[#1A232E] hover:bg-[#E9ECEF] dark:hover:bg-[#232F3E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
            >
              {isCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0F6B5E] dark:text-[#66D4C2]" strokeWidth={2} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                  <span>Copy</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleDownloadFile}
              className="min-h-[38px] px-3.5 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-white bg-[#0F6B5E] hover:bg-[#0B564B] dark:bg-[#168071] dark:hover:bg-[#126C5F] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F6B5E] dark:focus-visible:outline-[#66D4C2]"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>Download</span>
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto chat-scroll bg-[#F8F9FA] dark:bg-[#0C1117] p-5 sm:p-6">
          <pre className="font-mono text-[13px] leading-relaxed text-[#1F2937] dark:text-[#D5DEE8] whitespace-pre">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
