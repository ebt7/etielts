import assert from 'node:assert/strict';
import test from 'node:test';
import {
  addHallOfFameEntry,
  buildFullExamWhatsAppMessage,
  calculateOverallFullExamBand,
  clearFullExamSession,
  FULL_EXAM_SETS,
  FULL_EXAM_STAGE_META,
  FULL_EXAM_STORAGE_KEY,
  getNextFullExamStage,
  loadFullExamSession,
  roundToOfficialIeltsBand,
  saveFullExamSession,
  type FullExamCombinedResults,
  type FullExamSession,
  type KeyValueStorage,
} from './fullExamEngine.ts';

function createMemoryStorage(): KeyValueStorage {
  const store = new Map<string, string>();
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    removeItem: (key) => {
      store.delete(key);
    },
  };
}

test('roundToOfficialIeltsBand applies official IELTS .25 / .75 rounding rules', () => {
  assert.equal(roundToOfficialIeltsBand(6.0), 6.0);
  assert.equal(roundToOfficialIeltsBand(6.125), 6.0);
  assert.equal(roundToOfficialIeltsBand(6.24), 6.0);
  assert.equal(roundToOfficialIeltsBand(6.25), 6.5);
  assert.equal(roundToOfficialIeltsBand(6.5), 6.5);
  assert.equal(roundToOfficialIeltsBand(6.625), 6.5);
  assert.equal(roundToOfficialIeltsBand(6.74), 6.5);
  assert.equal(roundToOfficialIeltsBand(6.75), 7.0);
  assert.equal(roundToOfficialIeltsBand(6.875), 7.0);
  assert.equal(roundToOfficialIeltsBand(9.4), 9.0);
  assert.equal(roundToOfficialIeltsBand(-1), 0);
});

test('calculateOverallFullExamBand averages available bands accurately', () => {
  assert.equal(calculateOverallFullExamBand([6.5, 6.5, 6.0, 6.0]), 6.5); // 6.25 -> 6.5
  assert.equal(calculateOverallFullExamBand([7.0, 7.0, 6.5, 6.0]), 6.5); // 6.625 -> 6.5
  assert.equal(calculateOverallFullExamBand([7.5, 7.0, 6.5, 6.0]), 7.0); // 6.75 -> 7.0
  assert.equal(calculateOverallFullExamBand([null, 7.0, 6.0, null]), 6.5);
  assert.equal(calculateOverallFullExamBand([null, null]), null);
});

test('getNextFullExamStage advances strictly in official 4-module order', () => {
  assert.equal(getNextFullExamStage('listening'), 'reading');
  assert.equal(getNextFullExamStage('reading'), 'writing');
  assert.equal(getNextFullExamStage('writing'), 'speaking');
  assert.equal(getNextFullExamStage('speaking'), null);
});

test('Full Exam sets and stage metadata never display the word Academic', () => {
  const combinedText = [
    ...FULL_EXAM_SETS.map((s) => `${s.label} ${s.subtitle}`),
    ...Object.values(FULL_EXAM_STAGE_META).map(
      (m) => `${m.label} ${m.durationLabel} ${m.shortDescription}`
    ),
  ]
    .join(' ')
    .toLowerCase();

  assert.equal(combinedText.includes('academic'), false);
});

test('Full Exam session persists, recovers from corruption, and clears cleanly', () => {
  const storage = createMemoryStorage();
  const sampleSession = {
    id: 'full-1',
    setId: 'full-exam-set-1',
    candidateName: 'Amina',
    candidateId: 'IELTS-2026-048192',
    phase: 'active',
    currentStage: 'reading',
    completedStages: ['listening'],
    intermissionNextStage: null,
    fullscreenRecommended: true,
    speakingRemainingSeconds: 840,
    startedAt: '2026-12-26T00:00:00.000Z',
    updatedAt: '2026-12-26T00:32:00.000Z',
    listeningAttempt: {},
    readingAttempt: {},
    writingAttempt: {},
    speakingAttempt: {},
  } as unknown as FullExamSession;

  saveFullExamSession(sampleSession, storage);
  const loaded = loadFullExamSession(storage);
  assert.equal(loaded?.id, 'full-1');
  assert.equal(loaded?.currentStage, 'reading');
  assert.deepEqual(loaded?.completedStages, ['listening']);

  storage.setItem(FULL_EXAM_STORAGE_KEY, '{bad-json');
  assert.equal(loadFullExamSession(storage), null);

  clearFullExamSession(storage);
  assert.equal(loadFullExamSession(storage), null);
});

test('Hall of Fame sorts by band descending and WhatsApp message includes all 4 modules without Academic', () => {
  const makeRes = (
    sessionId: string,
    candidateName: string,
    overallBand: number
  ): FullExamCombinedResults => ({
    sessionId,
    setId: 'full-exam-set-1',
    setLabel: 'Full Exam Set 1',
    candidateName,
    candidateId: 'IELTS-2026-048192',
    completedAt: '2026-12-26T01:00:00.000Z',
    overallBand,
    listeningBand: 7.5,
    listeningCorrect: 32,
    listeningTotal: 40,
    readingBand: 8.0,
    readingCorrect: 35,
    readingTotal: 40,
    writingBand: 7.0,
    writingReport: null,
    writingTask1Words: 175,
    writingTask2Words: 280,
    speakingBand: 7.5,
    speakingReport: null,
    modules: [],
    completedStageCount: 4,
  });

  let hof = addHallOfFameEntry([], makeRes('s1', 'Rafi', 6.5));
  hof = addHallOfFameEntry(hof, makeRes('s2', 'Nadia', 8.0));
  hof = addHallOfFameEntry(hof, makeRes('s1', 'Rafi Updated', 7.0));
  assert.equal(hof.length, 2);
  assert.equal(hof[0].candidateName, 'Nadia');
  assert.equal(hof[1].candidateName, 'Rafi Updated');

  const msg = buildFullExamWhatsAppMessage(makeRes('s2', 'Nadia', 7.5));
  assert.ok(msg.includes('Overall Band: Band 7.5'));
  assert.ok(msg.includes('Listening: Band 7.5'));
  assert.ok(msg.includes('Reading: Band 8.0'));
  assert.ok(msg.includes('Writing: Band 7.0'));
  assert.ok(msg.includes('Speaking: Band 7.5'));
  assert.equal(msg.toLowerCase().includes('academic'), false);
});
