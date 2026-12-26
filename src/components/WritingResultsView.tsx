import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Info,
  RefreshCw,
  RotateCcw,
  Share2,
} from 'lucide-react';
import type {
  AssessmentConfidence,
  CriterionConfidence,
  ExaminerFinalComments,
  WritingAttempt,
  WritingCorrectionCategory,
  WritingTaskEvaluation,
  WritingTest,
} from '../types/ielts';
import { t, type SupportedLanguage } from '../utils/i18n';
import {
  ASSESSMENT_NOTICE,
  LOCAL_GRADING_DISPLAY_NAME,
} from '../utils/localGrader';
import type { ThemePalette } from '../utils/themeTokens';
import {
  buildWhatsAppUrl,
  buildWritingReviewMessage,
  EXPERT_WHATSAPP_NUMBER,
} from '../utils/whatsapp';
import {
  annotateTextWithCorrections,
  countWords,
  splitEssayParagraphs,
} from '../utils/writingEngine';
import { getWritingTaskModelAnswer } from '../utils/writingLibrary';
import { BandUpgradeLab } from './BandUpgradeLab';
import { ShareBandCardModal } from './ShareBandCardModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface WritingResultsViewProps {
  test: WritingTest;
  attempt: WritingAttempt;
  whatsAppNumber?: string;
  language?: SupportedLanguage;
  onReevaluate: () => void;
  onRetake: () => void;
  onBackToLibrary?: () => void;
  palette: ThemePalette;
}

const CATEGORY_LABELS: Record<WritingCorrectionCategory, string> = {
  grammar: 'Grammar',
  vocabulary: 'Vocabulary',
  cohesion: 'Cohesion',
  spelling: 'Spelling',
  style: 'Academic Style',
};

const CONFIDENCE_LABELS: Record<CriterionConfidence | AssessmentConfidence, string> = {
  high: 'High Confidence',
  moderate: 'Moderate Confidence',
  low: 'Low Confidence',
  insufficient: 'Insufficient Evidence',
  not_assessed: 'Not Assessed',
};

function formatBand(score: number): string {
  return score.toFixed(1);
}

function getGraderDisplayName(modelUsed?: string): string {
  if (!modelUsed || modelUsed.toLowerCase().startsWith('gemini')) {
    return LOCAL_GRADING_DISPLAY_NAME;
  }
  return modelUsed;
}

export function WritingResultsView({
  test,
  attempt,
  whatsAppNumber = EXPERT_WHATSAPP_NUMBER,
  language = 'en',
  onReevaluate,
  onRetake,
  onBackToLibrary,
  palette,
}: WritingResultsViewProps) {
  const [selectedTask, setSelectedTask] = useState<1 | 2>(1);
  const [activeCorrectionIdx, setActiveCorrectionIdx] = useState<number | null>(
    null
  );
  const [showModelSample, setShowModelSample] = useState(false);
  const [isBandCardOpen, setIsBandCardOpen] = useState(false);

  const report = attempt.gradingReport;
  const task1Def = test.tasks.find((t) => t.taskNumber === 1) ?? test.tasks[0];
  const task2Def = test.tasks.find((t) => t.taskNumber === 2) ?? test.tasks[1];
  const activeTaskDef = selectedTask === 1 ? task1Def : task2Def;
  const activeResponse = attempt.responses[selectedTask] ?? '';
  const activeWordCount = countWords(activeResponse);
  const activeModelAnswer = getWritingTaskModelAnswer(activeTaskDef);
  const activeModelWordCount = countWords(activeModelAnswer);

  const task1Words = countWords(attempt.responses[1] ?? '');
  const task2Words = countWords(attempt.responses[2] ?? '');
  const requestReviewUrl = buildWhatsAppUrl(
    buildWritingReviewMessage({
      testTitle: test.title,
      testNumber: test.testNumber,
      task1Words,
      task2Words,
      overallBand: report?.overallBand,
      task1Band: report?.task1.taskBand,
      task2Band: report?.task2.taskBand,
    }),
    whatsAppNumber
  );

  const renderFinalComments = (
    comments: ExaminerFinalComments | undefined,
    heading: string
  ) => {
    if (!comments) return null;
    const rows = [
      { label: 'Why this score', value: comments.whyThisScore },
      { label: 'What is preventing a higher score', value: comments.limitingFactors },
      { label: 'What to fix first', value: comments.fixFirst },
      { label: 'What to practice next', value: comments.practiceNext },
    ];
    return (
      <section
        aria-label={heading}
        className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-3`}
        data-testid="writing-final-comments"
      >
        <h3 className="text-sm font-bold uppercase tracking-wider">
          {heading}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {rows.map((item) => (
            <div
              key={item.label}
              className={`border ${palette.border} ${palette.headerBg} p-3.5 space-y-1`}
            >
              <div className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                {item.label}
              </div>
              <p className="text-sm leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };

  const renderTaskBreakdown = (evaluation: WritingTaskEvaluation) => {
    const criterionRows: Array<{
      key: keyof WritingTaskEvaluation['criteria'];
      label: string;
      score: number;
    }> = [
      {
        key: 'taskAchievementOrResponse',
        label:
          evaluation.taskNumber === 1 ? 'Task Achievement' : 'Task Response',
        score: evaluation.criteria.taskAchievementOrResponse,
      },
      {
        key: 'coherenceAndCohesion',
        label: 'Coherence & Cohesion',
        score: evaluation.criteria.coherenceAndCohesion,
      },
      {
        key: 'lexicalResource',
        label: 'Lexical Resource',
        score: evaluation.criteria.lexicalResource,
      },
      {
        key: 'grammaticalRangeAndAccuracy',
        label: 'Grammatical Range & Accuracy',
        score: evaluation.criteria.grammaticalRangeAndAccuracy,
      },
    ];

    const paragraphs = splitEssayParagraphs(activeResponse);
    const vocabItems = evaluation.vocabularyImprovements ?? [];
    const grammarItems = evaluation.grammarCorrections ?? [];
    const sentenceItems = evaluation.sentenceImprovements ?? [];
    const taskWarnings = evaluation.warnings ?? [];

    return (
      <div className="space-y-6">
        {/* Task Warnings (if any) */}
        {taskWarnings.length > 0 && (
          <section
            aria-label="Task Assessment Warnings"
            data-testid="writing-task-warnings"
            className="border border-amber-500/80 bg-amber-500/10 p-4 space-y-1.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Task {evaluation.taskNumber} Diagnostic Warnings</span>
            </div>
            <ul className="list-disc pl-5 text-xs space-y-1 leading-relaxed">
              {taskWarnings.map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
            </ul>
          </section>
        )}

        {/* 4 Official IELTS Band Descriptor Cards */}
        <section aria-label="Official IELTS Band Descriptor Scores" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold uppercase tracking-wider">
              Task {evaluation.taskNumber} — Official Band Descriptors
            </h2>
            <span className={`text-xs font-timer font-semibold ${palette.textMuted}`}>
              Task {evaluation.taskNumber} Band: {formatBand(evaluation.taskBand)} ·{' '}
              {evaluation.wordCount} words
              {typeof evaluation.sentenceCount === 'number'
                ? ` · ${evaluation.sentenceCount} sentences`
                : ''}
              {typeof evaluation.paragraphCount === 'number'
                ? ` · ${evaluation.paragraphCount} paragraphs`
                : ''}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {criterionRows.map((row) => {
              const widthPct = Math.max(0, Math.min(100, (row.score / 9) * 100));
              const conf = evaluation.criterionConfidence?.[row.key];
              const evidence = evaluation.criterionEvidence?.[row.key];
              return (
                <div
                  key={row.label}
                  className={`border ${palette.border} ${palette.surfaceBg} p-4 flex flex-col justify-between gap-2.5`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className={`text-xs font-semibold ${palette.textMuted}`}>
                        {row.label}
                      </div>
                      {conf && (
                        <span
                          className={`text-[10px] font-semibold px-1.5 py-0.5 border ${palette.border} ${palette.headerBg} whitespace-nowrap`}
                        >
                          {CONFIDENCE_LABELS[conf]}
                        </span>
                      )}
                    </div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-2xl font-bold font-timer">
                        {formatBand(row.score)}
                      </span>
                      <span className={`text-xs ${palette.textMuted}`}>/ 9.0</span>
                    </div>
                    <div className={`h-1.5 w-full border ${palette.border} overflow-hidden`}>
                      <div
                        className={`h-full ${palette.activeTabBg}`}
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                  {evidence && (
                    <p className={`text-[11px] leading-relaxed ${palette.textMuted}`}>
                      {evidence}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Examiner Commentary + Strengths / Priority Improvements */}
        <section className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-4`}>
          <div>
            <h3 className="text-sm font-bold">Examiner Commentary</h3>
            <p className={`text-sm mt-1.5 leading-relaxed ${palette.textPrimary}`}>
              {evaluation.examinerSummary || 'Evaluation completed.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-300/60">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Key Strengths
              </div>
              {evaluation.strengths.length > 0 ? (
                <ul className="list-disc pl-5 text-sm space-y-1">
                  {evaluation.strengths.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ul>
              ) : (
                <p className={`text-xs ${palette.textMuted}`}>
                  No strengths noted for this submission.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                Priority Areas to Improve
              </div>
              {evaluation.areasToImprove.length > 0 ? (
                <ul className="list-disc pl-5 text-sm space-y-1">
                  {evaluation.areasToImprove.map((a, idx) => (
                    <li key={idx}>{a}</li>
                  ))}
                </ul>
              ) : (
                <p className={`text-xs ${palette.textMuted}`}>
                  No major weaknesses flagged.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Band 7 vs Band 9 Upgrade Lab */}
        <BandUpgradeLab
          key={`writing-upgrade-lab-${selectedTask}`}
          context={selectedTask === 1 ? 'writing_task_1' : 'writing_task_2'}
          userText={activeResponse}
          taskLabel={`Task ${selectedTask}`}
          palette={palette}
        />

        {/* Vocabulary Improvement Table */}
        <section
          aria-label="Vocabulary Improvement Table"
          data-testid="writing-vocabulary-table"
          className={`border ${palette.border} ${palette.surfaceBg}`}
        >
          <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between gap-2`}>
            <h3 className="text-sm font-bold">
              Vocabulary Improvement Table ({vocabItems.length})
            </h3>
            <span className={`text-xs ${palette.textMuted}`}>
              Higher-precision academic lexical upgrades
            </span>
          </div>
          {vocabItems.length === 0 ? (
            <p className={`p-5 text-xs ${palette.textMuted}`}>
              No repetitive or basic lexical expressions were flagged for Task{' '}
              {evaluation.taskNumber}.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={`${palette.headerBg} border-b ${palette.border}`}>
                    <th className="px-4 py-2.5 font-bold w-1/4">Original expression</th>
                    <th className="px-4 py-2.5 font-bold w-1/4">Better alternative</th>
                    <th className="px-4 py-2.5 font-bold">Explanation</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${palette.border}`}>
                  {vocabItems.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5 align-top font-semibold text-red-700 dark:text-red-400">
                        {item.original}
                      </td>
                      <td className="px-4 py-2.5 align-top font-semibold text-emerald-700 dark:text-emerald-400">
                        {item.betterAlternative}
                      </td>
                      <td className={`px-4 py-2.5 align-top leading-relaxed ${palette.textMuted}`}>
                        {item.explanation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Grammar Correction Table */}
        <section
          aria-label="Grammar Correction Table"
          data-testid="writing-grammar-table"
          className={`border ${palette.border} ${palette.surfaceBg}`}
        >
          <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between gap-2`}>
            <h3 className="text-sm font-bold">
              Grammar Correction Table ({grammarItems.length})
            </h3>
            <span className={`text-xs ${palette.textMuted}`}>
              Detected grammatical &amp; mechanical fixes
            </span>
          </div>
          {grammarItems.length === 0 ? (
            <p className={`p-5 text-xs ${palette.textMuted}`}>
              No explicit grammatical errors were detected in Task {evaluation.taskNumber}.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className={`${palette.headerBg} border-b ${palette.border}`}>
                    <th className="px-4 py-2.5 font-bold w-1/3">Original sentence</th>
                    <th className="px-4 py-2.5 font-bold w-1/3">Corrected sentence</th>
                    <th className="px-4 py-2.5 font-bold">Explanation</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${palette.border}`}>
                  {grammarItems.map((item, idx) => (
                    <tr key={idx}>
                      <td className="px-4 py-2.5 align-top text-red-700 dark:text-red-400">
                        {item.originalSentence}
                      </td>
                      <td className="px-4 py-2.5 align-top font-semibold text-emerald-700 dark:text-emerald-400">
                        {item.correctedSentence}
                      </td>
                      <td className={`px-4 py-2.5 align-top leading-relaxed ${palette.textMuted}`}>
                        {item.explanation}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Sentence Improvement Section */}
        <section
          aria-label="Sentence Improvement Suggestions"
          data-testid="writing-sentence-improvements"
          className={`border ${palette.border} ${palette.surfaceBg}`}
        >
          <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between gap-2`}>
            <h3 className="text-sm font-bold">
              Sentence Improvement Suggestions ({sentenceItems.length})
            </h3>
            <span className={`text-xs ${palette.textMuted}`}>
              Targeted syntactic and cohesion upgrades
            </span>
          </div>
          {sentenceItems.length === 0 ? (
            <p className={`p-5 text-xs ${palette.textMuted}`}>
              Submit a fuller Task {evaluation.taskNumber} response to receive sentence-level upgrades.
            </p>
          ) : (
            <div className="p-5 space-y-3.5">
              {sentenceItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`border ${palette.border} p-4 space-y-2.5 text-xs`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className={`border ${palette.border} ${palette.headerBg} p-3 space-y-1`}>
                      <div className={`text-[11px] font-bold uppercase ${palette.textMuted}`}>
                        Original sentence
                      </div>
                      <p className="text-sm leading-relaxed">{item.originalSentence}</p>
                    </div>
                    <div className={`border ${palette.accentBorder} ${palette.optionSelectedBg} p-3 space-y-1`}>
                      <div className={`text-[11px] font-bold uppercase ${palette.accentText}`}>
                        Improved sentence
                      </div>
                      <p className="text-sm font-medium leading-relaxed">{item.improvedSentence}</p>
                    </div>
                  </div>
                  <p className={`leading-relaxed ${palette.textMuted}`}>
                    <strong>Reason:</strong> {item.reason}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Annotated Candidate Essay + Inline Grammar & Vocabulary Corrections */}
        <section
          aria-label="Inline Grammar and Vocabulary Corrections"
          className={`border ${palette.border} ${palette.surfaceBg}`}
        >
          <div
            className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex flex-wrap items-center justify-between gap-2`}
          >
            <h3 className="text-sm font-bold">
              Inline Grammar &amp; Vocabulary Corrections ({evaluation.inlineCorrections.length})
            </h3>
            <span className={`text-xs ${palette.textMuted}`}>
              Click any highlighted phrase in your essay to inspect the suggested revision
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-gray-300/60">
            {/* Annotated Candidate Response */}
            <div className="lg:col-span-7 p-5 space-y-3">
              <div className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>
                Your Submitted Task {evaluation.taskNumber} Response ({activeWordCount} words)
              </div>
              {paragraphs.length === 0 ? (
                <p className={`text-sm italic ${palette.textMuted}`}>
                  No text was submitted for Task {evaluation.taskNumber}.
                </p>
              ) : (
                <div className="space-y-3.5 text-sm leading-relaxed">
                  {paragraphs.map((para, pIdx) => {
                    const segments = annotateTextWithCorrections(
                      para,
                      evaluation.inlineCorrections
                    );
                    return (
                      <p key={pIdx}>
                        {segments.map((seg, sIdx) => {
                          if (seg.correctionIndex === undefined) {
                            return <span key={sIdx}>{seg.text}</span>;
                          }
                          const isSelected = activeCorrectionIdx === seg.correctionIndex;
                          return (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() =>
                                setActiveCorrectionIdx(
                                  isSelected ? null : seg.correctionIndex!
                                )
                              }
                              className={`inline px-1 mx-0.5 border-b-2 cursor-pointer text-left font-medium ${
                                isSelected
                                  ? 'bg-red-600 text-white border-red-800'
                                  : 'bg-amber-200 text-gray-950 border-red-600 hover:bg-amber-300'
                              }`}
                              title={`Correction #${seg.correctionIndex + 1}: Click to view suggestion`}
                            >
                              {seg.text}
                              <sup className="ml-0.5 text-[10px] font-bold">
                                [{seg.correctionIndex + 1}]
                              </sup>
                            </button>
                          );
                        })}
                      </p>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Correction Cards List */}
            <div className="lg:col-span-5 p-5 space-y-3 max-h-[520px] overflow-y-auto">
              <div className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>
                Specific Revision Suggestions
              </div>
              {evaluation.inlineCorrections.length === 0 ? (
                <p className={`text-sm ${palette.textMuted}`}>
                  No inline errors were flagged for this response.
                </p>
              ) : (
                <div className="space-y-3">
                  {evaluation.inlineCorrections.map((corr, idx) => {
                    const isSelected = activeCorrectionIdx === idx;
                    return (
                      <div
                        key={idx}
                        onClick={() =>
                          setActiveCorrectionIdx(isSelected ? null : idx)
                        }
                        className={`border p-3 space-y-1.5 text-xs cursor-pointer transition-colors ${
                          isSelected
                            ? `${palette.optionSelectedBorder} ${palette.optionSelectedBg}`
                            : `${palette.border} ${palette.surfaceBg}`
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold font-timer">#{idx + 1}</span>
                          <span
                            className={`px-1.5 py-0.5 text-[11px] font-semibold border ${palette.border} ${palette.headerBg}`}
                          >
                            {CATEGORY_LABELS[corr.category]}
                          </span>
                        </div>
                        <div className="space-y-1">
                          <div>
                            <span className="font-semibold text-red-600">Original: </span>
                            <span className="line-through opacity-85">{corr.original}</span>
                          </div>
                          <div>
                            <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                              Suggested:{' '}
                            </span>
                            <span className="font-semibold">{corr.suggestion}</span>
                          </div>
                        </div>
                        <p className={`${palette.textMuted} leading-relaxed pt-0.5`}>
                          {corr.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Band 8.0+ Sample Paragraph Improvements */}
        <section
          aria-label="Band 8.0+ Sample Paragraph Improvements"
          className={`border ${palette.border} ${palette.surfaceBg}`}
        >
          <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3`}>
            <h3 className="text-sm font-bold">
              Band 8.0+ Sample Paragraph Improvements ({evaluation.paragraphImprovements.length})
            </h3>
            <p className={`text-xs ${palette.textMuted} mt-0.5`}>
              Targeted academic rewrites demonstrating how each weak paragraph can reach Band 8.0+
            </p>
          </div>

          <div className="p-5 space-y-4">
            {evaluation.paragraphImprovements.length === 0 ? (
              <p className={`text-sm ${palette.textMuted}`}>
                No weak paragraphs required rewriting for this task.
              </p>
            ) : (
              evaluation.paragraphImprovements.map((item, idx) => (
                <div
                  key={idx}
                  className={`border ${palette.border} divide-y ${palette.border}`}
                >
                  <div
                    className={`${palette.headerBg} px-4 py-2 flex flex-wrap items-center justify-between gap-2 text-xs`}
                  >
                    <span className="font-bold">
                      Paragraph {item.paragraphIndex} Improvement
                    </span>
                    <span className={palette.textMuted}>{item.weaknessSummary}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-300/60">
                    <div className="p-4 space-y-1.5">
                      <div className={`text-[11px] font-bold uppercase tracking-wider ${palette.textMuted}`}>
                        Original Paragraph
                      </div>
                      <p className="text-sm leading-relaxed">
                        {item.originalParagraph || '(Not attempted)'}
                      </p>
                    </div>

                    <div className={`p-4 space-y-1.5 ${palette.optionSelectedBg}`}>
                      <div className={`text-[11px] font-bold uppercase tracking-wider ${palette.accentText}`}>
                        Band 8.0+ Model Rewrite
                      </div>
                      <p className="text-sm leading-relaxed font-medium">
                        {item.band8Rewrite}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Task-level Final Examiner Comments */}
        {renderFinalComments(
          evaluation.examinerFinalComments,
          `Task ${evaluation.taskNumber} — Examiner's Final Comments`
        )}
      </div>
    );
  };

  return (
    <main
      className={`flex-1 min-h-0 overflow-y-auto ${palette.appBg}`}
      data-testid="writing-results-view"
    >
      <div className="max-w-6xl mx-auto px-5 py-6 space-y-6">
        {/* Top Action & Summary Header */}
        <div
          className={`border ${palette.border} ${palette.headerBg} p-5 flex flex-wrap items-center justify-between gap-4`}
        >
          <div>
            <div className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
              IELTS Academic Writing — Automated Examiner Assessment Report
            </div>
            <h1 className="text-xl font-bold mt-0.5">{test.title}</h1>
            <p className={`text-xs ${palette.textMuted} mt-1`}>
              Candidate ID: <span className="font-timer font-semibold">{attempt.candidateId}</span>
              {' · '}Graded with{' '}
              <span className="font-semibold">
                {getGraderDisplayName(report?.modelUsed)}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {report && (
              <button
                type="button"
                data-testid="download-share-band-card-btn"
                onClick={() => setIsBandCardOpen(true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-md bg-[#0f766e] hover:bg-[#0d9488] text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Download / Share Band Card</span>
              </button>
            )}

            <a
              href={requestReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="writing-request-review-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-md bg-[#0f766e] hover:bg-[#0d9488] text-white transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{t('requestHumanReview', language)}</span>
            </a>

            <button
              type="button"
              data-testid="writing-reevaluate-btn"
              onClick={onReevaluate}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Re-evaluate</span>
            </button>

            <button
              type="button"
              onClick={onRetake}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retake Writing Test</span>
            </button>

            {onBackToLibrary && (
              <button
                type="button"
                data-testid="writing-results-back-btn"
                onClick={onBackToLibrary}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Back to Library</span>
              </button>
            )}
          </div>
        </div>

        {report && (
          <ShareBandCardModal
            isOpen={isBandCardOpen}
            onClose={() => setIsBandCardOpen(false)}
            data={{
              module: 'Writing',
              testName: test.title,
              bandScore: report.overallBand,
              scoreDetailLabel: 'Task Breakdown',
              scoreDetailValue: `T1: ${formatBand(report.task1.taskBand)} · T2: ${formatBand(report.task2.taskBand)}`,
              secondaryDetailLabel: 'Word Count',
              secondaryDetailValue: `${task1Words + task2Words} words`,
              dateIso: attempt.submittedAt,
              candidateId: attempt.candidateId,
            }}
          />
        )}

        {/* Full Weighted Band Score Summary */}
        {report && (
          <>
            <section
              aria-label="Overall Writing Band Score Summary"
              className="grid grid-cols-1 md:grid-cols-12 gap-4"
            >
              <div
                data-testid="writing-overall-band-card"
                className={`md:col-span-4 border-2 ${palette.accentBorder} ${palette.surfaceBg} p-5 flex flex-col justify-between gap-3`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                    Overall Writing Band
                  </div>
                  {report.performanceBadge && (
                    <span
                      data-testid="writing-performance-badge"
                      className={`px-2 py-0.5 text-[11px] font-bold border ${palette.accentBorder} ${palette.headerBg}`}
                    >
                      {report.performanceBadge}
                    </span>
                  )}
                </div>

                <div className="my-1 flex items-baseline gap-2">
                  <span
                    data-testid="writing-overall-band-value"
                    className="text-5xl font-bold font-timer"
                  >
                    {formatBand(report.overallBand)}
                  </span>
                  <span className={`text-sm font-semibold ${palette.textMuted}`}>/ 9.0</span>
                </div>

                <div className="space-y-1.5">
                  {report.assessmentConfidence && (
                    <div className={`text-xs font-semibold ${palette.textMuted}`}>
                      Confidence:{' '}
                      <span className={palette.textPrimary}>
                        {CONFIDENCE_LABELS[report.assessmentConfidence]}
                      </span>
                    </div>
                  )}
                  <div className={`text-xs ${palette.textMuted} border-t ${palette.border} pt-2.5`}>
                    Weighted formula: (Task 1 + 2 × Task 2) ÷ 3 = (
                    {formatBand(report.task1.taskBand)} + 2 ×{' '}
                    {formatBand(report.task2.taskBand)}) ÷ 3
                  </div>
                </div>
              </div>

              <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div
                  className={`border ${palette.border} ${palette.surfaceBg} p-4 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Task 1 Band (1/3 Weight)
                    </span>
                    <span className={`text-xs font-timer ${palette.textMuted}`}>
                      {report.task1.wordCount} words
                    </span>
                  </div>
                  <div className="text-3xl font-bold font-timer my-2">
                    {formatBand(report.task1.taskBand)}
                  </div>
                  <div className={`text-xs ${palette.textMuted}`}>
                    TA {formatBand(report.task1.criteria.taskAchievementOrResponse)} · CC{' '}
                    {formatBand(report.task1.criteria.coherenceAndCohesion)} · LR{' '}
                    {formatBand(report.task1.criteria.lexicalResource)} · GRA{' '}
                    {formatBand(report.task1.criteria.grammaticalRangeAndAccuracy)}
                  </div>
                </div>

                <div
                  className={`border ${palette.border} ${palette.surfaceBg} p-4 flex flex-col justify-between`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider">
                      Task 2 Band (2/3 Weight)
                    </span>
                    <span className={`text-xs font-timer ${palette.textMuted}`}>
                      {report.task2.wordCount} words
                    </span>
                  </div>
                  <div className="text-3xl font-bold font-timer my-2">
                    {formatBand(report.task2.taskBand)}
                  </div>
                  <div className={`text-xs ${palette.textMuted}`}>
                    TR {formatBand(report.task2.criteria.taskAchievementOrResponse)} · CC{' '}
                    {formatBand(report.task2.criteria.coherenceAndCohesion)} · LR{' '}
                    {formatBand(report.task2.criteria.lexicalResource)} · GRA{' '}
                    {formatBand(report.task2.criteria.grammaticalRangeAndAccuracy)}
                  </div>
                </div>

                {report.overallFeedback && (
                  <div
                    className={`sm:col-span-2 border ${palette.border} ${palette.headerBg} px-4 py-3 text-sm leading-relaxed`}
                  >
                    <strong className="mr-1.5">Overall Examiner Verdict:</strong>
                    {report.overallFeedback}
                  </div>
                )}
              </div>
            </section>

            {/* Overall Warnings (if any) */}
            {report.warnings && report.warnings.length > 0 && (
              <section
                aria-label="Overall Assessment Warnings"
                data-testid="writing-overall-warnings"
                className="border border-amber-500/80 bg-amber-500/10 p-4 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Assessment Reliability Warnings</span>
                </div>
                <ul className="list-disc pl-5 text-xs space-y-1 leading-relaxed">
                  {report.warnings.map((w, idx) => (
                    <li key={idx}>{w}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Mandatory Integrity Notice */}
            <section
              aria-label="Automated Assessment Integrity Notice"
              data-testid="writing-integrity-notice"
              className={`border ${palette.border} ${palette.headerBg} px-4 py-3 flex items-start gap-2.5 text-xs leading-relaxed ${palette.textMuted}`}
            >
              <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{report.notice || ASSESSMENT_NOTICE}</span>
            </section>
          </>
        )}

        {/* Task 1 / Task 2 Detailed Review Tabs */}
        <div
          className="flex items-center border-b border-gray-300/80 gap-2"
          role="tablist"
          aria-label="Writing Task Feedback Tabs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedTask === 1}
            onClick={() => {
              setSelectedTask(1);
              setActiveCorrectionIdx(null);
            }}
            className={`px-4 py-2.5 text-xs font-bold border border-b-0 cursor-pointer ${
              selectedTask === 1
                ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
            }`}
          >
            Part 1 — Task 1 Feedback
            {report ? ` (Band ${formatBand(report.task1.taskBand)})` : ''}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={selectedTask === 2}
            onClick={() => {
              setSelectedTask(2);
              setActiveCorrectionIdx(null);
            }}
            className={`px-4 py-2.5 text-xs font-bold border border-b-0 cursor-pointer ${
              selectedTask === 2
                ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
            }`}
          >
            Part 2 — Task 2 Feedback
            {report ? ` (Band ${formatBand(report.task2.taskBand)})` : ''}
          </button>
        </div>

        {/* Detailed Evaluation OR Submitted Fallback */}
        {report ? (
          renderTaskBreakdown(selectedTask === 1 ? report.task1 : report.task2)
        ) : (
          <div className="space-y-6">
            <section className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-3`}>
              <h3 className="text-sm font-bold">
                Your Submitted Task {selectedTask} Response ({activeWordCount} words)
              </h3>
              <div className="whitespace-pre-wrap text-sm leading-relaxed">
                {activeResponse.trim() || '(No response entered for this task.)'}
              </div>
            </section>
            <BandUpgradeLab
              key={`writing-upgrade-lab-fallback-${selectedTask}`}
              context={selectedTask === 1 ? 'writing_task_1' : 'writing_task_2'}
              userText={activeResponse}
              taskLabel={`Task ${selectedTask}`}
              palette={palette}
            />
          </div>
        )}

        {/* Overall Final Comments */}
        {report?.examinerFinalComments &&
          renderFinalComments(
            report.examinerFinalComments,
            "Overall Writing — Examiner's Final Comments"
          )}

        {/* Collapsible Model Answer Panel — Side-by-Side Comparison */}
        {activeModelAnswer && (
          <section
            className={`border ${palette.border} ${palette.surfaceBg}`}
            data-testid="writing-model-answer-panel"
          >
            <button
              type="button"
              data-testid="writing-model-answer-toggle"
              onClick={() => setShowModelSample((v) => !v)}
              aria-expanded={showModelSample}
              className={`w-full ${palette.headerBg} px-5 py-3 flex items-center justify-between text-sm font-bold cursor-pointer`}
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>
                  Model Answer — Task {selectedTask} (Side-by-Side Comparison)
                </span>
              </span>
              {showModelSample ? (
                <ChevronUp className="w-4 h-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            {showModelSample && (
              <div className="border-t border-gray-300/60">
                <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-gray-300/60">
                  {/* Left: Student's Submitted Essay */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-gray-300/60 pb-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}
                      >
                        Your Submitted Essay (Task {selectedTask})
                      </span>
                      <span className="text-xs font-timer font-semibold">
                        {activeWordCount} words
                      </span>
                    </div>
                    {splitEssayParagraphs(activeResponse).length === 0 ? (
                      <p className={`text-sm italic ${palette.textMuted}`}>
                        (No response submitted for Task {selectedTask}.)
                      </p>
                    ) : (
                      <div className="space-y-3 text-sm leading-relaxed">
                        {splitEssayParagraphs(activeResponse).map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: Exact Matched Model Answer */}
                  <div className={`p-5 space-y-3 ${palette.optionSelectedBg}`}>
                    <div className="flex items-center justify-between gap-2 border-b border-gray-300/60 pb-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}
                      >
                        Model Answer (Task {selectedTask})
                      </span>
                      <span className="text-xs font-timer font-semibold">
                        {activeModelWordCount} words
                      </span>
                    </div>
                    <div className="space-y-3 text-sm leading-relaxed">
                      {splitEssayParagraphs(activeModelAnswer).map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>

                {activeTaskDef?.bandDescriptors && (
                  <div
                    className={`border-t ${palette.border} ${palette.headerBg} px-5 py-3 text-xs leading-relaxed flex items-start gap-2`}
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{activeTaskDef.bandDescriptors}</span>
                  </div>
                )}
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
