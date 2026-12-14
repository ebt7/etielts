import { X } from 'lucide-react';
import type { ThemePalette } from '../utils/themeTokens';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  palette: ThemePalette;
}

export function HelpModal({ isOpen, onClose, palette }: HelpModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="help-modal-title"
    >
      <div className={`w-full max-w-lg border ${palette.border} ${palette.modalBg} shadow-xl`}>
        <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between`}>
          <h2 id="help-modal-title" className="text-sm font-bold">
            IELTS Computer-Delivered Reading Instructions
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close help dialog"
            className="p-1 hover:opacity-75 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 space-y-3 text-sm">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Timer:</strong> You have 60 minutes to complete 40 questions across 3 parts. When fewer than 5 minutes remain, the clock turns red and pulses. The test submits automatically at 00:00.
            </li>
            <li>
              <strong>Highlighting Text:</strong> Drag to select any text in the passage on the left and click <em>Highlight</em> (or right-click). Click or right-click highlighted text and choose <em>Clear Highlight</em> to remove it.
            </li>
            <li>
              <strong>Navigation &amp; Review:</strong> Use the bottom bar to switch between Part 1, Part 2, and Part 3, or click any question number (1–40) to jump directly to it. Tick <em>Review</em> to flag questions you wish to revisit.
            </li>
            <li>
              <strong>Accessibility:</strong> Use the top header controls to hide the timer, adjust text size, or switch contrast themes at any time.
            </li>
          </ul>

          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={onClose}
              className={`px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              Close Help
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
