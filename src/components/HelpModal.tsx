import { X } from 'lucide-react';
import type { IELTSModule } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';

interface HelpModalProps {
  isOpen: boolean;
  module?: IELTSModule;
  onClose: () => void;
  palette: ThemePalette;
}

export function HelpModal({
  isOpen,
  module = 'reading',
  onClose,
  palette,
}: HelpModalProps) {
  if (!isOpen) return null;

  const isWriting = module === 'writing';
  const isListening = module === 'listening';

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
            {isListening
              ? 'IELTS Computer-Delivered Listening Instructions'
              : isWriting
                ? 'IELTS Computer-Delivered Academic Writing Instructions'
                : 'IELTS Computer-Delivered Reading Instructions'}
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
          {isListening ? (
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Timer &amp; Audio:</strong> You have 32 minutes total (30 minutes of audio plus 2 minutes to review your answers). In <em>Strict Exam Mode</em>, audio plays once continuously from Part 1 to Part 4 with no pause or rewind.
              </li>
              <li>
                <strong>Volume &amp; Check:</strong> Adjust your listening volume using the slider in the top header at any time during the test.
              </li>
              <li>
                <strong>Highlighting &amp; Notes:</strong> Select any text inside instructions, questions, or options to highlight it in yellow or attach a sticky note without triggering radio buttons or checkboxes.
              </li>
              <li>
                <strong>Navigation &amp; Results:</strong> Switch between Parts 1–4 or jump to questions 1–40 using the bottom palette. After submitting, review your IDP Band Score, weak-area diagnostics, and exact transcript evidence.
              </li>
            </ul>
          ) : isWriting ? (
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Timer &amp; Weighting:</strong> You have 60 minutes total for Part 1 (Task 1 — 20 minutes recommended, 150+ words) and Part 2 (Task 2 — 40 minutes recommended, 250+ words). Task 2 contributes twice as much as Task 1 to your overall Writing Band Score.
              </li>
              <li>
                <strong>Exam Editor:</strong> Browser spellcheck, autocorrect, and grammar suggestions are disabled to replicate real test conditions. Standard Cut, Copy, and Paste (Ctrl+X / Ctrl+C / Ctrl+V) are supported, and drafts auto-save locally.
              </li>
              <li>
                <strong>Live Word Count:</strong> Monitor your exact word count at the bottom of the editor and across Part 1 / Part 2 tabs.
              </li>
              <li>
                <strong>AI Examiner Grading:</strong> Upon submission (or automatic submission at 00:00), both tasks are evaluated against all four IELTS Band Descriptors with inline corrections and Band 8.0+ paragraph rewrites.
              </li>
            </ul>
          ) : (
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Timer:</strong> You have 60 minutes to complete 40 questions across 3 parts. When fewer than 5 minutes remain, the clock turns red and pulses. The test submits automatically at 00:00.
              </li>
              <li>
                <strong>Highlighting &amp; Notes:</strong> Drag to select any text in the passage or questions and click <em>Highlight</em> or <em>Add Note</em> (or right-click). Click or right-click highlighted text to clear it.
              </li>
              <li>
                <strong>Navigation &amp; Review:</strong> Use the bottom bar to switch between Part 1, Part 2, and Part 3, or click any question number (1–40) to jump directly to it. Tick <em>Review</em> to flag questions you wish to revisit.
              </li>
              <li>
                <strong>Accessibility:</strong> Use the top header controls to pause or hide the timer, adjust text size, or switch contrast themes at any time.
              </li>
            </ul>
          )}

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
