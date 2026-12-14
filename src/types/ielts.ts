export type IELTSModule = 'reading' | 'listening' | 'writing' | 'speaking';
export type AppPortalMode = 'student' | 'admin';

export type ExtractionModelOption =
  | 'gemini-3.8-flash'
  | 'gemini-3.5-flash-lite'
  | 'gemini-4-hydrogen';

export type ContrastTheme = 'black-on-white' | 'white-on-black' | 'yellow-on-black';
export type FontSizeOption = 'standard' | 'large' | 'extra-large';

export type QuestionType =
  | 'true_false_not_given'
  | 'yes_no_not_given'
  | 'multiple_choice_single'
  | 'matching_headings'
  | 'matching_information'
  | 'matching_features'
  | 'matching_sentence_endings'
  | 'sentence_completion'
  | 'summary_completion'
  | 'note_completion'
  | 'flow_chart_completion'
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

export interface QuestionGroup {
  id: string;
  questionRange: { start: number; end: number };
  type: QuestionType;
  title: string;
  instructions: string;
  wordLimit?: WordLimitRule;
  sharedOptions?: OptionItem[];
  structuredTemplate?: StructuredTemplate;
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

export interface ListeningSection {
  id: string;
  partNumber: 1 | 2 | 3 | 4;
  title: string;
  contextDescription: string;
  audioUrl?: string;
  transcript?: string;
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

export interface WritingTask {
  id: string;
  taskNumber: 1 | 2;
  recommendedMinutes: number;
  minimumWords: number;
  prompt: string;
  visualStimulusUrl?: string;
  visualStimulusCaption?: string;
  sampleResponse?: string;
  bandDescriptors?: string;
}

export interface WritingTest {
  id: string;
  module: 'writing';
  variant: 'academic' | 'general';
  title: string;
  sourceLabel?: string;
  status: 'draft' | 'published';
  durationMinutes: number;
  totalQuestions: number;
  tasks: WritingTask[];
  createdAt: string;
  updatedAt: string;
}

export interface SpeakingQuestionItem {
  id: string;
  text: string;
  sampleAnswer?: string;
}

export interface SpeakingTest {
  id: string;
  module: 'speaking';
  variant: 'academic' | 'general';
  title: string;
  sourceLabel?: string;
  status: 'draft' | 'published';
  durationMinutes: number;
  totalQuestions: number;
  part1: {
    topic: string;
    questions: SpeakingQuestionItem[];
  };
  part2: {
    cueCardTitle: string;
    prompts: string[];
    closingInstruction: string;
    prepSeconds: number;
    speakSeconds: number;
    sampleResponse?: string;
  };
  part3: {
    topic: string;
    questions: SpeakingQuestionItem[];
  };
  rubricNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export type AnyIELTSTest = ReadingTest | ListeningTest | WritingTest | SpeakingTest;

export interface HighlightRange {
  id: string;
  paragraphId: string;
  startOffset: number;
  endOffset: number;
}

export interface QuestionResult {
  questionNumber: number;
  partNumber: 1 | 2 | 3;
  prompt: string;
  userAnswer: string;
  acceptedAnswers: string[];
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
  scoreSummary?: ScoreSummary;
  startedAt: string;
  submittedAt?: string;
}

export interface TestPreferences {
  contrast: ContrastTheme;
  fontSize: FontSizeOption;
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
