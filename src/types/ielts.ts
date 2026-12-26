import type { SupportedLanguage } from '../utils/i18n';

export type IELTSModule = 'reading' | 'listening' | 'writing' | 'speaking';
export type AppPortalMode = 'home' | 'student' | 'admin' | 'speaking' | 'full-exam' | 'notes';
export type AppSection =
  | 'home'
  | 'reading'
  | 'listening'
  | 'writing'
  | 'speaking'
  | 'notes'
  | 'mock-exam'
  | 'admin';
export type ListeningExamMode = 'strict' | 'practice';
export type PartNumber4 = 1 | 2 | 3 | 4;

export type ExtractionModelOption =
  | 'gemini-3.8-flash'
  | 'gemini-3.5-flash-lite'
  | 'gemini-4-hydrogen';

export type LocalGradingEngineId = 'et-smart-grader-v1';

export type AssessmentConfidence =
  | 'high'
  | 'moderate'
  | 'low'
  | 'insufficient';

export type CriterionConfidence =
  | 'high'
  | 'moderate'
  | 'low'
  | 'insufficient'
  | 'not_assessed';

export type ContrastTheme = 'black-on-white' | 'white-on-black' | 'yellow-on-black';
export type FontSizeOption = 'standard' | 'large' | 'extra-large';

export type QuestionType =
  | 'true_false_not_given'
  | 'yes_no_not_given'
  | 'multiple_choice_single'
  | 'multiple_choice_multi'
  | 'matching_headings'
  | 'matching_information'
  | 'matching_features'
  | 'matching_sentence_endings'
  | 'sentence_completion'
  | 'summary_completion'
  | 'note_completion'
  | 'flow_chart_completion'
  | 'map_labeling'
  | 'short_answer';

export interface OptionItem {
  key: string;
  text: string;
}

export interface WordLimitRule {
  maxWords: number;
  allowNumbers: boolean;
  instructionText: string;
}

export interface ReadingQuestion {
  number: number;
  prompt: string;
  options?: OptionItem[];
  acceptedAnswers: string[];
  answerKeyMissingInSource?: boolean;
  caseSensitive?: boolean;
  explanation?: string;
  evidenceParagraph?: string;
  evidenceLineId?: string;
}

export interface StructuredBlock {
  subheading?: string;
  lines: string[];
}

export interface StructuredTemplate {
  heading: string;
  layout: 'prose' | 'bullet_notes' | 'flow_chart';
  blocks: StructuredBlock[];
}

export interface ReferenceImageItem {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
}

export interface TableTemplate {
  heading?: string;
  headers: string[];
  rows: string[][];
}

export interface QuestionGroup {
  id: string;
  questionRange: { start: number; end: number };
  type: QuestionType;
  title: string;
  instructions: string;
  maxSelections?: number;
  allowReuseOptions?: boolean;
  wordLimit?: WordLimitRule;
  sharedOptions?: OptionItem[];
  structuredTemplate?: StructuredTemplate;
  tableTemplate?: TableTemplate;
  referenceImages?: ReferenceImageItem[];
  mapDiagram?: ListeningMapDiagram;
  questions: ReadingQuestion[];
}

export interface PassageParagraph {
  id: string;
  label?: string;
  text: string;
}

export interface ReadingPassage {
  id: string;
  partNumber: 1 | 2 | 3;
  title: string;
  subtitle?: string;
  rubric: string;
  paragraphs: PassageParagraph[];
  questionGroups: QuestionGroup[];
}

export interface ReadingTest {
  id: string;
  module: 'reading';
  variant: 'academic' | 'general';
  title: string;
  sourceLabel?: string;
  status: 'draft' | 'published';
  durationMinutes: number;
  totalQuestions: number;
  passages: ReadingPassage[];
  createdAt: string;
  updatedAt: string;
}

export type ListeningSpeakerRole =
  | 'narrator'
  | 'male1'
  | 'male2'
  | 'female1'
  | 'female2';

export interface ListeningTranscriptLine {
  id: string;
  speaker: ListeningSpeakerRole;
  speakerName: string;
  text: string;
  questionNumbers?: number[];
  pauseAfterMs?: number;
}

export interface ListeningMapLandmark {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  kind: 'building' | 'park' | 'water' | 'road' | 'entrance';
}

export interface ListeningMapPin {
  key: string;
  x: number;
  y: number;
  hint?: string;
}

export interface ListeningMapDiagram {
  title: string;
  subtitle?: string;
  compassLabel?: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  landmarks: ListeningMapLandmark[];
  pins: ListeningMapPin[];
  paths?: Array<{ d: string; kind: 'road' | 'footpath' | 'river' }>;
}

export interface ListeningSection {
  id: string;
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  contextDescription: string;
  audioUrl?: string;
  transcript?: string;
  scriptLines?: ListeningTranscriptLine[];
  mapDiagram?: ListeningMapDiagram;
  questionGroups: QuestionGroup[];
}

export interface ListeningTest {
  id: string;
  module: 'listening';
  variant: 'academic' | 'general';
  title: string;
  sourceLabel?: string;
  status: 'draft' | 'published';
  durationMinutes: number;
  totalQuestions: number;
  audioUrl?: string;
  sections: ListeningSection[];
  createdAt: string;
  updatedAt: string;
}

export type WritingVisualType =
  | 'bar_chart'
  | 'line_graph'
  | 'table'
  | 'pie_chart'
  | 'process'
  | 'map'
  | 'mixed'
  | 'image';

export interface WritingChartSeries {
  name: string;
  color?: string;
  values: Array<number | null>;
}

export interface WritingBarChartData {
  kind: 'bar_chart';
  title?: string;
  subtitle?: string;
  unit?: string;
  yMax?: number;
  yStep?: number;
  categories: string[];
  series: WritingChartSeries[];
  layout?: 'grouped' | 'stacked';
  showValues?: boolean;
  panels?: Array<{
    title: string;
    subtitle?: string;
    unit?: string;
    yMax?: number;
    yStep?: number;
    categories: string[];
    series: WritingChartSeries[];
    showValues?: boolean;
  }>;
}

export interface WritingLineGraphData {
  kind: 'line_graph';
  title?: string;
  subtitle?: string;
  unit?: string;
  yMin?: number;
  yMax?: number;
  yStep?: number;
  xLabel?: string;
  yLabel?: string;
  xLabels: string[];
  series: WritingChartSeries[];
  secondaryAxis?: {
    label: string;
    unit?: string;
    yMin?: number;
    yMax?: number;
    yStep?: number;
    series: WritingChartSeries[];
  };
}

export interface WritingTableBlock {
  title?: string;
  subtitle?: string;
  headers: string[];
  rows: Array<Array<string | number>>;
  highlightLastRow?: boolean;
}

export interface WritingTableData {
  kind: 'table';
  title?: string;
  tables: WritingTableBlock[];
}

export interface WritingPieSlice {
  label: string;
  value: number;
  color?: string;
}

export interface WritingPieChartBlock {
  title: string;
  subtitle?: string;
  slices: WritingPieSlice[];
}

export interface WritingPieChartData {
  kind: 'pie_chart';
  title?: string;
  charts: WritingPieChartBlock[];
}

export interface WritingProcessStep {
  stepNumber: number;
  label: string;
  detail?: string;
}

export interface WritingProcessData {
  kind: 'process';
  title?: string;
  subtitle?: string;
  layout?: 'linear' | 'cycle';
  durationNote?: string;
  steps: WritingProcessStep[];
}

export interface WritingMapData {
  kind: 'map';
  title?: string;
  panels: Array<{
    label: string;
    imageUrl?: string;
    caption?: string;
    landmarks?: string[];
  }>;
}

export interface WritingMixedData {
  kind: 'mixed';
  title?: string;
  items: Array<
    | WritingBarChartData
    | WritingLineGraphData
    | WritingTableData
    | WritingPieChartData
    | WritingProcessData
  >;
}

export type WritingVisualData =
  | WritingBarChartData
  | WritingLineGraphData
  | WritingTableData
  | WritingPieChartData
  | WritingProcessData
  | WritingMapData
  | WritingMixedData;

export interface WritingTask {
  id: string;
  taskNumber: 1 | 2;
  recommendedMinutes: number;
  minimumWords: number;
  /** Alias supported by the upgraded 16-test schema */
  minWords?: number;
  prompt: string;
  visualType?: WritingVisualType;
  visualData?: WritingVisualData;
  /** Alias for visualStimulusUrl supported by the upgraded 16-test schema */
  imageUrl?: string;
  visualStimulusUrl?: string;
  visualStimulusCaption?: string;
  /** Alias for sampleResponse sourced verbatim from IELTS_Writing_Model_Answers.pdf */
  modelAnswer?: string;
  sampleResponse?: string;
  bandDescriptors?: string;
}

export interface WritingTest {
  id: string;
  module: 'writing';
  variant: 'academic' | 'general';
  /** Serial mock test number (1 to 16) */
  testNumber?: number;
  title: string;
  topicLabel?: string;
  sourceLabel?: string;
  status: 'draft' | 'published';
  durationMinutes: number;
  totalQuestions: number;
  tasks: WritingTask[];
  createdAt: string;
  updatedAt: string;
}

export type SpeakingSampleAnswerSource = 'pdf_v3' | 'ai_band9';

export interface SpeakingQuestionItem {
  id: string;
  topic?: string;
  text: string;
  sampleAnswer?: string;
  sampleAnswerSource?: SpeakingSampleAnswerSource;
}

export interface SpeakingTopicGroup {
  topic: string;
  questions: SpeakingQuestionItem[];
}

export interface SpeakingTest {
  id: string;
  module: 'speaking';
  variant: 'academic' | 'general';
  testNumber?: number;
  title: string;
  candidateHeader?: string;
  sourceLabel?: string;
  status: 'draft' | 'published';
  durationMinutes: number;
  totalQuestions: number;
  part1: {
    topic: string;
    topicGroups?: SpeakingTopicGroup[];
    questions: SpeakingQuestionItem[];
  };
  part2: {
    cueCardTitle: string;
    prompts: string[];
    closingInstruction: string;
    prepSeconds: number;
    speakSeconds: number;
    sampleResponse?: string;
    sampleAnswerSource?: SpeakingSampleAnswerSource;
  };
  part3: {
    topic: string;
    topicGroups?: SpeakingTopicGroup[];
    questions: SpeakingQuestionItem[];
  };
  rubricNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export type AnyIELTSTest = ReadingTest | ListeningTest | WritingTest | SpeakingTest;

export type AnnotationPane = 'passage' | 'questions';

export interface HighlightRange {
  id: string;
  paragraphId: string;
  startOffset: number;
  endOffset: number;
  noteId?: string;
  pane?: AnnotationPane;
  partNumber?: PartNumber4;
}

export interface StudyNote {
  id: string;
  containerId: string;
  partNumber: PartNumber4;
  pane?: AnnotationPane;
  quote: string;
  content: string;
  x: number;
  y: number;
  isOpen: boolean;
  createdAt: string;
}

export interface QuestionResult {
  questionNumber: number;
  partNumber: 1 | 2 | 3;
  questionType?: QuestionType;
  prompt: string;
  userAnswer: string;
  userAnswerDisplay?: string;
  acceptedAnswers: string[];
  acceptedAnswerDisplay?: string;
  answerKeyMissingInSource?: boolean;
  isCorrect: boolean;
  explanation?: string;
  evidenceParagraph?: string;
}

export interface ScoreSummary {
  rawScore: number;
  maxScore: number;
  estimatedBand: number;
  partScores: Record<1 | 2 | 3, { correct: number; total: number }>;
  breakdown: QuestionResult[];
}

export interface ReadingAttempt {
  id: string;
  testId: string;
  candidateName: string;
  candidateId: string;
  status: 'in_progress' | 'submitted';
  remainingSeconds: number;
  activePartNumber: 1 | 2 | 3;
  activeQuestionNumber: number;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  highlights: HighlightRange[];
  notes: StudyNote[];
  scoreSummary?: ScoreSummary;
  startedAt: string;
  submittedAt?: string;
}

export interface ListeningQuestionResult {
  questionNumber: number;
  partNumber: PartNumber4;
  questionType: QuestionType;
  prompt: string;
  userAnswer: string;
  userAnswerDisplay?: string;
  acceptedAnswers: string[];
  acceptedAnswerDisplay?: string;
  isCorrect: boolean;
  isFlagged: boolean;
  explanation?: string;
  evidenceLineId?: string;
  evidenceSpeaker?: string;
  evidenceQuote?: string;
}

export interface ListeningTypeDiagnostic {
  type: QuestionType;
  label: string;
  correct: number;
  total: number;
  accuracyPercent: number;
}

export interface ListeningScoreSummary {
  rawScore: number;
  maxScore: number;
  estimatedBand: number;
  partScores: Record<PartNumber4, { correct: number; total: number }>;
  typeDiagnostics: ListeningTypeDiagnostic[];
  breakdown: ListeningQuestionResult[];
}

export interface ListeningAttempt {
  id: string;
  testId: string;
  candidateName: string;
  candidateId: string;
  status: 'lobby' | 'in_progress' | 'submitted';
  examMode: ListeningExamMode;
  volume: number;
  remainingSeconds: number;
  activePartNumber: PartNumber4;
  activeQuestionNumber: number;
  answers: Record<number, string>;
  flaggedQuestions: number[];
  highlights: HighlightRange[];
  notes: StudyNote[];
  completedParts: PartNumber4[];
  scoreSummary?: ListeningScoreSummary;
  startedAt: string;
  submittedAt?: string;
}

export interface WritingCriterionScores {
  taskAchievementOrResponse: number;
  coherenceAndCohesion: number;
  lexicalResource: number;
  grammaticalRangeAndAccuracy: number;
}

export type WritingCorrectionCategory =
  | 'grammar'
  | 'vocabulary'
  | 'cohesion'
  | 'spelling'
  | 'style';

export interface WritingInlineCorrection {
  original: string;
  suggestion: string;
  category: WritingCorrectionCategory;
  explanation: string;
}

export interface WritingParagraphImprovement {
  paragraphIndex: number;
  originalParagraph: string;
  weaknessSummary: string;
  band8Rewrite: string;
}

export interface VocabularyImprovementItem {
  original: string;
  betterAlternative: string;
  explanation: string;
  contextSnippet?: string;
}

export interface GrammarCorrectionItem {
  originalSentence: string;
  correctedSentence: string;
  explanation: string;
  category?: WritingCorrectionCategory | SpeakingCorrectionCategory;
}

export interface SentenceImprovementItem {
  originalSentence: string;
  improvedSentence: string;
  reason: string;
  partNumber?: 1 | 2 | 3;
}

export interface ExaminerFinalComments {
  whyThisScore: string;
  limitingFactors: string;
  fixFirst: string;
  practiceNext: string;
}

export interface WritingTaskEvaluation {
  taskNumber: 1 | 2;
  wordCount: number;
  effectiveWordCount?: number;
  copiedWordCount?: number;
  sentenceCount?: number;
  paragraphCount?: number;
  uniqueWordCount?: number;
  lexicalDiversity?: number;
  confidence?: AssessmentConfidence;
  criterionConfidence?: Record<keyof WritingCriterionScores, CriterionConfidence>;
  criterionEvidence?: Record<keyof WritingCriterionScores, string>;
  warnings?: string[];
  criteria: WritingCriterionScores;
  taskBand: number;
  strengths: string[];
  areasToImprove: string[];
  inlineCorrections: WritingInlineCorrection[];
  vocabularyImprovements?: VocabularyImprovementItem[];
  grammarCorrections?: GrammarCorrectionItem[];
  sentenceImprovements?: SentenceImprovementItem[];
  paragraphImprovements: WritingParagraphImprovement[];
  examinerSummary: string;
  examinerFinalComments?: ExaminerFinalComments;
}

export interface WritingGradingReport {
  modelUsed: string;
  gradedAt: string;
  overallBand: number;
  performanceBadge?: string;
  assessmentConfidence?: AssessmentConfidence;
  warnings?: string[];
  notice?: string;
  task1: WritingTaskEvaluation;
  task2: WritingTaskEvaluation;
  overallFeedback: string;
  examinerFinalComments?: ExaminerFinalComments;
}

export interface WritingAttempt {
  id: string;
  testId: string;
  candidateName: string;
  candidateId: string;
  status: 'in_progress' | 'submitted';
  remainingSeconds: number;
  activeTaskNumber: 1 | 2;
  responses: Record<1 | 2, string>;
  gradingModel: string;
  gradingReport?: WritingGradingReport;
  startedAt: string;
  submittedAt?: string;
}

export interface SpeakingCriterionScores {
  fluencyAndCoherence: number;
  lexicalResource: number;
  grammaticalRangeAndAccuracy: number;
  pronunciation: number | null;
}

export type SpeakingCorrectionCategory =
  | 'grammar'
  | 'vocabulary'
  | 'fluency'
  | 'pronunciation';

export interface SpeakingCorrection {
  partNumber: 1 | 2 | 3;
  original: string;
  suggestion: string;
  category: SpeakingCorrectionCategory;
  explanation: string;
}

export interface SpeakingPartFeedback {
  partNumber: 1 | 2 | 3;
  band: number;
  wordCount?: number;
  strengths: string[];
  improvements: string[];
  examinerComment: string;
}

export interface SpeakingGradingReport {
  modelUsed: string;
  gradedAt: string;
  overallBand: number;
  performanceBadge?: string;
  assessmentConfidence?: AssessmentConfidence;
  wordCount?: number;
  sentenceCount?: number;
  paragraphCount?: number;
  uniqueWordCount?: number;
  lexicalDiversity?: number;
  warnings?: string[];
  repetitionWarnings?: string[];
  notice?: string;
  criteria: SpeakingCriterionScores;
  criterionConfidence?: Record<keyof SpeakingCriterionScores, CriterionConfidence>;
  criterionEvidence?: Record<keyof SpeakingCriterionScores, string>;
  pronunciationNotes: string;
  overallFeedback: string;
  strengths?: string[];
  areasToImprove?: string[];
  partFeedback: SpeakingPartFeedback[];
  corrections: SpeakingCorrection[];
  vocabularyImprovements?: VocabularyImprovementItem[];
  grammarCorrections?: GrammarCorrectionItem[];
  sentenceImprovements?: SentenceImprovementItem[];
  examinerFinalComments?: ExaminerFinalComments;
}

export interface SpeakingAttempt {
  id: string;
  testId: string;
  candidateName: string;
  candidateId: string;
  status: 'in_progress' | 'submitted';
  activePartNumber: 1 | 2 | 3;
  activeQuestionIndexByPart: {
    1: number;
    3: number;
  };
  part1Responses: Record<string, string>;
  part2Notes: string;
  part2Response: string;
  part3Responses: Record<string, string>;
  gradingModel: string;
  gradingReport?: SpeakingGradingReport;
  startedAt: string;
  submittedAt?: string;
}

export interface TestPreferences {
  contrast: ContrastTheme;
  fontSize: FontSizeOption;
  language?: SupportedLanguage;
}

export interface BrandAssets {
  logoUrl: string;
  studyAbroadBannerUrl: string;
  whatsAppNumber?: string;
}

export interface ExtractionRequestPayload {
  module: IELTSModule;
  model: ExtractionModelOption;
  sourceLabel?: string;
  document?: {
    fileName: string;
    mimeType: string;
    base64Data?: string;
    textContent?: string;
  };
  rawText?: string;
  audioUrl?: string;
  audioFileName?: string;
  supplementaryNotes?: string;
}
