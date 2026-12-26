import type {
  AnyIELTSTest,
  AppPortalMode,
  BrandAssets,
  ListeningAttempt,
  ListeningTest,
  ReadingAttempt,
  ReadingTest,
  SpeakingAttempt,
  SpeakingTest,
  TestPreferences,
  WritingAttempt,
  WritingTest,
} from '../types/ielts';
import { createInitialListeningAttempt } from './listeningEngine';
import { EXPERT_WHATSAPP_NUMBER } from './whatsapp';

const KEYS = {
  tests: 'ielts_cd_tests_v26',
  legacyTestsKeys: [
    'ielts_cd_tests_v25',
    'ielts_cd_tests_v24',
    'ielts_cd_tests_v23',
    'ielts_cd_tests_v22',
    'ielts_cd_tests_v21',
    'ielts_cd_tests_v20',
    'ielts_cd_tests_v19',
    'ielts_cd_tests_v18',
    'ielts_cd_tests_v17',
    'ielts_cd_tests_v16',
    'ielts_cd_tests_v15',
    'ielts_cd_tests_v14',
    'ielts_cd_tests_v13',
    'ielts_cd_tests_v12',
    'ielts_cd_tests_v11',
    'ielts_cd_tests_v10',
    'ielts_cd_tests_v9',
    'ielts_cd_tests_v8',
    'ielts_cd_tests_v7',
    'ielts_cd_tests_v6',
    'ielts_cd_tests_v5',
    'ielts_cd_tests_v4',
    'ielts_cd_tests_v3',
    'ielts_cd_tests_v2',
  ],
  attemptPrefix: 'ielts_cd_reading_attempt_',
  listeningAttemptPrefix: 'ielts_cd_listening_attempt_',
  writingAttemptPrefix: 'ielts_cd_writing_attempt_',
  speakingAttemptPrefix: 'ielts_cd_speaking_attempt_',
  activeTestId: 'ielts_cd_active_test_id_v2',
  portalMode: 'ielts_cd_portal_mode_v2',
  prefs: 'ielts_cd_prefs_v1',
  brandAssets: 'ielts_cd_brand_assets_v1',
};

export const DEFAULT_BRAND_ASSETS: BrandAssets = {
  logoUrl: '/assets/aistudio/ET_IELTS_Global_Learning_Logo_e626107c.png',
  studyAbroadBannerUrl:
    '/assets/aistudio/Study_Abroad__Dream_Bigger__Go_Global__2__15785aea.png',
  whatsAppNumber: EXPERT_WHATSAPP_NUMBER,
};

const LEGACY_SEED_ID = 'ielts-academic-reading-mock-01';
const READING_EXAM_SECONDS = 60 * 60;

export function createInitialAttempt(
  test: ReadingTest,
  overrideSeconds?: number
): ReadingAttempt {
  const firstQuestion =
    test.passages[0]?.questionGroups[0]?.questions[0]?.number ?? 1;
  return {
    id: `attempt-${Date.now()}`,
    testId: test.id,
    candidateName: 'Candidate',
    candidateId: 'IELTS-2026-048192',
    status: 'in_progress',
    remainingSeconds:
      typeof overrideSeconds === 'number' && !Number.isNaN(overrideSeconds)
        ? Math.max(0, Math.floor(overrideSeconds))
        : test.durationMinutes > 0
          ? Math.round(test.durationMinutes * 60)
          : READING_EXAM_SECONDS,
    activePartNumber: 1,
    activeQuestionNumber: firstQuestion,
    answers: {},
    flaggedQuestions: [],
    highlights: [],
    notes: [],
    startedAt: new Date().toISOString(),
  };
}

export function createInitialWritingAttempt(
  test: WritingTest,
  overrideSeconds?: number
): WritingAttempt {
  return {
    id: `writing-attempt-${Date.now()}`,
    testId: test.id,
    candidateName: 'Candidate',
    candidateId: 'IELTS-2026-048192',
    status: 'in_progress',
    remainingSeconds:
      typeof overrideSeconds === 'number' && !Number.isNaN(overrideSeconds)
        ? Math.max(0, Math.floor(overrideSeconds))
        : test.durationMinutes * 60,
    activeTaskNumber: 1,
    responses: {
      1: '',
      2: '',
    },
    gradingModel: 'et-smart-grader-v1',
    startedAt: new Date().toISOString(),
  };
}

export function loadAllTestPacks(seedTests: AnyIELTSTest[]): AnyIELTSTest[] {
  try {
    const raw = window.localStorage.getItem(KEYS.tests);
    if (!raw) {
      let initial = seedTests;
      const seedIds = new Set(seedTests.map((t) => t.id));
      const seenCustomIds = new Set<string>();
      const customPacks: AnyIELTSTest[] = [];
      for (const legacyKey of KEYS.legacyTestsKeys) {
        const legacyRaw = window.localStorage.getItem(legacyKey);
        if (!legacyRaw) continue;
        try {
          const legacyParsed = JSON.parse(legacyRaw) as AnyIELTSTest[];
          if (Array.isArray(legacyParsed)) {
            for (const pack of legacyParsed) {
              if (
                pack &&
                pack.id &&
                pack.id !== LEGACY_SEED_ID &&
                !seedIds.has(pack.id) &&
                !seenCustomIds.has(pack.id)
              ) {
                seenCustomIds.add(pack.id);
                customPacks.push(pack);
              }
            }
          }
        } catch {
          // Ignore malformed legacy payload
        }
      }
      if (customPacks.length > 0) {
        initial = [...seedTests, ...customPacks];
      }
      window.localStorage.setItem(KEYS.tests, JSON.stringify(initial));
      return initial;
    }
    const parsed = JSON.parse(raw) as AnyIELTSTest[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.setItem(KEYS.tests, JSON.stringify(seedTests));
      return seedTests;
    }
    return parsed;
  } catch {
    return seedTests;
  }
}

export function saveAllTestPacks(tests: AnyIELTSTest[]): void {
  try {
    window.localStorage.setItem(KEYS.tests, JSON.stringify(tests));
  } catch {
    // Ignore storage quota overflow gracefully
  }
}

export function loadActiveTestId(defaultId: string): string {
  try {
    return window.localStorage.getItem(KEYS.activeTestId) || defaultId;
  } catch {
    return defaultId;
  }
}

export function saveActiveTestId(testId: string): void {
  try {
    window.localStorage.setItem(KEYS.activeTestId, testId);
  } catch {
    // Ignore storage errors
  }
}

export function loadPortalMode(): AppPortalMode {
  try {
    const raw = window.localStorage.getItem(KEYS.portalMode);
    if (
      raw === 'admin' ||
      raw === 'student' ||
      raw === 'home' ||
      raw === 'speaking' ||
      raw === 'full-exam' ||
      raw === 'notes'
    ) {
      return raw;
    }
    return 'home';
  } catch {
    return 'home';
  }
}

export function savePortalMode(mode: AppPortalMode): void {
  try {
    window.localStorage.setItem(KEYS.portalMode, mode);
  } catch {
    // Ignore storage errors
  }
}

export function loadAttempt(
  test: ReadingTest,
  overrideSeconds?: number
): ReadingAttempt {
  const key = `${KEYS.attemptPrefix}${test.id}`;
  try {
    if (typeof overrideSeconds === 'number' && !Number.isNaN(overrideSeconds)) {
      const fresh = createInitialAttempt(test, overrideSeconds);
      saveAttempt(fresh);
      return fresh;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      const fresh = createInitialAttempt(test);
      saveAttempt(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as ReadingAttempt;
    if (!parsed || parsed.testId !== test.id) {
      const fresh = createInitialAttempt(test);
      saveAttempt(fresh);
      return fresh;
    }
    return {
      ...parsed,
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
    };
  } catch {
    return createInitialAttempt(test);
  }
}

export function saveAttempt(attempt: ReadingAttempt): void {
  try {
    window.localStorage.setItem(
      `${KEYS.attemptPrefix}${attempt.testId}`,
      JSON.stringify(attempt)
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadListeningAttempt(
  test: ListeningTest,
  overrideSeconds?: number
): ListeningAttempt {
  const key = `${KEYS.listeningAttemptPrefix}${test.id}`;
  try {
    if (typeof overrideSeconds === 'number' && !Number.isNaN(overrideSeconds)) {
      const fresh = createInitialListeningAttempt(test, {
        overrideSeconds,
        status: 'in_progress',
      });
      saveListeningAttempt(fresh);
      return fresh;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return createInitialListeningAttempt(test);
    }
    const parsed = JSON.parse(raw) as ListeningAttempt;
    if (!parsed || parsed.testId !== test.id) {
      return createInitialListeningAttempt(test);
    }
    return {
      ...parsed,
      examMode: parsed.examMode === 'practice' ? 'practice' : 'strict',
      volume:
        typeof parsed.volume === 'number'
          ? Math.max(0, Math.min(1, parsed.volume))
          : 0.85,
      highlights: Array.isArray(parsed.highlights) ? parsed.highlights : [],
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      flaggedQuestions: Array.isArray(parsed.flaggedQuestions)
        ? parsed.flaggedQuestions
        : [],
      completedParts: Array.isArray(parsed.completedParts)
        ? parsed.completedParts
        : [],
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
    };
  } catch {
    return createInitialListeningAttempt(test);
  }
}

export function saveListeningAttempt(attempt: ListeningAttempt): void {
  try {
    window.localStorage.setItem(
      `${KEYS.listeningAttemptPrefix}${attempt.testId}`,
      JSON.stringify(attempt)
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadWritingAttempt(
  test: WritingTest,
  overrideSeconds?: number
): WritingAttempt {
  const key = `${KEYS.writingAttemptPrefix}${test.id}`;
  try {
    if (typeof overrideSeconds === 'number' && !Number.isNaN(overrideSeconds)) {
      const fresh = createInitialWritingAttempt(test, overrideSeconds);
      saveWritingAttempt(fresh);
      return fresh;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      const fresh = createInitialWritingAttempt(test);
      saveWritingAttempt(fresh);
      return fresh;
    }
    const parsed = JSON.parse(raw) as WritingAttempt;
    if (!parsed || parsed.testId !== test.id) {
      const fresh = createInitialWritingAttempt(test);
      saveWritingAttempt(fresh);
      return fresh;
    }
    return {
      ...parsed,
      activeTaskNumber: parsed.activeTaskNumber === 2 ? 2 : 1,
      responses: {
        1: typeof parsed.responses?.[1] === 'string' ? parsed.responses[1] : '',
        2: typeof parsed.responses?.[2] === 'string' ? parsed.responses[2] : '',
      },
      gradingModel: parsed.gradingModel || 'et-smart-grader-v1',
    };
  } catch {
    return createInitialWritingAttempt(test);
  }
}

export function saveWritingAttempt(attempt: WritingAttempt): void {
  try {
    window.localStorage.setItem(
      `${KEYS.writingAttemptPrefix}${attempt.testId}`,
      JSON.stringify(attempt)
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function peekWritingAttempt(
  testId: string
): WritingAttempt | undefined {
  const key = `${KEYS.writingAttemptPrefix}${testId}`;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as WritingAttempt;
    if (!parsed || parsed.testId !== testId) return undefined;
    return {
      ...parsed,
      activeTaskNumber: parsed.activeTaskNumber === 2 ? 2 : 1,
      responses: {
        1: typeof parsed.responses?.[1] === 'string' ? parsed.responses[1] : '',
        2: typeof parsed.responses?.[2] === 'string' ? parsed.responses[2] : '',
      },
      gradingModel: parsed.gradingModel || 'et-smart-grader-v1',
    };
  } catch {
    return undefined;
  }
}

export function createInitialSpeakingAttempt(
  test: SpeakingTest
): SpeakingAttempt {
  return {
    id: `speaking-attempt-${Date.now()}`,
    testId: test.id,
    candidateName: 'Candidate',
    candidateId: 'IELTS-2026-048192',
    status: 'in_progress',
    activePartNumber: 1,
    activeQuestionIndexByPart: { 1: 0, 3: 0 },
    part1Responses: {},
    part2Notes: '',
    part2Response: '',
    part3Responses: {},
    gradingModel: 'et-smart-grader-v1',
    startedAt: new Date().toISOString(),
  };
}

function normalizeLoadedSpeakingAttempt(
  parsed: SpeakingAttempt,
  testId: string
): SpeakingAttempt {
  return {
    ...parsed,
    testId,
    activePartNumber:
      parsed.activePartNumber === 2 || parsed.activePartNumber === 3
        ? parsed.activePartNumber
        : 1,
    activeQuestionIndexByPart: {
      1:
        typeof parsed.activeQuestionIndexByPart?.[1] === 'number'
          ? Math.max(0, parsed.activeQuestionIndexByPart[1])
          : 0,
      3:
        typeof parsed.activeQuestionIndexByPart?.[3] === 'number'
          ? Math.max(0, parsed.activeQuestionIndexByPart[3])
          : 0,
    },
    part1Responses:
      parsed.part1Responses && typeof parsed.part1Responses === 'object'
        ? parsed.part1Responses
        : {},
    part2Notes: typeof parsed.part2Notes === 'string' ? parsed.part2Notes : '',
    part2Response:
      typeof parsed.part2Response === 'string' ? parsed.part2Response : '',
    part3Responses:
      parsed.part3Responses && typeof parsed.part3Responses === 'object'
        ? parsed.part3Responses
        : {},
    gradingModel: parsed.gradingModel || 'et-smart-grader-v1',
  };
}

export function loadSpeakingAttempt(test: SpeakingTest): SpeakingAttempt {
  const key = `${KEYS.speakingAttemptPrefix}${test.id}`;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return createInitialSpeakingAttempt(test);
    }
    const parsed = JSON.parse(raw) as SpeakingAttempt;
    if (!parsed || parsed.testId !== test.id) {
      return createInitialSpeakingAttempt(test);
    }
    return normalizeLoadedSpeakingAttempt(parsed, test.id);
  } catch {
    return createInitialSpeakingAttempt(test);
  }
}

export function saveSpeakingAttempt(attempt: SpeakingAttempt): void {
  try {
    window.localStorage.setItem(
      `${KEYS.speakingAttemptPrefix}${attempt.testId}`,
      JSON.stringify(attempt)
    );
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function peekSpeakingAttempt(
  testId: string
): SpeakingAttempt | undefined {
  const key = `${KEYS.speakingAttemptPrefix}${testId}`;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return undefined;
    const parsed = JSON.parse(raw) as SpeakingAttempt;
    if (!parsed || parsed.testId !== testId) return undefined;
    return normalizeLoadedSpeakingAttempt(parsed, testId);
  } catch {
    return undefined;
  }
}

export function loadPreferences(): TestPreferences {
  try {
    const raw = window.localStorage.getItem(KEYS.prefs);
    if (!raw) {
      return { contrast: 'black-on-white', fontSize: 'standard', language: 'en' };
    }
    const parsed = JSON.parse(raw) as Partial<TestPreferences>;
    return {
      contrast: parsed.contrast ?? 'black-on-white',
      fontSize: parsed.fontSize ?? 'standard',
      language: parsed.language ?? 'en',
    };
  } catch {
    return { contrast: 'black-on-white', fontSize: 'standard', language: 'en' };
  }
}

export function savePreferences(prefs: TestPreferences): void {
  try {
    window.localStorage.setItem(KEYS.prefs, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadBrandAssets(): BrandAssets {
  try {
    const raw = window.localStorage.getItem(KEYS.brandAssets);
    if (!raw) return DEFAULT_BRAND_ASSETS;
    const parsed = JSON.parse(raw) as Partial<BrandAssets>;
    return {
      logoUrl:
        typeof parsed.logoUrl === 'string' && parsed.logoUrl.trim()
          ? parsed.logoUrl.trim()
          : DEFAULT_BRAND_ASSETS.logoUrl,
      studyAbroadBannerUrl:
        typeof parsed.studyAbroadBannerUrl === 'string' &&
        parsed.studyAbroadBannerUrl.trim()
          ? parsed.studyAbroadBannerUrl.trim()
          : DEFAULT_BRAND_ASSETS.studyAbroadBannerUrl,
      whatsAppNumber:
        typeof parsed.whatsAppNumber === 'string' &&
        parsed.whatsAppNumber.trim() &&
        parsed.whatsAppNumber.trim() !== '+8801700000000'
          ? parsed.whatsAppNumber.trim()
          : DEFAULT_BRAND_ASSETS.whatsAppNumber,
    };
  } catch {
    return DEFAULT_BRAND_ASSETS;
  }
}

export function saveBrandAssets(assets: BrandAssets): void {
  try {
    window.localStorage.setItem(KEYS.brandAssets, JSON.stringify(assets));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
