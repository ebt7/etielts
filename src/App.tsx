import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AdminPanel } from './components/AdminPanel';
import { BottomNavBar } from './components/BottomNavBar';
import { HelpModal } from './components/HelpModal';
import { PassagePane } from './components/PassagePane';
import { QuestionsPane } from './components/QuestionsPane';
import { ResultsView } from './components/ResultsView';
import { StudentModuleView } from './components/StudentModuleView';
import { SubmitModal } from './components/SubmitModal';
import { TopHeaderBar } from './components/TopHeaderBar';
import { INITIAL_MOCK_TESTS, MOCK_TEST_1 } from './data/initialTests';
import type {
  AnyIELTSTest,
  AppPortalMode,
  HighlightRange,
  ReadingAttempt,
  ReadingTest,
  TestPreferences,
} from './types/ielts';
import {
  calculateReadingScore,
  clearHighlightsInRange,
  findPartForQuestion,
  isQuestionAnswered,
  mergeOrAddHighlight,
  removeHighlightById,
} from './utils/readingEngine';
import {
  createInitialAttempt,
  loadActiveTestId,
  loadAllTestPacks,
  loadAttempt,
  loadPortalMode,
  loadPreferences,
  saveActiveTestId,
  saveAllTestPacks,
  saveAttempt,
  savePortalMode,
  savePreferences,
} from './utils/storage';
import { FONT_SCALES, THEME_PALETTES } from './utils/themeTokens';

function getOptionalTimerQueryOverride(): number | undefined {
  if (typeof window === 'undefined') return undefined;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('seconds');
  if (!raw) return undefined;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export default function App() {
  const [tests, setTests] = useState<AnyIELTSTest[]>(() =>
    loadAllTestPacks(INITIAL_MOCK_TESTS)
  );
  const [portalMode, setPortalMode] = useState<AppPortalMode>(() =>
    loadPortalMode()
  );
  const [activeTestId, setActiveTestId] = useState<string>(() =>
    loadActiveTestId(MOCK_TEST_1.id)
  );

  const activeTest = useMemo(
    () => tests.find((t) => t.id === activeTestId) ?? tests[0] ?? MOCK_TEST_1,
    [tests, activeTestId]
  );

  const activeReadingTest: ReadingTest =
    activeTest.module === 'reading' ? activeTest : MOCK_TEST_1;

  const [attempt, setAttempt] = useState<ReadingAttempt>(() =>
    loadAttempt(activeReadingTest, getOptionalTimerQueryOverride())
  );
  const [prefs, setPrefs] = useState<TestPreferences>(() => loadPreferences());
  const [timerHidden, setTimerHidden] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [splitPercent, setSplitPercent] = useState(50);

  const questionsPaneRef = useRef<HTMLElement | null>(null);
  const pendingScrollQuestionRef = useRef<number | null>(null);
  const isResizingRef = useRef(false);

  const palette = THEME_PALETTES[prefs.contrast];
  const fontScale = FONT_SCALES[prefs.fontSize];

  useEffect(() => {
    saveAllTestPacks(tests);
  }, [tests]);

  useEffect(() => {
    savePortalMode(portalMode);
  }, [portalMode]);

  useEffect(() => {
    saveActiveTestId(activeTest.id);
  }, [activeTest.id]);

  // Reload attempt whenever switching to a different Reading test
  useEffect(() => {
    if (activeTest.module === 'reading' && attempt.testId !== activeTest.id) {
      setAttempt(loadAttempt(activeTest));
      setIsSubmitModalOpen(false);
      setTimerPaused(false);
    }
  }, [activeTest, attempt.testId]);

  // Persist current Reading attempt whenever it changes
  useEffect(() => {
    saveAttempt(attempt);
  }, [attempt]);

  // Persist preferences whenever they change
  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  const submitAttempt = useCallback(() => {
    setIsSubmitModalOpen(false);
    setTimerPaused(false);
    setAttempt((prev) => {
      if (prev.status === 'submitted') return prev;
      const scoreSummary = calculateReadingScore(activeReadingTest, prev.answers);
      return {
        ...prev,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
        scoreSummary,
      };
    });
  }, [activeReadingTest]);

  // Live 1-second countdown timer (only runs when Student is actively taking a Reading test and not paused)
  useEffect(() => {
    if (
      portalMode !== 'student' ||
      activeTest.module !== 'reading' ||
      attempt.status === 'submitted' ||
      timerPaused
    ) {
      return;
    }
    const interval = window.setInterval(() => {
      setAttempt((prev) => {
        if (prev.status === 'submitted') return prev;
        if (prev.remainingSeconds <= 1) {
          const scoreSummary = calculateReadingScore(activeReadingTest, prev.answers);
          return {
            ...prev,
            remainingSeconds: 0,
            status: 'submitted',
            submittedAt: new Date().toISOString(),
            scoreSummary,
          };
        }
        return {
          ...prev,
          remainingSeconds: prev.remainingSeconds - 1,
        };
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [portalMode, activeTest.module, attempt.status, timerPaused, activeReadingTest]);

  // Smooth scroll to selected question when switching parts or clicking palette
  const scrollToQuestion = useCallback((questionNumber: number) => {
    const pane = questionsPaneRef.current;
    if (!pane) return;
    const target = pane.querySelector(
      `[data-question-number="${questionNumber}"]`
    ) as HTMLElement | null;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, []);

  useEffect(() => {
    if (pendingScrollQuestionRef.current !== null) {
      const targetQ = pendingScrollQuestionRef.current;
      pendingScrollQuestionRef.current = null;
      window.requestAnimationFrame(() => scrollToQuestion(targetQ));
    }
  }, [attempt.activePartNumber, scrollToQuestion]);

  // Resizable split-pane drag handlers
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizingRef.current) return;
      const pct = (e.clientX / window.innerWidth) * 100;
      setSplitPercent(Math.max(30, Math.min(70, pct)));
    };
    const handleMouseUp = () => {
      isResizingRef.current = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  const currentPassage =
    activeReadingTest.passages.find(
      (p) => p.partNumber === attempt.activePartNumber
    ) ?? activeReadingTest.passages[0];

  const handleSelectPart = (partNumber: 1 | 2 | 3) => {
    const passage = activeReadingTest.passages.find(
      (p) => p.partNumber === partNumber
    );
    const firstQ = passage?.questionGroups[0]?.questions[0]?.number ?? 1;
    pendingScrollQuestionRef.current = firstQ;
    setAttempt((prev) => ({
      ...prev,
      activePartNumber: partNumber,
      activeQuestionNumber: firstQ,
    }));
  };

  const handleSelectQuestion = (questionNumber: number) => {
    const targetPart = findPartForQuestion(activeReadingTest, questionNumber);
    if (targetPart !== attempt.activePartNumber) {
      pendingScrollQuestionRef.current = questionNumber;
    } else {
      scrollToQuestion(questionNumber);
    }
    setAttempt((prev) => ({
      ...prev,
      activePartNumber: targetPart,
      activeQuestionNumber: questionNumber,
    }));
  };

  const handleAnswerChange = (questionNumber: number, value: string) => {
    setAttempt((prev) => ({
      ...prev,
      activeQuestionNumber: questionNumber,
      answers: {
        ...prev.answers,
        [questionNumber]: value,
      },
    }));
  };

  const handleToggleFlag = (questionNumber: number) => {
    setAttempt((prev) => {
      const exists = prev.flaggedQuestions.includes(questionNumber);
      return {
        ...prev,
        flaggedQuestions: exists
          ? prev.flaggedQuestions.filter((q) => q !== questionNumber)
          : [...prev.flaggedQuestions, questionNumber],
      };
    });
  };

  const handleAddHighlight = (range: Omit<HighlightRange, 'id'>) => {
    setAttempt((prev) => ({
      ...prev,
      highlights: mergeOrAddHighlight(prev.highlights, range),
    }));
  };

  const handleClearHighlightById = (highlightId: string) => {
    setAttempt((prev) => ({
      ...prev,
      highlights: removeHighlightById(prev.highlights, highlightId),
    }));
  };

  const handleClearHighlightsInRange = (
    paragraphId: string,
    startOffset: number,
    endOffset: number
  ) => {
    setAttempt((prev) => ({
      ...prev,
      highlights: clearHighlightsInRange(
        prev.highlights,
        paragraphId,
        startOffset,
        endOffset
      ),
    }));
  };

  const handleClearParagraphHighlights = (paragraphId: string) => {
    setAttempt((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((h) => h.paragraphId !== paragraphId),
    }));
  };

  const handleRetake = () => {
    const fresh = createInitialAttempt(activeReadingTest);
    setAttempt(fresh);
    setIsSubmitModalOpen(false);
    setTimerPaused(false);
  };

  const handleSaveTestPack = (saved: AnyIELTSTest) => {
    setTests((prev) => {
      const exists = prev.some((t) => t.id === saved.id);
      if (exists) {
        return prev.map((t) => (t.id === saved.id ? saved : t));
      }
      return [saved, ...prev];
    });
  };

  const handleDeleteTestPack = (testId: string) => {
    setTests((prev) => {
      const remaining = prev.filter((t) => t.id !== testId);
      const nextList = remaining.length > 0 ? remaining : INITIAL_MOCK_TESTS;
      if (activeTestId === testId) {
        setActiveTestId(nextList[0].id);
      }
      return nextList;
    });
  };

  const handleLaunchInStudentPortal = (testId: string) => {
    const target = tests.find((t) => t.id === testId);
    if (!target) return;
    setActiveTestId(testId);
    setPortalMode('student');
    if (target.module === 'reading') {
      setAttempt(loadAttempt(target));
    }
  };

  const selectorTests = useMemo(() => {
    const published = tests.filter((t) => t.status === 'published');
    if (published.some((t) => t.id === activeTest.id)) {
      return published;
    }
    return [activeTest, ...published];
  }, [tests, activeTest]);

  const answeredCount = Object.values(attempt.answers).filter((v) =>
    isQuestionAnswered(v)
  ).length;

  return (
    <div
      className={`h-screen w-full flex flex-col overflow-hidden ${palette.appBg}`}
      data-contrast={prefs.contrast}
      data-font-size={prefs.fontSize}
    >
      <TopHeaderBar
        portalMode={portalMode}
        onChangePortalMode={setPortalMode}
        availableTests={selectorTests}
        activeTestId={activeTest.id}
        activeTestModule={activeTest.module}
        onSelectActiveTest={(testId) => {
          setActiveTestId(testId);
          const chosen = tests.find((t) => t.id === testId);
          if (chosen?.module === 'reading') {
            setAttempt(loadAttempt(chosen));
          }
          setTimerPaused(false);
        }}
        candidateId={attempt.candidateId}
        remainingSeconds={attempt.remainingSeconds}
        timerHidden={timerHidden}
        onToggleTimerHidden={() => setTimerHidden((v) => !v)}
        timerPaused={timerPaused}
        onToggleTimerPaused={() => setTimerPaused((v) => !v)}
        fontSize={prefs.fontSize}
        onChangeFontSize={(fontSize) =>
          setPrefs((prev) => ({ ...prev, fontSize }))
        }
        contrast={prefs.contrast}
        onChangeContrast={(contrast) =>
          setPrefs((prev) => ({ ...prev, contrast }))
        }
        onOpenHelp={() => setIsHelpOpen(true)}
        palette={palette}
        isSubmitted={attempt.status === 'submitted'}
      />

      {portalMode === 'admin' ? (
        <AdminPanel
          tests={tests}
          onSaveTest={handleSaveTestPack}
          onDeleteTest={handleDeleteTestPack}
          onLaunchInStudentPortal={handleLaunchInStudentPortal}
          palette={palette}
        />
      ) : activeTest.module !== 'reading' ? (
        <StudentModuleView
          test={activeTest}
          onBackToReading={() => {
            const firstReading =
              tests.find((t) => t.module === 'reading') ?? MOCK_TEST_1;
            setActiveTestId(firstReading.id);
          }}
          palette={palette}
        />
      ) : attempt.status === 'submitted' ? (
        <ResultsView
          test={activeReadingTest}
          attempt={attempt}
          onRetake={handleRetake}
          palette={palette}
        />
      ) : (
        <>
          {/* Official CD-IELTS Split-Pane Workspace */}
          <main className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden">
            {/* Left Pane: Passage */}
            <div
              className="h-1/2 md:h-full min-h-0 overflow-hidden"
              style={{ width: undefined, flexBasis: `${splitPercent}%` }}
            >
              <PassagePane
                passage={currentPassage}
                highlights={attempt.highlights}
                onAddHighlight={handleAddHighlight}
                onClearHighlightById={handleClearHighlightById}
                onClearHighlightsInRange={handleClearHighlightsInRange}
                onClearParagraphHighlights={handleClearParagraphHighlights}
                palette={palette}
                fontScale={fontScale}
              />
            </div>

            {/* Resizable Divider */}
            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize reading passage and questions panes"
              onMouseDown={() => {
                isResizingRef.current = true;
              }}
              className={`hidden md:flex w-1.5 shrink-0 items-center justify-center cursor-col-resize border-x ${palette.border} ${palette.headerBg}`}
              title="Drag to resize panes"
            >
              <div className="w-0.5 h-10 bg-gray-400/70" />
            </div>

            {/* Right Pane: Questions */}
            <div className="h-1/2 md:h-full min-h-0 overflow-hidden flex-1 border-t md:border-t-0">
              <QuestionsPane
                passage={currentPassage}
                answers={attempt.answers}
                flaggedQuestions={attempt.flaggedQuestions}
                activeQuestionNumber={attempt.activeQuestionNumber}
                onSelectQuestion={handleSelectQuestion}
                onAnswerChange={handleAnswerChange}
                onToggleFlag={handleToggleFlag}
                palette={palette}
                fontScale={fontScale}
                paneRef={questionsPaneRef}
              />
            </div>
          </main>

          <BottomNavBar
            test={activeReadingTest}
            activePartNumber={attempt.activePartNumber}
            activeQuestionNumber={attempt.activeQuestionNumber}
            answers={attempt.answers}
            flaggedQuestions={attempt.flaggedQuestions}
            onSelectPart={handleSelectPart}
            onSelectQuestion={handleSelectQuestion}
            onToggleFlag={handleToggleFlag}
            onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
            palette={palette}
          />
        </>
      )}

      <SubmitModal
        isOpen={isSubmitModalOpen}
        totalQuestions={activeReadingTest.totalQuestions}
        answeredCount={answeredCount}
        flaggedCount={attempt.flaggedQuestions.length}
        onCancel={() => setIsSubmitModalOpen(false)}
        onConfirmSubmit={submitAttempt}
        palette={palette}
      />

      <HelpModal
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        palette={palette}
      />
    </div>
  );
}
