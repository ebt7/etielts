import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { GripVertical } from 'lucide-react';
import { useListeningAudio } from '../hooks/useListeningAudio';
import type {
  AnnotationPane,
  AnyIELTSTest,
  ContrastTheme,
  ListeningAttempt,
  PartNumber4,
  QuestionGroup,
  ReadingAttempt,
  SpeakingAttempt,
  SpeakingTest,
  StudyNote,
  WritingAttempt,
} from '../types/ielts';
import {
  addHighlightWithMeta,
  clearAnnotationsForPane,
  clearSingleHighlightAndOrphanNotes,
  countAnnotationsInPane,
  isNoteInPartAndPane,
} from '../utils/annotations';
import {
  clearFullExamSession,
  computeFullExamCombinedResults,
  FULL_EXAM_SETS,
  FULL_EXAM_STAGE_META,
  getFullExamSetById,
  getNextFullExamStage,
  loadFullExamSession,
  resolveFullExamTests,
  saveFullExamSession,
  type FullExamSession,
  type FullExamStage,
} from '../utils/fullExamEngine';
import type { SupportedLanguage } from '../utils/i18n';
import { createInitialListeningAttempt, findPartForListeningQuestion } from '../utils/listeningEngine';
import { findPartForQuestion } from '../utils/readingEngine';
import { assignDraggableItemToSlot } from '../utils/readingInteractions';
import {
  createInitialAttempt,
  createInitialSpeakingAttempt,
  createInitialWritingAttempt,
} from '../utils/storage';
import type { FontSizeScale, ThemePalette } from '../utils/themeTokens';
import { countWords } from '../utils/writingEngine';
import { getWritingTaskMinWords } from '../utils/writingLibrary';
import { BottomNavBar } from './BottomNavBar';
import { FullExamExitModal } from './FullExamExitModal';
import { FullExamInstructionsView } from './FullExamInstructionsView';
import { FullExamIntermissionView } from './FullExamIntermissionView';
import { FullExamResultsView } from './FullExamResultsView';
import { FullExamStageBar } from './FullExamStageBar';
import {
  resetAnnotationSelectionGuard,
  type TextAnnotationTrigger,
} from './HighlightableText';
import { ListeningBottomNavBar } from './ListeningBottomNavBar';
import { ListeningWorkspace } from './ListeningWorkspace';
import { PassagePane } from './PassagePane';
import { QuestionsPane } from './QuestionsPane';
import { SpeakingWorkspace } from './SpeakingWorkspace';
import { AnnotationToolbar, StudyNotesOverlay } from './StudyNoteOverlay';
import { WritingBottomNavBar } from './WritingBottomNavBar';
import { WritingWorkspace } from './WritingWorkspace';

interface FullExamRunnerProps {
  allTests: AnyIELTSTest[];
  speakingTests: SpeakingTest[];
  contrast: ContrastTheme;
  palette: ThemePalette;
  fontScale: FontSizeScale;
  language: SupportedLanguage;
  whatsAppNumber?: string;
  onExitToHome: () => void;
}

export function FullExamRunner({
  allTests,
  speakingTests,
  contrast,
  palette,
  fontScale,
  language,
  whatsAppNumber,
  onExitToHome,
}: FullExamRunnerProps) {
  const [savedSession, setSavedSession] = useState<FullExamSession | null>(() =>
    loadFullExamSession()
  );
  const [session, setSession] = useState<FullExamSession | null>(() => {
    const existing = loadFullExamSession();
    return existing && (existing.phase === 'active' || existing.phase === 'intermission' || existing.phase === 'results')
      ? existing
      : null;
  });
  const [showInstructions, setShowInstructions] = useState<boolean>(() => {
    const existing = loadFullExamSession();
    return !existing || existing.phase === 'instructions';
  });
  const [selectedSetId, setSelectedSetId] = useState<string>(
    () => savedSession?.setId ?? FULL_EXAM_SETS[0].id
  );
  const [candidateName, setCandidateName] = useState<string>(
    () => savedSession?.candidateName ?? ''
  );
  const [fullscreenRecommended, setFullscreenRecommended] = useState<boolean>(
    () => savedSession?.fullscreenRecommended ?? true
  );
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);

  // Split-pane & annotations local state
  const [splitPercent, setSplitPercent] = useState(50);
  const [isResizing, setIsResizing] = useState(false);
  const [selectedHeading, setSelectedHeading] = useState<{
    groupId: string;
    key: string;
  } | null>(null);
  const [annotationToolbar, setAnnotationToolbar] =
    useState<TextAnnotationTrigger | null>(null);
  const [writingLastSavedAt, setWritingLastSavedAt] = useState<string | null>(null);

  const workspaceRef = useRef<HTMLElement | null>(null);
  const passagePaneRef = useRef<HTMLElement | null>(null);
  const questionsPaneRef = useRef<HTMLElement | null>(null);
  const listeningPaneRef = useRef<HTMLDivElement | null>(null);

  const activeSet = useMemo(
    () => getFullExamSetById(session?.setId ?? selectedSetId),
    [session?.setId, selectedSetId]
  );

  const resolvedTests = useMemo(
    () => resolveFullExamTests(activeSet, allTests, speakingTests),
    [activeSet, allTests, speakingTests]
  );

  const fallbackListeningTest = useMemo(
    () =>
      resolvedTests?.listeningTest ??
      (allTests.find((t) => t.module === 'listening') as
        | NonNullable<typeof resolvedTests>['listeningTest']
        | undefined) ?? {
        id: 'empty-listening',
        module: 'listening' as const,
        variant: 'academic' as const,
        title: 'Listening',
        status: 'published' as const,
        totalQuestions: 0,
        durationMinutes: 30,
        createdAt: '',
        updatedAt: '',
        sections: [],
      },
    [resolvedTests, allTests]
  );

  const isListeningStageRunning =
    Boolean(session) &&
    !showInstructions &&
    session?.phase === 'active' &&
    session?.currentStage === 'listening';

  const listeningAudio = useListeningAudio({
    test: fallbackListeningTest,
    active: isListeningStageRunning,
    examMode: 'strict',
    volume: session?.listeningAttempt.volume ?? 0.85,
    onPartChange: (partNumber) => {
      setSession((prev) =>
        prev && prev.currentStage === 'listening' && prev.listeningAttempt.activePartNumber !== partNumber
          ? {
              ...prev,
              listeningAttempt: {
                ...prev.listeningAttempt,
                activePartNumber: partNumber,
              },
            }
          : prev
      );
    },
    onPartCompleted: (partNumber) => {
      setSession((prev) =>
        prev &&
        prev.currentStage === 'listening' &&
        !prev.listeningAttempt.completedParts.includes(partNumber)
          ? {
              ...prev,
              listeningAttempt: {
                ...prev.listeningAttempt,
                completedParts: [...prev.listeningAttempt.completedParts, partNumber],
              },
            }
          : prev
      );
    },
  });

  const startedListeningSessionIdRef = useRef<string | null>(null);
  useEffect(() => {
    if (!isListeningStageRunning || !session) return;
    if (startedListeningSessionIdRef.current === session.id) return;
    startedListeningSessionIdRef.current = session.id;
    listeningAudio.startFromPart(session.listeningAttempt.activePartNumber);
  }, [isListeningStageRunning, session, listeningAudio]);

  // Persist every active session change to localStorage automatically
  useEffect(() => {
    if (!session) return;
    saveFullExamSession({
      ...session,
      updatedAt: new Date().toISOString(),
    });
    setSavedSession(session);
  }, [session]);

  const finishAndGradeSession = useCallback(
    (sourceSession: FullExamSession, markCurrentComplete: boolean) => {
      if (!resolvedTests) return;
      listeningAudio.stopAll();

      const completedStages = markCurrentComplete
        ? Array.from(new Set([...sourceSession.completedStages, sourceSession.currentStage]))
        : [...sourceSession.completedStages];

      const completedAt = new Date().toISOString();
      const updatedSession: FullExamSession = {
        ...sourceSession,
        completedStages,
        completedAt,
        updatedAt: completedAt,
        phase: 'results',
        intermissionNextStage: null,
      };

      const results = computeFullExamCombinedResults({
        setDef: getFullExamSetById(updatedSession.setId),
        session: updatedSession,
        listeningTest: resolvedTests.listeningTest,
        readingTest: resolvedTests.readingTest,
        writingTest: resolvedTests.writingTest,
        speakingTest: resolvedTests.speakingTest,
      });

      const finalSession: FullExamSession = {
        ...updatedSession,
        results,
      };

      saveFullExamSession(finalSession);
      setSavedSession(finalSession);
      setSession(finalSession);
      setShowInstructions(false);
      setIsExitModalOpen(false);
      setAnnotationToolbar(null);
      setSelectedHeading(null);
    },
    [resolvedTests, listeningAudio]
  );

  const advanceCurrentStage = useCallback(() => {
    setAnnotationToolbar(null);
    setSelectedHeading(null);
    listeningAudio.stopAll();

    setSession((prev) => {
      if (!prev) return prev;
      const completedStages = Array.from(
        new Set([...prev.completedStages, prev.currentStage])
      );
      const nextStage = getNextFullExamStage(prev.currentStage);

      if (!nextStage) {
        if (resolvedTests) {
          const completedAt = new Date().toISOString();
          const draft: FullExamSession = {
            ...prev,
            completedStages,
            completedAt,
            updatedAt: completedAt,
            phase: 'results',
            intermissionNextStage: null,
          };
          const results = computeFullExamCombinedResults({
            setDef: getFullExamSetById(draft.setId),
            session: draft,
            listeningTest: resolvedTests.listeningTest,
            readingTest: resolvedTests.readingTest,
            writingTest: resolvedTests.writingTest,
            speakingTest: resolvedTests.speakingTest,
          });
          return { ...draft, results };
        }
        return { ...prev, completedStages, phase: 'results' };
      }

      return {
        ...prev,
        completedStages,
        phase: 'intermission',
        intermissionNextStage: nextStage,
        updatedAt: new Date().toISOString(),
      };
    });
  }, [listeningAudio, resolvedTests]);

  const handleProceedFromIntermission = useCallback(() => {
    setSession((prev) => {
      if (!prev || prev.phase !== 'intermission' || !prev.intermissionNextStage) {
        return prev;
      }
      return {
        ...prev,
        phase: 'active',
        currentStage: prev.intermissionNextStage,
        intermissionNextStage: null,
        updatedAt: new Date().toISOString(),
      };
    });
  }, []);

  // Single unified per-stage countdown timer
  const currentRemainingSeconds = useMemo(() => {
    if (!session) return 0;
    if (session.currentStage === 'listening') {
      return session.listeningAttempt.remainingSeconds;
    }
    if (session.currentStage === 'reading') {
      return session.readingAttempt.remainingSeconds;
    }
    if (session.currentStage === 'writing') {
      return session.writingAttempt.remainingSeconds;
    }
    return session.speakingRemainingSeconds;
  }, [session]);

  useEffect(() => {
    if (!session || session.phase !== 'active' || showInstructions) return;
    if (currentRemainingSeconds <= 0) {
      advanceCurrentStage();
      return;
    }
    const timer = window.setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.phase !== 'active') return prev;
        if (prev.currentStage === 'listening') {
          const next = Math.max(0, prev.listeningAttempt.remainingSeconds - 1);
          return {
            ...prev,
            listeningAttempt: { ...prev.listeningAttempt, remainingSeconds: next },
          };
        }
        if (prev.currentStage === 'reading') {
          const next = Math.max(0, prev.readingAttempt.remainingSeconds - 1);
          return {
            ...prev,
            readingAttempt: { ...prev.readingAttempt, remainingSeconds: next },
          };
        }
        if (prev.currentStage === 'writing') {
          const next = Math.max(0, prev.writingAttempt.remainingSeconds - 1);
          return {
            ...prev,
            writingAttempt: { ...prev.writingAttempt, remainingSeconds: next },
          };
        }
        return {
          ...prev,
          speakingRemainingSeconds: Math.max(0, prev.speakingRemainingSeconds - 1),
        };
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session?.phase, session?.currentStage, showInstructions, currentRemainingSeconds <= 0, advanceCurrentStage]);

  // Begin fresh 4-module continuous sitting
  const handleBeginExam = () => {
    const targetSet = getFullExamSetById(selectedSetId);
    const pair = resolveFullExamTests(targetSet, allTests, speakingTests);
    if (!pair) return;

    if (
      fullscreenRecommended &&
      typeof document !== 'undefined' &&
      !document.fullscreenElement &&
      document.documentElement.requestFullscreen
    ) {
      document.documentElement.requestFullscreen().catch(() => {
        // Ignore fullscreen denial cleanly
      });
    }

    const now = new Date().toISOString();
    const listeningAttempt = createInitialListeningAttempt(pair.listeningTest, {
      examMode: 'strict',
      overrideSeconds: FULL_EXAM_STAGE_META.listening.durationSeconds,
    });
    listeningAttempt.volume = 0.85;
    listeningAttempt.status = 'in_progress';

    const readingAttempt = createInitialAttempt(
      pair.readingTest,
      FULL_EXAM_STAGE_META.reading.durationSeconds
    );
    const writingAttempt = createInitialWritingAttempt(
      pair.writingTest,
      FULL_EXAM_STAGE_META.writing.durationSeconds
    );
    const speakingAttempt = createInitialSpeakingAttempt(pair.speakingTest);

    const fresh: FullExamSession = {
      id: `full-exam-${Date.now()}`,
      setId: targetSet.id,
      candidateName: candidateName.trim() || 'Candidate',
      candidateId: 'IELTS-2026-048192',
      phase: 'active',
      currentStage: 'listening',
      completedStages: [],
      intermissionNextStage: null,
      fullscreenRecommended,
      speakingRemainingSeconds: FULL_EXAM_STAGE_META.speaking.durationSeconds,
      startedAt: now,
      updatedAt: now,
      listeningAttempt,
      readingAttempt,
      writingAttempt,
      speakingAttempt,
      results: null,
    };

    listeningAudio.stopAll();
    saveFullExamSession(fresh);
    setSavedSession(fresh);
    setSession(fresh);
    setShowInstructions(false);
    setAnnotationToolbar(null);
    setSelectedHeading(null);
  };

  const handleResumeSavedExam = () => {
    const latest = loadFullExamSession();
    if (!latest) return;
    setSession(latest);
    setSavedSession(latest);
    setShowInstructions(false);
  };

  const handleDiscardSavedExam = () => {
    listeningAudio.stopAll();
    clearFullExamSession();
    setSavedSession(null);
    setSession(null);
    setShowInstructions(true);
  };

  // Resizable split-pane handlers
  const handleDividerPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsResizing(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handleDividerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isResizing || !workspaceRef.current) return;
    const rect = workspaceRef.current.getBoundingClientRect();
    const pct = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setSplitPercent(Math.min(72, Math.max(28, pct)));
  };
  const handleDividerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isResizing) {
      setIsResizing(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };
  const handleDividerKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') setSplitPercent((p) => Math.max(28, p - 4));
    if (e.key === 'ArrowRight') setSplitPercent((p) => Math.min(72, p + 4));
  };

  // Annotation helpers for active Listening / Reading stage
  const activeNotes = useMemo<StudyNote[]>(() => {
    if (!session) return [];
    if (session.currentStage === 'listening') return session.listeningAttempt.notes;
    if (session.currentStage === 'reading') return session.readingAttempt.notes;
    return [];
  }, [session]);

  const activePartNumberForNotes: PartNumber4 = session
    ? session.currentStage === 'listening'
      ? session.listeningAttempt.activePartNumber
      : session.readingAttempt.activePartNumber
    : 1;

  const activeReadingPassageForHelpers =
    resolvedTests && session
      ? resolvedTests.readingTest.passages.find(
          (p) => p.partNumber === session.readingAttempt.activePartNumber
        ) ?? resolvedTests.readingTest.passages[0]
      : null;

  const activeToolbarPaneAnnotationsCount = useMemo(() => {
    if (!annotationToolbar || !session) return 0;
    if (session.currentStage === 'listening') {
      const prefix = `p${session.listeningAttempt.activePartNumber}-lpane-`;
      return (
        session.listeningAttempt.highlights.filter((h) =>
          h.paragraphId.startsWith(prefix)
        ).length +
        session.listeningAttempt.notes.filter((n) =>
          n.containerId.startsWith(prefix)
        ).length
      );
    }
    if (!activeReadingPassageForHelpers) return 0;
    return countAnnotationsInPane(
      session.readingAttempt.highlights,
      session.readingAttempt.notes,
      activeReadingPassageForHelpers,
      annotationToolbar.pane
    ).total;
  }, [annotationToolbar, session, activeReadingPassageForHelpers]);

  const handleApplyHighlight = () => {
    if (!annotationToolbar || !annotationToolbar.hasSelection || !session) return;
    resetAnnotationSelectionGuard();
    window.getSelection()?.removeAllRanges();
    const isListeningStage = session.currentStage === 'listening';
    const pane: AnnotationPane = isListeningStage ? 'questions' : annotationToolbar.pane;

    if (isListeningStage) {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              listeningAttempt: {
                ...prev.listeningAttempt,
                highlights: addHighlightWithMeta(prev.listeningAttempt.highlights, {
                  containerId: annotationToolbar.containerId,
                  startOffset: annotationToolbar.startOffset,
                  endOffset: annotationToolbar.endOffset,
                  pane,
                  partNumber: prev.listeningAttempt.activePartNumber,
                }),
              },
            }
          : prev
      );
    } else if (session.currentStage === 'reading') {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              readingAttempt: {
                ...prev.readingAttempt,
                highlights: addHighlightWithMeta(prev.readingAttempt.highlights, {
                  containerId: annotationToolbar.containerId,
                  startOffset: annotationToolbar.startOffset,
                  endOffset: annotationToolbar.endOffset,
                  pane,
                  partNumber: prev.readingAttempt.activePartNumber,
                }),
              },
            }
          : prev
      );
    }
    setAnnotationToolbar(null);
  };

  const handleAddNote = () => {
    if (!annotationToolbar || !annotationToolbar.hasSelection || !session) return;
    resetAnnotationSelectionGuard();
    window.getSelection()?.removeAllRanges();
    const isListeningStage = session.currentStage === 'listening';
    const pane: AnnotationPane = isListeningStage ? 'questions' : annotationToolbar.pane;
    const partNumber: PartNumber4 = isListeningStage
      ? session.listeningAttempt.activePartNumber
      : session.readingAttempt.activePartNumber;
    const preferredX =
      annotationToolbar.x > window.innerWidth - 330
        ? annotationToolbar.x - 270
        : annotationToolbar.x + 190;
    const newNote: StudyNote = {
      id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      containerId: annotationToolbar.containerId,
      partNumber,
      pane,
      quote: annotationToolbar.selectedText.slice(0, 140),
      content: '',
      x: Math.max(16, Math.min(window.innerWidth - 276, preferredX)),
      y: Math.max(64, Math.min(window.innerHeight - 230, annotationToolbar.y + 44)),
      isOpen: true,
      createdAt: new Date().toISOString(),
    };
    const attachNote = (highlights: typeof session.readingAttempt.highlights) =>
      addHighlightWithMeta(highlights, {
        containerId: annotationToolbar.containerId,
        startOffset: annotationToolbar.startOffset,
        endOffset: annotationToolbar.endOffset,
        pane,
        partNumber,
      }).map((h) =>
        h.paragraphId === annotationToolbar.containerId &&
        h.startOffset <= annotationToolbar.startOffset &&
        h.endOffset >= annotationToolbar.endOffset
          ? { ...h, noteId: newNote.id }
          : h
      );

    if (isListeningStage) {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              listeningAttempt: {
                ...prev.listeningAttempt,
                highlights: attachNote(prev.listeningAttempt.highlights),
                notes: [...prev.listeningAttempt.notes, newNote],
              },
            }
          : prev
      );
    } else if (session.currentStage === 'reading') {
      setSession((prev) =>
        prev
          ? {
              ...prev,
              readingAttempt: {
                ...prev.readingAttempt,
                highlights: attachNote(prev.readingAttempt.highlights),
                notes: [...prev.readingAttempt.notes, newNote],
              },
            }
          : prev
      );
    }
    setAnnotationToolbar(null);
  };

  const handleClearOne = () => {
    if (!annotationToolbar || !session) return;
    if (session.currentStage === 'listening') {
      setSession((prev) => {
        if (!prev) return prev;
        const cleaned = clearSingleHighlightAndOrphanNotes(
          prev.listeningAttempt.highlights,
          prev.listeningAttempt.notes,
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
          listeningAttempt: {
            ...prev.listeningAttempt,
            highlights: cleaned.highlights,
            notes: cleaned.notes,
          },
        };
      });
    } else if (session.currentStage === 'reading') {
      setSession((prev) => {
        if (!prev) return prev;
        const cleaned = clearSingleHighlightAndOrphanNotes(
          prev.readingAttempt.highlights,
          prev.readingAttempt.notes,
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
          readingAttempt: {
            ...prev.readingAttempt,
            highlights: cleaned.highlights,
            notes: cleaned.notes,
          },
        };
      });
    }
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleClearAllInPane = (pane: AnnotationPane) => {
    if (!session) return;
    if (session.currentStage === 'listening') {
      setSession((prev) => {
        if (!prev) return prev;
        const prefix = `p${prev.listeningAttempt.activePartNumber}-lpane-`;
        return {
          ...prev,
          listeningAttempt: {
            ...prev.listeningAttempt,
            highlights: prev.listeningAttempt.highlights.filter(
              (h) => !h.paragraphId.startsWith(prefix)
            ),
            notes: prev.listeningAttempt.notes.filter(
              (n) => !n.containerId.startsWith(prefix)
            ),
          },
        };
      });
    } else if (session.currentStage === 'reading' && activeReadingPassageForHelpers) {
      setSession((prev) => {
        if (!prev) return prev;
        const cleaned = clearAnnotationsForPane(
          prev.readingAttempt.highlights,
          prev.readingAttempt.notes,
          activeReadingPassageForHelpers,
          pane
        );
        return {
          ...prev,
          readingAttempt: {
            ...prev.readingAttempt,
            highlights: cleaned.highlights,
            notes: cleaned.notes,
          },
        };
      });
    }
    window.getSelection()?.removeAllRanges();
    resetAnnotationSelectionGuard();
    setAnnotationToolbar(null);
  };

  const handleNoteUpdate = (id: string, content: string) => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.currentStage === 'listening') {
        return {
          ...prev,
          listeningAttempt: {
            ...prev.listeningAttempt,
            notes: prev.listeningAttempt.notes.map((n) =>
              n.id === id ? { ...n, content } : n
            ),
          },
        };
      }
      return {
        ...prev,
        readingAttempt: {
          ...prev.readingAttempt,
          notes: prev.readingAttempt.notes.map((n) =>
            n.id === id ? { ...n, content } : n
          ),
        },
      };
    });
  };

  const handleNoteMove = (id: string, x: number, y: number) => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.currentStage === 'listening') {
        return {
          ...prev,
          listeningAttempt: {
            ...prev.listeningAttempt,
            notes: prev.listeningAttempt.notes.map((n) =>
              n.id === id ? { ...n, x, y } : n
            ),
          },
        };
      }
      return {
        ...prev,
        readingAttempt: {
          ...prev.readingAttempt,
          notes: prev.readingAttempt.notes.map((n) =>
            n.id === id ? { ...n, x, y } : n
          ),
        },
      };
    });
  };

  const handleNoteToggle = (id: string, isOpen: boolean) => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.currentStage === 'listening') {
        return {
          ...prev,
          listeningAttempt: {
            ...prev.listeningAttempt,
            notes: prev.listeningAttempt.notes.map((n) =>
              n.id === id ? { ...n, isOpen } : n
            ),
          },
        };
      }
      return {
        ...prev,
        readingAttempt: {
          ...prev.readingAttempt,
          notes: prev.readingAttempt.notes.map((n) =>
            n.id === id ? { ...n, isOpen } : n
          ),
        },
      };
    });
  };

  const handleNoteDelete = (id: string) => {
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.currentStage === 'listening') {
        return {
          ...prev,
          listeningAttempt: {
            ...prev.listeningAttempt,
            notes: prev.listeningAttempt.notes.filter((n) => n.id !== id),
          },
        };
      }
      return {
        ...prev,
        readingAttempt: {
          ...prev.readingAttempt,
          notes: prev.readingAttempt.notes.filter((n) => n.id !== id),
        },
      };
    });
  };

  const handleOpenPaneNotes = (pane: AnnotationPane) => {
    if (!session) return;
    setSession((prev) => {
      if (!prev) return prev;
      if (prev.currentStage === 'listening') {
        const prefix = `p${prev.listeningAttempt.activePartNumber}-lpane-`;
        return {
          ...prev,
          listeningAttempt: {
            ...prev.listeningAttempt,
            notes: prev.listeningAttempt.notes.map((n) =>
              n.containerId.startsWith(prefix) ? { ...n, isOpen: true } : n
            ),
          },
        };
      }
      if (!activeReadingPassageForHelpers) return prev;
      return {
        ...prev,
        readingAttempt: {
          ...prev.readingAttempt,
          notes: prev.readingAttempt.notes.map((n) =>
            isNoteInPartAndPane(n, activeReadingPassageForHelpers, pane)
              ? { ...n, isOpen: true }
              : n
          ),
        },
      };
    });
  };

  const handleSpeakingAttemptChange = useCallback((updated: SpeakingAttempt) => {
    setSession((prev) =>
      prev && prev.currentStage === 'speaking'
        ? { ...prev, speakingAttempt: updated }
        : prev
    );
  }, []);

  const handleSpeakingSubmit = useCallback(
    (submittedAttempt: SpeakingAttempt) => {
      setSession((prev) => {
        if (!prev || !resolvedTests) return prev;
        const completedStages = Array.from(
          new Set([...prev.completedStages, 'speaking' as FullExamStage])
        );
        const completedAt = new Date().toISOString();
        const next: FullExamSession = {
          ...prev,
          speakingAttempt: submittedAttempt,
          completedStages,
          completedAt,
          updatedAt: completedAt,
          phase: 'results',
          intermissionNextStage: null,
        };
        const results = computeFullExamCombinedResults({
          setDef: getFullExamSetById(next.setId),
          session: next,
          listeningTest: resolvedTests.listeningTest,
          readingTest: resolvedTests.readingTest,
          writingTest: resolvedTests.writingTest,
          speakingTest: resolvedTests.speakingTest,
        });
        return { ...next, results };
      });
    },
    [resolvedTests]
  );

  // Instructions Screen
  if (showInstructions || !session || !resolvedTests) {
    return (
      <FullExamInstructionsView
        selectedSetId={selectedSetId}
        onSelectSetId={setSelectedSetId}
        candidateName={candidateName}
        onChangeCandidateName={setCandidateName}
        fullscreenRecommended={fullscreenRecommended}
        onToggleFullscreenRecommended={setFullscreenRecommended}
        savedSession={savedSession}
        onBeginExam={handleBeginExam}
        onResumeExam={handleResumeSavedExam}
        onDiscardSavedSession={handleDiscardSavedExam}
        contrast={contrast}
        language={language}
      />
    );
  }

  // Combined Results Screen
  if (session.phase === 'results' && session.results) {
    return (
      <FullExamResultsView
        results={session.results}
        whatsAppNumber={whatsAppNumber}
        contrast={contrast}
        onStartAnotherExam={() => {
          handleDiscardSavedExam();
        }}
        onBackToHome={onExitToHome}
      />
    );
  }

  // 10-Second Transition Intermission
  if (session.phase === 'intermission' && session.intermissionNextStage) {
    return (
      <div className="flex-1 min-h-0 flex flex-col">
        <FullExamStageBar
          currentStage={session.currentStage}
          completedStages={session.completedStages}
          remainingSeconds={0}
          setLabel={activeSet.label}
          onFinishStage={handleProceedFromIntermission}
          onOpenExitModal={() => setIsExitModalOpen(true)}
          contrast={contrast}
          language={language}
          isIntermission
          nextStage={session.intermissionNextStage}
        />
        <FullExamIntermissionView
          completedStage={session.currentStage}
          nextStage={session.intermissionNextStage}
          onProceedNow={handleProceedFromIntermission}
          contrast={contrast}
          language={language}
        />
        <FullExamExitModal
          isOpen={isExitModalOpen}
          completedCount={session.completedStages.length}
          onCancel={() => setIsExitModalOpen(false)}
          onSaveAndExit={() => {
            saveFullExamSession(session);
            setIsExitModalOpen(false);
            onExitToHome();
          }}
          onEndAndGradeNow={() => finishAndGradeSession(session, false)}
          contrast={contrast}
        />
      </div>
    );
  }

  const currentListeningSection =
    resolvedTests.listeningTest.sections.find(
      (s) => s.partNumber === session.listeningAttempt.activePartNumber
    ) ?? resolvedTests.listeningTest.sections[0];

  const currentReadingPassage =
    resolvedTests.readingTest.passages.find(
      (p) => p.partNumber === session.readingAttempt.activePartNumber
    ) ?? resolvedTests.readingTest.passages[0];

  const activeWritingTask1 =
    resolvedTests.writingTest.tasks.find((t) => t.taskNumber === 1) ??
    resolvedTests.writingTest.tasks[0];
  const activeWritingTask2 =
    resolvedTests.writingTest.tasks.find((t) => t.taskNumber === 2) ??
    resolvedTests.writingTest.tasks[1] ??
    activeWritingTask1;
  const currentWritingTask =
    session.writingAttempt.activeTaskNumber === 1
      ? activeWritingTask1
      : activeWritingTask2;
  const task1WordCount = countWords(session.writingAttempt.responses[1] ?? '');
  const task2WordCount = countWords(session.writingAttempt.responses[2] ?? '');

  return (
    <div
      className="flex-1 min-h-0 flex flex-col overflow-hidden"
      data-testid="full-exam-active-runner"
    >
      <FullExamStageBar
        currentStage={session.currentStage}
        completedStages={session.completedStages}
        remainingSeconds={currentRemainingSeconds}
        setLabel={activeSet.label}
        onFinishStage={advanceCurrentStage}
        onOpenExitModal={() => setIsExitModalOpen(true)}
        contrast={contrast}
        language={language}
      />

      {session.currentStage === 'listening' && currentListeningSection && (
        <>
          <ListeningWorkspace
            section={currentListeningSection}
            examMode="strict"
            audio={listeningAudio}
            answers={session.listeningAttempt.answers}
            flaggedQuestions={session.listeningAttempt.flaggedQuestions}
            activeQuestionNumber={session.listeningAttempt.activeQuestionNumber}
            highlights={session.listeningAttempt.highlights}
            notes={session.listeningAttempt.notes}
            onSelectQuestion={(qNum) => {
              const part = findPartForListeningQuestion(resolvedTests.listeningTest, qNum);
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      listeningAttempt: {
                        ...prev.listeningAttempt,
                        activePartNumber: part,
                        activeQuestionNumber: qNum,
                      },
                    }
                  : prev
              );
            }}
            onAnswerChange={(qNum, val) => {
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      listeningAttempt: {
                        ...prev.listeningAttempt,
                        answers: { ...prev.listeningAttempt.answers, [qNum]: val },
                      },
                    }
                  : prev
              );
            }}
            onBulkAnswerUpdate={(nextAnswers, focusQ) => {
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      listeningAttempt: {
                        ...prev.listeningAttempt,
                        answers: nextAnswers,
                        activeQuestionNumber: focusQ,
                      },
                    }
                  : prev
              );
            }}
            onToggleFlag={(qNum) => {
              setSession((prev) => {
                if (!prev) return prev;
                const exists = prev.listeningAttempt.flaggedQuestions.includes(qNum);
                const flaggedQuestions = exists
                  ? prev.listeningAttempt.flaggedQuestions.filter((n) => n !== qNum)
                  : [...prev.listeningAttempt.flaggedQuestions, qNum];
                return {
                  ...prev,
                  listeningAttempt: { ...prev.listeningAttempt, flaggedQuestions },
                };
              });
            }}
            onOpenToolbar={setAnnotationToolbar}
            onOpenNoteById={(noteId) => handleNoteToggle(noteId, true)}
            onOpenPartNotes={() => handleOpenPaneNotes('questions')}
            onClearPartAnnotations={() => handleClearAllInPane('questions')}
            onBackToLibrary={() => setIsExitModalOpen(true)}
            contrast={contrast}
            palette={palette}
            fontScale={fontScale}
            paneRef={listeningPaneRef}
          />
          <AnnotationToolbar
            trigger={annotationToolbar}
            paneAnnotationsCount={activeToolbarPaneAnnotationsCount}
            onHighlight={handleApplyHighlight}
            onAddNote={handleAddNote}
            onClearOne={handleClearOne}
            onClearAllInPane={() => handleClearAllInPane('questions')}
            palette={palette}
          />
          <StudyNotesOverlay
            notes={activeNotes}
            activePartNumber={activePartNumberForNotes}
            onUpdateContent={handleNoteUpdate}
            onMove={handleNoteMove}
            onToggleOpen={handleNoteToggle}
            onDelete={handleNoteDelete}
            palette={palette}
          />
          <ListeningBottomNavBar
            test={resolvedTests.listeningTest}
            activePartNumber={session.listeningAttempt.activePartNumber}
            activeQuestionNumber={session.listeningAttempt.activeQuestionNumber}
            answers={session.listeningAttempt.answers}
            flaggedQuestions={session.listeningAttempt.flaggedQuestions}
            onSelectPart={(partNumber) =>
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      listeningAttempt: {
                        ...prev.listeningAttempt,
                        activePartNumber: partNumber,
                      },
                    }
                  : prev
              )
            }
            onSelectQuestion={(qNum) => {
              const part = findPartForListeningQuestion(resolvedTests.listeningTest, qNum);
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      listeningAttempt: {
                        ...prev.listeningAttempt,
                        activePartNumber: part,
                        activeQuestionNumber: qNum,
                      },
                    }
                  : prev
              );
            }}
            onToggleFlag={(qNum) => {
              setSession((prev) => {
                if (!prev) return prev;
                const exists = prev.listeningAttempt.flaggedQuestions.includes(qNum);
                const flaggedQuestions = exists
                  ? prev.listeningAttempt.flaggedQuestions.filter((n) => n !== qNum)
                  : [...prev.listeningAttempt.flaggedQuestions, qNum];
                return {
                  ...prev,
                  listeningAttempt: { ...prev.listeningAttempt, flaggedQuestions },
                };
              });
            }}
            onOpenSubmitModal={advanceCurrentStage}
            palette={palette}
          />
        </>
      )}

      {session.currentStage === 'reading' && currentReadingPassage && (
        <>
          <main
            ref={workspaceRef}
            className="flex-1 min-h-0 flex flex-col md:flex-row overflow-hidden"
          >
            <div
              className="h-1/2 md:h-full min-h-0 overflow-hidden shrink-0"
              style={{ flexBasis: `${splitPercent}%` }}
            >
              <PassagePane
                passage={currentReadingPassage}
                answers={session.readingAttempt.answers}
                activeQuestionNumber={session.readingAttempt.activeQuestionNumber}
                selectedHeading={selectedHeading}
                onAssignHeading={(group: QuestionGroup, qNum: number, headingKey: string) => {
                  setSession((prev) => {
                    if (!prev) return prev;
                    const nextAnswers = assignDraggableItemToSlot(
                      prev.readingAttempt.answers,
                      group,
                      qNum,
                      headingKey
                    );
                    return {
                      ...prev,
                      readingAttempt: {
                        ...prev.readingAttempt,
                        answers: nextAnswers,
                        activeQuestionNumber: qNum,
                      },
                    };
                  });
                  setSelectedHeading(null);
                }}
                onClearHeading={(qNum) => {
                  setSession((prev) => {
                    if (!prev) return prev;
                    const nextAnswers = { ...prev.readingAttempt.answers };
                    delete nextAnswers[qNum];
                    return {
                      ...prev,
                      readingAttempt: { ...prev.readingAttempt, answers: nextAnswers },
                    };
                  });
                }}
                onSelectQuestion={(qNum) =>
                  setSession((prev) =>
                    prev
                      ? {
                          ...prev,
                          readingAttempt: {
                            ...prev.readingAttempt,
                            activeQuestionNumber: qNum,
                          },
                        }
                      : prev
                  )
                }
                highlights={session.readingAttempt.highlights}
                notes={session.readingAttempt.notes}
                onOpenToolbar={setAnnotationToolbar}
                onOpenNoteById={(noteId) => handleNoteToggle(noteId, true)}
                onOpenPaneNotes={handleOpenPaneNotes}
                onClearPaneAnnotations={handleClearAllInPane}
                paneRef={passagePaneRef}
                palette={palette}
                fontScale={fontScale}
              />
            </div>

            <div
              role="separator"
              tabIndex={0}
              aria-orientation="vertical"
              aria-label="Resize reading panes"
              aria-valuemin={28}
              aria-valuemax={72}
              aria-valuenow={Math.round(splitPercent)}
              onPointerDown={handleDividerPointerDown}
              onPointerMove={handleDividerPointerMove}
              onPointerUp={handleDividerPointerUp}
              onKeyDown={handleDividerKeyDown}
              className={`hidden md:flex w-2.5 shrink-0 items-center justify-center cursor-col-resize border-x ${palette.border} ${
                isResizing ? palette.optionSelectedBg : palette.headerBg
              }`}
            >
              <GripVertical className={`w-3.5 h-3.5 ${palette.textMuted}`} aria-hidden="true" />
            </div>

            <div className="h-1/2 md:h-full min-h-0 overflow-hidden flex-1 border-t md:border-t-0">
              <QuestionsPane
                passage={currentReadingPassage}
                answers={session.readingAttempt.answers}
                flaggedQuestions={session.readingAttempt.flaggedQuestions}
                activeQuestionNumber={session.readingAttempt.activeQuestionNumber}
                selectedHeading={selectedHeading}
                onSelectHeading={setSelectedHeading}
                onAssignHeading={(group: QuestionGroup, qNum: number, headingKey: string) => {
                  setSession((prev) => {
                    if (!prev) return prev;
                    const nextAnswers = assignDraggableItemToSlot(
                      prev.readingAttempt.answers,
                      group,
                      qNum,
                      headingKey
                    );
                    return {
                      ...prev,
                      readingAttempt: {
                        ...prev.readingAttempt,
                        answers: nextAnswers,
                        activeQuestionNumber: qNum,
                      },
                    };
                  });
                  setSelectedHeading(null);
                }}
                onClearHeading={(qNum) => {
                  setSession((prev) => {
                    if (!prev) return prev;
                    const nextAnswers = { ...prev.readingAttempt.answers };
                    delete nextAnswers[qNum];
                    return {
                      ...prev,
                      readingAttempt: { ...prev.readingAttempt, answers: nextAnswers },
                    };
                  });
                }}
                onSelectQuestion={(qNum) =>
                  setSession((prev) =>
                    prev
                      ? {
                          ...prev,
                          readingAttempt: {
                            ...prev.readingAttempt,
                            activeQuestionNumber: qNum,
                          },
                        }
                      : prev
                  )
                }
                onAnswerChange={(qNum, val) => {
                  setSession((prev) =>
                    prev
                      ? {
                          ...prev,
                          readingAttempt: {
                            ...prev.readingAttempt,
                            answers: { ...prev.readingAttempt.answers, [qNum]: val },
                          },
                        }
                      : prev
                  );
                }}
                onBulkAnswerUpdate={(nextAnswers, focusQ) => {
                  setSession((prev) =>
                    prev
                      ? {
                          ...prev,
                          readingAttempt: {
                            ...prev.readingAttempt,
                            answers: nextAnswers,
                            activeQuestionNumber: focusQ,
                          },
                        }
                      : prev
                  );
                }}
                onToggleFlag={(qNum) => {
                  setSession((prev) => {
                    if (!prev) return prev;
                    const exists = prev.readingAttempt.flaggedQuestions.includes(qNum);
                    const flaggedQuestions = exists
                      ? prev.readingAttempt.flaggedQuestions.filter((n) => n !== qNum)
                      : [...prev.readingAttempt.flaggedQuestions, qNum];
                    return {
                      ...prev,
                      readingAttempt: { ...prev.readingAttempt, flaggedQuestions },
                    };
                  });
                }}
                highlights={session.readingAttempt.highlights}
                notes={session.readingAttempt.notes}
                onOpenToolbar={setAnnotationToolbar}
                onOpenNoteById={(noteId) => handleNoteToggle(noteId, true)}
                onOpenPaneNotes={handleOpenPaneNotes}
                onClearPaneAnnotations={handleClearAllInPane}
                palette={palette}
                fontScale={fontScale}
                paneRef={questionsPaneRef}
              />
            </div>
          </main>

          <AnnotationToolbar
            trigger={annotationToolbar}
            paneAnnotationsCount={activeToolbarPaneAnnotationsCount}
            onHighlight={handleApplyHighlight}
            onAddNote={handleAddNote}
            onClearOne={handleClearOne}
            onClearAllInPane={() => {
              if (annotationToolbar) handleClearAllInPane(annotationToolbar.pane);
            }}
            palette={palette}
          />
          <StudyNotesOverlay
            notes={activeNotes}
            activePartNumber={activePartNumberForNotes}
            onUpdateContent={handleNoteUpdate}
            onMove={handleNoteMove}
            onToggleOpen={handleNoteToggle}
            onDelete={handleNoteDelete}
            palette={palette}
          />
          <BottomNavBar
            test={resolvedTests.readingTest}
            activePartNumber={session.readingAttempt.activePartNumber}
            activeQuestionNumber={session.readingAttempt.activeQuestionNumber}
            answers={session.readingAttempt.answers}
            flaggedQuestions={session.readingAttempt.flaggedQuestions}
            onSelectPart={(partNumber) =>
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      readingAttempt: {
                        ...prev.readingAttempt,
                        activePartNumber: partNumber,
                      },
                    }
                  : prev
              )
            }
            onSelectQuestion={(qNum) => {
              const part = findPartForQuestion(resolvedTests.readingTest, qNum);
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      readingAttempt: {
                        ...prev.readingAttempt,
                        activePartNumber: part,
                        activeQuestionNumber: qNum,
                      },
                    }
                  : prev
              );
            }}
            onToggleFlag={(qNum) => {
              setSession((prev) => {
                if (!prev) return prev;
                const exists = prev.readingAttempt.flaggedQuestions.includes(qNum);
                const flaggedQuestions = exists
                  ? prev.readingAttempt.flaggedQuestions.filter((n) => n !== qNum)
                  : [...prev.readingAttempt.flaggedQuestions, qNum];
                return {
                  ...prev,
                  readingAttempt: { ...prev.readingAttempt, flaggedQuestions },
                };
              });
            }}
            onOpenSubmitModal={advanceCurrentStage}
            palette={palette}
          />
        </>
      )}

      {session.currentStage === 'writing' && currentWritingTask && (
        <>
          <WritingWorkspace
            task={currentWritingTask}
            fullExamMode
            responseText={
              session.writingAttempt.responses[
                session.writingAttempt.activeTaskNumber
              ] ?? ''
            }
            onChangeResponse={(val) => {
              setWritingLastSavedAt(new Date().toLocaleTimeString());
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      writingAttempt: {
                        ...prev.writingAttempt,
                        responses: {
                          ...prev.writingAttempt.responses,
                          [prev.writingAttempt.activeTaskNumber]: val,
                        },
                      },
                    }
                  : prev
              );
            }}
            splitPercent={splitPercent}
            isResizing={isResizing}
            workspaceRef={workspaceRef}
            onDividerPointerDown={handleDividerPointerDown}
            onDividerPointerMove={handleDividerPointerMove}
            onDividerPointerUp={handleDividerPointerUp}
            onDividerKeyDown={handleDividerKeyDown}
            lastSavedAt={writingLastSavedAt}
            palette={palette}
            fontScale={fontScale}
          />
          <WritingBottomNavBar
            activeTaskNumber={session.writingAttempt.activeTaskNumber}
            task1WordCount={task1WordCount}
            task2WordCount={task2WordCount}
            task1Minimum={getWritingTaskMinWords(activeWritingTask1)}
            task2Minimum={getWritingTaskMinWords(activeWritingTask2)}
            onSelectTask={(taskNumber) =>
              setSession((prev) =>
                prev
                  ? {
                      ...prev,
                      writingAttempt: {
                        ...prev.writingAttempt,
                        activeTaskNumber: taskNumber,
                      },
                    }
                  : prev
              )
            }
            onOpenSubmitModal={advanceCurrentStage}
            palette={palette}
          />
        </>
      )}

      {session.currentStage === 'speaking' && (
        <SpeakingWorkspace
          key={`full-exam-speaking-${session.id}`}
          tests={[resolvedTests.speakingTest]}
          initialTestId={resolvedTests.speakingTest.id}
          startInWorkspace={true}
          fullExamMode={true}
          initialAttemptOverride={session.speakingAttempt}
          onFullExamAttemptChange={handleSpeakingAttemptChange}
          onFullExamSubmit={handleSpeakingSubmit}
          whatsAppNumber={whatsAppNumber}
          language={language}
          onBackToHome={() => setIsExitModalOpen(true)}
          palette={palette}
        />
      )}

      <FullExamExitModal
        isOpen={isExitModalOpen}
        completedCount={session.completedStages.length}
        onCancel={() => setIsExitModalOpen(false)}
        onSaveAndExit={() => {
          saveFullExamSession(session);
          listeningAudio.stopAll();
          setIsExitModalOpen(false);
          onExitToHome();
        }}
        onEndAndGradeNow={() => finishAndGradeSession(session, false)}
        contrast={contrast}
      />
    </div>
  );
}
