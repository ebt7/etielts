import type {
  AnyIELTSTest,
  ListeningAttempt,
  ListeningTest,
  ReadingAttempt,
  ReadingTest,
  SpeakingAttempt,
  SpeakingGradingReport,
  SpeakingTest,
  WritingAttempt,
  WritingGradingReport,
  WritingTest,
} from '../types/ielts';
import { calculateListeningScore } from './listeningEngine.ts';
import {
  gradeSpeakingLocally,
  gradeWritingLocally,
} from './localGrader.ts';
import { calculateReadingScore } from './readingEngine.ts';
import { countWords } from './writingEngine.ts';

export type FullExamStage = 'listening' | 'reading' | 'writing' | 'speaking';
export type FullExamPhase = 'instructions' | 'active' | 'intermission' | 'results';

export interface FullExamSetDefinition {
  id: string;
  label: string;
  subtitle: string;
  listeningTestId: string;
  readingTestId: string;
  writingTestId: string;
  speakingTestId: string;
}

export interface FullExamSession {
  id: string;
  setId: string;
  candidateName: string;
  candidateId: string;
  phase: FullExamPhase;
  currentStage: FullExamStage;
  completedStages: FullExamStage[];
  intermissionNextStage: FullExamStage | null;
  fullscreenRecommended: boolean;
  speakingRemainingSeconds: number;
  startedAt: string;
  updatedAt: string;
  completedAt?: string;
  listeningAttempt: ListeningAttempt;
  readingAttempt: ReadingAttempt;
  writingAttempt: WritingAttempt;
  speakingAttempt: SpeakingAttempt;
  results?: FullExamCombinedResults | null;
}

export interface FullExamModuleResult {
  stage: FullExamStage;
  label: string;
  completed: boolean;
  band: number | null;
  primaryStatLabel: string;
  primaryStatValue: string;
  detailLine: string;
}

export interface FullExamCombinedResults {
  sessionId: string;
  setId: string;
  setLabel: string;
  candidateName: string;
  candidateId: string;
  completedAt: string;
  overallBand: number | null;
  listeningBand: number | null;
  listeningCorrect: number;
  listeningTotal: number;
  readingBand: number | null;
  readingCorrect: number;
  readingTotal: number;
  writingBand: number | null;
  writingReport: WritingGradingReport | null;
  writingTask1Words: number;
  writingTask2Words: number;
  speakingBand: number | null;
  speakingReport: SpeakingGradingReport | null;
  modules: FullExamModuleResult[];
  completedStageCount: number;
}

export interface HallOfFameEntry {
  sessionId: string;
  candidateName: string;
  setLabel: string;
  overallBand: number;
  listeningBand: number | null;
  readingBand: number | null;
  writingBand: number | null;
  speakingBand: number | null;
  completedAt: string;
}

export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export const FULL_EXAM_STORAGE_KEY = 'et_ielts_full_exam_session_v1';
export const HALL_OF_FAME_STORAGE_KEY = 'et_ielts_hall_of_fame_v1';
export const FULL_EXAM_INTERMISSION_SECONDS = 10;

export const FULL_EXAM_STAGE_ORDER: FullExamStage[] = [
  'listening',
  'reading',
  'writing',
  'speaking',
];

export const FULL_EXAM_STAGE_META: Record<
  FullExamStage,
  {
    label: string;
    durationLabel: string;
    durationSeconds: number;
    shortDescription: string;
  }
> = {
  listening: {
    label: 'Listening',
    durationLabel: '~30 mins + 2 mins review',
    durationSeconds: 32 * 60,
    shortDescription: '4 audio parts with strict playback lock and review check.',
  },
  reading: {
    label: 'Reading',
    durationLabel: '60 mins',
    durationSeconds: 60 * 60,
    shortDescription: '3 passages in a resizable split-screen workspace.',
  },
  writing: {
    label: 'Writing',
    durationLabel: '60 mins',
    durationSeconds: 60 * 60,
    shortDescription: 'Task 1 visual report and Task 2 essay with live word count.',
  },
  speaking: {
    label: 'Speaking',
    durationLabel: '11–14 mins',
    durationSeconds: 14 * 60,
    shortDescription: 'Part 1 interview, Part 2 cue card, and Part 3 discussion.',
  },
};

export const FULL_EXAM_SETS: FullExamSetDefinition[] = [
  {
    id: 'full-exam-set-1',
    label: 'Full Exam Set 1',
    subtitle: 'Listening Test 1 · Reading Test 1 · Writing Test 1 · Speaking Test 1',
    listeningTestId: 'listening-practice-test-1',
    readingTestId: 'ielts-reading-test-1',
    writingTestId: 'ielts-writing-mock-test-1',
    speakingTestId: 'ielts-speaking-real-01',
  },
  {
    id: 'full-exam-set-2',
    label: 'Full Exam Set 2',
    subtitle: 'Listening Test 2 · Reading Test 2 · Writing Test 2 · Speaking Test 2',
    listeningTestId: 'listening-practice-test-2',
    readingTestId: 'ielts-reading-test-2',
    writingTestId: 'ielts-writing-mock-test-2',
    speakingTestId: 'ielts-speaking-real-02',
  },
  {
    id: 'full-exam-set-3',
    label: 'Full Exam Set 3',
    subtitle: 'Listening Test 3 · Reading Test 3 · Writing Test 3 · Speaking Test 3',
    listeningTestId: 'listening-practice-test-3',
    readingTestId: 'ielts-reading-test-3',
    writingTestId: 'ielts-writing-mock-test-3',
    speakingTestId: 'ielts-speaking-real-03',
  },
];

export function getFullExamSetById(setId: string): FullExamSetDefinition {
  return (
    FULL_EXAM_SETS.find((item) => item.id === setId) ?? FULL_EXAM_SETS[0]
  );
}

/**
 * Official IELTS Overall Band rounding rule:
 *   .00 – .24  -> round down to .0
 *   .25 – .74  -> round to .5
 *   .75 – .99  -> round up to next whole band
 */
export function roundToOfficialIeltsBand(raw: number): number {
  if (!Number.isFinite(raw)) return 0;
  const clamped = Math.max(0, Math.min(9, raw));
  const whole = Math.floor(clamped);
  const fraction = clamped - whole;
  if (fraction < 0.25) return whole;
  if (fraction < 0.75) return whole + 0.5;
  return Math.min(9, whole + 1);
}

export function calculateOverallFullExamBand(
  bands: Array<number | null | undefined>
): number | null {
  const valid = bands.filter(
    (b): b is number => typeof b === 'number' && Number.isFinite(b) && b >= 0
  );
  if (valid.length === 0) return null;
  const sum = valid.reduce((acc, value) => acc + value, 0);
  return roundToOfficialIeltsBand(sum / valid.length);
}

export function getNextFullExamStage(
  stage: FullExamStage
): FullExamStage | null {
  const idx = FULL_EXAM_STAGE_ORDER.indexOf(stage);
  if (idx === -1 || idx >= FULL_EXAM_STAGE_ORDER.length - 1) return null;
  return FULL_EXAM_STAGE_ORDER[idx + 1];
}

export function resolveFullExamTests(
  setDef: FullExamSetDefinition,
  allTests: AnyIELTSTest[],
  speakingTests: SpeakingTest[]
): {
  listeningTest: ListeningTest;
  readingTest: ReadingTest;
  writingTest: WritingTest;
  speakingTest: SpeakingTest;
} | null {
  const listeningPool = allTests.filter(
    (item): item is ListeningTest => item.module === 'listening'
  );
  const readingPool = allTests.filter(
    (item): item is ReadingTest => item.module === 'reading'
  );
  const writingPool = allTests.filter(
    (item): item is WritingTest => item.module === 'writing'
  );

  const listeningTest =
    listeningPool.find((item) => item.id === setDef.listeningTestId) ??
    listeningPool[0];
  const readingTest =
    readingPool.find((item) => item.id === setDef.readingTestId) ??
    readingPool[0];
  const writingTest =
    writingPool.find((item) => item.id === setDef.writingTestId) ??
    writingPool[0];
  const speakingTest =
    speakingTests.find((item) => item.id === setDef.speakingTestId) ??
    speakingTests[0];

  if (!listeningTest || !readingTest || !writingTest || !speakingTest) {
    return null;
  }

  return {
    listeningTest,
    readingTest,
    writingTest,
    speakingTest,
  };
}

export function computeFullExamCombinedResults(params: {
  setDef: FullExamSetDefinition;
  session: FullExamSession;
  listeningTest: ListeningTest;
  readingTest: ReadingTest;
  writingTest: WritingTest;
  speakingTest: SpeakingTest;
}): FullExamCombinedResults {
  const { setDef, session, listeningTest, readingTest, writingTest, speakingTest } =
    params;
  const completedSet = new Set(session.completedStages);

  const listeningDone = completedSet.has('listening');
  const readingDone = completedSet.has('reading');
  const writingDone = completedSet.has('writing');
  const speakingDone = completedSet.has('speaking');

  // Listening
  const listeningScore = listeningDone
    ? calculateListeningScore(listeningTest, session.listeningAttempt.answers)
    : null;
  const listeningBand = listeningScore ? listeningScore.estimatedBand : null;

  // Reading
  const readingScore = readingDone
    ? calculateReadingScore(readingTest, session.readingAttempt.answers)
    : null;
  const readingBand = readingScore ? readingScore.estimatedBand : null;

  // Writing
  const task1Text = session.writingAttempt.responses[1] ?? '';
  const task2Text = session.writingAttempt.responses[2] ?? '';
  const writingTask1Words = countWords(task1Text);
  const writingTask2Words = countWords(task2Text);
  const writingReport = writingDone
    ? gradeWritingLocally({
        test: writingTest,
        responses: session.writingAttempt.responses,
      })
    : null;
  const writingBand = writingReport ? writingReport.overallBand : null;

  // Speaking
  const speakingReport = speakingDone
    ? gradeSpeakingLocally({
        test: speakingTest,
        part1Responses: session.speakingAttempt.part1Responses,
        part2Response: session.speakingAttempt.part2Response,
        part3Responses: session.speakingAttempt.part3Responses,
        attempt: session.speakingAttempt,
      })
    : null;
  const speakingBand = speakingReport ? speakingReport.overallBand : null;

  const overallBand = calculateOverallFullExamBand([
    listeningBand,
    readingBand,
    writingBand,
    speakingBand,
  ]);

  const modules: FullExamModuleResult[] = [
    {
      stage: 'listening',
      label: 'Listening',
      completed: listeningDone,
      band: listeningBand,
      primaryStatLabel: 'Raw Score',
      primaryStatValue: listeningScore
        ? `${listeningScore.rawScore} / ${listeningScore.maxScore}`
        : '—',
      detailLine: listeningScore
        ? `Strict audio-lock · ${listeningScore.rawScore} correct answer${listeningScore.rawScore === 1 ? '' : 's'}`
        : 'Not completed in this sitting',
    },
    {
      stage: 'reading',
      label: 'Reading',
      completed: readingDone,
      band: readingBand,
      primaryStatLabel: 'Raw Score',
      primaryStatValue: readingScore
        ? `${readingScore.rawScore} / ${readingScore.maxScore}`
        : '—',
      detailLine: readingScore
        ? `3 passages · ${readingScore.rawScore} correct answer${readingScore.rawScore === 1 ? '' : 's'}`
        : 'Not completed in this sitting',
    },
    {
      stage: 'writing',
      label: 'Writing',
      completed: writingDone,
      band: writingBand,
      primaryStatLabel: 'Word Count',
      primaryStatValue: writingDone
        ? `T1: ${writingTask1Words}w · T2: ${writingTask2Words}w`
        : '—',
      detailLine: writingReport
        ? `Task 1: Band ${writingReport.task1.taskBand.toFixed(1)} · Task 2: Band ${writingReport.task2.taskBand.toFixed(1)}`
        : 'Not completed in this sitting',
    },
    {
      stage: 'speaking',
      label: 'Speaking',
      completed: speakingDone,
      band: speakingBand,
      primaryStatLabel: 'Assessment',
      primaryStatValue: speakingReport?.performanceBadge ?? (speakingDone ? 'Evaluated' : '—'),
      detailLine: speakingReport
        ? `Fluency ${speakingReport.criteria.fluencyAndCoherence.toFixed(1)} · Lexical ${speakingReport.criteria.lexicalResource.toFixed(1)} · Grammar ${speakingReport.criteria.grammaticalRangeAndAccuracy.toFixed(1)}`
        : 'Not completed in this sitting',
    },
  ];

  return {
    sessionId: session.id,
    setId: setDef.id,
    setLabel: setDef.label,
    candidateName: session.candidateName.trim() || 'Candidate',
    candidateId: session.candidateId,
    completedAt: session.completedAt ?? new Date().toISOString(),
    overallBand,
    listeningBand,
    listeningCorrect: listeningScore?.rawScore ?? 0,
    listeningTotal: listeningScore?.maxScore ?? listeningTest.totalQuestions,
    readingBand,
    readingCorrect: readingScore?.rawScore ?? 0,
    readingTotal: readingScore?.maxScore ?? readingTest.totalQuestions,
    writingBand,
    writingReport,
    writingTask1Words,
    writingTask2Words,
    speakingBand,
    speakingReport,
    modules,
    completedStageCount: session.completedStages.length,
  };
}

export function buildFullExamWhatsAppMessage(
  results: FullExamCombinedResults
): string {
  const fmt = (val: number | null) =>
    typeof val === 'number' && Number.isFinite(val) ? `Band ${val.toFixed(1)}` : 'Not Taken';

  return [
    `Hi ET IELTS Expert Teacher, I just completed ${results.setLabel} (Full Mock Exam Simulation).`,
    ``,
    `Candidate: ${results.candidateName} (${results.candidateId})`,
    `Overall Band: ${fmt(results.overallBand)}`,
    `• Listening: ${fmt(results.listeningBand)} (${results.listeningCorrect}/${results.listeningTotal})`,
    `• Reading: ${fmt(results.readingBand)} (${results.readingCorrect}/${results.readingTotal})`,
    `• Writing: ${fmt(results.writingBand)} (T1: ${results.writingTask1Words}w, T2: ${results.writingTask2Words}w)`,
    `• Speaking: ${fmt(results.speakingBand)}`,
    ``,
    `Could you please review my overall performance and guide me on how to push higher?`,
  ].join('\n');
}

function getBrowserStorage(): KeyValueStorage | null {
  if (typeof window === 'undefined' || !window.localStorage) return null;
  return window.localStorage;
}

export function loadFullExamSession(
  storage: KeyValueStorage | null = getBrowserStorage()
): FullExamSession | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(FULL_EXAM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<FullExamSession>;
    if (
      !parsed ||
      typeof parsed.id !== 'string' ||
      typeof parsed.setId !== 'string' ||
      !FULL_EXAM_STAGE_ORDER.includes(parsed.currentStage as FullExamStage) ||
      !Array.isArray(parsed.completedStages) ||
      !parsed.listeningAttempt ||
      !parsed.readingAttempt ||
      !parsed.writingAttempt ||
      !parsed.speakingAttempt
    ) {
      return null;
    }
    return parsed as FullExamSession;
  } catch {
    return null;
  }
}

export function saveFullExamSession(
  session: FullExamSession,
  storage: KeyValueStorage | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(FULL_EXAM_STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearFullExamSession(
  storage: KeyValueStorage | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.removeItem(FULL_EXAM_STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

export function loadHallOfFame(
  storage: KeyValueStorage | null = getBrowserStorage()
): HallOfFameEntry[] {
  if (!storage) return [];
  try {
    const raw = storage.getItem(HALL_OF_FAME_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is HallOfFameEntry =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as HallOfFameEntry).sessionId === 'string' &&
        typeof (item as HallOfFameEntry).overallBand === 'number'
    );
  } catch {
    return [];
  }
}

export function saveHallOfFame(
  entries: HallOfFameEntry[],
  storage: KeyValueStorage | null = getBrowserStorage()
): void {
  if (!storage) return;
  try {
    storage.setItem(HALL_OF_FAME_STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage errors gracefully
  }
}

export function addHallOfFameEntry(
  entries: HallOfFameEntry[],
  results: FullExamCombinedResults
): HallOfFameEntry[] {
  if (typeof results.overallBand !== 'number' || !Number.isFinite(results.overallBand)) {
    return entries;
  }
  const entry: HallOfFameEntry = {
    sessionId: results.sessionId,
    candidateName: results.candidateName.trim() || 'Candidate',
    setLabel: results.setLabel,
    overallBand: results.overallBand,
    listeningBand: results.listeningBand,
    readingBand: results.readingBand,
    writingBand: results.writingBand,
    speakingBand: results.speakingBand,
    completedAt: results.completedAt,
  };
  const filtered = entries.filter((item) => item.sessionId !== entry.sessionId);
  return [entry, ...filtered]
    .sort((a, b) => {
      if (b.overallBand !== a.overallBand) return b.overallBand - a.overallBand;
      return b.completedAt.localeCompare(a.completedAt);
    })
    .slice(0, 25);
}
