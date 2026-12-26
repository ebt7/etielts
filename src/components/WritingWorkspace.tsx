import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardPaste,
  Copy,
  GripVertical,
  Scissors,
  X,
  ZoomIn,
} from 'lucide-react';
import type { WritingTask } from '../types/ielts';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';
import { countWords } from '../utils/writingEngine';
import {
  getWritingTaskMinWords,
  getWritingTaskVisualTypeLabel,
  hasWritingTaskVisual,
} from '../utils/writingLibrary';
import { WritingVisualStimulus } from './WritingVisualStimulus';

interface WritingWorkspaceProps {
  task: WritingTask;
  responseText: string;
  onChangeResponse: (value: string) => void;
  splitPercent: number;
  isResizing: boolean;
  workspaceRef: React.RefObject<HTMLElement | null>;
  onDividerPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onDividerPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onDividerPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
  onDividerKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => void;
  lastSavedAt: string | null;
  onBackToLibrary?: () => void;
  fullExamMode?: boolean;
  palette: ThemePalette;
  fontScale: FontSizeScale;
}

export function WritingWorkspace({
  task,
  responseText,
  onChangeResponse,
  splitPercent,
  isResizing,
  workspaceRef,
  onDividerPointerDown,
  onDividerPointerMove,
  onDividerPointerUp,
  onDividerKeyDown,
  lastSavedAt,
  onBackToLibrary,
  fullExamMode = false,
  palette,
  fontScale,
}: WritingWorkspaceProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [isImageZoomed, setIsImageZoomed] = useState(false);
  const [clipboardNotice, setClipboardNotice] = useState<string | null>(null);

  const minWords = getWritingTaskMinWords(task);
  const wordCount = countWords(responseText);
  const meetsMinimum = wordCount >= minWords;
  const hasVisual = hasWritingTaskVisual(task);
  const visualLabel = getWritingTaskVisualTypeLabel(task);
  const promptParagraphs = task.prompt
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  useEffect(() => {
    if (!isImageZoomed) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsImageZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isImageZoomed]);

  const showNotice = (msg: string) => {
    setClipboardNotice(msg);
    window.setTimeout(() => {
      setClipboardNotice((prev) => (prev === msg ? null : prev));
    }, 1800);
  };

  const handleCopy = async () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const selected = responseText.slice(start, end);
    if (!selected) {
      showNotice('Select text to copy');
      return;
    }
    try {
      await navigator.clipboard.writeText(selected);
      showNotice('Copied');
    } catch {
      el.focus();
      document.execCommand('copy');
      showNotice('Copied');
    }
  };

  const handleCut = async () => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart ?? 0;
    const end = el.selectionEnd ?? 0;
    const selected = responseText.slice(start, end);
    if (!selected) {
      showNotice('Select text to cut');
      return;
    }
    try {
      await navigator.clipboard.writeText(selected);
    } catch {
      // Fallback: still perform cut edit cleanly
    }
    const next = responseText.slice(0, start) + responseText.slice(end);
    onChangeResponse(next);
    window.requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start, start);
    });
    showNotice('Cut');
  };

  const handlePaste = async () => {
    const el = textareaRef.current;
    if (!el) return;
    try {
      const pasted = await navigator.clipboard.readText();
      if (!pasted) return;
      const start = el.selectionStart ?? responseText.length;
      const end = el.selectionEnd ?? responseText.length;
      const next = responseText.slice(0, start) + pasted + responseText.slice(end);
      onChangeResponse(next);
      const nextCursor = start + pasted.length;
      window.requestAnimationFrame(() => {
        el.focus();
        el.setSelectionRange(nextCursor, nextCursor);
      });
      showNotice('Pasted');
    } catch {
      showNotice('Use Ctrl+V / Cmd+V to paste');
      el.focus();
    }
  };

  return (
    <>
      <main
        ref={workspaceRef}
        className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden"
        data-testid="writing-workspace"
      >
        {/* Left Pane: Official Academic Writing Prompt & Visual Stimulus */}
        <section
          aria-label={`Writing Task ${task.taskNumber} Prompt`}
          data-testid="writing-prompt-pane"
          className={`h-[44%] md:h-full min-h-0 flex flex-col overflow-hidden shrink-0 ${palette.surfaceBg}`}
          style={{ flexBasis: `${splitPercent}%` }}
        >
          {/* Official Task Banner */}
          <div
            className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 shrink-0`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                {onBackToLibrary && (
                  <button
                    type="button"
                    data-testid="writing-back-to-library-btn"
                    onClick={onBackToLibrary}
                    className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer shrink-0`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Library</span>
                  </button>
                )}
                <h1 className="text-sm font-bold tracking-tight truncate">
                  Part {task.taskNumber} — {fullExamMode ? '' : 'Academic '}Writing Task {task.taskNumber}
                </h1>
              </div>
              <span className={`text-xs font-medium ${palette.textMuted}`}>
                Recommended time: {task.recommendedMinutes} minutes · At least{' '}
                {minWords} words
              </span>
            </div>
          </div>

          {/* Scrollable Prompt Content */}
          <div className="flex-1 min-h-0 overflow-y-auto px-6 py-5 space-y-5">
            <div
              className={`border ${palette.border} ${palette.headerBg} px-4 py-3 text-xs ${palette.textMuted}`}
            >
              You should spend about <strong>{task.recommendedMinutes} minutes</strong> on
              this task. Write at least <strong>{minWords} words</strong>.
              {task.taskNumber === 2 &&
                ' Task 2 contributes twice as much as Task 1 to your overall Writing score.'}
            </div>

            <div className="space-y-3.5">
              {promptParagraphs.map((para, idx) => (
                <p
                  key={idx}
                  className={`${fontScale.passageBody} ${palette.textPrimary} ${
                    idx === 0 ? 'font-semibold' : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>

            {hasVisual && (
              <figure
                className={`border ${palette.border} p-3 bg-white text-gray-900 space-y-2`}
                data-testid="writing-task1-visual"
              >
                <div className="flex items-center justify-between gap-2 border-b border-gray-200 pb-2">
                  <span className="text-xs font-bold text-gray-800 uppercase tracking-wider">
                    Task {task.taskNumber} {visualLabel}
                  </span>
                  <button
                    type="button"
                    data-testid="writing-zoom-btn"
                    onClick={() => setIsImageZoomed(true)}
                    className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border border-gray-300 bg-gray-50 text-gray-800 hover:bg-gray-100 cursor-pointer"
                    aria-label="Enlarge chart or diagram"
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enlarge</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setIsImageZoomed(true)}
                  aria-label="Click to inspect full-size chart or diagram"
                  data-testid="writing-visual-zoom-trigger"
                  className="w-full block text-left cursor-zoom-in focus:outline-none focus:ring-2 focus:ring-blue-600/40"
                  title="Click to enlarge and inspect figures"
                >
                  <WritingVisualStimulus task={task} />
                </button>

                {task.visualStimulusCaption && (
                  <figcaption className="text-xs text-gray-600 leading-relaxed pt-1">
                    {task.visualStimulusCaption}
                  </figcaption>
                )}
              </figure>
            )}
          </div>
        </section>

        {/* Resizable Split-Pane Divider */}
        <div
          role="separator"
          tabIndex={0}
          aria-orientation="vertical"
          aria-label="Resize writing prompt and response editor panes"
          aria-valuemin={28}
          aria-valuemax={72}
          aria-valuenow={Math.round(splitPercent)}
          data-testid="writing-split-divider"
          onPointerDown={onDividerPointerDown}
          onPointerMove={onDividerPointerMove}
          onPointerUp={onDividerPointerUp}
          onKeyDown={onDividerKeyDown}
          className={`hidden md:flex w-2.5 shrink-0 items-center justify-center cursor-col-resize border-x transition-colors ${palette.border} ${
            isResizing ? palette.optionSelectedBg : palette.headerBg
          } ${palette.optionHover}`}
          title="Drag to resize panes"
        >
          <GripVertical
            className={`w-3.5 h-3.5 ${palette.textMuted}`}
            aria-hidden="true"
          />
        </div>

        {/* Right Pane: Distraction-Free Plain-Text Exam Editor */}
        <section
          aria-label={`Writing Task ${task.taskNumber} Response Editor`}
          data-testid="writing-editor-pane"
          className={`h-[56%] md:h-full min-h-0 flex-1 flex flex-col overflow-hidden border-t md:border-t-0 ${palette.border} ${palette.surfaceBg}`}
        >
          {/* Minimal Exam Toolbar (Cut / Copy / Paste) */}
          <div
            className={`${palette.headerBg} ${palette.border} border-b px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0`}
          >
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCut}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                title="Cut selected text (Ctrl+X)"
              >
                <Scissors className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Cut</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                title="Copy selected text (Ctrl+C)"
              >
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </button>
              <button
                type="button"
                onClick={handlePaste}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                title="Paste text (Ctrl+V)"
              >
                <ClipboardPaste className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Paste</span>
              </button>

              {clipboardNotice && (
                <span className={`ml-1.5 text-xs font-medium ${palette.accentText}`}>
                  {clipboardNotice}
                </span>
              )}
            </div>

            <div className={`text-xs ${palette.textMuted}`}>
              Spellcheck &amp; autocorrect disabled (Exam Mode)
            </div>
          </div>

          {/* Distraction-Free Plain-Text Textarea */}
          <div className="flex-1 min-h-0 flex flex-col p-4">
            <label htmlFor={`writing-editor-task-${task.taskNumber}`} className="sr-only">
              Type your response for Writing Task {task.taskNumber}
            </label>
            <textarea
              ref={textareaRef}
              id={`writing-editor-task-${task.taskNumber}`}
              data-testid={`writing-editor-task-${task.taskNumber}`}
              value={responseText}
              onChange={(e) => onChangeResponse(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              data-gramm="false"
              data-gramm_editor="false"
              data-enable-grammarly="false"
              placeholder={`Begin typing your ${fullExamMode ? '' : 'Academic '}Writing Task ${task.taskNumber} response here...`}
              className={`w-full h-full flex-1 resize-none p-4 border outline-none ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} ${fontScale.passageBody} leading-relaxed`}
            />
          </div>

          {/* Bottom Editor Status Bar: Live Word Count & Auto-Save */}
          <div
            className={`${palette.headerBg} ${palette.border} border-t px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0`}
          >
            <div className="flex items-center gap-3 text-sm">
              <span
                data-testid="writing-word-count"
                className={`font-bold font-timer ${palette.textPrimary}`}
              >
                Words: {wordCount}
              </span>
              <span
                className={`text-xs font-semibold ${
                  meetsMinimum ? 'text-emerald-700 dark:text-emerald-400' : palette.textMuted
                }`}
              >
                {meetsMinimum ? (
                  <span className="inline-flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    Minimum met ({minWords}+ recommended)
                  </span>
                ) : (
                  `Recommended: ${minWords}+ words (${
                    minWords - wordCount
                  } remaining)`
                )}
              </span>
            </div>

            <div className={`text-xs ${palette.textMuted}`}>
              {lastSavedAt ? `Draft auto-saved (${lastSavedAt})` : 'Auto-save enabled'}
            </div>
          </div>
        </section>
      </main>

      {/* Enlarged Chart Inspection Lightbox */}
      {isImageZoomed && hasVisual && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged Task Visual Stimulus"
          data-testid="writing-zoom-lightbox"
          onClick={() => setIsImageZoomed(false)}
        >
          <div
            className="bg-white text-gray-900 border border-gray-300 max-w-5xl w-full p-4 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <span className="text-sm font-bold">
                {fullExamMode ? '' : 'Academic '}Writing Task {task.taskNumber} — Full-Size {visualLabel}
              </span>
              <button
                type="button"
                data-testid="writing-zoom-close-btn"
                onClick={() => setIsImageZoomed(false)}
                aria-label="Close enlarged visual"
                className="inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border border-gray-300 hover:bg-gray-100 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto">
              <WritingVisualStimulus task={task} expanded />
            </div>
            {task.visualStimulusCaption && (
              <p className="text-xs text-gray-600">{task.visualStimulusCaption}</p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
