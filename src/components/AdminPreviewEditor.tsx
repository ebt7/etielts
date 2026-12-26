import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Code2, FileEdit, Plus, Trash2 } from 'lucide-react';
import type {
  AnyIELTSTest,
  ListeningTest,
  QuestionGroup,
  ReadingTest,
  SpeakingTest,
  WritingTest,
} from '../types/ielts';
import {
  countTestQuestions,
  normalizeExtractedTest,
  validateTestPack,
} from '../utils/testNormalizer';
import type { ThemePalette } from '../utils/themeTokens';

interface AdminPreviewEditorProps {
  draft: AnyIELTSTest;
  onChange: (updated: AnyIELTSTest) => void;
  onSaveDraft: (test: AnyIELTSTest) => void;
  onPublish: (test: AnyIELTSTest) => void;
  onClose: () => void;
  palette: ThemePalette;
}

export function AdminPreviewEditor({
  draft,
  onChange,
  onSaveDraft,
  onPublish,
  onClose,
  palette,
}: AdminPreviewEditorProps) {
  const [editorMode, setEditorMode] = useState<'form' | 'json'>('form');
  const [rawJsonText, setRawJsonText] = useState(() =>
    JSON.stringify(draft, null, 2)
  );
  const [jsonError, setJsonError] = useState<string | null>(null);

  useEffect(() => {
    setRawJsonText(JSON.stringify(draft, null, 2));
    setJsonError(null);
  }, [draft]);

  const validationErrors = validateTestPack(draft);

  const handleApplyRawJson = () => {
    try {
      const parsed = JSON.parse(rawJsonText) as Record<string, unknown>;
      const normalized = normalizeExtractedTest(parsed, draft.module, {
        status: draft.status,
      });
      normalized.id = draft.id;
      setJsonError(null);
      onChange(normalized);
      setEditorMode('form');
    } catch (err) {
      setJsonError(
        err instanceof Error ? err.message : 'Invalid JSON syntax.'
      );
    }
  };

  const renderQuestionGroupsEditor = (
    groups: QuestionGroup[],
    onUpdateGroups: (nextGroups: QuestionGroup[]) => void
  ) => {
    return (
      <div className="space-y-4">
        {groups.map((group, gIdx) => (
          <div
            key={group.id}
            className={`border ${palette.border} ${palette.surfaceBg} p-4 space-y-3`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>
                  Group Title
                </span>
                <input
                  type="text"
                  value={group.title}
                  onChange={(e) => {
                    const next = [...groups];
                    next[gIdx] = { ...group, title: e.target.value };
                    onUpdateGroups(next);
                  }}
                  className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </label>

              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>
                  Question Type
                </span>
                <select
                  value={group.type}
                  onChange={(e) => {
                    const next = [...groups];
                    next[gIdx] = {
                      ...group,
                      type: e.target.value as QuestionGroup['type'],
                    };
                    onUpdateGroups(next);
                  }}
                  className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                >
                  <option value="true_false_not_given">True / False / Not Given</option>
                  <option value="yes_no_not_given">Yes / No / Not Given</option>
                  <option value="multiple_choice_single">Multiple Choice (Single)</option>
                  <option value="multiple_choice_multi">Multiple Choice (Multi-Select)</option>
                  <option value="matching_headings">Matching Headings</option>
                  <option value="matching_information">Matching Information</option>
                  <option value="matching_features">Matching Features / People</option>
                  <option value="matching_sentence_endings">Matching Sentence Endings</option>
                  <option value="sentence_completion">Sentence Completion</option>
                  <option value="summary_completion">Summary Completion</option>
                  <option value="note_completion">Note Completion</option>
                  <option value="flow_chart_completion">Flow-Chart Completion</option>
                  <option value="short_answer">Short Answer</option>
                </select>
              </label>

              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>
                  Instructions
                </span>
                <input
                  type="text"
                  value={group.instructions}
                  onChange={(e) => {
                    const next = [...groups];
                    next[gIdx] = { ...group, instructions: e.target.value };
                    onUpdateGroups(next);
                  }}
                  className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </label>
            </div>

            {group.structuredTemplate && (
              <div className={`border ${palette.border} ${palette.headerBg} p-3 space-y-2`}>
                <div className="text-xs font-bold">
                  Completion Template (use {'{{q:N}}'} for blank positions)
                </div>
                {group.structuredTemplate.blocks.map((block, bIdx) => (
                  <textarea
                    key={bIdx}
                    rows={3}
                    value={block.lines.join('\n')}
                    onChange={(e) => {
                      const next = [...groups];
                      const nextBlocks = [...group.structuredTemplate!.blocks];
                      nextBlocks[bIdx] = {
                        ...block,
                        lines: e.target.value.split('\n'),
                      };
                      next[gIdx] = {
                        ...group,
                        structuredTemplate: {
                          ...group.structuredTemplate!,
                          blocks: nextBlocks,
                        },
                      };
                      onUpdateGroups(next);
                    }}
                    className={`w-full px-2.5 py-1.5 text-xs font-mono border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                ))}
              </div>
            )}

            <div className="space-y-2.5">
              {group.questions.map((q, qIdx) => (
                <div
                  key={`${group.id}-q-${qIdx}`}
                  className={`border ${palette.border} p-3 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-start`}
                >
                  <div className="md:col-span-1">
                    <label className="block text-[11px] font-bold">
                      Q#
                      <input
                        type="number"
                        value={q.number}
                        onChange={(e) => {
                          const next = [...groups];
                          const qs = [...group.questions];
                          qs[qIdx] = { ...q, number: Number(e.target.value) || 1 };
                          next[gIdx] = { ...group, questions: qs };
                          onUpdateGroups(next);
                        }}
                        className={`mt-1 w-full px-2 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                      />
                    </label>
                  </div>

                  <div className="md:col-span-5">
                    <label className="block text-[11px] font-semibold">
                      Prompt
                      <input
                        type="text"
                        value={q.prompt}
                        onChange={(e) => {
                          const next = [...groups];
                          const qs = [...group.questions];
                          qs[qIdx] = { ...q, prompt: e.target.value };
                          next[gIdx] = { ...group, questions: qs };
                          onUpdateGroups(next);
                        }}
                        className={`mt-1 w-full px-2 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                      />
                    </label>
                  </div>

                  <div className="md:col-span-3">
                    <label className="block text-[11px] font-semibold">
                      Answer Key (comma-separated)
                      <input
                        type="text"
                        value={q.acceptedAnswers.join(', ')}
                        aria-label={`Question ${q.number} answer key`}
                        onChange={(e) => {
                          const next = [...groups];
                          const qs = [...group.questions];
                          qs[qIdx] = {
                            ...q,
                            acceptedAnswers: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          next[gIdx] = { ...group, questions: qs };
                          onUpdateGroups(next);
                        }}
                        className={`mt-1 w-full px-2 py-1 text-xs font-semibold border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                      />
                    </label>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-[11px] font-semibold">
                      Para Ref
                      <input
                        type="text"
                        value={q.evidenceParagraph ?? ''}
                        onChange={(e) => {
                          const next = [...groups];
                          const qs = [...group.questions];
                          qs[qIdx] = { ...q, evidenceParagraph: e.target.value };
                          next[gIdx] = { ...group, questions: qs };
                          onUpdateGroups(next);
                        }}
                        className={`mt-1 w-full px-2 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                      />
                    </label>
                  </div>

                  <div className="md:col-span-1 flex justify-end pt-4">
                    <button
                      type="button"
                      aria-label={`Remove Question ${q.number}`}
                      onClick={() => {
                        const nextQs = group.questions.filter((_, i) => i !== qIdx);
                        const nums = nextQs.map((item) => item.number);
                        const start = nums.length > 0 ? Math.min(...nums) : group.questionRange.start;
                        const end = nums.length > 0 ? Math.max(...nums) : group.questionRange.end;
                        const nextTitle = /^Questions \d+[–-]\d+$/.test(group.title.trim())
                          ? `Questions ${start}–${end}`
                          : group.title;
                        const next = [...groups];
                        next[gIdx] = {
                          ...group,
                          title: nextTitle,
                          questionRange: { start, end },
                          questions: nextQs,
                        };
                        onUpdateGroups(next);
                      }}
                      className="p-1.5 border border-red-400 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={() => {
                  const maxNum = group.questions.reduce(
                    (m, item) => Math.max(m, item.number),
                    0
                  );
                  const nextQs = [
                    ...group.questions,
                    {
                      number: maxNum + 1,
                      prompt: 'New question prompt',
                      acceptedAnswers: ['TRUE'],
                    },
                  ];
                  const nums = nextQs.map((item) => item.number);
                  const start = Math.min(...nums);
                  const end = Math.max(...nums);
                  const nextTitle = /^Questions \d+[–-]\d+$/.test(group.title.trim())
                    ? `Questions ${start}–${end}`
                    : group.title;
                  const next = [...groups];
                  next[gIdx] = {
                    ...group,
                    title: nextTitle,
                    questionRange: { start, end },
                    questions: nextQs,
                  };
                  onUpdateGroups(next);
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Question</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderModuleSpecificEditor = () => {
    if (draft.module === 'reading') {
      const reading = draft as ReadingTest;
      return (
        <div className="space-y-6">
          {reading.passages.map((passage, pIdx) => (
            <div key={passage.id} className={`border ${palette.border} ${palette.headerBg} p-4 space-y-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold">
                  Part {passage.partNumber}: {passage.title}
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block text-xs">
                  <span className={`font-semibold ${palette.textMuted}`}>Passage Title</span>
                  <input
                    type="text"
                    value={passage.title}
                    onChange={(e) => {
                      const nextPassages = [...reading.passages];
                      nextPassages[pIdx] = { ...passage, title: e.target.value };
                      onChange({ ...reading, passages: nextPassages });
                    }}
                    className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                </label>

                <label className="block text-xs">
                  <span className={`font-semibold ${palette.textMuted}`}>Rubric</span>
                  <input
                    type="text"
                    value={passage.rubric}
                    onChange={(e) => {
                      const nextPassages = [...reading.passages];
                      nextPassages[pIdx] = { ...passage, rubric: e.target.value };
                      onChange({ ...reading, passages: nextPassages });
                    }}
                    className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                </label>
              </div>

              {/* Paragraphs */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider">
                  Passage Paragraphs ({passage.paragraphs.length})
                </div>
                {passage.paragraphs.map((para, paraIdx) => (
                  <div key={para.id} className="flex items-start gap-2">
                    <input
                      type="text"
                      value={para.label ?? ''}
                      aria-label={`Paragraph ${paraIdx + 1} label`}
                      onChange={(e) => {
                        const nextPassages = [...reading.passages];
                        const nextParas = [...passage.paragraphs];
                        nextParas[paraIdx] = { ...para, label: e.target.value };
                        nextPassages[pIdx] = { ...passage, paragraphs: nextParas };
                        onChange({ ...reading, passages: nextPassages });
                      }}
                      className={`w-12 px-2 py-1.5 text-xs font-bold text-center border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                    />
                    <textarea
                      rows={3}
                      value={para.text}
                      onChange={(e) => {
                        const nextPassages = [...reading.passages];
                        const nextParas = [...passage.paragraphs];
                        nextParas[paraIdx] = { ...para, text: e.target.value };
                        nextPassages[pIdx] = { ...passage, paragraphs: nextParas };
                        onChange({ ...reading, passages: nextPassages });
                      }}
                      className={`flex-1 min-w-0 px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                    />
                  </div>
                ))}
              </div>

              {/* Question Groups */}
              <div className="space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider">
                  Question Groups
                </div>
                {renderQuestionGroupsEditor(passage.questionGroups, (nextGroups) => {
                  const nextPassages = [...reading.passages];
                  nextPassages[pIdx] = { ...passage, questionGroups: nextGroups };
                  const nextTest = { ...reading, passages: nextPassages };
                  nextTest.totalQuestions = countTestQuestions(nextTest);
                  onChange(nextTest);
                })}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (draft.module === 'listening') {
      const listening = draft as ListeningTest;
      return (
        <div className="space-y-5">
          <label className="block text-xs">
            <span className={`font-semibold ${palette.textMuted}`}>Master Audio URL</span>
            <input
              type="text"
              value={listening.audioUrl ?? ''}
              onChange={(e) => onChange({ ...listening, audioUrl: e.target.value })}
              placeholder="https://... or uploaded MP3/WAV"
              className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            />
          </label>

          {listening.sections.map((sec, sIdx) => (
            <div key={sec.id} className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <label className="block text-xs">
                  <span className={`font-semibold ${palette.textMuted}`}>
                    Section {sec.partNumber} Title
                  </span>
                  <input
                    type="text"
                    value={sec.title}
                    onChange={(e) => {
                      const next = [...listening.sections];
                      next[sIdx] = { ...sec, title: e.target.value };
                      onChange({ ...listening, sections: next });
                    }}
                    className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                </label>

                <label className="block text-xs">
                  <span className={`font-semibold ${palette.textMuted}`}>Context Description</span>
                  <input
                    type="text"
                    value={sec.contextDescription}
                    onChange={(e) => {
                      const next = [...listening.sections];
                      next[sIdx] = { ...sec, contextDescription: e.target.value };
                      onChange({ ...listening, sections: next });
                    }}
                    className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                </label>
              </div>

              {renderQuestionGroupsEditor(sec.questionGroups, (nextGroups) => {
                const next = [...listening.sections];
                next[sIdx] = { ...sec, questionGroups: nextGroups };
                const updated = { ...listening, sections: next };
                updated.totalQuestions = countTestQuestions(updated);
                onChange(updated);
              })}
            </div>
          ))}
        </div>
      );
    }

    if (draft.module === 'writing') {
      const writing = draft as WritingTest;
      return (
        <div className="space-y-4">
          {writing.tasks.map((task, tIdx) => (
            <div key={task.id} className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-bold">Writing Task {task.taskNumber}</h4>
                <div className="flex items-center gap-3 text-xs">
                  <label className="flex items-center gap-1">
                    <span className={palette.textMuted}>Mins:</span>
                    <input
                      type="number"
                      value={task.recommendedMinutes}
                      onChange={(e) => {
                        const next = [...writing.tasks];
                        next[tIdx] = {
                          ...task,
                          recommendedMinutes: Math.max(5, Number(e.target.value) || 20),
                        };
                        onChange({ ...writing, tasks: next });
                      }}
                      className={`w-14 px-1.5 py-0.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                    />
                  </label>
                  <label className="flex items-center gap-1">
                    <span className={palette.textMuted}>Min words:</span>
                    <input
                      type="number"
                      value={task.minimumWords}
                      onChange={(e) => {
                        const next = [...writing.tasks];
                        next[tIdx] = {
                          ...task,
                          minimumWords: Math.max(50, Number(e.target.value) || 150),
                        };
                        onChange({ ...writing, tasks: next });
                      }}
                      className={`w-16 px-1.5 py-0.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                    />
                  </label>
                </div>
              </div>

              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>Task Prompt</span>
                <textarea
                  rows={4}
                  value={task.prompt}
                  onChange={(e) => {
                    const next = [...writing.tasks];
                    next[tIdx] = { ...task, prompt: e.target.value };
                    onChange({ ...writing, tasks: next });
                  }}
                  className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </label>

              {/* Task 1 Visual Chart / Graph / Diagram Attachment */}
              <div className={`border ${palette.border} ${palette.surfaceBg} p-3 space-y-2.5`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className={`text-xs font-semibold ${palette.textMuted}`}>
                    Chart / Graph / Diagram Image (Optional — typically Task 1)
                  </span>
                  <div className="flex items-center gap-2">
                    <label
                      className={`px-2.5 py-1 text-xs font-semibold border ${palette.border} ${palette.headerBg} ${palette.optionHover} cursor-pointer`}
                    >
                      <span>Upload Image</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/svg+xml"
                        className="sr-only"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const reader = new FileReader();
                          reader.onload = () => {
                            if (typeof reader.result === 'string') {
                              const next = [...writing.tasks];
                              next[tIdx] = {
                                ...task,
                                visualStimulusUrl: reader.result,
                              };
                              onChange({ ...writing, tasks: next });
                            }
                          };
                          reader.readAsDataURL(file);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    {task.visualStimulusUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...writing.tasks];
                          next[tIdx] = {
                            ...task,
                            visualStimulusUrl: '',
                          };
                          onChange({ ...writing, tasks: next });
                        }}
                        className="px-2 py-1 text-xs border border-red-400 text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  <label className="block text-xs">
                    <span className={palette.textMuted}>Image URL or Data URI</span>
                    <input
                      type="text"
                      value={task.visualStimulusUrl ?? ''}
                      onChange={(e) => {
                        const next = [...writing.tasks];
                        next[tIdx] = { ...task, visualStimulusUrl: e.target.value };
                        onChange({ ...writing, tasks: next });
                      }}
                      placeholder="/assets/... or https://..."
                      className={`mt-1 w-full px-2 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                    />
                  </label>
                  <label className="block text-xs">
                    <span className={palette.textMuted}>
                      Visual Caption / Exact Data Summary (used by AI Examiner)
                    </span>
                    <input
                      type="text"
                      value={task.visualStimulusCaption ?? ''}
                      onChange={(e) => {
                        const next = [...writing.tasks];
                        next[tIdx] = {
                          ...task,
                          visualStimulusCaption: e.target.value,
                        };
                        onChange({ ...writing, tasks: next });
                      }}
                      placeholder="Summarize key figures in the chart for accurate AI grading"
                      className={`mt-1 w-full px-2 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                    />
                  </label>
                </div>

                {task.visualStimulusUrl && (
                  <div className="pt-1">
                    <img
                      src={task.visualStimulusUrl}
                      alt={task.visualStimulusCaption || `Task ${task.taskNumber} visual preview`}
                      className="max-h-48 border border-gray-300 bg-white p-1"
                    />
                  </div>
                )}
              </div>

              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>Model Sample Answer</span>
                <textarea
                  rows={4}
                  value={task.sampleResponse ?? ''}
                  onChange={(e) => {
                    const next = [...writing.tasks];
                    next[tIdx] = { ...task, sampleResponse: e.target.value };
                    onChange({ ...writing, tasks: next });
                  }}
                  className={`mt-1 w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </label>

              <label className="block text-xs">
                <span className={`font-semibold ${palette.textMuted}`}>
                  Examiner Rubric / Band Descriptor Notes
                </span>
                <textarea
                  rows={2}
                  value={task.bandDescriptors ?? ''}
                  onChange={(e) => {
                    const next = [...writing.tasks];
                    next[tIdx] = { ...task, bandDescriptors: e.target.value };
                    onChange({ ...writing, tasks: next });
                  }}
                  className={`mt-1 w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </label>
            </div>
          ))}
        </div>
      );
    }

    const speaking = draft as SpeakingTest;
    return (
      <div className="space-y-4">
        <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold">Part 1: {speaking.part1.topic}</h4>
            <input
              type="text"
              value={speaking.part1.topic}
              onChange={(e) =>
                onChange({
                  ...speaking,
                  part1: { ...speaking.part1, topic: e.target.value },
                })
              }
              aria-label="Part 1 overall topic"
              placeholder="Part 1 topic label"
              className={`px-2.5 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            />
          </div>
          {speaking.part1.questions.map((q, idx) => (
            <div
              key={q.id}
              className={`border ${palette.border} ${palette.surfaceBg} p-3 space-y-2`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold">P1 Q{idx + 1}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={q.topic ?? ''}
                    placeholder="Subtopic (e.g. Home Town)"
                    onChange={(e) => {
                      const qs = [...speaking.part1.questions];
                      qs[idx] = { ...q, topic: e.target.value };
                      onChange({ ...speaking, part1: { ...speaking.part1, questions: qs } });
                    }}
                    className={`px-2 py-1 text-[11px] border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                  <select
                    value={q.sampleAnswerSource ?? 'ai_band9'}
                    onChange={(e) => {
                      const qs = [...speaking.part1.questions];
                      qs[idx] = {
                        ...q,
                        sampleAnswerSource: e.target.value as 'pdf_v3' | 'ai_band9',
                      };
                      onChange({ ...speaking, part1: { ...speaking.part1, questions: qs } });
                    }}
                    aria-label={`Part 1 Question ${idx + 1} sample answer source`}
                    className={`px-2 py-1 text-[11px] border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  >
                    <option value="pdf_v3">From IELTS Speaking V3 (1) (1).pdf</option>
                    <option value="ai_band9">AI-Generated Band 9 Model Answer</option>
                  </select>
                </div>
              </div>
              <input
                type="text"
                value={q.text}
                onChange={(e) => {
                  const qs = [...speaking.part1.questions];
                  qs[idx] = { ...q, text: e.target.value };
                  onChange({ ...speaking, part1: { ...speaking.part1, questions: qs } });
                }}
                className={`w-full px-2.5 py-1.5 text-xs font-medium border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
              <textarea
                rows={2}
                value={q.sampleAnswer ?? ''}
                placeholder="Band 9 sample answer..."
                onChange={(e) => {
                  const qs = [...speaking.part1.questions];
                  qs[idx] = { ...q, sampleAnswer: e.target.value };
                  onChange({ ...speaking, part1: { ...speaking.part1, questions: qs } });
                }}
                className={`w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
            </div>
          ))}
        </div>

        <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-2.5`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold">Part 2: Cue Card</h4>
            <select
              value={speaking.part2.sampleAnswerSource ?? 'ai_band9'}
              onChange={(e) =>
                onChange({
                  ...speaking,
                  part2: {
                    ...speaking.part2,
                    sampleAnswerSource: e.target.value as 'pdf_v3' | 'ai_band9',
                  },
                })
              }
              aria-label="Part 2 sample answer source"
              className={`px-2 py-1 text-[11px] border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            >
              <option value="pdf_v3">From IELTS Speaking V3 (1) (1).pdf</option>
              <option value="ai_band9">AI-Generated Band 9 Model Answer</option>
            </select>
          </div>
          <input
            type="text"
            value={speaking.part2.cueCardTitle}
            onChange={(e) =>
              onChange({
                ...speaking,
                part2: { ...speaking.part2, cueCardTitle: e.target.value },
              })
            }
            className={`w-full px-2.5 py-1.5 text-sm font-semibold border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
          <textarea
            rows={4}
            value={speaking.part2.prompts.join('\n')}
            onChange={(e) =>
              onChange({
                ...speaking,
                part2: {
                  ...speaking.part2,
                  prompts: e.target.value.split('\n'),
                },
              })
            }
            className={`w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
          <label className="block text-xs">
            <span className={`font-semibold ${palette.textMuted}`}>
              Part 2 Band 9 Sample Response
            </span>
            <textarea
              rows={5}
              value={speaking.part2.sampleResponse ?? ''}
              onChange={(e) =>
                onChange({
                  ...speaking,
                  part2: { ...speaking.part2, sampleResponse: e.target.value },
                })
              }
              className={`mt-1 w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            />
          </label>
        </div>

        <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-sm font-bold">Part 3: {speaking.part3.topic}</h4>
            <input
              type="text"
              value={speaking.part3.topic}
              onChange={(e) =>
                onChange({
                  ...speaking,
                  part3: { ...speaking.part3, topic: e.target.value },
                })
              }
              aria-label="Part 3 overall topic"
              placeholder="Part 3 topic label"
              className={`px-2.5 py-1 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
            />
          </div>
          {speaking.part3.questions.map((q, idx) => (
            <div
              key={q.id}
              className={`border ${palette.border} ${palette.surfaceBg} p-3 space-y-2`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold">P3 Q{idx + 1}</span>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={q.topic ?? ''}
                    placeholder="Main Topic / Related Topic"
                    onChange={(e) => {
                      const qs = [...speaking.part3.questions];
                      qs[idx] = { ...q, topic: e.target.value };
                      onChange({ ...speaking, part3: { ...speaking.part3, questions: qs } });
                    }}
                    className={`px-2 py-1 text-[11px] border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  />
                  <select
                    value={q.sampleAnswerSource ?? 'ai_band9'}
                    onChange={(e) => {
                      const qs = [...speaking.part3.questions];
                      qs[idx] = {
                        ...q,
                        sampleAnswerSource: e.target.value as 'pdf_v3' | 'ai_band9',
                      };
                      onChange({ ...speaking, part3: { ...speaking.part3, questions: qs } });
                    }}
                    aria-label={`Part 3 Question ${idx + 1} sample answer source`}
                    className={`px-2 py-1 text-[11px] border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  >
                    <option value="pdf_v3">From IELTS Speaking V3 (1) (1).pdf</option>
                    <option value="ai_band9">AI-Generated Band 9 Model Answer</option>
                  </select>
                </div>
              </div>
              <input
                type="text"
                value={q.text}
                onChange={(e) => {
                  const qs = [...speaking.part3.questions];
                  qs[idx] = { ...q, text: e.target.value };
                  onChange({ ...speaking, part3: { ...speaking.part3, questions: qs } });
                }}
                className={`w-full px-2.5 py-1.5 text-xs font-medium border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
              <textarea
                rows={2}
                value={q.sampleAnswer ?? ''}
                placeholder="Band 9 sample answer..."
                onChange={(e) => {
                  const qs = [...speaking.part3.questions];
                  qs[idx] = { ...q, sampleAnswer: e.target.value };
                  onChange({ ...speaking, part3: { ...speaking.part3, questions: qs } });
                }}
                className={`w-full px-2.5 py-1.5 text-xs border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      aria-label="Preview and Edit Extracted Test"
      className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-5`}
      data-testid="admin-preview-editor"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 border-gray-300/60">
        <div>
          <h3 className="text-base font-bold">
            Preview &amp; Edit Extracted JSON / Questions
          </h3>
          <p className={`text-xs ${palette.textMuted} mt-0.5`}>
            Review extracted content, fix any typos in prompts or answer keys, then publish to Mock Tests.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditorMode('form')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
              editorMode === 'form'
                ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                : `${palette.surfaceBg} ${palette.border}`
            }`}
          >
            <FileEdit className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Structured Form</span>
          </button>
          <button
            type="button"
            onClick={() => setEditorMode('json')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
              editorMode === 'json'
                ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                : `${palette.surfaceBg} ${palette.border}`
            }`}
          >
            <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Raw JSON</span>
          </button>
        </div>
      </div>

      {/* Top Metadata Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        <label className="block text-xs">
          <span className={`font-semibold ${palette.textMuted}`}>Test Pack Title</span>
          <input
            type="text"
            value={draft.title}
            onChange={(e) => onChange({ ...draft, title: e.target.value })}
            className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
        </label>
        <label className="block text-xs">
          <span className={`font-semibold ${palette.textMuted}`}>Source Label</span>
          <input
            type="text"
            value={draft.sourceLabel ?? ''}
            onChange={(e) => onChange({ ...draft, sourceLabel: e.target.value })}
            className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
        </label>
        <label className="block text-xs">
          <span className={`font-semibold ${palette.textMuted}`}>Duration (minutes)</span>
          <input
            type="number"
            value={draft.durationMinutes}
            onChange={(e) =>
              onChange({ ...draft, durationMinutes: Number(e.target.value) || 60 })
            }
            className={`mt-1 w-full px-2.5 py-1.5 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
        </label>
      </div>

      {editorMode === 'json' ? (
        <div className="space-y-3">
          <textarea
            rows={18}
            aria-label="Raw Extracted JSON Editor"
            value={rawJsonText}
            onChange={(e) => setRawJsonText(e.target.value)}
            className={`w-full p-3 text-xs font-mono border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
          {jsonError && (
            <div className="text-xs text-red-600 font-semibold">{jsonError}</div>
          )}
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleApplyRawJson}
              className={`px-3.5 py-1.5 text-xs font-semibold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              Apply JSON Changes
            </button>
          </div>
        </div>
      ) : (
        renderModuleSpecificEditor()
      )}

      {/* Validation & Publish Bar */}
      {validationErrors.length > 0 ? (
        <div className="border border-amber-500 bg-amber-500/10 p-3 text-xs space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-amber-600">
            <AlertCircle className="w-4 h-4" aria-hidden="true" />
            <span>Please resolve before publishing:</span>
          </div>
          <ul className="list-disc pl-5 space-y-0.5">
            {validationErrors.map((err, i) => (
              <li key={i}>{err}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="border border-emerald-600/40 bg-emerald-600/10 p-3 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>
            Schema validated ({countTestQuestions(draft)} question
            {countTestQuestions(draft) === 1 ? '' : 's'} / task
            {countTestQuestions(draft) === 1 ? '' : 's'} ready).
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-300/60">
        <button
          type="button"
          onClick={onClose}
          className={`px-4 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
        >
          Close Editor
        </button>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSaveDraft({ ...draft, status: 'draft' })}
            className={`px-4 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
          >
            Save as Draft
          </button>
          <button
            type="button"
            disabled={validationErrors.length > 0}
            onClick={() => onPublish({ ...draft, status: 'published' })}
            className={`px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed`}
          >
            Publish to Mock Tests
          </button>
        </div>
      </div>
    </section>
  );
}
