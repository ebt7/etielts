import type {
  AnyIELTSTest,
  AppPortalMode,
  ReadingAttempt,
  ReadingTest,
  TestPreferences,
} from '../types/ielts';

const KEYS = {
  tests: 'ielts_cd_tests_v5',
  legacyTestsKeys: ['ielts_cd_tests_v4', 'ielts_cd_tests_v3', 'ielts_cd_tests_v2'],
  attemptPrefix: 'ielts_cd_reading_attempt_',
  activeTestId: 'ielts_cd_active_test_id_v2',
  portalMode: 'ielts_cd_portal_mode_v1',
  prefs: 'ielts_cd_prefs_v1',
};

const LEGACY_SEED_ID = 'ielts-academic-reading-mock-01';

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
        : test.durationMinutes * 60,
    activePartNumber: 1,
    activeQuestionNumber: firstQuestion,
    answers: {},
    flaggedQuestions: [],
    highlights: [],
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
    return raw === 'admin' ? 'admin' : 'student';
  } catch {
    return 'student';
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
    return parsed;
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

export function loadPreferences(): TestPreferences {
  try {
    const raw = window.localStorage.getItem(KEYS.prefs);
    if (!raw) {
      return { contrast: 'black-on-white', fontSize: 'standard' };
    }
    const parsed = JSON.parse(raw) as Partial<TestPreferences>;
    return {
      contrast: parsed.contrast ?? 'black-on-white',
      fontSize: parsed.fontSize ?? 'standard',
    };
  } catch {
    return { contrast: 'black-on-white', fontSize: 'standard' };
  }
}

export function savePreferences(prefs: TestPreferences): void {
  try {
    window.localStorage.setItem(KEYS.prefs, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
