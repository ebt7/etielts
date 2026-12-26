import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Info,
  RefreshCw,
  RotateCcw,
  Share2,
  Volume2,
} from 'lucide-react';
import type {
  AssessmentConfidence,
  CriterionConfidence,
  SpeakingAttempt,
  SpeakingCorrectionCategory,
  SpeakingCriterionScores,
  SpeakingTest,
} from '../types/ielts';
import { t, type SupportedLanguage } from '../utils/i18n';
import {
  ASSESSMENT_NOTICE,
  LOCAL_GRADING_DISPLAY_NAME,
} from '../utils/localGrader';
import {
  getPartQuestionsWithTopic,
  getSpeakingSampleSourceLabel,
} from '../utils/speakingEngine';
import type { ThemePalette } from '../utils/themeTokens';
import {
  buildSpeakingReviewMessage,
  buildWhatsAppUrl,
  EXPERT_WHATSAPP_NUMBER,
} from '../utils/whatsapp';
import { BandUpgradeLab } from './BandUpgradeLab';
import { ShareBandCardModal } from './ShareBandCardModal';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SpeakingResultsViewProps {
  test: SpeakingTest;
  attempt: SpeakingAttempt;
  whatsAppNumber?: string;
  language?: SupportedLanguage;
  onReevaluate: () => void;
  onRetake: () => void;
  onBackToLibrary: () => void;
  palette: ThemePalette;
}

const CATEGORY_LABELS: Record<SpeakingCorrectionCategory, string> = {
  grammar: 'Grammar',
  vocabulary: 'Lexical Resource',
  fluency: 'Fluency & Cohesion',
  pronunciation: 'Pronunciation Cue',
};

const CONFIDENCE_LABELS: Record<CriterionConfidence | AssessmentConfidence, string> = {
  high: 'High Confidence',
  moderate: 'Moderate Confidence',
  low: 'Low Confidence',
  insufficient: 'Insufficient Evidence',
  not_assessed: 'Not Assessed',
};

function getGraderDisplayName(modelUsed?: string): string {
  if (!modelUsed || modelUsed.toLowerCase().startsWith('gemini')) {
    return LOCAL_GRADING_DISPLAY_NAME;
  }
  return modelUsed;
}

export function SpeakingResultsView({
  test,
  attempt,
  whatsAppNumber = EXPERT_WHATSAPP_NUMBER,
  language = 'en',
  onReevaluate,
  onRetake,
  onBackToLibrary,
  palette,
}: SpeakingResultsViewProps) {
  const [selectedPart, setSelectedPart] = useState<1 | 2 | 3>(1);
  const [isBandCardOpen, setIsBandCardOpen] = useState(false);
  const report = attempt.gradingReport;
  const part1Questions = getPartQuestionsWithTopic(test, 1);
  const part3Questions = getPartQuestionsWithTopic(test, 3);

  const requestReviewUrl = buildWhatsAppUrl(
    buildSpeakingReviewMessage({
      testTitle: test.title,
      testNumber: test.testNumber,
      cueCardTitle: test.part2?.cueCardTitle,
      overallBand: report?.overallBand,
    }),
    whatsAppNumber
  );

  const criterionRows: Array<{
    key: keyof SpeakingCriterionScores;
    label: string;
    score: number | null;
  }> = report
    ? [
        {
          key: 'fluencyAndCoherence',
          label: 'Fluency & Coherence',
          score: report.criteria.fluencyAndCoherence,
        },
        {
          key: 'lexicalResource',
          label: 'Lexical Resource',
          score: report.criteria.lexicalResource,
        },
        {
          key: 'grammaticalRangeAndAccuracy',
          label: 'Grammatical Range & Accuracy',
          score: report.criteria.grammaticalRangeAndAccuracy,
        },
        {
          key: 'pronunciation',
          label: 'Pronunciation',
          score: report.criteria.pronunciation,
        },
      ]
    : [];

  const vocabItems = report?.vocabularyImprovements ?? [];
  const grammarItems = report?.grammarCorrections ?? [];
  const sentenceItems = report?.sentenceImprovements ?? [];
  const allWarnings = [
    ...(report?.warnings ?? []),
    ...(report?.repetitionWarnings ?? []),
  ];
  const combinedSpeakingTranscript = [
    ...Object.values(attempt.part1Responses ?? {}),
    attempt.part2Response ?? '',
    ...Object.values(attempt.part3Responses ?? {}),
  ]
    .map((s) => s.trim())
    .filter(Boolean)
    .join('\n');

  return (
    <div
      className={`flex-1 min-h-0 overflow-y-auto cd-scroll ${palette.appBg}`}
      data-testid="speaking-results-view"
    >
      <div className="max-w-5xl mx-auto px-5 py-7 space-y-6">
        {/* Top Action Bar */}
        <div
          className={`border ${palette.border} ${palette.surfaceBg} p-5 flex flex-wrap items-center justify-between gap-4`}
        >
          <div className="space-y-1">
            <button
              type="button"
              onClick={onBackToLibrary}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${palette.accentText} hover:underline cursor-pointer`}
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Speaking Library</span>
            </button>
            <h1 className="text-xl font-bold">{test.title} — Speaking Band Report</h1>
            <p className={`text-xs ${palette.textMuted}`}>
              {test.candidateHeader || test.sourceLabel} · Graded with{' '}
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
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-md bg-[#0f766e] hover:bg-[#0d9488] text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Download / Share Band Card</span>
              </button>
            )}

            <a
              href={requestReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="speaking-request-review-btn"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold rounded-md bg-[#0f766e] hover:bg-[#0d9488] text-white transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{t('requestHumanReview', language)}</span>
            </a>

            <button
              type="button"
              data-testid="speaking-reevaluate-btn"
              onClick={onReevaluate}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Re-evaluate</span>
            </button>

            <button
              type="button"
              onClick={onRetake}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Retake Test</span>
            </button>
          </div>
        </div>

        {report && (
          <ShareBandCardModal
            isOpen={isBandCardOpen}
            onClose={() => setIsBandCardOpen(false)}
            data={{
              module: 'Speaking',
              testName: test.title,
              bandScore: report.overallBand,
              scoreDetailLabel: 'Criteria Summary',
              scoreDetailValue: `F ${report.criteria.fluencyAndCoherence.toFixed(1)} · L ${report.criteria.lexicalResource.toFixed(1)} · G ${report.criteria.grammaticalRangeAndAccuracy.toFixed(1)}`,
              secondaryDetailLabel: 'Assessment',
              secondaryDetailValue:
                report.performanceBadge ||
                (report.assessmentConfidence
                  ? CONFIDENCE_LABELS[report.assessmentConfidence]
                  : 'Evaluated'),
              dateIso: report.gradedAt || attempt.submittedAt,
              candidateId: attempt.candidateId,
            }}
          />
        )}

        {/* Overall Score & 4 Official Descriptors */}
        {report && (
          <>
            <section
              className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-5`}
              aria-label="Speaking Overall Band Score"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-300/60">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>ET IELTS Speaking Band Report</span>
                    </div>
                    {report.performanceBadge && (
                      <span
                        data-testid="speaking-performance-badge"
                        className={`px-2 py-0.5 text-[11px] font-bold border ${palette.accentBorder} ${palette.headerBg}`}
                      >
                        {report.performanceBadge}
                      </span>
                    )}
                    {report.assessmentConfidence && (
                      <span
                        className={`px-2 py-0.5 text-[11px] font-semibold border ${palette.border} ${palette.headerBg} ${palette.textMuted}`}
                      >
                        {CONFIDENCE_LABELS[report.assessmentConfidence]}
                      </span>
                    )}
                  </div>
                  <p className="text-sm leading-relaxed">{report.overallFeedback}</p>
                  {(typeof report.wordCount === 'number' ||
                    typeof report.sentenceCount === 'number') && (
                    <div className={`text-xs font-timer ${palette.textMuted}`}>
                      {report.wordCount ?? 0} total words ·{' '}
                      {report.sentenceCount ?? 0} sentences ·{' '}
                      {report.paragraphCount ?? 0}/3 parts answered
                      {typeof report.uniqueWordCount === 'number'
                        ? ` · ${report.uniqueWordCount} unique words`
                        : ''}
                    </div>
                  )}
                </div>

                <div
                  className={`border-2 ${palette.accentBorder} ${palette.headerBg} px-6 py-4 text-center min-w-[180px]`}
                >
                  <div className={`text-[11px] font-bold uppercase ${palette.textMuted}`}>
                    Overall Band Score
                  </div>
                  <div
                    className="text-4xl font-bold font-timer mt-1"
                    data-testid="speaking-overall-band"
                  >
                    {report.overallBand.toFixed(1)}
                  </div>
                  <div className={`text-[11px] mt-1 ${palette.textMuted}`}>
                    {report.criteria.pronunciation === null
                      ? 'Avg of 3 assessable criteria'
                      : getGraderDisplayName(report.modelUsed)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {criterionRows.map((row) => {
                  const isAssessed = typeof row.score === 'number';
                  const pct = isAssessed
                    ? Math.max(0, Math.min(100, ((row.score as number) / 9) * 100))
                    : 0;
                  const conf = report.criterionConfidence?.[row.key];
                  const evidence = report.criterionEvidence?.[row.key];
                  return (
                    <div
                      key={row.label}
                      data-testid={`speaking-criterion-${row.key}`}
                      className={`border ${palette.border} ${palette.headerBg} p-4 flex flex-col justify-between gap-2.5`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className={`text-xs font-semibold ${palette.textMuted}`}>
                            {row.label}
                          </div>
                          {conf && (
                            <span
                              className={`text-[10px] font-semibold px-1.5 py-0.5 border ${palette.border} ${palette.surfaceBg} whitespace-nowrap`}
                            >
                              {CONFIDENCE_LABELS[conf]}
                            </span>
                          )}
                        </div>
                        <div className="flex items-baseline justify-between">
                          {isAssessed ? (
                            <>
                              <span className="text-2xl font-bold font-timer">
                                {(row.score as number).toFixed(1)}
                              </span>
                              <span className={`text-xs ${palette.textMuted}`}>/ 9.0</span>
                            </>
                          ) : (
                            <span
                              data-testid="speaking-pronunciation-not-assessed"
                              className={`text-base font-bold px-2 py-0.5 border ${palette.border} ${palette.surfaceBg}`}
                            >
                              Not Assessed
                            </span>
                          )}
                        </div>
                        <div className={`h-1.5 w-full border ${palette.border} overflow-hidden`}>
                          {isAssessed && (
                            <div
                              className={`h-full ${palette.activeTabBg}`}
                              style={{ width: `${pct}%` }}
                            />
                          )}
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

              {/* Warnings */}
              {allWarnings.length > 0 && (
                <div
                  data-testid="speaking-warnings"
                  className="border border-amber-500/80 bg-amber-500/10 p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Diagnostic Warnings</span>
                  </div>
                  <ul className="list-disc pl-5 text-xs space-y-1 leading-relaxed">
                    {allWarnings.map((w, idx) => (
                      <li key={idx}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pronunciation Guidance */}
              <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-1.5`}>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pronunciation &amp; Delivery Notes</span>
                </div>
                <p className="text-sm leading-relaxed">{report.pronunciationNotes}</p>
              </div>

              {/* Integrity Notice */}
              <div
                data-testid="speaking-integrity-notice"
                className={`border ${palette.border} ${palette.surfaceBg} px-4 py-3 flex items-start gap-2.5 text-xs leading-relaxed ${palette.textMuted}`}
              >
                <Info className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{report.notice || ASSESSMENT_NOTICE}</span>
              </div>
            </section>

            {/* Overall Strengths & Areas to Improve */}
            {(report.strengths?.length || report.areasToImprove?.length) && (
              <section className={`border ${palette.border} ${palette.surfaceBg} p-5 grid grid-cols-1 md:grid-cols-2 gap-4`}>
                <div className="space-y-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                    Key Speaking Strengths
                  </h2>
                  {report.strengths && report.strengths.length > 0 ? (
                    <ul className="list-disc pl-5 text-sm space-y-1">
                      {report.strengths.map((s, idx) => (
                        <li key={idx}>{s}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className={`text-xs ${palette.textMuted}`}>
                      Complete more Speaking prompts to surface clear strengths.
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    Priority Areas to Improve
                  </h2>
                  {report.areasToImprove && report.areasToImprove.length > 0 ? (
                    <ul className="list-disc pl-5 text-sm space-y-1">
                      {report.areasToImprove.map((a, idx) => (
                        <li key={idx}>{a}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className={`text-xs ${palette.textMuted}`}>
                      No critical speaking gaps flagged.
                    </p>
                  )}
                </div>
              </section>
            )}

            {/* Part-by-Part Examiner Summary */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {report.partFeedback.map((pf) => (
                <div
                  key={pf.partNumber}
                  className={`border ${palette.border} ${palette.surfaceBg} p-4 space-y-3`}
                >
                  <div className="flex items-center justify-between border-b border-gray-300/60 pb-2">
                    <div>
                      <h3 className="text-sm font-bold">Part {pf.partNumber} Feedback</h3>
                      {typeof pf.wordCount === 'number' && (
                        <span className={`text-[11px] font-timer ${palette.textMuted}`}>
                          {pf.wordCount} words
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-bold font-timer px-2 py-0.5 border border-current">
                      Band {pf.band.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed">{pf.examinerComment}</p>
                  {pf.strengths.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400">
                        Strengths
                      </div>
                      <ul className="list-disc pl-4 text-xs space-y-0.5">
                        {pf.strengths.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {pf.improvements.length > 0 && (
                    <div className="space-y-1">
                      <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400">
                        Focus Next
                      </div>
                      <ul className="list-disc pl-4 text-xs space-y-0.5">
                        {pf.improvements.map((s, i) => (
                          <li key={i}>{s}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </section>

            {/* Band 7 vs Band 9 Upgrade Lab */}
            <BandUpgradeLab
              context="speaking"
              userText={combinedSpeakingTranscript}
              taskLabel="Speaking Parts 1–3"
              palette={palette}
            />

            {/* Vocabulary Improvement Table */}
            <section
              aria-label="Speaking Vocabulary Improvement Table"
              data-testid="speaking-vocabulary-table"
              className={`border ${palette.border} ${palette.surfaceBg}`}
            >
              <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between gap-2`}>
                <h2 className="text-sm font-bold">
                  Vocabulary Improvement Table ({vocabItems.length})
                </h2>
                <span className={`text-xs ${palette.textMuted}`}>
                  More natural &amp; idiomatic speaking alternatives
                </span>
              </div>
              {vocabItems.length === 0 ? (
                <p className={`p-5 text-xs ${palette.textMuted}`}>
                  No basic or repetitive spoken expressions required replacement.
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
              aria-label="Speaking Grammar Correction Table"
              data-testid="speaking-grammar-table"
              className={`border ${palette.border} ${palette.surfaceBg}`}
            >
              <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between gap-2`}>
                <h2 className="text-sm font-bold">
                  Grammar Correction Table ({grammarItems.length})
                </h2>
                <span className={`text-xs ${palette.textMuted}`}>
                  Grammatical fixes detected across your spoken responses
                </span>
              </div>
              {grammarItems.length === 0 ? (
                <p className={`p-5 text-xs ${palette.textMuted}`}>
                  No explicit grammatical errors were flagged across your transcripts.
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
              aria-label="Speaking Sentence Improvements"
              data-testid="speaking-sentence-improvements"
              className={`border ${palette.border} ${palette.surfaceBg}`}
            >
              <div className={`${palette.headerBg} ${palette.border} border-b px-5 py-3 flex items-center justify-between gap-2`}>
                <h2 className="text-sm font-bold">
                  Sentence Improvement Suggestions ({sentenceItems.length})
                </h2>
                <span className={`text-xs ${palette.textMuted}`}>
                  Fluency &amp; discourse-marker upgrades
                </span>
              </div>
              {sentenceItems.length === 0 ? (
                <p className={`p-5 text-xs ${palette.textMuted}`}>
                  Record or type fuller responses to receive spoken sentence upgrades.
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
                            {item.partNumber ? `Part ${item.partNumber} — ` : ''}Original sentence
                          </div>
                          <p className="text-sm leading-relaxed">{item.originalSentence}</p>
                        </div>
                        <div className={`border ${palette.accentBorder} ${palette.optionSelectedBg} p-3 space-y-1`}>
                          <div className={`text-[11px] font-bold uppercase ${palette.accentText}`}>
                            Improved Band 8+ phrasing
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

            {/* Specific Corrections */}
            <section className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-3`}>
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Specific Grammar, Vocabulary &amp; Fluency Corrections (
                {report.corrections.length})
              </h2>
              {report.corrections.length === 0 ? (
                <p className={`text-xs ${palette.textMuted}`}>
                  No major phrasing errors flagged in your submitted responses.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {report.corrections.map((corr, idx) => (
                    <div
                      key={idx}
                      className={`border ${palette.border} ${palette.headerBg} p-3.5 space-y-1.5 text-xs`}
                    >
                      <div className="flex flex-wrap items-center gap-2 font-bold">
                        <span>Part {corr.partNumber}</span>
                        <span>·</span>
                        <span>{CATEGORY_LABELS[corr.category]}</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        <div className="border border-red-400/50 bg-red-500/5 p-2">
                          <span className="font-bold">You said: </span>
                          {corr.original}
                        </div>
                        <div className="border border-emerald-500/50 bg-emerald-500/5 p-2">
                          <span className="font-bold">Natural Band 9: </span>
                          {corr.suggestion}
                        </div>
                      </div>
                      <p className={palette.textMuted}>{corr.explanation}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Examiner's Final Comments */}
            {report.examinerFinalComments && (
              <section
                aria-label="Speaking Examiner Final Comments"
                data-testid="speaking-final-comments"
                className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-3`}
              >
                <h2 className="text-sm font-bold uppercase tracking-wider">
                  Examiner&apos;s Final Comments
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    { label: 'Why this score', value: report.examinerFinalComments.whyThisScore },
                    {
                      label: 'What is preventing a higher score',
                      value: report.examinerFinalComments.limitingFactors,
                    },
                    { label: 'What to fix first', value: report.examinerFinalComments.fixFirst },
                    {
                      label: 'What to practice next',
                      value: report.examinerFinalComments.practiceNext,
                    },
                  ].map((item) => (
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
            )}
          </>
        )}

        {!report && (
          <BandUpgradeLab
            context="speaking"
            userText={combinedSpeakingTranscript}
            taskLabel="Speaking Parts 1–3"
            palette={palette}
          />
        )}

        {/* Question-by-Question Transcript vs Band 9 Model Answer Comparison */}
        <section className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-4`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <h2 className="text-sm font-bold uppercase tracking-wider">
                Your Responses vs Band 9 Model Answers
              </h2>
            </div>

            <div className="flex items-center gap-1.5">
              {([1, 2, 3] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setSelectedPart(p)}
                  className={`px-3 py-1.5 text-xs font-bold border cursor-pointer ${
                    selectedPart === p
                      ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                      : `${palette.headerBg} ${palette.border} ${palette.optionHover}`
                  }`}
                >
                  Part {p}
                </button>
              ))}
            </div>
          </div>

          {selectedPart === 1 && (
            <div className="space-y-4">
              {part1Questions.map((q, idx) => (
                <div key={q.id} className={`border ${palette.border} p-4 space-y-3`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold">
                      Q1.{idx + 1} · {q.topic}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 border ${palette.border} ${palette.headerBg}`}>
                      {getSpeakingSampleSourceLabel(q.sampleAnswerSource)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{q.text}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div className={`border ${palette.border} ${palette.headerBg} p-3`}>
                      <div className="font-bold mb-1">Your Transcript</div>
                      <p className={palette.textMuted}>
                        {(attempt.part1Responses[q.id] ?? '').trim() ||
                          'No response recorded.'}
                      </p>
                    </div>
                    <div className={`border ${palette.accentBorder} ${palette.headerBg} p-3`}>
                      <div className={`font-bold mb-1 ${palette.accentText}`}>
                        Band 9 Sample Response ({getSpeakingSampleSourceLabel(q.sampleAnswerSource)})
                      </div>
                      <p>{q.sampleAnswer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {selectedPart === 2 && (
            <div className={`border ${palette.border} p-4 space-y-4`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold">{test.part2.cueCardTitle}</h3>
                <span className={`text-[11px] font-semibold px-2 py-0.5 border ${palette.border} ${palette.headerBg}`}>
                  {getSpeakingSampleSourceLabel(test.part2.sampleAnswerSource)}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                <div className={`border ${palette.border} ${palette.headerBg} p-3`}>
                  <div className="font-bold mb-1">Your Cue Card Response</div>
                  <p className={`whitespace-pre-line ${palette.textMuted}`}>
                    {attempt.part2Response.trim() || 'No response recorded.'}
                  </p>
                </div>
                <div className={`border ${palette.accentBorder} ${palette.headerBg} p-3`}>
                  <div className={`font-bold mb-1 ${palette.accentText}`}>
                    Band 9 Model Answer ({getSpeakingSampleSourceLabel(test.part2.sampleAnswerSource)})
                  </div>
                  <p className="whitespace-pre-line">{test.part2.sampleResponse}</p>
                </div>
              </div>
            </div>
          )}

          {selectedPart === 3 && (
            <div className="space-y-4">
              {part3Questions.map((q, idx) => (
                <div key={q.id} className={`border ${palette.border} p-4 space-y-3`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold">
                      Q3.{idx + 1} · {q.topic}
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 border ${palette.border} ${palette.headerBg}`}>
                      {getSpeakingSampleSourceLabel(q.sampleAnswerSource)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold">{q.text}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                    <div className={`border ${palette.border} ${palette.headerBg} p-3`}>
                      <div className="font-bold mb-1">Your Transcript</div>
                      <p className={palette.textMuted}>
                        {(attempt.part3Responses[q.id] ?? '').trim() ||
                          'No response recorded.'}
                      </p>
                    </div>
                    <div className={`border ${palette.accentBorder} ${palette.headerBg} p-3`}>
                      <div className={`font-bold mb-1 ${palette.accentText}`}>
                        Band 9 Sample Response ({getSpeakingSampleSourceLabel(q.sampleAnswerSource)})
                      </div>
                      <p>{q.sampleAnswer}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
