import { useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Edit3,
  FileText,
  Headphones,
  Loader2,
  Lock,
  Mic,
  PenTool,
  Play,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  extractTestWithGemini,
  readAudioFileAsUrl,
  readDocumentFile,
  type ParsedUploadFile,
} from '../services/geminiExtractor';
import type {
  AnyIELTSTest,
  BrandAssets,
  ExtractionModelOption,
  IELTSModule,
  SpeakingTest,
} from '../types/ielts';
import { isAdminAuthenticated, logoutAdmin } from '../utils/adminAuth';
import { t } from '../utils/i18n';
import { sortSpeakingTestsSerially } from '../utils/speakingEngine';
import { DEFAULT_BRAND_ASSETS } from '../utils/storage';
import { normalizeExtractedTest } from '../utils/testNormalizer';
import type { ThemePalette } from '../utils/themeTokens';
import { sanitizeAudioUrl, sanitizeImageUrl } from '../utils/urlSafety';
import { AdminLoginGate } from './AdminLoginGate';
import { AdminPreviewEditor } from './AdminPreviewEditor';

interface AdminPanelProps {
  tests: AnyIELTSTest[];
  onSaveTest: (test: AnyIELTSTest) => void;
  onDeleteTest: (testId: string) => void;
  onLaunchInStudentPortal: (testId: string) => void;
  brandAssets?: BrandAssets;
  onUpdateBrandAssets?: (next: BrandAssets) => void;
  onResetBrandAssets?: () => void;
  onLockAndExit?: () => void;
  palette: ThemePalette;
}

const MODULE_META: Array<{
  id: IELTSModule;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'reading', label: 'Reading', icon: BookOpen },
  { id: 'listening', label: 'Listening', icon: Headphones },
  { id: 'writing', label: 'Writing', icon: PenTool },
  { id: 'speaking', label: 'Speaking', icon: Mic },
];

export function AdminPanel({
  tests,
  onSaveTest,
  onDeleteTest,
  onLaunchInStudentPortal,
  brandAssets = DEFAULT_BRAND_ASSETS,
  onUpdateBrandAssets,
  onResetBrandAssets,
  onLockAndExit,
  palette,
}: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() =>
    isAdminAuthenticated()
  );
  const [activeModule, setActiveModule] = useState<IELTSModule>('reading');
  const [selectedModel, setSelectedModel] =
    useState<ExtractionModelOption>('gemini-3.8-flash');
  const [sourceLabel, setSourceLabel] = useState('');
  const [uploadedDoc, setUploadedDoc] = useState<ParsedUploadFile | null>(null);
  const [rawText, setRawText] = useState('');
  const [supplementaryNotes, setSupplementaryNotes] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [audioFileName, setAudioFileName] = useState('');
  const [visualUrl, setVisualUrl] = useState('');

  const [isExtracting, setIsExtracting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [editingDraft, setEditingDraft] = useState<AnyIELTSTest | null>(null);

  const filteredModuleTests = tests.filter((t) => t.module === activeModule);
  const moduleTests =
    activeModule === 'speaking'
      ? sortSpeakingTestsSerially(filteredModuleTests as SpeakingTest[])
      : filteredModuleTests;

  const handleModuleChange = (mod: IELTSModule) => {
    setActiveModule(mod);
    setErrorMsg(null);
    setStatusMsg(null);
    setEditingDraft(null);
  };

  const handleDocUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const parsed = await readDocumentFile(file);
      setUploadedDoc(parsed);
      setStatusMsg(`Loaded "${parsed.fileName}" ready for Gemini extraction.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to read uploaded file.'
      );
    }
  };

  const handleSupplementaryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const parsed = await readDocumentFile(file);
      if (parsed.textContent) {
        setSupplementaryNotes((prev) =>
          prev ? `${prev}\n\n${parsed.textContent}` : parsed.textContent!
        );
        setStatusMsg(`Appended model answers / rubric from "${parsed.fileName}".`);
      } else {
        setStatusMsg(
          `"${parsed.fileName}" is a binary PDF — upload primary PDFs in the main Document slot or paste model answers here.`
        );
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to read supplementary file.'
      );
    }
  };

  const handleAudioUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      const url = await readAudioFileAsUrl(file);
      setAudioUrl(url);
      setAudioFileName(file.name);
      setStatusMsg(`Audio file "${file.name}" attached.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to load audio file.'
      );
    }
  };

  const handleBrandImageUpload = (
    field: keyof BrandAssets,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !onUpdateBrandAssets) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please choose a valid PNG, JPG, SVG, or WebP image file.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateBrandAssets({
          ...brandAssets,
          [field]: reader.result,
        });
        setStatusMsg(
          `Updated ${field === 'logoUrl' ? 'ET IELTS Brand Logo' : 'Study Abroad Banner'} asset.`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExtract = async () => {
    setErrorMsg(null);
    setStatusMsg(null);
    if (!uploadedDoc && !rawText.trim()) {
      setErrorMsg(
        'Please upload a PDF, DOCX, or TXT file—or paste raw text—before running extraction.'
      );
      return;
    }

    setIsExtracting(true);
    try {
      const safeAudioUrl =
        activeModule === 'listening' ? sanitizeAudioUrl(audioUrl) : '';
      const result = await extractTestWithGemini({
        module: activeModule,
        model: selectedModel,
        sourceLabel: sourceLabel.trim() || undefined,
        document: uploadedDoc ?? undefined,
        rawText: rawText.trim() || undefined,
        audioUrl: safeAudioUrl || undefined,
        audioFileName: activeModule === 'listening' ? audioFileName || undefined : undefined,
        supplementaryNotes: supplementaryNotes.trim() || undefined,
      });

      const safeVisualUrl = sanitizeImageUrl(visualUrl);
      if (result.test.module === 'writing' && safeVisualUrl && result.test.tasks[0]) {
        result.test.tasks[0].visualStimulusUrl = safeVisualUrl;
      }

      setEditingDraft(result.test);
      setStatusMsg(
        `Extracted structured ${activeModule} test pack using ${result.modelUsed}. Review and edit below before publishing.`
      );
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Extraction failed. Please try again or choose a fallback model.';
      if (/unauthorized|session expired/i.test(msg)) {
        logoutAdmin();
        setIsAuthenticated(false);
      }
      setErrorMsg(msg);
    } finally {
      setIsExtracting(false);
    }
  };

  const handleCreateManualStarter = () => {
    setErrorMsg(null);
    const starter = normalizeExtractedTest(
      activeModule === 'reading'
        ? {
            title: 'New Custom Reading Test',
            passages: [
              {
                partNumber: 1,
                title: 'Sample Reading Passage',
                paragraphs: [{ label: 'A', text: 'Paste passage paragraph A here.' }],
                questionGroups: [
                  {
                    type: 'true_false_not_given',
                    title: 'Questions 1–1',
                    instructions: 'Choose TRUE, FALSE, or NOT GIVEN.',
                    questions: [
                      {
                        number: 1,
                        prompt: 'Enter statement 1 here.',
                        acceptedAnswers: ['TRUE'],
                        evidenceParagraph: 'A',
                      },
                    ],
                  },
                ],
              },
            ],
          }
        : activeModule === 'listening'
          ? {
              title: 'New Custom Listening Test',
              sections: [
                {
                  partNumber: 1,
                  title: 'Listening Section 1',
                  contextDescription: 'Everyday social context',
                  questionGroups: [
                    {
                      type: 'short_answer',
                      title: 'Questions 1–1',
                      instructions: 'Write ONE WORD ONLY.',
                      questions: [
                        { number: 1, prompt: 'Caller surname:', acceptedAnswers: ['Smith'] },
                      ],
                    },
                  ],
                },
              ],
            }
          : activeModule === 'writing'
            ? {
                title: 'New Custom Writing Test',
                tasks: [
                  { taskNumber: 1, prompt: 'Describe the chart below.' },
                  { taskNumber: 2, prompt: 'Write an essay on the topic below.' },
                ],
              }
            : {
                title: 'New Custom Speaking Test',
                part1: { topic: 'Work & Study', questions: [{ text: 'Do you work or study?' }] },
                part2: {
                  cueCardTitle: 'Describe a memorable journey',
                  prompts: ['Where you went', 'Who you went with', 'Why it was memorable'],
                },
                part3: { topic: 'Travel & Culture', questions: [{ text: 'How has tourism changed?' }] },
              },
      activeModule,
      { audioUrl: audioUrl.trim() || undefined, status: 'draft' }
    );
    setEditingDraft(starter);
  };

  const activeModuleLabel =
    MODULE_META.find((m) => m.id === activeModule)?.label ?? activeModule;

  if (!isAuthenticated) {
    return (
      <AdminLoginGate
        onLoginSuccess={() => setIsAuthenticated(true)}
        palette={palette}
        logoUrl={brandAssets?.logoUrl}
      />
    );
  }

  return (
    <main className={`flex-1 overflow-y-auto cd-scroll px-3 sm:px-6 py-5 sm:py-6 ${palette.appBg}`}>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Top Admin Header & Model Settings */}
        <div className={`border ${palette.border} ${palette.headerBg} p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4`}>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg sm:text-xl font-bold">
                Admin Upload &amp; Mock Test Builder
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {t('adminLoggedInBadge')}
              </span>
            </div>
            <p className={`text-xs ${palette.textMuted} mt-1`}>
              Upload IELTS PDF, DOCX, or TXT test documents to extract structured questions, answer keys, and explanations into localStorage.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 w-full sm:w-auto">
            <label className="flex flex-wrap sm:flex-nowrap items-center gap-2 text-xs w-full sm:w-auto min-w-0">
              <span className={`font-semibold whitespace-nowrap ${palette.textMuted}`}>
                AI Extraction Model:
              </span>
              <select
                aria-label="AI Extraction Model"
                value={selectedModel}
                onChange={(e) =>
                  setSelectedModel(e.target.value as ExtractionModelOption)
                }
                className={`w-full sm:w-auto max-w-full px-2.5 py-1.5 text-xs font-semibold border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} cursor-pointer`}
              >
                <option value="gemini-3.8-flash">gemini-3.8-flash (Primary)</option>
                <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Fallback Lite)</option>
                <option value="gemini-4-hydrogen">gemini-4-hydrogen (Fallback Hydrogen)</option>
              </select>
            </label>

            <button
              type="button"
              data-testid="admin-logout-btn"
              onClick={() => {
                logoutAdmin();
                setIsAuthenticated(false);
                onLockAndExit?.();
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-300 bg-rose-50/70 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 transition-colors cursor-pointer shadow-2xs whitespace-nowrap shrink-0"
              title="Lock session and exit restricted panel"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Lock / Exit Admin</span>
            </button>
          </div>
        </div>

        {/* Module Selector Tabs */}
        <div
          className="flex flex-wrap items-center gap-1.5 border-b pb-3 border-gray-300/60"
          role="tablist"
          aria-label="IELTS Module Selector"
        >
          {MODULE_META.map((mod) => {
            const Icon = mod.icon;
            const isSelected = activeModule === mod.id;
            const count = tests.filter((t) => t.module === mod.id).length;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleModuleChange(mod.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold border cursor-pointer whitespace-nowrap transition-colors ${
                  isSelected
                    ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                    : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{mod.label}</span>
                <span className="opacity-75 font-timer">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Uploader & Extractor Card */}
        <section
          aria-label="Document Uploader and AI Extraction"
          className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-4`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wide">
              Upload {activeModuleLabel} Document Pack
            </h2>
            <button
              type="button"
              onClick={handleCreateManualStarter}
              className={`px-3 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              Create Manual Draft
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Primary PDF / DOCX / TXT Upload */}
            <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
              <label className="block text-xs font-bold">
                1. Upload Test Document (PDF, DOCX, or TXT)
              </label>

              <label
                className={`flex flex-col items-center justify-center border border-dashed ${palette.border} ${palette.surfaceBg} p-4 text-center cursor-pointer ${palette.optionHover}`}
              >
                <Upload className="w-5 h-5 mb-1.5 opacity-80" aria-hidden="true" />
                <span className="text-xs font-semibold">
                  Choose PDF / DOCX / TXT file
                </span>
                <span className={`text-[11px] ${palette.textMuted} mt-0.5`}>
                  PDFs are transmitted directly as base64 inlineData
                </span>
                <input
                  type="file"
                  accept=".pdf,.docx,.txt,application/pdf,text/plain,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleDocUpload}
                  className="sr-only"
                />
              </label>

              {uploadedDoc && (
                <div className={`flex items-center justify-between gap-2 border ${palette.border} ${palette.surfaceBg} px-3 py-2 text-xs`}>
                  <span className="flex items-center gap-1.5 truncate font-medium">
                    <FileText className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="truncate">{uploadedDoc.fileName}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setUploadedDoc(null)}
                    className="text-red-600 font-semibold cursor-pointer shrink-0"
                  >
                    Remove
                  </button>
                </div>
              )}

              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>
                  Optional Source Label (e.g., Cambridge 19 Test 2)
                </span>
                <input
                  type="text"
                  value={sourceLabel}
                  onChange={(e) => setSourceLabel(e.target.value)}
                  placeholder="e.g., Practice Pack 02"
                  className={`mt-1 w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </label>
            </div>

            {/* Direct Raw Text Paste */}
            <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-2`}>
              <label htmlFor="raw-paste-input" className="block text-xs font-bold">
                2. Or Paste Raw Passage / Questions / Answer Key Text
              </label>
              <textarea
                id="raw-paste-input"
                rows={7}
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder={`Paste raw ${activeModule} text, questions, and answer key here...`}
                className={`w-full p-2.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
            </div>
          </div>

          {/* Listening Audio Uploader / URL */}
          {activeModule === 'listening' && (
            <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
              <div className="text-xs font-bold">
                Listening Audio Track (MP3 / WAV Upload or URL)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 items-center">
                <label className={`flex items-center justify-center gap-2 px-3 py-2 border border-dashed ${palette.border} ${palette.surfaceBg} text-xs font-semibold cursor-pointer ${palette.optionHover}`}>
                  <Headphones className="w-4 h-4" aria-hidden="true" />
                  <span>{audioFileName ? `Audio: ${audioFileName}` : 'Upload MP3 / WAV Audio'}</span>
                  <input
                    type="file"
                    accept="audio/mpeg,audio/wav,audio/mp3,audio/*"
                    onChange={handleAudioUpload}
                    className="sr-only"
                  />
                </label>

                <input
                  type="url"
                  aria-label="Listening Audio URL"
                  value={audioUrl}
                  onChange={(e) => setAudioUrl(e.target.value)}
                  placeholder="Or paste direct audio URL (https://.../section1.mp3)"
                  className={`w-full px-2.5 py-2 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </div>
              {sanitizeAudioUrl(audioUrl) && (
                <audio controls src={sanitizeAudioUrl(audioUrl)} className="w-full h-9" />
              )}
            </div>
          )}

          {/* Writing & Speaking Supplementary Model Answers / Rubrics */}
          {(activeModule === 'writing' || activeModule === 'speaking') && (
            <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold">
                  Model Sample Answers &amp; Band Descriptors / Rubrics
                </span>
                <label className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}>
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Load Sample/Rubric (.docx / .txt)</span>
                  <input
                    type="file"
                    accept=".docx,.txt"
                    onChange={handleSupplementaryUpload}
                    className="sr-only"
                  />
                </label>
              </div>

              {activeModule === 'writing' && (
                <input
                  type="text"
                  aria-label="Task 1 Chart or Diagram Image URL"
                  value={visualUrl}
                  onChange={(e) => setVisualUrl(e.target.value)}
                  placeholder="Optional Task 1 Chart / Diagram Image URL"
                  className={`w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              )}

              <textarea
                rows={4}
                aria-label="Model Sample Answers and Rubrics"
                value={supplementaryNotes}
                onChange={(e) => setSupplementaryNotes(e.target.value)}
                placeholder="Paste Band 8/9 sample responses, examiner notes, or marking criteria here..."
                className={`w-full p-2.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
            </div>
          )}

          {/* Status & Error Banners */}
          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 border border-red-500 bg-red-500/10 p-3 text-xs text-red-700"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          {statusMsg && !errorMsg && (
            <div className="flex items-start gap-2 border border-emerald-600/40 bg-emerald-600/10 p-3 text-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{statusMsg}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              disabled={isExtracting}
              onClick={handleExtract}
              className={`inline-flex items-center gap-2 px-5 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} disabled:opacity-50 cursor-pointer`}
            >
              {isExtracting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Extracting with {selectedModel}...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Extract with Gemini AI ({selectedModel})</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Preview & Edit Extracted JSON/Questions Form */}
        {editingDraft && (
          <AdminPreviewEditor
            draft={editingDraft}
            onChange={setEditingDraft}
            onSaveDraft={(saved) => {
              onSaveTest(saved);
              setEditingDraft(null);
              setStatusMsg(`Saved "${saved.title}" as draft.`);
            }}
            onPublish={(published) => {
              onSaveTest(published);
              setEditingDraft(null);
              setStatusMsg(`Published "${published.title}" to Mock Tests!`);
            }}
            onClose={() => setEditingDraft(null)}
            palette={palette}
          />
        )}

        {/* Saved & Published Mock Tests Library */}
        <section
          aria-label={`${activeModuleLabel} Mock Test Packs`}
          className={`border ${palette.border} ${palette.surfaceBg}`}
        >
          <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between`}>
            <h2 className="text-sm font-bold">
              {activeModuleLabel} Test Packs ({moduleTests.length})
            </h2>
          </div>

          {moduleTests.length === 0 ? (
            <div className={`p-6 text-xs ${palette.textMuted}`}>
              No {activeModule} test packs yet. Upload a document above or create a manual draft.
            </div>
          ) : (
            <div className="divide-y divide-gray-300/60">
              {moduleTests.map((pack) => (
                <div
                  key={pack.id}
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{pack.title}</span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 border ${
                          pack.status === 'published'
                            ? 'border-emerald-600/50 text-emerald-700 bg-emerald-500/10'
                            : 'border-amber-500/50 text-amber-700 bg-amber-500/10'
                        }`}
                      >
                        {pack.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </div>
                    <div className={`text-xs ${palette.textMuted} mt-0.5`}>
                      {pack.sourceLabel || 'Custom Pack'} · {pack.totalQuestions} items · {pack.durationMinutes} mins
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingDraft(pack)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onLaunchInStudentPortal(pack.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
                    >
                      <Play className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open in Student Portal</span>
                    </button>

                    {!(pack.module === 'reading' && moduleTests.length <= 1) && (
                      <button
                        type="button"
                        aria-label={`Delete ${pack.title}`}
                        onClick={() => onDeleteTest(pack.id)}
                        className="p-1.5 border border-red-400 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Site Branding & Banner Assets (Optional Swap / Override) */}
        {onUpdateBrandAssets && (
          <section
            aria-label="Site Branding and Banner Assets"
            className={`border ${palette.border} ${palette.surfaceBg}`}
          >
            <div
              className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex flex-wrap items-center justify-between gap-2`}
            >
              <div>
                <h2 className="text-sm font-bold">
                  Site Branding &amp; Banner Assets
                </h2>
                <p className={`text-xs ${palette.textMuted}`}>
                  Swap the ET IELTS brand logo or full-width Study Abroad Landing Page banner anytime.
                </p>
              </div>
              {onResetBrandAssets && (
                <button
                  type="button"
                  onClick={() => {
                    onResetBrandAssets();
                    setStatusMsg('Restored default ET IELTS Logo and Study Abroad Banner.');
                  }}
                  className={`px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                >
                  Reset to Default Assets
                </button>
              )}
            </div>

            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Brand Logo Asset */}
              <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">ET IELTS Brand Logo (Header, Footer &amp; Tab Icon)</span>
                  <label className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer shrink-0`}>
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Swap Logo</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/svg+xml,image/webp"
                      onChange={(e) => handleBrandImageUpload('logoUrl', e)}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="bg-white border border-slate-200 rounded p-3 flex items-center justify-center min-h-[76px]">
                  <img
                    src={sanitizeImageUrl(brandAssets.logoUrl, DEFAULT_BRAND_ASSETS.logoUrl)}
                    alt="Current ET IELTS Logo Preview"
                    className="h-12 w-auto object-contain"
                  />
                </div>

                <input
                  type="text"
                  aria-label="ET IELTS Logo URL"
                  value={brandAssets.logoUrl}
                  onChange={(e) =>
                    onUpdateBrandAssets({
                      ...brandAssets,
                      logoUrl: e.target.value,
                    })
                  }
                  placeholder="/assets/aistudio/ET_IELTS_Global_Learning_Logo_e626107c.png"
                  className={`w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </div>

              {/* Study Abroad Banner Asset */}
              <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">Study Abroad Full-Width Landing Banner</span>
                  <label className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer shrink-0`}>
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Swap Banner</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={(e) => handleBrandImageUpload('studyAbroadBannerUrl', e)}
                      className="sr-only"
                    />
                  </label>
                </div>

                <div className="bg-white border border-slate-200 rounded p-2 flex items-center justify-center min-h-[76px]">
                  <img
                    src={sanitizeImageUrl(
                      brandAssets.studyAbroadBannerUrl,
                      DEFAULT_BRAND_ASSETS.studyAbroadBannerUrl
                    )}
                    alt="Current Study Abroad Banner Preview"
                    className="h-16 w-auto object-contain"
                  />
                </div>

                <input
                  type="text"
                  aria-label="Study Abroad Banner URL"
                  value={brandAssets.studyAbroadBannerUrl}
                  onChange={(e) =>
                    onUpdateBrandAssets({
                      ...brandAssets,
                      studyAbroadBannerUrl: e.target.value,
                    })
                  }
                  placeholder="/assets/aistudio/Study_Abroad__Dream_Bigger__Go_Global__2__15785aea.png"
                  className={`w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </div>

              {/* WhatsApp Support Configuration */}
              <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3 md:col-span-2`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold">{t('whatsAppConfigTitle')}</span>
                  <span className="text-[11px] font-semibold text-teal-700 dark:text-teal-400">
                    Live Setting
                  </span>
                </div>
                <p className={`text-xs ${palette.textMuted}`}>
                  {t('whatsAppConfigDesc')}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    aria-label="WhatsApp Support Number"
                    value={brandAssets.whatsAppNumber || ''}
                    onChange={(e) =>
                      onUpdateBrandAssets({
                        ...brandAssets,
                        whatsAppNumber: e.target.value,
                      })
                    }
                    placeholder={t('whatsAppNumberPlaceholder')}
                    className={`flex-1 px-2.5 py-1.5 text-xs font-mono border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                  {brandAssets.whatsAppNumber && (
                    <a
                      href={`https://wa.me/${brandAssets.whatsAppNumber.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-xs font-semibold rounded border border-emerald-600 bg-emerald-600 text-white hover:bg-emerald-700 transition-colors cursor-pointer shrink-0"
                    >
                      Test Link
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
