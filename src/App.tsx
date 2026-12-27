import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';
import type { DnaTab } from './components/IeltsDnaWorkspace';
import { BottomNavBar } from './components/BottomNavBar';
import { HelpModal } from './components/HelpModal';
import {
  resetAnnotationSelectionGuard,
  type TextAnnotationTrigger,
} from './components/HighlightableText';
import { IeltsLocalChatbot } from './components/IeltsLocalChatbot.jsx';
import { LandingHomePage } from './components/LandingHomePage';
import { ListeningBottomNavBar } from './components/ListeningBottomNavBar';
import { ListeningLibraryLobby } from './components/ListeningLibraryLobby';
import { ListeningResultsView } from './components/ListeningResultsView';
import { ListeningSubmitModal } from './components/ListeningSubmitModal';
import { ListeningWorkspace } from './components/ListeningWorkspace';
import { PassagePane } from './components/PassagePane';
import { QuestionsPane } from './components/QuestionsPane';
import { RestartModal } from './components/RestartModal';
import { RestrictedAccessModal } from './components/RestrictedAccessModal';
import { ResultsView } from './components/ResultsView';
import { SidebarNav, type SidebarToolKey } from './components/SidebarNav';
import { StudentModuleView } from './components/StudentModuleView';

const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((m) => ({ default: m.AdminPanel }))
);
const IeltsDnaWorkspace = lazy(() =>
  import('./components/IeltsDnaWorkspace').then((m) => ({
    default: m.IeltsDnaWorkspace,
  }))
);
const FullExamRunner = lazy(() =>
  import('./components/FullExamRunner').then((m) => ({
    default: m.FullExamRunner,
  }))
);
const NotesWorkspace = lazy(() =>
  import('./components/NotesWorkspace').then((m) => ({
    default: m.NotesWorkspace,
  }))
);
const SpeakingWorkspace = lazy(() =>
  import('./components/SpeakingWorkspace').then((m) => ({
    default: m.SpeakingWorkspace,
  }))
);
import {
  AnnotationToolbar,
  StudyNotesOverlay,
} from './components/StudyNoteOverlay';
import { SubmitModal } from './components/SubmitModal';
import { TopHeaderBar } from './components/TopHeaderBar';
import { WritingBottomNavBar } from './components/WritingBottomNavBar';
import { WritingLibraryLobby } from './components/WritingLibraryLobby';
import { WritingResultsView } from './components/WritingResultsView';
import { WritingSubmitModal } from './components/WritingSubmitModal';
import { WritingWorkspace } from './components/WritingWorkspace';
import {
  INITIAL_MOCK_TESTS,
  LISTENING_MOCK_TEST_1,
  MOCK_TEST_1,
  SAMPLE_WRITING_TEST_1,
} from './data/initialTests';
import type { ThoughtBridgeCategory } from './data/bdThoughtBridge';
import { SPEAKING_MOCK_TESTS } from './data/speakingMockTests';
import { useListeningAudio } from './hooks/useListeningAudio';
import type {
  AnnotationPane,
  AnyIELTSTest,
  AppPortalMode,
  AppSection,
  BrandAssets,
  ListeningAttempt,
  ListeningExamMode,
  ListeningTest,
  PartNumber4,
  QuestionGroup,
  ReadingAttempt,
  ReadingTest,
  SpeakingTest,
  StudyNote,
  TestPreferences,
  WritingAttempt,
  WritingTest,
} from './types/ielts';
import {
  addHighlightWithMeta,
  clearAnnotationsForPane,
  clearSingleHighlightAndOrphanNotes,
  countAnnotationsInPane,
  isNoteInPartAndPane,
} from './utils/annotations';
import {
  calculateListeningScore,
  createInitialListeningAttempt,
  findPartForListeningQuestion,
} from './utils/listeningEngine';
import {
  calculateReadingScore,
  findPartForQuestion,
  isQuestionAnswered,
} from './utils/readingEngine';
import { assignDraggableItemToSlot } from './utils/readingInteractions';
import {
  createInitialAttempt,
  createInitialWritingAttempt,
  DEFAULT_BRAND_ASSETS,
  loadActiveTestId,
  loadAllTestPacks,
  loadAttempt,
  loadBrandAssets,
  loadListeningAttempt,
  loadPortalMode,
  loadPreferences,
  loadWritingAttempt,
  peekWritingAttempt,
  saveActiveTestId,
  saveAllTestPacks,
  saveAttempt,
  saveBrandAssets,
  saveListeningAttempt,
  savePortalMode,
  savePreferences,
  saveWritingAttempt,
} from './utils/storage';
import { FONT_SCALES, THEME_PALETTES } from './utils/themeTokens';
import { sortSpeakingTestsSerially } from './utils/speakingEngine';
import { countWords } from './utils/writingEngine';
import { getWritingTaskMinWords } from './utils/writingLibrary';
import {
  gradeWritingLocally,
  LOCAL_GRADING_ENGINE_ID,
} from './utils/localGrader';
import {
  recordListeningDiagnostic,
  recordReadingDiagnostic,
} from './utils/weaknessDiagnostic';
import {
  loadSidebarExpandedPref,
  saveSidebarExpandedPref,
} from './utils/notesStore';
import { isAdminAuthenticated, logoutAdmin } from './utils/adminAuth';
import { sanitizeImageUrl } from './utils/urlSafety';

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
    loadAllTestPacks([...INITIAL_MOCK_TESTS, ...SPEAKING_MOCK_TESTS])
  );
  const [portalMode, setPortalMode] = useState<AppPortalMode>(() => {
    const initialMode = loadPortalMode();
    if (initialMode === 'admin' && !isAdminAuthenticated()) {
      return 'home';
    }
    return initialMode;
  });
  const [brandAssets, setBrandAssets] = useState<BrandAssets>(() =>
    loadBrandAssets()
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

  const activeListeningTest: ListeningTest =
    activeTest.module === 'listening' ? activeTest : LISTENING_MOCK_TEST_1;

  const activeWritingTest: WritingTest =
    activeTest.module === 'writing' ? activeTest : SAMPLE_WRITING_TEST_1;

  const [attempt, setAttempt] = useState<ReadingAttempt>(() =>
    loadAttempt(activeReadingTest, getOptionalTimerQueryOverride())
  );
  const [listeningAttempt, setListeningAttempt] = useState<ListeningAttempt>(
    () =>
      loadListeningAttempt(activeListeningTest, getOptionalTimerQueryOverride())
  );
  const [listeningExamModePref, setListeningExamModePref] =
    useState<ListeningExamMode>(() => listeningAttempt.examMode);
  const [listeningVolume, setListeningVolume] = useState<number>(
    () => listeningAttempt.volume
  );
  const [writingAttempt, setWritingAttempt] = useState<WritingAttempt>(() =>
    loadWritingAttempt(activeWritingTest, getOptionalTimerQueryOverride())
  );
  const [prefs, setPrefs] = useState<TestPreferences>(() => loadPreferences());
  const [timerHidden, setTimerHidden] = useState(false);
  const [timerPaused, setTimerPaused] = useState(false);
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isListeningSubmitModalOpen, setIsListeningSubmitModalOpen] =
    useState(false);
  const [isWritingSubmitModalOpen, setIsWritingSubmitModalOpen] = useState(false);
  const [writingLastSavedAt, setWritingLastSavedAt] = useState<string | null>(
    null
  );
  const [writingViewMode, setWritingViewMode] = useState<'library' | 'workspace'>(
    'library'
  );
  const [speakingLaunchWorkspace, setSpeakingLaunchWorkspace] = useState(false);
  const [speakingViewResetTick, setSpeakingViewResetTick] = useState(0);
  const [isRestartModalOpen, setIsRestartModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isRestrictedModalOpen, setIsRestrictedModalOpen] = useState(false);
  const [diagnosticVersion, setDiagnosticVersion] = useState(0);
  const [isDesktopSidebarExpanded, setIsDesktopSidebarExpanded] = useState<boolean>(
    () => loadSidebarExpandedPref()
  );
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [activeSidebarTool, setActiveSidebarTool] =
    useState<SidebarToolKey | null>(null);
  const [thoughtBridgeState, setThoughtBridgeState] = useState<{
    isOpen: boolean;
    initialTab: DnaTab;
  }>({
    isOpen: false,
    initialTab: 'overview',
  });
  const [splitPercent, setSplitPercent] = useState(50);
  const [isResizing, setIsResizing] = useState(false);

  // Matching Headings Click-to-Assign selection state
  const [selectedHeading, setSelectedHeading] = useState<{
    groupId: string;
    key: string;
  } | null>(null);

  // Shared Highlight & Note floating context toolbar (works in Reading & Listening)
  const [annotationToolbar, setAnnotationToolbar] =
    useState<TextAnnotationTrigger | null>(null);

  const workspaceRef = useRef<HTMLElement | null>(null);
  const passagePaneRef = useRef<HTMLElement | null>(null);
  const questionsPaneRef = useRef<HTMLElement | null>(null);
  const listeningPaneRef = useRef<HTMLDivElement | null>(null);
  const pendingScrollQuestionRef = useRef<number | null>(null);
  const pendingListeningStartPartRef = useRef<PartNumber4 | null>(null);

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

  // Reload Reading attempt whenever switching to a different Reading test
  useEffect(() => {
    if (activeTest.module === 'reading' && attempt.testId !== activeTest.id) {
      setAttempt(loadAttempt(activeTest));
      setIsSubmitModalOpen(false);
      setTimerPaused(false);
      setSelectedHeading(null);
      setAnnotationToolbar(null);
    }
  }, [activeTest, attempt.testId]);

  // Reload Listening attempt whenever switching to a different Listening test
  useEffect(() => {
    if (
      activeTest.module === 'listening' &&
      listeningAttempt.testId !== activeTest.id
    ) {
      const loaded = loadListeningAttempt(activeTest);
      setListeningAttempt(loaded);
      setListeningExamModePref(loaded.examMode);
      setListeningVolume(loaded.volume);
      setIsListeningSubmitModalOpen(false);
      setTimerPaused(false);
      setAnnotationToolbar(null);
    }
  }, [activeTest, listeningAttempt.testId]);

  // Reload Writing attempt whenever switching to a different Writing test
  useEffect(() => {
    if (
      activeTest.module === 'writing' &&
      writingAttempt.testId !== activeTest.id
    ) {
      setWritingAttempt(loadWritingAttempt(activeTest));
      setIsWritingSubmitModalOpen(false);
      setTimerPaused(false);
    }
  }, [activeTest, writingAttempt.testId]);

  // Persist current Reading attempt whenever it changes
  useEffect(() => {
    saveAttempt(attempt);
  }, [attempt]);

  // Persist current Listening attempt whenever it changes
  useEffect(() => {
    saveListeningAttempt(listeningAttempt);
  }, [listeningAttempt]);

  // Record cumulative Reading question-type accuracy upon submission (idempotent by attempt.id)
  useEffect(() => {
    if (
      attempt.status === 'submitted' &&
      attempt.scoreSummary &&
      attempt.testId === activeReadingTest.id
    ) {
      const { didRecord } = recordReadingDiagnostic(activeReadingTest, attempt);
      if (didRecord) {
        setDiagnosticVersion((v) => v + 1);
      }
    }
  }, [activeReadingTest, attempt]);

  // Record cumulative Listening question-type accuracy upon submission (idempotent by attempt.id)
  useEffect(() => {
    if (
      listeningAttempt.status === 'submitted' &&
      listeningAttempt.scoreSummary &&
      listeningAttempt.testId === activeListeningTest.id
    ) {
      const { didRecord } = recordListeningDiagnostic(
        activeListeningTest,
        listeningAttempt
      );
      if (didRecord) {
        setDiagnosticVersion((v) => v + 1);
      }
    }
  }, [activeListeningTest, listeningAttempt]);

  // Persist current Writing attempt whenever it changes (skip untouched idle fresh attempts on lobby)
  useEffect(() => {
    if (
      writingViewMode === 'workspace' ||
      writingAttempt.status === 'submitted' ||
      writingAttempt.responses[1].trim().length > 0 ||
      writingAttempt.responses[2].trim().length > 0
    ) {
      saveWritingAttempt(writingAttempt);
    }
  }, [writingAttempt, writingViewMode]);

  // Persist preferences whenever they change
  useEffect(() => {
    savePreferences(prefs);
  }, [prefs]);

  // Dismiss floating highlight/note toolbar on outside mousedown or part change
  useEffect(() => {
    const handleOutsideMouseDown = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest('[data-highlight-toolbar="true"]')) {
        return;
      }
      setAnnotationToolbar(null);
    };
    window.addEventListener('mousedown', handleOutsideMouseDown);
    return () => window.removeEventListener('mousedown', handleOutsideMouseDown);
  }, []);

  useEffect(() => {
    setAnnotationToolbar(null);
    setSelectedHeading(null);
  }, [
    attempt.activePartNumber,
    attempt.testId,
    listeningAttempt.activePartNumber,
    listeningAttempt.testId,
    listeningAttempt.status,
  ]);

  const isListeningExamRunning =
    portalMode === 'student' &&
    activeTest.module === 'listening' &&
    listeningAttempt.status === 'in_progress';

  const listeningAudio = useListeningAudio({
    test: activeListeningTest,
    active: isListeningExamRunning,
    examMode: listeningAttempt.examMode,
    volume: listeningVolume,
    onPartChange: (partNumber) => {
      setListeningAttempt((prev) =>
        prev.activePartNumber === partNumber
          ? prev
          : { ...prev, activePartNumber: partNumber }
      );
    },
    onPartCompleted: (partNumber) => {
      setListeningAttempt((prev) =>
        prev.completedParts.includes(partNumber)
          ? prev
          : { ...prev, completedParts: [...prev.completedParts, partNumber] }
      );
    },
  });

  const listeningStopRef = useRef(listeningAudio.stopAll);
  listeningStopRef.current = listeningAudio.stopAll;

  const listeningStartFromPartRef = useRef(listeningAudio.startFromPart);
  listeningStartFromPartRef.current = listeningAudio.startFromPart;

  // Trigger audio playback right after entering an in-progress Listening session
  useEffect(() => {
    if (
      isListeningExamRunning &&
      pendingListeningStartPartRef.current !== null
    ) {
      const startPart = pendingListeningStartPartRef.current;
      pendingListeningStartPartRef.current = null;
      listeningStartFromPartRef.current(startPart);
    }
  }, [isListeningExamRunning]);

  const submitListeningAttempt = useCallback(() => {
    setIsListeningSubmitModalOpen(false);
    setTimerPaused(false);
    setAnnotationToolbar(null);
    listeningStopRef.current();
    setListeningAttempt((prev) => {
      if (prev.status === 'submitted') return prev;
      const scoreSummary = calculateListeningScore(
        activeListeningTest,
        prev.answers,
        prev.flaggedQuestions
      );
      return {
        ...prev,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
        scoreSummary,
      };
    });
  }, [activeListeningTest]);

  // Live 1-second countdown timer for Listening exam (32:00, auto-submits at 00:00)
  useEffect(() => {
    if (!isListeningExamRunning) return;
    if (listeningAttempt.examMode === 'practice' && timerPaused) return;
    const interval = window.setInterval(() => {
      setListeningAttempt((prev) => {
        if (prev.status !== 'in_progress') return prev;
        if (prev.remainingSeconds <= 1) {
          listeningStopRef.current();
          const scoreSummary = calculateListeningScore(
            activeListeningTest,
            prev.answers,
            prev.flaggedQuestions
          );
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
  }, [
    activeListeningTest,
    isListeningExamRunning,
    listeningAttempt.examMode,
    timerPaused,
  ]);

  const submitAttempt = useCallback(() => {
    setIsSubmitModalOpen(false);
    setTimerPaused(false);
    setAnnotationToolbar(null);
    setSelectedHeading(null);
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

  // Live 1-second countdown timer for Reading exam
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
          const scoreSummary = calculateReadingScore(
            activeReadingTest,
            prev.answers
          );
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
  }, [
    portalMode,
    activeTest.module,
    attempt.status,
    timerPaused,
    activeReadingTest,
  ]);

  const runWritingLocalGrading = useCallback(
    (testPack: WritingTest, responses: Record<1 | 2, string>) => {
      const report = gradeWritingLocally({
        test: testPack,
        responses,
      });
      setWritingAttempt((prev) =>
        prev.testId === testPack.id
          ? {
              ...prev,
              gradingReport: report,
              gradingModel: LOCAL_GRADING_ENGINE_ID,
            }
          : prev
      );
    },
    []
  );

  const submitWritingAttempt = useCallback(() => {
    setIsWritingSubmitModalOpen(false);
    setTimerPaused(false);
    setWritingAttempt((prev) => {
      if (prev.status === 'submitted') return prev;
      const report = gradeWritingLocally({
        test: activeWritingTest,
        responses: prev.responses,
      });
      return {
        ...prev,
        status: 'submitted',
        submittedAt: new Date().toISOString(),
        gradingModel: LOCAL_GRADING_ENGINE_ID,
        gradingReport: report,
      };
    });
  }, [activeWritingTest]);

  // Live 1-second countdown timer for Writing exam (auto-submits & grades locally at 00:00)
  useEffect(() => {
    if (
      portalMode !== 'student' ||
      activeTest.module !== 'writing' ||
      writingViewMode !== 'workspace' ||
      writingAttempt.status === 'submitted' ||
      timerPaused
    ) {
      return;
    }
    const interval = window.setInterval(() => {
      let autoSubmitted = false;
      setWritingAttempt((prev) => {
        if (prev.status === 'submitted') return prev;
        if (prev.remainingSeconds <= 1) {
          autoSubmitted = true;
          const report = gradeWritingLocally({
            test: activeWritingTest,
            responses: prev.responses,
          });
          return {
            ...prev,
            remainingSeconds: 0,
            status: 'submitted',
            submittedAt: new Date().toISOString(),
            gradingModel: LOCAL_GRADING_ENGINE_ID,
            gradingReport: report,
          };
        }
        return {
          ...prev,
          remainingSeconds: prev.remainingSeconds - 1,
        };
      });
      if (autoSubmitted) {
        setIsWritingSubmitModalOpen(false);
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [
    portalMode,
    activeTest.module,
    writingViewMode,
    writingAttempt.status,
    timerPaused,
    activeWritingTest,
  ]);

  // Smooth scroll to selected question in QuestionsPane AND Matching Headings drop slot in PassagePane
  const scrollToQuestion = useCallback((questionNumber: number) => {
    const qPane = questionsPaneRef.current;
    if (qPane) {
      const target = qPane.querySelector(
        `[data-question-number="${questionNumber}"]`
      ) as HTMLElement | null;
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    const pPane = passagePaneRef.current;
    if (pPane) {
      const passageSlot = pPane.querySelector(
        `[data-question-number-passage="${questionNumber}"]`
      ) as HTMLElement | null;
      if (passageSlot) {
        passageSlot.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, []);

  useEffect(() => {
    if (pendingScrollQuestionRef.current !== null) {
      const targetQ = pendingScrollQuestionRef.current;
      pendingScrollQuestionRef.current = null;
      window.requestAnimationFrame(() => scrollToQuestion(targetQ));
    }
  }, [attempt.activePartNumber, scrollToQuestion]);

  // Smooth pointer-based resizable split-pane divider handlers
  const handleDividerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsResizing(true);
  };

  const handleDividerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isResizing || !workspaceRef.current) return;
    const rect = workspaceRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    setSplitPercent(Math.max(28, Math.min(72, pct)));
  };

  const handleDividerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isResizing) {
      setIsResizing(false);
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
    }
  };

  const handleDividerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((v) => Math.max(28, v - 3));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((v) => Math.min(72, v + 3));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(50);
    }
  };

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

  const handleBulkAnswerUpdate = (
    nextAnswers: Record<number, string>,
    focusQuestionNumber: number
  ) => {
    setAttempt((prev) => ({
      ...prev,
      activeQuestionNumber: focusQuestionNumber,
      answers: nextAnswers,
    }));
  };

  const handleAssignHeading = (
    group: QuestionGroup,
    questionNumber: number,
    headingKey: string
  ) => {
    setAttempt((prev) => ({
      ...prev,
      activeQuestionNumber: questionNumber,
      answers: assignDraggableItemToSlot(
        prev.answers,
        group,
        questionNumber,
        headingKey,
        Boolean(group.allowReuseOptions)
      ),
    }));
    setSelectedHeading(null);
  };

  const handleClearHeading = (questionNumber: number) => {
    setAttempt((prev) => ({
      ...prev,
      activeQuestionNumber: questionNumber,
      answers: {
        ...prev.answers,
        [questionNumber]: '',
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

  const isListeningViewActive =
    portalMode === 'student' && activeTest.module === 'listening';

  // Unified Highlight & Note Handlers (Reading Passage + Questions, and Listening Questions)
  const handleApplyHighlightFromToolbar = () => {
    if (!annotationToolbar || !annotationToolbar.hasSelection) return;
    if (isListeningViewActive) {
      setListeningAttempt((prev) => ({
        ...prev,
        highlights: addHighlightWithMeta(prev.highlights, {
          containerId: annotationToolbar.containerId,
          startOffset: annotationToolbar.startOffset,
          endOffset: annotationToolbar.endOffset,
          pane: 'questions',
          partNumber: prev.activePartNumber,
        }),
      }));
    } else {
      setAttempt((prev) => ({
        ...prev,
        highlights: addHighlightWithMeta(prev.highlights, {
          containerId: annotationToolbar.containerId,
          startOffset: annotationToolbar.startOffset,
          endOffset: annotationToolbar.endOffset,
          pane: annotationToolbar.pane,
          partNumber: prev.activePartNumber,
        }),
      }));
    }
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleAddNoteFromToolbar = () => {
    if (!annotationToolbar || !annotationToolbar.hasSelection) return;
    const noteId = `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const preferredX =
      annotationToolbar.x > window.innerWidth - 330
        ? annotationToolbar.x - 270
        : annotationToolbar.x + 190;
    const x = Math.max(16, Math.min(window.innerWidth - 276, preferredX));
    const y = Math.max(
      64,
      Math.min(window.innerHeight - 230, annotationToolbar.y + 44)
    );
    const activePart = isListeningViewActive
      ? listeningAttempt.activePartNumber
      : attempt.activePartNumber;
    const newNote: StudyNote = {
      id: noteId,
      containerId: annotationToolbar.containerId,
      partNumber: activePart,
      pane: isListeningViewActive ? 'questions' : annotationToolbar.pane,
      quote: annotationToolbar.selectedText.slice(0, 140),
      content: '',
      x,
      y,
      isOpen: true,
      createdAt: new Date().toISOString(),
    };
    const updateFn = <T extends { highlights: typeof attempt.highlights; notes: StudyNote[]; activePartNumber: PartNumber4 }>(
      prev: T
    ): T => {
      const nextHighlights = addHighlightWithMeta(prev.highlights, {
        containerId: annotationToolbar.containerId,
        startOffset: annotationToolbar.startOffset,
        endOffset: annotationToolbar.endOffset,
        pane: isListeningViewActive ? 'questions' : annotationToolbar.pane,
        partNumber: prev.activePartNumber,
      }).map((h) =>
        h.paragraphId === annotationToolbar.containerId &&
        h.startOffset <= annotationToolbar.startOffset &&
        h.endOffset >= annotationToolbar.endOffset
          ? { ...h, noteId }
          : h
      );
      return {
        ...prev,
        highlights: nextHighlights,
        notes: [...prev.notes, newNote],
      };
    };
    if (isListeningViewActive) {
      setListeningAttempt((prev) => updateFn(prev));
    } else {
      setAttempt((prev) => updateFn(prev));
    }
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleClearOneFromToolbar = () => {
    if (!annotationToolbar) return;
    if (isListeningViewActive) {
      setListeningAttempt((prev) => {
        const cleaned = clearSingleHighlightAndOrphanNotes(
          prev.highlights,
          prev.notes,
          {
            containerId: annotationToolbar.containerId,
            hasSelection: annotationToolbar.hasSelection,
            startOffset: annotationToolbar.startOffset,
            endOffset: annotationToolbar.endOffset,
            overlappingHighlightId: annotationToolbar.overlappingHighlightId,
          }
        );
        return {
          ...prev,
          highlights: cleaned.highlights,
          notes: cleaned.notes,
        };
      });
    } else {
      setAttempt((prev) => {
        const cleaned = clearSingleHighlightAndOrphanNotes(
          prev.highlights,
          prev.notes,
          {
            containerId: annotationToolbar.containerId,
            hasSelection: annotationToolbar.hasSelection,
            startOffset: annotationToolbar.startOffset,
            endOffset: annotationToolbar.endOffset,
            overlappingHighlightId: annotationToolbar.overlappingHighlightId,
          }
        );
        return {
          ...prev,
          highlights: cleaned.highlights,
          notes: cleaned.notes,
        };
      });
    }
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleClearListeningPartAnnotations = () => {
    const prefix = `p${listeningAttempt.activePartNumber}-lpane-`;
    setListeningAttempt((prev) => ({
      ...prev,
      highlights: prev.highlights.filter((h) => !h.paragraphId.startsWith(prefix)),
      notes: prev.notes.filter((n) => !n.containerId.startsWith(prefix)),
    }));
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleClearPaneAnnotations = (pane: AnnotationPane) => {
    if (isListeningViewActive) {
      handleClearListeningPartAnnotations();
      return;
    }
    setAttempt((prev) => {
      const cleaned = clearAnnotationsForPane(
        prev.highlights,
        prev.notes,
        currentPassage,
        pane
      );
      return {
        ...prev,
        highlights: cleaned.highlights,
        notes: cleaned.notes,
      };
    });
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleUpdateNoteContent = (noteId: string, content: string) => {
    if (isListeningViewActive) {
      setListeningAttempt((prev) => ({
        ...prev,
        notes: prev.notes.map((n) => (n.id === noteId ? { ...n, content } : n)),
      }));
      return;
    }
    setAttempt((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === noteId ? { ...n, content } : n)),
    }));
  };

  const handleMoveNote = (noteId: string, x: number, y: number) => {
    if (isListeningViewActive) {
      setListeningAttempt((prev) => ({
        ...prev,
        notes: prev.notes.map((n) => (n.id === noteId ? { ...n, x, y } : n)),
      }));
      return;
    }
    setAttempt((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === noteId ? { ...n, x, y } : n)),
    }));
  };

  const handleToggleNoteOpen = (noteId: string, isOpen: boolean) => {
    if (isListeningViewActive) {
      setListeningAttempt((prev) => ({
        ...prev,
        notes: prev.notes.map((n) => (n.id === noteId ? { ...n, isOpen } : n)),
      }));
      return;
    }
    setAttempt((prev) => ({
      ...prev,
      notes: prev.notes.map((n) => (n.id === noteId ? { ...n, isOpen } : n)),
    }));
  };

  const handleDeleteNote = (noteId: string) => {
    if (isListeningViewActive) {
      setListeningAttempt((prev) => ({
        ...prev,
        notes: prev.notes.filter((n) => n.id !== noteId),
        highlights: prev.highlights.map((h) =>
          h.noteId === noteId ? { ...h, noteId: undefined } : h
        ),
      }));
      return;
    }
    setAttempt((prev) => ({
      ...prev,
      notes: prev.notes.filter((n) => n.id !== noteId),
      highlights: prev.highlights.map((h) =>
        h.noteId === noteId ? { ...h, noteId: undefined } : h
      ),
    }));
  };

  const handleOpenPaneNotes = (pane: AnnotationPane) => {
    setAttempt((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        isNoteInPartAndPane(n, currentPassage, pane)
          ? { ...n, isOpen: true }
          : n
      ),
    }));
  };

  const handleOpenListeningPartNotes = () => {
    const prefix = `p${listeningAttempt.activePartNumber}-lpane-`;
    setListeningAttempt((prev) => ({
      ...prev,
      notes: prev.notes.map((n) =>
        n.containerId.startsWith(prefix) ? { ...n, isOpen: true } : n
      ),
    }));
  };

  const handleRetake = () => {
    const fresh = createInitialAttempt(activeReadingTest);
    setAttempt(fresh);
    setIsSubmitModalOpen(false);
    setTimerPaused(false);
    setSelectedHeading(null);
    setAnnotationToolbar(null);
  };

  const handleRetakeWriting = (targetTest: WritingTest = activeWritingTest) => {
    const fresh = createInitialWritingAttempt(targetTest);
    setActiveTestId(targetTest.id);
    setWritingAttempt(fresh);
    setWritingViewMode('workspace');
    setIsWritingSubmitModalOpen(false);
    setWritingLastSavedAt(null);
    setTimerPaused(false);
  };

  const handleResumeWriting = (targetTest: WritingTest) => {
    const loaded = loadWritingAttempt(targetTest);
    setActiveTestId(targetTest.id);
    setWritingAttempt(loaded);
    setWritingViewMode('workspace');
    setIsWritingSubmitModalOpen(false);
    setTimerPaused(false);
  };

  const handleViewWritingResults = (targetTest: WritingTest) => {
    const loaded = loadWritingAttempt(targetTest);
    setActiveTestId(targetTest.id);
    setWritingAttempt(loaded);
    setWritingViewMode('workspace');
    setIsWritingSubmitModalOpen(false);
    setTimerPaused(false);
  };

  const handleBackToWritingLibrary = () => {
    setIsWritingSubmitModalOpen(false);
    setTimerPaused(false);
    setWritingViewMode('library');
  };

  const handleWritingResponseChange = (taskNumber: 1 | 2, value: string) => {
    setWritingAttempt((prev) => ({
      ...prev,
      responses: {
        ...prev.responses,
        [taskNumber]: value,
      },
    }));
    const now = new Date();
    setWritingLastSavedAt(
      now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    );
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
      const nextList =
        remaining.length > 0
          ? remaining
          : [...INITIAL_MOCK_TESTS, ...SPEAKING_MOCK_TESTS];
      if (activeTestId === testId) {
        setActiveTestId(nextList[0].id);
      }
      return nextList;
    });
  };

  const handleRetakeListening = (
    targetTest: ListeningTest = activeListeningTest,
    mode: ListeningExamMode = listeningExamModePref
  ) => {
    listeningAudio.stopAll();
    const fresh = createInitialListeningAttempt(targetTest, {
      examMode: mode,
      status: 'in_progress',
      overrideSeconds: getOptionalTimerQueryOverride(),
    });
    fresh.volume = listeningVolume;
    setActiveTestId(targetTest.id);
    setListeningAttempt(fresh);
    setListeningExamModePref(mode);
    setIsListeningSubmitModalOpen(false);
    setTimerPaused(false);
    setAnnotationToolbar(null);
    pendingListeningStartPartRef.current = 1;
  };

  const handleResumeListening = (targetTest: ListeningTest) => {
    const loaded = loadListeningAttempt(targetTest);
    loaded.status = 'in_progress';
    setActiveTestId(targetTest.id);
    setListeningAttempt(loaded);
    setListeningExamModePref(loaded.examMode);
    setListeningVolume(loaded.volume);
    setIsListeningSubmitModalOpen(false);
    setTimerPaused(false);
    setAnnotationToolbar(null);
    pendingListeningStartPartRef.current = loaded.activePartNumber;
  };

  const handleViewListeningResults = (targetTest: ListeningTest) => {
    listeningAudio.stopAll();
    const loaded = loadListeningAttempt(targetTest);
    setActiveTestId(targetTest.id);
    setListeningAttempt(loaded);
    setIsListeningSubmitModalOpen(false);
  };

  const handleBackToListeningLobby = () => {
    listeningAudio.stopAll();
    setAnnotationToolbar(null);
    setTimerPaused(false);
    setListeningAttempt((prev) => ({
      ...prev,
      status: prev.status === 'submitted' ? 'lobby' : 'lobby',
    }));
  };

  const handleListeningSelectPart = (partNumber: PartNumber4) => {
    const section = activeListeningTest.sections.find(
      (s) => s.partNumber === partNumber
    );
    const firstQ = section?.questionGroups[0]?.questions[0]?.number ?? 1;
    setListeningAttempt((prev) => ({
      ...prev,
      activePartNumber: partNumber,
      activeQuestionNumber: firstQ,
    }));
    if (listeningPaneRef.current) {
      listeningPaneRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (listeningAttempt.examMode === 'practice') {
      listeningAudio.startFromPart(partNumber);
    }
  };

  const handleListeningSelectQuestion = (questionNumber: number) => {
    const targetPart = findPartForListeningQuestion(
      activeListeningTest,
      questionNumber
    );
    setListeningAttempt((prev) => ({
      ...prev,
      activePartNumber: targetPart,
      activeQuestionNumber: questionNumber,
    }));
    window.requestAnimationFrame(() => {
      const container = listeningPaneRef.current;
      if (!container) return;
      const el = container.querySelector(
        `[data-question-number="${questionNumber}"]`
      ) as HTMLElement | null;
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const handleListeningAnswerChange = (questionNumber: number, value: string) => {
    setListeningAttempt((prev) => ({
      ...prev,
      activeQuestionNumber: questionNumber,
      answers: {
        ...prev.answers,
        [questionNumber]: value,
      },
    }));
  };

  const handleListeningBulkAnswerUpdate = (
    nextAnswers: Record<number, string>,
    focusQuestionNumber: number
  ) => {
    setListeningAttempt((prev) => ({
      ...prev,
      activeQuestionNumber: focusQuestionNumber,
      answers: nextAnswers,
    }));
  };

  const handleListeningToggleFlag = (questionNumber: number) => {
    setListeningAttempt((prev) => {
      const exists = prev.flaggedQuestions.includes(questionNumber);
      return {
        ...prev,
        flaggedQuestions: exists
          ? prev.flaggedQuestions.filter((q) => q !== questionNumber)
          : [...prev.flaggedQuestions, questionNumber],
      };
    });
  };

  const handleLaunchInStudentPortal = (testId: string) => {
    const target = tests.find((t) => t.id === testId);
    if (!target) return;
    listeningAudio.stopAll();
    setActiveTestId(testId);
    if (target.module === 'speaking') {
      setSpeakingLaunchWorkspace(true);
      setSpeakingViewResetTick((v) => v + 1);
      setPortalMode('speaking');
      setTimerPaused(false);
      return;
    }
    setPortalMode('student');
    if (target.module === 'reading') {
      setAttempt(loadAttempt(target));
    } else if (target.module === 'listening') {
      const loaded = loadListeningAttempt(target);
      loaded.status = 'lobby';
      setListeningAttempt(loaded);
      setListeningExamModePref(loaded.examMode);
      setListeningVolume(loaded.volume);
    } else if (target.module === 'writing') {
      setWritingAttempt(loadWritingAttempt(target));
      setWritingViewMode('workspace');
    }
    setTimerPaused(false);
  };

  const handlePracticeWeakness = (targetTestId: string) => {
    const target = tests.find((t) => t.id === targetTestId);
    if (!target) return;
    listeningAudio.stopAll();
    setActiveTestId(targetTestId);
    setTimerPaused(false);
    setIsSubmitModalOpen(false);
    setIsListeningSubmitModalOpen(false);
    setSelectedHeading(null);
    setAnnotationToolbar(null);

    if (target.module === 'reading') {
      const loaded = loadAttempt(target);
      const nextAttempt =
        loaded.status === 'submitted' ? createInitialAttempt(target) : loaded;
      setAttempt(nextAttempt);
      setPortalMode('student');
      return;
    }

    if (target.module === 'listening') {
      setPortalMode('student');
      handleRetakeListening(target, listeningExamModePref);
      return;
    }

    handleLaunchInStudentPortal(targetTestId);
  };

  const handleSelectSection = (section: AppSection) => {
    setAnnotationToolbar(null);
    setIsRestartModalOpen(false);
    setTimerPaused(false);
    setActiveSidebarTool(null);
    if (section === 'home') {
      listeningAudio.stopAll();
      setPortalMode('home');
      try {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        const landingEl = document.querySelector('[data-testid="landing-home-page"]');
        if (landingEl) {
          landingEl.scrollTo({ top: 0, behavior: 'smooth' });
        }
      } catch {
        // Safe scroll
      }
      return;
    }
    if (section === 'notes') {
      listeningAudio.stopAll();
      setPortalMode('notes');
      return;
    }
    if (section === 'speaking') {
      listeningAudio.stopAll();
      setSpeakingLaunchWorkspace(false);
      setSpeakingViewResetTick((v) => v + 1);
      setPortalMode('speaking');
      return;
    }
    if (section === 'mock-exam') {
      listeningAudio.stopAll();
      setPortalMode('full-exam');
      return;
    }
    if (section === 'admin') {
      listeningAudio.stopAll();
      setPortalMode('admin');
      return;
    }
    setPortalMode('student');
    if (section === 'listening') {
      const firstListening =
        tests.find((t) => t.module === 'listening') ?? LISTENING_MOCK_TEST_1;
      const target =
        activeTest.module === 'listening' ? activeTest : firstListening;
      setActiveTestId(target.id);
      const loaded = loadListeningAttempt(target);
      loaded.status = 'lobby';
      setListeningAttempt(loaded);
      setListeningExamModePref(loaded.examMode);
      setListeningVolume(loaded.volume);
      listeningAudio.stopAll();
      return;
    }
    listeningAudio.stopAll();
    if (section === 'reading') {
      const firstReading =
        tests.find((t) => t.module === 'reading') ?? MOCK_TEST_1;
      if (activeTest.module !== 'reading') {
        setActiveTestId(firstReading.id);
        setAttempt(loadAttempt(firstReading));
      }
      return;
    }
    if (section === 'writing') {
      const firstWriting =
        tests.find((t) => t.module === 'writing') ?? SAMPLE_WRITING_TEST_1;
      const target =
        activeTest.module === 'writing' ? activeTest : firstWriting;
      setActiveTestId(target.id);
      setWritingAttempt(loadWritingAttempt(target));
      setWritingViewMode('library');
    }
  };

  const selectorTests = useMemo(() => {
    const published = tests.filter((t) => t.status === 'published');
    if (published.some((t) => t.id === activeTest.id)) {
      return published;
    }
    return [activeTest, ...published];
  }, [tests, activeTest]);

  const listeningTests = useMemo(
    () => tests.filter((t): t is ListeningTest => t.module === 'listening'),
    [tests]
  );

  const listeningAttemptByTestId = useMemo(() => {
    const map: Record<string, ListeningAttempt | undefined> = {};
    for (const lt of listeningTests) {
      map[lt.id] =
        lt.id === listeningAttempt.testId
          ? listeningAttempt
          : loadListeningAttempt(lt);
    }
    return map;
  }, [listeningTests, listeningAttempt]);

  const writingTests = useMemo(
    () => tests.filter((t): t is WritingTest => t.module === 'writing'),
    [tests]
  );

  const writingAttemptByTestId = useMemo(() => {
    const map: Record<string, WritingAttempt | undefined> = {};
    for (const wt of writingTests) {
      if (wt.id === writingAttempt.testId) {
        map[wt.id] =
          writingAttempt.status === 'submitted' ||
          writingAttempt.responses[1].trim().length > 0 ||
          writingAttempt.responses[2].trim().length > 0
            ? writingAttempt
            : peekWritingAttempt(wt.id);
      } else {
        map[wt.id] = peekWritingAttempt(wt.id);
      }
    }
    return map;
  }, [writingTests, writingAttempt]);

  const readingMockCount = useMemo(
    () =>
      tests.filter(
        (t) =>
          t.module === 'reading' &&
          t.status === 'published' &&
          !t.id.includes('bonus')
      ).length,
    [tests]
  );

  const writingMockCount = useMemo(
    () =>
      writingTests.filter(
        (t) =>
          t.status === 'published' &&
          t.id !== SAMPLE_WRITING_TEST_1.id &&
          !t.id.includes('sample')
      ).length,
    [writingTests]
  );

  const listeningMockCount = useMemo(
    () => listeningTests.filter((t) => t.status === 'published').length,
    [listeningTests]
  );

  const speakingTests = useMemo(() => {
    const custom = tests.filter(
      (t): t is SpeakingTest => t.module === 'speaking'
    );
    return sortSpeakingTestsSerially(
      custom.length > 0 ? custom : SPEAKING_MOCK_TESTS
    );
  }, [tests]);

  const activeSection: AppSection =
    portalMode === 'home'
      ? 'home'
      : portalMode === 'notes'
        ? 'notes'
        : portalMode === 'speaking'
          ? 'speaking'
          : portalMode === 'full-exam'
            ? 'mock-exam'
            : portalMode === 'admin'
              ? 'admin'
              : activeTest.module === 'listening'
                ? 'listening'
                : activeTest.module === 'writing'
                  ? 'writing'
                  : 'reading';

  const isExamFocusMode =
    portalMode === 'full-exam' ||
    (portalMode === 'student' &&
      ((activeTest.module === 'reading' && attempt.status === 'in_progress') ||
        (activeTest.module === 'listening' &&
          listeningAttempt.status === 'in_progress') ||
        (activeTest.module === 'writing' &&
          writingViewMode === 'workspace' &&
          writingAttempt.status === 'in_progress')));

  useEffect(() => {
    if (isExamFocusMode) {
      setIsDesktopSidebarExpanded(false);
      setIsMobileSidebarOpen(false);
    }
  }, [isExamFocusMode]);

  const handleToggleDesktopSidebar = useCallback(() => {
    setIsDesktopSidebarExpanded((prev) => {
      const next = !prev;
      if (!isExamFocusMode) {
        saveSidebarExpandedPref(next);
      }
      return next;
    });
  }, [isExamFocusMode]);

  const handleToggleHeaderSidebar = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsMobileSidebarOpen((prev) => !prev);
    } else {
      handleToggleDesktopSidebar();
    }
  }, [handleToggleDesktopSidebar]);

  const handleOpenWeaknessHeatmap = useCallback(() => {
    listeningAudio.stopAll();
    setAnnotationToolbar(null);
    setIsRestartModalOpen(false);
    setTimerPaused(false);
    setPortalMode('home');
    setActiveSidebarTool('heatmap');
    window.setTimeout(() => {
      document
        .querySelector('[data-testid="weakness-heatmap-card"]')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  }, [listeningAudio]);

  const handleOpenBandDiff = useCallback(() => {
    listeningAudio.stopAll();
    setAnnotationToolbar(null);
    setIsRestartModalOpen(false);
    setTimerPaused(false);
    setActiveSidebarTool('band-diff');

    const alreadyVisibleDiff = document.querySelector(
      '[data-testid="band-upgrade-lab"]'
    );
    if (alreadyVisibleDiff) {
      alreadyVisibleDiff.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    const submittedWriting = writingTests.find((wt) => {
      const candidateAttempt =
        wt.id === writingAttempt.testId
          ? writingAttempt
          : peekWritingAttempt(wt.id);
      return candidateAttempt?.status === 'submitted';
    });

    if (submittedWriting) {
      setActiveTestId(submittedWriting.id);
      setWritingAttempt(
        submittedWriting.id === writingAttempt.testId
          ? writingAttempt
          : loadWritingAttempt(submittedWriting)
      );
      setWritingViewMode('workspace');
      setPortalMode('student');
      window.setTimeout(() => {
        document
          .querySelector('[data-testid="band-upgrade-lab"]')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 90);
      return;
    }

    const firstWriting =
      tests.find((t) => t.module === 'writing') ?? SAMPLE_WRITING_TEST_1;
    const target =
      activeTest.module === 'writing' ? activeTest : firstWriting;
    setActiveTestId(target.id);
    setWritingAttempt(loadWritingAttempt(target));
    setWritingViewMode('library');
    setPortalMode('student');
  }, [
    activeTest,
    listeningAudio,
    tests,
    writingAttempt,
    writingTests,
  ]);

  const handleOpenThoughtBridgeFromSidebar = useCallback(() => {
    setThoughtBridgeState({
      isOpen: true,
      initialTab: 'overview',
    });
  }, []);

  const handleOpenToolsProgress = useCallback(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsMobileSidebarOpen(true);
    } else {
      setIsDesktopSidebarExpanded(true);
    }
  }, []);

  const answeredCount = Object.values(attempt.answers).filter((v) =>
    isQuestionAnswered(v)
  ).length;

  const listeningAnsweredCount = Object.values(listeningAttempt.answers).filter(
    (v) => isQuestionAnswered(v)
  ).length;

  const activeToolbarPaneAnnotationsCount = useMemo(() => {
    if (!annotationToolbar) return 0;
    if (isListeningViewActive) {
      const prefix = `p${listeningAttempt.activePartNumber}-lpane-`;
      return (
        listeningAttempt.highlights.filter((h) =>
          h.paragraphId.startsWith(prefix)
        ).length +
        listeningAttempt.notes.filter((n) => n.containerId.startsWith(prefix))
          .length
      );
    }
    return countAnnotationsInPane(
      attempt.highlights,
      attempt.notes,
      currentPassage,
      annotationToolbar.pane
    ).total;
  }, [
    annotationToolbar,
    attempt.highlights,
    attempt.notes,
    currentPassage,
    isListeningViewActive,
    listeningAttempt.activePartNumber,
    listeningAttempt.highlights,
    listeningAttempt.notes,
  ]);

  const activeWritingTask1 =
    activeWritingTest.tasks.find((t) => t.taskNumber === 1) ??
    activeWritingTest.tasks[0];
  const activeWritingTask2 =
    activeWritingTest.tasks.find((t) => t.taskNumber === 2) ??
    activeWritingTest.tasks[1] ??
    activeWritingTask1;
  const currentWritingTask =
    writingAttempt.activeTaskNumber === 2
      ? activeWritingTask2
      : activeWritingTask1;
  const task1WordCount = countWords(writingAttempt.responses[1] ?? '');
  const task2WordCount = countWords(writingAttempt.responses[2] ?? '');

  const isWritingActive = activeTest.module === 'writing';
  const isListeningActive = activeTest.module === 'listening';

  const currentListeningSection =
    activeListeningTest.sections.find(
      (s) => s.partNumber === listeningAttempt.activePartNumber
    ) ?? activeListeningTest.sections[0];

  const handleUpdateBrandAssets = useCallback((next: BrandAssets) => {
    const safeLogo = sanitizeImageUrl(next.logoUrl, DEFAULT_BRAND_ASSETS.logoUrl);
    const safeBanner = sanitizeImageUrl(
      next.studyAbroadBannerUrl,
      DEFAULT_BRAND_ASSETS.studyAbroadBannerUrl
    );
    const sanitizedNext: BrandAssets = {
      ...next,
      logoUrl: safeLogo,
      studyAbroadBannerUrl: safeBanner,
    };
    setBrandAssets(sanitizedNext);
    saveBrandAssets(sanitizedNext);
    if (typeof document !== 'undefined') {
      const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
      if (iconLink && safeLogo) {
        iconLink.href = safeLogo;
      }
    }
  }, []);

  const handleResetBrandAssets = useCallback(() => {
    handleUpdateBrandAssets(DEFAULT_BRAND_ASSETS);
  }, [handleUpdateBrandAssets]);

  return (
    <div
      className={`h-screen w-full flex flex-col overflow-hidden ${palette.appBg} ${
        isResizing ? 'select-none cursor-col-resize' : ''
      }`}
      data-contrast={prefs.contrast}
      data-font-size={prefs.fontSize}
    >
      <TopHeaderBar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        language={prefs.language || 'en'}
        onChangeLanguage={(nextLang) =>
          setPrefs((prev) => ({ ...prev, language: nextLang }))
        }
        logoUrl={brandAssets.logoUrl}
        availableTests={selectorTests}
        activeTestId={activeTest.id}
        activeTestModule={activeTest.module}
        onSelectActiveTest={(testId) => {
          listeningAudio.stopAll();
          setActiveTestId(testId);
          const chosen = tests.find((t) => t.id === testId);
          if (chosen?.module === 'reading') {
            setAttempt(loadAttempt(chosen));
          } else if (chosen?.module === 'listening') {
            const loaded = loadListeningAttempt(chosen);
            loaded.status = 'lobby';
            setListeningAttempt(loaded);
            setListeningExamModePref(loaded.examMode);
            setListeningVolume(loaded.volume);
          } else if (chosen?.module === 'writing') {
            setWritingAttempt(loadWritingAttempt(chosen));
            setWritingViewMode('workspace');
          }
          setTimerPaused(false);
          setIsRestartModalOpen(false);
          setSelectedHeading(null);
          setAnnotationToolbar(null);
        }}
        candidateId={
          isListeningActive
            ? listeningAttempt.candidateId
            : isWritingActive
              ? writingAttempt.candidateId
              : attempt.candidateId
        }
        remainingSeconds={
          isListeningActive
            ? listeningAttempt.remainingSeconds
            : isWritingActive
              ? writingAttempt.remainingSeconds
              : attempt.remainingSeconds
        }
        timerHidden={timerHidden}
        onToggleTimerHidden={() => setTimerHidden((v) => !v)}
        timerPaused={timerPaused}
        onToggleTimerPaused={() => setTimerPaused((v) => !v)}
        listeningExamMode={listeningAttempt.examMode}
        listeningVolume={listeningVolume}
        onChangeListeningVolume={(vol) => {
          setListeningVolume(vol);
          setListeningAttempt((prev) => ({ ...prev, volume: vol }));
        }}
        isListeningLobby={
          isListeningActive && listeningAttempt.status === 'lobby'
        }
        isWritingLobby={isWritingActive && writingViewMode === 'library'}
        fontSize={prefs.fontSize}
        onChangeFontSize={(fontSize) =>
          setPrefs((prev) => ({ ...prev, fontSize }))
        }
        contrast={prefs.contrast}
        onChangeContrast={(contrast) =>
          setPrefs((prev) => ({ ...prev, contrast }))
        }
        onOpenRestart={() => setIsRestartModalOpen(true)}
        onOpenHelp={() => setIsHelpOpen(true)}
        palette={palette}
        isSubmitted={
          isListeningActive
            ? listeningAttempt.status === 'submitted'
            : isWritingActive
              ? writingAttempt.status === 'submitted'
              : attempt.status === 'submitted'
        }
        isSidebarOpen={
          typeof window !== 'undefined' && window.innerWidth < 1024
            ? isMobileSidebarOpen
            : isDesktopSidebarExpanded
        }
        onToggleSidebar={handleToggleHeaderSidebar}
      />

      <div className="flex-1 min-h-0 flex overflow-hidden relative">
        <SidebarNav
          activeSection={activeSection}
          activeTool={
            thoughtBridgeState.isOpen ? 'thought-bridge' : activeSidebarTool
          }
          isExpanded={isDesktopSidebarExpanded}
          isMobileOpen={isMobileSidebarOpen}
          isExamModeHidden={isExamFocusMode}
          onToggleExpand={handleToggleDesktopSidebar}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
          onSelectSection={handleSelectSection}
          onOpenWeaknessHeatmap={handleOpenWeaknessHeatmap}
          onOpenBandDiff={handleOpenBandDiff}
          onOpenThoughtBridge={handleOpenThoughtBridgeFromSidebar}
          whatsAppNumber={
            brandAssets.whatsAppNumber ?? DEFAULT_BRAND_ASSETS.whatsAppNumber
          }
          language={prefs.language || 'en'}
          contrast={prefs.contrast}
          palette={palette}
        />

        <div className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
      {portalMode === 'home' || (portalMode === 'admin' && !isAdminAuthenticated()) ? (
        <LandingHomePage
          readingTestCount={readingMockCount}
          writingTestCount={writingMockCount}
          listeningTestCount={listeningMockCount}
          contrast={prefs.contrast}
          logoUrl={brandAssets.logoUrl}
          studyAbroadBannerUrl={brandAssets.studyAbroadBannerUrl}
          language={prefs.language || 'en'}
          whatsAppNumber={brandAssets.whatsAppNumber}
          onStartMockTest={() => handleLaunchInStudentPortal(MOCK_TEST_1.id)}
          onStartFullExam={() => handleSelectSection('mock-exam')}
          onOpenModule={(module) => handleSelectSection(module)}
          onOpenToolsProgress={handleOpenToolsProgress}
          onOpenWeaknessHeatmap={handleOpenWeaknessHeatmap}
          onOpenBandDiff={handleOpenBandDiff}
          onOpenThoughtBridge={() =>
            setThoughtBridgeState({
              isOpen: true,
              initialTab: 'overview',
            })
          }
          tests={tests}
          diagnosticVersion={diagnosticVersion}
          onPracticeWeakness={handlePracticeWeakness}
          onDiagnosticReset={() => setDiagnosticVersion((v) => v + 1)}
          onOpenRestrictedAccess={() => {
            if (isAdminAuthenticated()) {
              handleSelectSection('admin');
            } else {
              setIsRestrictedModalOpen(true);
            }
          }}
        />
      ) : portalMode === 'notes' ? (
        <Suspense fallback={<div className={`flex-1 flex items-center justify-center text-sm ${palette.textMuted}`}>Loading study notes...</div>}>
          <NotesWorkspace palette={palette} contrast={prefs.contrast} />
        </Suspense>
      ) : portalMode === 'full-exam' ? (
        <Suspense fallback={<div className={`flex-1 flex items-center justify-center text-sm ${palette.textMuted}`}>Loading full mock exam...</div>}>
          <FullExamRunner
            allTests={tests}
            speakingTests={speakingTests}
            contrast={prefs.contrast}
            palette={palette}
            fontScale={fontScale}
            language={prefs.language || 'en'}
            whatsAppNumber={brandAssets.whatsAppNumber}
            onExitToHome={() => handleSelectSection('home')}
          />
        </Suspense>
      ) : portalMode === 'speaking' ? (
        <Suspense fallback={<div className={`flex-1 flex items-center justify-center text-sm ${palette.textMuted}`}>Loading speaking module...</div>}>
          <SpeakingWorkspace
            key={`speaking-${speakingViewResetTick}`}
            tests={speakingTests}
            initialTestId={
              activeTest.module === 'speaking' ? activeTest.id : speakingTests[0]?.id
            }
            startInWorkspace={speakingLaunchWorkspace}
            whatsAppNumber={brandAssets.whatsAppNumber}
            language={prefs.language || 'en'}
            onBackToHome={() => handleSelectSection('home')}
            onOpenThoughtBridge={() =>
              setThoughtBridgeState({
                isOpen: true,
                initialTab: 'thought-bridge',
              })
            }
            palette={palette}
          />
        </Suspense>
      ) : portalMode === 'admin' ? (
        <Suspense fallback={<div className={`flex-1 flex items-center justify-center text-sm ${palette.textMuted}`}>Loading admin workspace...</div>}>
          <AdminPanel
            tests={tests}
            onSaveTest={handleSaveTestPack}
            onDeleteTest={handleDeleteTestPack}
            onLaunchInStudentPortal={handleLaunchInStudentPortal}
            brandAssets={brandAssets}
            onUpdateBrandAssets={handleUpdateBrandAssets}
            onResetBrandAssets={handleResetBrandAssets}
            onLockAndExit={() => {
              logoutAdmin();
              handleSelectSection('home');
            }}
            palette={palette}
          />
        </Suspense>
      ) : activeTest.module === 'writing' ? (
        writingViewMode === 'library' ? (
          <WritingLibraryLobby
            tests={writingTests}
            activeTestId={activeWritingTest.id}
            attemptByTestId={writingAttemptByTestId}
            onStartTest={(test) => handleRetakeWriting(test)}
            onResumeTest={handleResumeWriting}
            onViewResults={handleViewWritingResults}
            onOpenThoughtBridge={() =>
              setThoughtBridgeState({
                isOpen: true,
                initialTab: 'thought-bridge',
              })
            }
            palette={palette}
          />
        ) : writingAttempt.status === 'submitted' ? (
          <WritingResultsView
            test={activeWritingTest}
            attempt={writingAttempt}
            whatsAppNumber={brandAssets.whatsAppNumber}
            language={prefs.language || 'en'}
            onReevaluate={() =>
              runWritingLocalGrading(activeWritingTest, writingAttempt.responses)
            }
            onRetake={() => handleRetakeWriting(activeWritingTest)}
            onBackToLibrary={handleBackToWritingLibrary}
            palette={palette}
          />
        ) : (
          <>
            <WritingWorkspace
              task={currentWritingTask}
              responseText={
                writingAttempt.responses[writingAttempt.activeTaskNumber] ?? ''
              }
              onChangeResponse={(val) =>
                handleWritingResponseChange(
                  writingAttempt.activeTaskNumber,
                  val
                )
              }
              splitPercent={splitPercent}
              isResizing={isResizing}
              workspaceRef={workspaceRef}
              onDividerPointerDown={handleDividerPointerDown}
              onDividerPointerMove={handleDividerPointerMove}
              onDividerPointerUp={handleDividerPointerUp}
              onDividerKeyDown={handleDividerKeyDown}
              lastSavedAt={writingLastSavedAt}
              onBackToLibrary={handleBackToWritingLibrary}
              palette={palette}
              fontScale={fontScale}
            />
            <WritingBottomNavBar
              activeTaskNumber={writingAttempt.activeTaskNumber}
              task1WordCount={task1WordCount}
              task2WordCount={task2WordCount}
              task1Minimum={getWritingTaskMinWords(activeWritingTask1)}
              task2Minimum={getWritingTaskMinWords(activeWritingTask2)}
              onSelectTask={(activeTaskNumber) =>
                setWritingAttempt((prev) => ({ ...prev, activeTaskNumber }))
              }
              onOpenSubmitModal={() => setIsWritingSubmitModalOpen(true)}
              palette={palette}
            />
          </>
        )
      ) : activeTest.module === 'listening' ? (
        listeningAttempt.status === 'lobby' ? (
          <ListeningLibraryLobby
            tests={listeningTests}
            activeTestId={activeListeningTest.id}
            attemptByTestId={listeningAttemptByTestId}
            selectedExamMode={listeningExamModePref}
            volume={listeningVolume}
            onChangeExamMode={setListeningExamModePref}
            onChangeVolume={(vol) => {
              setListeningVolume(vol);
              setListeningAttempt((prev) => ({ ...prev, volume: vol }));
            }}
            onStartTest={(test, mode) => handleRetakeListening(test, mode)}
            onResumeTest={handleResumeListening}
            onViewResults={handleViewListeningResults}
            palette={palette}
          />
        ) : listeningAttempt.status === 'submitted' ? (
          <ListeningResultsView
            test={activeListeningTest}
            attempt={listeningAttempt}
            onRetake={() =>
              handleRetakeListening(activeListeningTest, listeningExamModePref)
            }
            onBackToLibrary={handleBackToListeningLobby}
            palette={palette}
            contrast={prefs.contrast}
            tests={tests}
            diagnosticVersion={diagnosticVersion}
            onPracticeWeakness={handlePracticeWeakness}
            onDiagnosticReset={() => setDiagnosticVersion((v) => v + 1)}
          />
        ) : (
          <>
            <ListeningWorkspace
              section={currentListeningSection}
              examMode={listeningAttempt.examMode}
              audio={listeningAudio}
              answers={listeningAttempt.answers}
              flaggedQuestions={listeningAttempt.flaggedQuestions}
              activeQuestionNumber={listeningAttempt.activeQuestionNumber}
              highlights={listeningAttempt.highlights}
              notes={listeningAttempt.notes}
              onSelectQuestion={handleListeningSelectQuestion}
              onAnswerChange={handleListeningAnswerChange}
              onBulkAnswerUpdate={handleListeningBulkAnswerUpdate}
              onToggleFlag={handleListeningToggleFlag}
              onOpenToolbar={setAnnotationToolbar}
              onOpenNoteById={(noteId) => handleToggleNoteOpen(noteId, true)}
              onOpenPartNotes={handleOpenListeningPartNotes}
              onClearPartAnnotations={handleClearListeningPartAnnotations}
              onBackToLibrary={handleBackToListeningLobby}
              contrast={prefs.contrast}
              palette={palette}
              fontScale={fontScale}
              paneRef={listeningPaneRef}
            />

            <AnnotationToolbar
              trigger={annotationToolbar}
              paneAnnotationsCount={activeToolbarPaneAnnotationsCount}
              onHighlight={handleApplyHighlightFromToolbar}
              onAddNote={handleAddNoteFromToolbar}
              onClearOne={handleClearOneFromToolbar}
              onClearAllInPane={() => {
                handleClearListeningPartAnnotations();
              }}
              palette={palette}
            />

            <StudyNotesOverlay
              notes={listeningAttempt.notes}
              activePartNumber={listeningAttempt.activePartNumber}
              onUpdateContent={handleUpdateNoteContent}
              onMove={handleMoveNote}
              onToggleOpen={handleToggleNoteOpen}
              onDelete={handleDeleteNote}
              palette={palette}
            />

            <ListeningBottomNavBar
              test={activeListeningTest}
              activePartNumber={listeningAttempt.activePartNumber}
              activeQuestionNumber={listeningAttempt.activeQuestionNumber}
              answers={listeningAttempt.answers}
              flaggedQuestions={listeningAttempt.flaggedQuestions}
              onSelectPart={handleListeningSelectPart}
              onSelectQuestion={handleListeningSelectQuestion}
              onToggleFlag={handleListeningToggleFlag}
              onOpenSubmitModal={() => setIsListeningSubmitModalOpen(true)}
              palette={palette}
            />
          </>
        )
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
          contrast={prefs.contrast}
          tests={tests}
          diagnosticVersion={diagnosticVersion}
          onPracticeWeakness={handlePracticeWeakness}
          onDiagnosticReset={() => setDiagnosticVersion((v) => v + 1)}
        />
      ) : (
        <>
          {/* Official CD-IELTS Resizable Split-Pane Workspace */}
          <main
            ref={workspaceRef}
            className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden"
          >
            {/* Left Pane: Passage + Matching Headings Drop Zones */}
            <div
              data-testid="passage-pane-wrapper"
              className="h-1/2 md:h-full min-h-0 overflow-hidden shrink-0"
              style={{ flexBasis: `${splitPercent}%` }}
            >
              <PassagePane
                passage={currentPassage}
                answers={attempt.answers}
                activeQuestionNumber={attempt.activeQuestionNumber}
                selectedHeading={selectedHeading}
                onAssignHeading={handleAssignHeading}
                onClearHeading={handleClearHeading}
                onSelectQuestion={handleSelectQuestion}
                highlights={attempt.highlights}
                notes={attempt.notes}
                onOpenToolbar={setAnnotationToolbar}
                onOpenNoteById={(noteId) => handleToggleNoteOpen(noteId, true)}
                onOpenPaneNotes={handleOpenPaneNotes}
                onClearPaneAnnotations={handleClearPaneAnnotations}
                paneRef={passagePaneRef}
                palette={palette}
                fontScale={fontScale}
              />
            </div>

            {/* Resizable Split-Pane Divider */}
            <div
              role="separator"
              tabIndex={0}
              aria-orientation="vertical"
              aria-label="Resize reading passage and questions panes"
              aria-valuemin={28}
              aria-valuemax={72}
              aria-valuenow={Math.round(splitPercent)}
              data-testid="split-pane-divider"
              onPointerDown={handleDividerPointerDown}
              onPointerMove={handleDividerPointerMove}
              onPointerUp={handleDividerPointerUp}
              onKeyDown={handleDividerKeyDown}
              className={`hidden md:flex w-2.5 shrink-0 items-center justify-center cursor-col-resize border-x transition-colors ${palette.border} ${
                isResizing ? palette.optionSelectedBg : palette.headerBg
              } ${palette.optionHover}`}
              title="Drag to resize panes"
            >
              <GripVertical
                className={`w-3.5 h-3.5 ${palette.textMuted}`}
                aria-hidden="true"
              />
            </div>

            {/* Right Pane: Questions */}
            <div
              data-testid="questions-pane-wrapper"
              className="h-1/2 md:h-full min-h-0 overflow-hidden flex-1 border-t md:border-t-0"
            >
              <QuestionsPane
                passage={currentPassage}
                answers={attempt.answers}
                flaggedQuestions={attempt.flaggedQuestions}
                activeQuestionNumber={attempt.activeQuestionNumber}
                selectedHeading={selectedHeading}
                onSelectHeading={setSelectedHeading}
                onAssignHeading={handleAssignHeading}
                onClearHeading={handleClearHeading}
                onSelectQuestion={handleSelectQuestion}
                onAnswerChange={handleAnswerChange}
                onBulkAnswerUpdate={handleBulkAnswerUpdate}
                onToggleFlag={handleToggleFlag}
                highlights={attempt.highlights}
                notes={attempt.notes}
                onOpenToolbar={setAnnotationToolbar}
                onOpenNoteById={(noteId) => handleToggleNoteOpen(noteId, true)}
                onOpenPaneNotes={handleOpenPaneNotes}
                onClearPaneAnnotations={handleClearPaneAnnotations}
                palette={palette}
                fontScale={fontScale}
                paneRef={questionsPaneRef}
              />
            </div>
          </main>

          {/* Shared Floating Highlight / Note Context Toolbar */}
          <AnnotationToolbar
            trigger={annotationToolbar}
            paneAnnotationsCount={activeToolbarPaneAnnotationsCount}
            onHighlight={handleApplyHighlightFromToolbar}
            onAddNote={handleAddNoteFromToolbar}
            onClearOne={handleClearOneFromToolbar}
            onClearAllInPane={() => {
              if (annotationToolbar) {
                handleClearPaneAnnotations(annotationToolbar.pane);
              }
            }}
            palette={palette}
          />

          {/* Draggable Sticky Notes Overlay */}
          <StudyNotesOverlay
            notes={attempt.notes}
            activePartNumber={attempt.activePartNumber}
            onUpdateContent={handleUpdateNoteContent}
            onMove={handleMoveNote}
            onToggleOpen={handleToggleNoteOpen}
            onDelete={handleDeleteNote}
            palette={palette}
          />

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
        </div>
      </div>

      <SubmitModal
        isOpen={isSubmitModalOpen}
        totalQuestions={activeReadingTest.totalQuestions}
        answeredCount={answeredCount}
        flaggedCount={attempt.flaggedQuestions.length}
        onCancel={() => setIsSubmitModalOpen(false)}
        onConfirmSubmit={submitAttempt}
        palette={palette}
      />

      <WritingSubmitModal
        isOpen={isWritingSubmitModalOpen}
        task1WordCount={task1WordCount}
        task2WordCount={task2WordCount}
        task1Minimum={activeWritingTask1?.minimumWords ?? 150}
        task2Minimum={activeWritingTask2?.minimumWords ?? 250}
        onCancel={() => setIsWritingSubmitModalOpen(false)}
        onConfirmSubmit={submitWritingAttempt}
        palette={palette}
      />

      <ListeningSubmitModal
        isOpen={isListeningSubmitModalOpen}
        totalQuestions={activeListeningTest.totalQuestions}
        answeredCount={listeningAnsweredCount}
        flaggedCount={listeningAttempt.flaggedQuestions.length}
        onCancel={() => setIsListeningSubmitModalOpen(false)}
        onConfirmSubmit={submitListeningAttempt}
        palette={palette}
      />

      <RestartModal
        isOpen={isRestartModalOpen}
        module={activeTest.module}
        testTitle={activeTest.title}
        durationMinutes={activeTest.durationMinutes}
        onCancel={() => setIsRestartModalOpen(false)}
        onConfirmRestart={() => {
          setIsRestartModalOpen(false);
          if (activeTest.module === 'listening') {
            handleRetakeListening(activeListeningTest, listeningAttempt.examMode);
          } else if (activeTest.module === 'writing') {
            handleRetakeWriting();
          } else {
            handleRetake();
          }
        }}
        palette={palette}
      />

      <HelpModal
        isOpen={isHelpOpen}
        module={activeTest.module}
        onClose={() => setIsHelpOpen(false)}
        palette={palette}
      />

      {thoughtBridgeState.isOpen && (
        <Suspense fallback={null}>
          <IeltsDnaWorkspace
            isOpen={thoughtBridgeState.isOpen}
            initialTab={thoughtBridgeState.initialTab}
            onClose={() =>
              setThoughtBridgeState((prev) => ({ ...prev, isOpen: false }))
            }
            contrast={prefs.contrast}
            palette={palette}
          />
        </Suspense>
      )}

      <RestrictedAccessModal
        isOpen={isRestrictedModalOpen}
        onClose={() => setIsRestrictedModalOpen(false)}
        onUnlockSuccess={() => {
          setIsRestrictedModalOpen(false);
          handleSelectSection('admin');
        }}
        contrast={prefs.contrast}
        palette={palette}
      />

      <IeltsLocalChatbot />
    </div>
  );
}
