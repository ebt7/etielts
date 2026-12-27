import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Download,
  ExternalLink,
  FileText,
  Plus,
  Search,
  StickyNote,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import {
  createPersonalNote,
  filterPersonalNotes,
  loadPersonalNotes,
  savePersonalNotes,
  STUDY_NOTE_TAGS,
  type PersonalStudyNote,
  type StudyNoteTag,
} from '../utils/notesStore';
import type { ThemePalette } from '../utils/themeTokens';
import { sanitizePdfUrl } from '../utils/urlSafety';

interface NotesWorkspaceProps {
  palette: ThemePalette;
  contrast: ContrastTheme;
}

function formatNoteTime(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return 'Just now';
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return 'Just now';
  }
}

function formatNoteDateShort(iso: string): string {
  try {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  } catch {
    return '';
  }
}

function countNoteWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function NotesWorkspace({ palette, contrast }: NotesWorkspaceProps) {
  const isDarkContrast = contrast !== 'black-on-white';
  const [notes, setNotes] = useState<PersonalStudyNote[]>(() =>
    loadPersonalNotes()
  );
  const [selectedNoteId, setSelectedNoteId] = useState<string>(
    () => notes[0]?.id ?? ''
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [tagFilter, setTagFilter] = useState<StudyNoteTag | 'All'>('All');
  const [lastSavedIso, setLastSavedIso] = useState<string>(() =>
    notes[0]?.updatedAt ?? new Date().toISOString()
  );
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const filteredNotes = useMemo(
    () => filterPersonalNotes(notes, searchQuery, tagFilter),
    [notes, searchQuery, tagFilter]
  );

  const activeNote = useMemo(() => {
    const byId = notes.find((n) => n.id === selectedNoteId);
    if (byId) return byId;
    return filteredNotes[0] ?? notes[0] ?? null;
  }, [notes, selectedNoteId, filteredNotes]);

  const safePdfUrl = useMemo(
    () => (activeNote?.isPdf ? sanitizePdfUrl(activeNote.pdfUrl) : ''),
    [activeNote]
  );

  useEffect(() => {
    if (activeNote && activeNote.id !== selectedNoteId) {
      setSelectedNoteId(activeNote.id);
    }
  }, [activeNote, selectedNoteId]);

  const persistNotes = (next: PersonalStudyNote[], savedTimestamp?: string) => {
    setNotes(next);
    savePersonalNotes(next);
    setLastSavedIso(savedTimestamp ?? new Date().toISOString());
  };

  const handleCreateNote = () => {
    const initialTag: StudyNoteTag =
      tagFilter === 'All' ? 'General' : tagFilter;
    const nowIso = new Date().toISOString();
    const fresh = createPersonalNote(initialTag, nowIso);
    const next = [fresh, ...notes];
    persistNotes(next, nowIso);
    setSelectedNoteId(fresh.id);
    setConfirmDeleteId(null);
  };

  const handleUpdateActiveNote = (
    patch: Partial<Pick<PersonalStudyNote, 'title' | 'content' | 'tag'>>
  ) => {
    if (!activeNote || activeNote.isPdf) return;
    const nowIso = new Date().toISOString();
    const next = notes.map((item) =>
      item.id === activeNote.id
        ? { ...item, ...patch, updatedAt: nowIso }
        : item
    );
    persistNotes(next, nowIso);
  };

  const handleConfirmDelete = (id: string) => {
    const next = notes.filter((item) => item.id !== id);
    const nowIso = new Date().toISOString();
    persistNotes(next, nowIso);
    setConfirmDeleteId(null);
    if (selectedNoteId === id) {
      setSelectedNoteId(next[0]?.id ?? '');
    }
  };

  const cardSurface = isDarkContrast
    ? `${palette.surfaceBg} border ${palette.border}`
    : 'bg-white border border-slate-200 shadow-xs';
  const subtleSurface = isDarkContrast
    ? `${palette.headerBg} border ${palette.border}`
    : 'bg-slate-50 border border-slate-200';
  const activeBorderClass =
    contrast === 'yellow-on-black'
      ? 'border-[#FDE047] bg-[#262300]'
      : contrast === 'white-on-black'
        ? 'border-sky-400 bg-[#0C2D42]'
        : 'border-[#0f766e] bg-[#F0FDFA]';

  const getTagBadgeStyle = (tag: StudyNoteTag) => {
    if (isDarkContrast) {
      return `border ${palette.border} ${palette.textPrimary}`;
    }
    switch (tag) {
      case 'Writing':
        return 'bg-orange-50 text-orange-800 border border-orange-200';
      case 'Listening':
        return 'bg-rose-50 text-rose-800 border border-rose-200';
      case 'Reading':
        return 'bg-indigo-50 text-indigo-800 border border-indigo-200';
      case 'Speaking':
        return 'bg-teal-50 text-[#0f766e] border border-teal-200';
      case 'Vocabulary':
        return 'bg-amber-50 text-amber-800 border border-amber-200';
      default:
        return 'bg-slate-100 text-slate-700 border border-slate-200';
    }
  };

  return (
    <div
      data-testid="notes-workspace"
      className={`flex-1 min-h-0 overflow-y-auto ${
        isDarkContrast ? palette.appBg : 'bg-[#F8FAFC] text-slate-900'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col gap-5">
        {/* Top Workspace Header */}
        <div
          className={`rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 ${cardSurface}`}
        >
          <div className="flex items-start gap-3.5 min-w-0">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                isDarkContrast
                  ? `${palette.activeTabBg} ${palette.activeTabText}`
                  : 'bg-[#0f766e] text-white'
              }`}
            >
              <StickyNote className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h1 className={`text-lg sm:text-xl font-extrabold tracking-tight ${palette.textPrimary}`}>
                Personal IELTS Study Notes & PDF Library
              </h1>
              <p className={`text-xs sm:text-sm mt-0.5 ${palette.textMuted}`}>
                Explore original PDF study notes in exact layout or capture your own Band 8+ text reminders locally.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span
              data-testid="note-saved-indicator"
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold tabular-nums ${subtleSurface} ${palette.textMuted}`}
            >
              <Check
                className={`w-3.5 h-3.5 ${
                  isDarkContrast ? palette.accentText : 'text-[#0f766e]'
                }`}
                aria-hidden="true"
              />
              <span>Saved · {formatNoteTime(lastSavedIso)}</span>
            </span>

            <button
              type="button"
              data-testid="new-note-btn"
              onClick={handleCreateNote}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                isDarkContrast
                  ? palette.accentBg
                  : 'bg-[#0f766e] text-white hover:bg-[#0d9488] shadow-xs'
              }`}
            >
              <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>New Note</span>
            </button>
          </div>
        </div>

        {/* Search & Tag Filters */}
        <div className={`rounded-2xl p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-center gap-3 ${cardSurface}`}>
          <label className="relative flex-1 min-w-0">
            <Search
              className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none ${palette.textMuted}`}
              aria-hidden="true"
            />
            <input
              type="search"
              data-testid="notes-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search notes, PDFs, titles, or tags..."
              aria-label="Search study notes"
              className={`w-full pl-9 pr-8 py-2 rounded-xl border text-xs sm:text-sm outline-hidden ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            />
            {searchQuery && (
              <button
                type="button"
                aria-label="Clear note search"
                onClick={() => setSearchQuery('')}
                className={`absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded cursor-pointer ${palette.textMuted}`}
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </label>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="group"
            aria-label="Filter notes by module tag"
          >
            {(['All', ...STUDY_NOTE_TAGS] as const).map((tagOption) => {
              const isSelected = tagFilter === tagOption;
              return (
                <button
                  key={tagOption}
                  type="button"
                  data-testid={`notes-filter-${tagOption.toLowerCase()}`}
                  aria-pressed={isSelected}
                  onClick={() => setTagFilter(tagOption)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? isDarkContrast
                        ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                        : 'bg-[#0f766e] text-white border-[#0f766e]'
                      : isDarkContrast
                        ? `${palette.surfaceBg} ${palette.border} ${palette.textPrimary} ${palette.optionHover}`
                        : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400 hover:text-[#0f766e]'
                  }`}
                >
                  {tagOption}
                </button>
              );
            })}
          </div>
        </div>

        {/* Master-Detail Note List & Viewer / Editor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Notes List */}
          <aside
            aria-label="Saved study notes list"
            className={`lg:col-span-4 rounded-2xl overflow-hidden flex flex-col ${cardSurface}`}
          >
            <div
              className={`px-4 py-3 border-b flex items-center justify-between ${
                isDarkContrast ? palette.border : 'border-slate-200 bg-slate-50/70'
              }`}
            >
              <span className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>
                Study Library ({filteredNotes.length})
              </span>
              <span className={`text-xs font-semibold tabular-nums ${palette.textMuted}`}>
                {filteredNotes.filter((n) => n.isPdf).length} PDFs · {filteredNotes.filter((n) => !n.isPdf).length} Text
              </span>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="p-6 text-center flex flex-col items-center gap-2.5">
                <FileText className={`w-8 h-8 ${palette.textMuted}`} aria-hidden="true" />
                <p className={`text-sm font-bold ${palette.textPrimary}`}>
                  {notes.length === 0 ? 'No study notes yet' : 'No matching notes found'}
                </p>
                <p className={`text-xs ${palette.textMuted}`}>
                  {notes.length === 0
                    ? 'Create your first IELTS study note to track strategies and vocabulary.'
                    : 'Try another search keyword or reset the tag filter.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setTagFilter('All');
                  }}
                  className={`mt-1 px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    isDarkContrast
                      ? `${palette.border} ${palette.textPrimary}`
                      : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="max-h-[300px] lg:max-h-[580px] overflow-y-auto p-2.5 space-y-2">
                {filteredNotes.map((item) => {
                  const isSelected = activeNote?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-testid={`note-list-item-${item.id}`}
                      onClick={() => {
                        setSelectedNoteId(item.id);
                        setConfirmDeleteId(null);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                        isSelected
                          ? activeBorderClass
                          : isDarkContrast
                            ? `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                            : 'bg-white border-slate-200 hover:border-teal-300 hover:bg-slate-50/70'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {item.isPdf && (
                            <span className="shrink-0 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-extrabold bg-teal-100 text-[#0f766e] border border-teal-200">
                              PDF
                            </span>
                          )}
                          <h2
                            className={`text-sm font-bold leading-snug line-clamp-1 ${palette.textPrimary}`}
                          >
                            {item.title.trim() || 'Untitled Study Note'}
                          </h2>
                        </div>
                        <span
                          className={`text-[11px] font-medium shrink-0 tabular-nums ${palette.textMuted}`}
                        >
                          {formatNoteDateShort(item.updatedAt)}
                        </span>
                      </div>
                      <p className={`text-xs mt-1 line-clamp-2 leading-relaxed ${palette.textMuted}`}>
                        {item.content}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold ${getTagBadgeStyle(
                            item.tag
                          )}`}
                        >
                          <Tag className="w-2.5 h-2.5" aria-hidden="true" />
                          <span>{item.tag}</span>
                        </span>
                        <span className={`text-[11px] tabular-nums ${palette.textMuted}`}>
                          {item.isPdf ? 'Original Layout' : `${countNoteWords(item.content)} words`}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          {/* Right Viewer (PDF or Text Editor) */}
          <section
            aria-label="Study note content viewer"
            className={`lg:col-span-8 rounded-2xl overflow-hidden flex flex-col ${cardSurface}`}
          >
            {activeNote ? (
              <div className="p-4 sm:p-6 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {activeNote.isPdf ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold bg-teal-100 text-[#0f766e] border border-teal-200">
                        PDF Study Document
                      </span>
                    ) : (
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                        <span className={palette.textMuted}>Module Tag:</span>
                        <select
                          data-testid="note-tag-select"
                          aria-label="Note module tag"
                          value={activeNote.tag}
                          onChange={(e) =>
                            handleUpdateActiveNote({
                              tag: e.target.value as StudyNoteTag,
                            })
                          }
                          className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                        >
                          {STUDY_NOTE_TAGS.map((tagOption) => (
                            <option key={tagOption} value={tagOption}>
                              {tagOption}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    <span className={`text-xs font-medium tabular-nums ${palette.textMuted}`}>
                      {activeNote.isPdf ? 'Format: Exact Original Layout' : `Updated ${formatNoteDateShort(activeNote.updatedAt)}`}
                    </span>
                  </div>

                  {/* PDF Toolbar or Text Delete */}
                  <div className="flex items-center gap-2 shrink-0">
                    {activeNote.isPdf ? (
                      <div className="flex flex-wrap items-center gap-2">
                        {safePdfUrl && (
                          <>
                            <a
                              href={safePdfUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                                isDarkContrast
                                  ? `${palette.accentBg} text-white`
                                  : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
                              }`}
                            >
                              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Open in New Tab</span>
                            </a>
                            <a
                              href={safePdfUrl}
                              download={activeNote.fileName || 'IELTS_Study_Note.pdf'}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                                isDarkContrast
                                  ? `${palette.surfaceBg} ${palette.border} ${palette.textPrimary}`
                                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <Download className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Download PDF</span>
                            </a>
                          </>
                        )}
                      </div>
                    ) : (
                      <>
                        {confirmDeleteId === activeNote.id ? (
                          <>
                            <button
                              type="button"
                              data-testid="confirm-delete-note-btn"
                              onClick={() => handleConfirmDelete(activeNote.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Confirm Delete</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                                isDarkContrast
                                  ? `${palette.border} ${palette.textPrimary}`
                                  : 'border-slate-300 text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            data-testid="delete-note-btn"
                            onClick={() => setConfirmDeleteId(activeNote.id)}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                              isDarkContrast
                                ? `${palette.border} text-rose-300 hover:bg-rose-950/40`
                                : 'border-slate-200 text-slate-600 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Title */}
                <div>
                  {activeNote.isPdf ? (
                    <h2 className={`text-base sm:text-lg font-extrabold tracking-tight ${palette.textPrimary}`}>
                      {activeNote.title}
                    </h2>
                  ) : (
                    <>
                      <label htmlFor="study-note-title" className="sr-only">
                        Note Title
                      </label>
                      <input
                        id="study-note-title"
                        type="text"
                        data-testid="note-title-input"
                        value={activeNote.title}
                        onChange={(e) =>
                          handleUpdateActiveNote({ title: e.target.value })
                        }
                        placeholder="Enter note title..."
                        className={`w-full px-3.5 py-2.5 rounded-xl border text-base sm:text-lg font-extrabold tracking-tight outline-hidden ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                      />
                    </>
                  )}
                </div>

                {/* Viewer (PDF Embedded Frame vs Textarea Editor) */}
                {activeNote.isPdf ? (
                  <div className="flex flex-col gap-3">
                    <p className={`text-xs ${palette.textMuted}`}>
                      Viewing original PDF layout directly in high fidelity. If your device blocks embedded PDF views, use the buttons above to open or download the file.
                    </p>

                    <div className="w-full rounded-2xl overflow-hidden border border-slate-300 bg-slate-900 shadow-sm relative min-h-[680px]">
                      {safePdfUrl ? (
                        <iframe
                          src={`${safePdfUrl}#view=FitH`}
                          title={activeNote.title}
                          className="w-full h-[680px] sm:h-[750px] border-0 bg-white block"
                        />
                      ) : (
                        <div className="p-10 text-center text-white">
                          PDF file path unavailable.
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div>
                      <label htmlFor="study-note-content" className="sr-only">
                        Note Content
                      </label>
                      <textarea
                        id="study-note-content"
                        data-testid="note-content-input"
                        value={activeNote.content}
                        onChange={(e) =>
                          handleUpdateActiveNote({ content: e.target.value })
                        }
                        placeholder="Write vocabulary upgrades, grammar rules, listening traps, or speaking ideas..."
                        rows={14}
                        className={`w-full px-3.5 py-3 rounded-xl border text-sm leading-relaxed outline-hidden resize-y min-h-[300px] sm:min-h-[380px] ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className={palette.textMuted}>
                        Changes save automatically to browser storage.
                      </span>
                      <span className={`font-semibold tabular-nums ${palette.textMuted}`}>
                        {countNoteWords(activeNote.content)} words · {activeNote.content.length} chars
                      </span>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="p-10 text-center flex flex-col items-center justify-center gap-3 min-h-[380px]">
                <StickyNote className={`w-10 h-10 ${palette.textMuted}`} aria-hidden="true" />
                <h2 className={`text-base font-bold ${palette.textPrimary}`}>
                  Select a Study Note or PDF
                </h2>
                <p className={`text-xs max-w-md ${palette.textMuted}`}>
                  Choose any PDF study document from the library or create a custom text note.
                </p>
                <button
                  type="button"
                  onClick={handleCreateNote}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                    isDarkContrast
                      ? palette.accentBg
                      : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
                  }`}
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>New Note</span>
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
