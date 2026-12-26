import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Send,
  Square,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  SpeakingAttempt,
  SpeakingTest,
} from '../types/ielts';
import {
  gradeSpeakingLocally,
  LOCAL_GRADING_ENGINE_ID,
} from '../utils/localGrader';
import {
  countSpeakingAttemptResponses,
  formatMinuteSeconds,
  getPartQuestionsWithTopic,
  getSpeakingSampleSourceLabel,
  hasSpeakingAttemptProgress,
  sortSpeakingTestsSerially,
} from '../utils/speakingEngine';
import {
  createInitialSpeakingAttempt,
  loadSpeakingAttempt,
  peekSpeakingAttempt,
  saveSpeakingAttempt,
} from '../utils/storage';
import type { SupportedLanguage } from '../utils/i18n';
import type { ThemePalette } from '../utils/themeTokens';
import { SpeakingLibraryLobby } from './SpeakingLibraryLobby';
import { SpeakingResultsView } from './SpeakingResultsView';

interface SpeakingWorkspaceProps {
  tests: SpeakingTest[];
  initialTestId?: string;
  startInWorkspace?: boolean;
  whatsAppNumber?: string;
  language?: SupportedLanguage;
  onBackToHome: () => void;
  onOpenThoughtBridge?: () => void;
  fullExamMode?: boolean;
  initialAttemptOverride?: SpeakingAttempt;
  onFullExamAttemptChange?: (attempt: SpeakingAttempt) => void;
  onFullExamSubmit?: (attempt: SpeakingAttempt) => void;
  palette: ThemePalette;
}

type SpeakingViewMode = 'library' | 'workspace';
type CueTimerPhase = 'prep' | 'speak';

interface BrowserSpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: { resultIndex: number; results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal?: boolean }> }) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function createSpeechRecognition(): BrowserSpeechRecognition | null {
  if (typeof window === 'undefined') return null;
  const win = window as unknown as {
    SpeechRecognition?: new () => BrowserSpeechRecognition;
    webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
  };
  const Ctor = win.SpeechRecognition || win.webkitSpeechRecognition;
  if (!Ctor) return null;
  try {
    return new Ctor();
  } catch {
    return null;
  }
}

export function SpeakingWorkspace({
  tests,
  initialTestId,
  startInWorkspace = false,
  whatsAppNumber,
  language = 'en',
  onBackToHome,
  onOpenThoughtBridge,
  fullExamMode = false,
  initialAttemptOverride,
  onFullExamAttemptChange,
  onFullExamSubmit,
  palette,
}: SpeakingWorkspaceProps) {
  const orderedTests = useMemo(() => sortSpeakingTestsSerially(tests), [tests]);

  const [viewMode, setViewMode] = useState<SpeakingViewMode>(() =>
    startInWorkspace ? 'workspace' : 'library'
  );
  const [selectedTestId, setSelectedTestId] = useState<string>(
    () => initialTestId || orderedTests[0]?.id || ''
  );

  const activeTest = useMemo(
    () =>
      orderedTests.find((t) => t.id === selectedTestId) ?? orderedTests[0],
    [orderedTests, selectedTestId]
  );

  const [attempt, setAttempt] = useState<SpeakingAttempt>(() =>
    initialAttemptOverride
      ? initialAttemptOverride
      : activeTest
        ? loadSpeakingAttempt(activeTest)
        : {
            id: 'speaking-fallback',
            testId: '',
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
          }
  );

  const [attemptRefreshTick, setAttemptRefreshTick] = useState(0);
  const [showSampleKeyMap, setShowSampleKeyMap] = useState<Record<string, boolean>>(
    {}
  );
  const [showPartOverview, setShowPartOverview] = useState(false);

  // Examiner Text-to-Speech state
  const [isExaminerSpeaking, setIsExaminerSpeaking] = useState(false);
  const [autoSpeakPrompt, setAutoSpeakPrompt] = useState(false);

  // Part 2 1-min prep + 2-min speak countdown timer
  const prepDuration = activeTest?.part2.prepSeconds ?? 60;
  const speakDuration = activeTest?.part2.speakSeconds ?? 120;
  const [timerPhase, setTimerPhase] = useState<CueTimerPhase>('prep');
  const [prepRemaining, setPrepRemaining] = useState<number>(prepDuration);
  const [speakRemaining, setSpeakRemaining] = useState<number>(speakDuration);
  const [timerRunning, setTimerRunning] = useState(false);
  const [part2CueBanner, setPart2CueBanner] = useState<string | null>(null);

  // Per-prompt audio recordings + live transcription
  const [recordingTargetKey, setRecordingTargetKey] = useState<string | null>(null);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrlsByKey, setAudioUrlsByKey] = useState<Record<string, string>>({});
  const [liveInterimText, setLiveInterimText] = useState('');
  const [recordingNotice, setRecordingNotice] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const speechRecRef = useRef<BrowserSpeechRecognition | null>(null);
  const audioUrlsRef = useRef<Record<string, string>>({});
  audioUrlsRef.current = audioUrlsByKey;

  useEffect(() => {
    if (fullExamMode) {
      if (initialTestId && orderedTests.some((t) => t.id === initialTestId)) {
        setSelectedTestId(initialTestId);
      }
      if (startInWorkspace) {
        setViewMode('workspace');
      }
      return;
    }
    if (initialTestId && orderedTests.some((t) => t.id === initialTestId)) {
      setSelectedTestId(initialTestId);
      const chosen = orderedTests.find((t) => t.id === initialTestId);
      if (chosen) {
        setAttempt(loadSpeakingAttempt(chosen));
      }
    }
    if (startInWorkspace) {
      setViewMode('workspace');
    }
  }, [initialTestId, startInWorkspace, orderedTests, fullExamMode]);

  // Persist active SpeakingAttempt whenever meaningful progress occurs
  useEffect(() => {
    if (!activeTest || attempt.testId !== activeTest.id) return;
    if (fullExamMode) {
      onFullExamAttemptChange?.(attempt);
      return;
    }
    if (viewMode === 'workspace' || hasSpeakingAttemptProgress(attempt)) {
      saveSpeakingAttempt(attempt);
      setAttemptRefreshTick((t) => t + 1);
    }
  }, [attempt, activeTest, viewMode, fullExamMode, onFullExamAttemptChange]);

  const attemptByTestId = useMemo(() => {
    void attemptRefreshTick;
    const map: Record<string, SpeakingAttempt | undefined> = {};
    for (const st of orderedTests) {
      if (st.id === attempt.testId && hasSpeakingAttemptProgress(attempt)) {
        map[st.id] = attempt;
      } else {
        map[st.id] = peekSpeakingAttempt(st.id);
      }
    }
    return map;
  }, [orderedTests, attempt, attemptRefreshTick]);

  const stopExaminerVoice = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore speechSynthesis cancel errors
      }
    }
    setIsExaminerSpeaking(false);
  }, []);

  const speakExaminerPrompt = useCallback(
    (text: string) => {
      if (
        typeof window === 'undefined' ||
        !('speechSynthesis' in window) ||
        typeof SpeechSynthesisUtterance === 'undefined'
      ) {
        return;
      }
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.rate = 0.96;
        utter.pitch = 1.0;
        utter.onend = () => setIsExaminerSpeaking(false);
        utter.onerror = () => setIsExaminerSpeaking(false);
        setIsExaminerSpeaking(true);
        window.speechSynthesis.speak(utter);
      } catch {
        setIsExaminerSpeaking(false);
      }
    },
    []
  );

  const stopRecordingAndSpeech = useCallback(() => {
    if (speechRecRef.current) {
      try {
        speechRecRef.current.stop();
      } catch {
        // Ignore
      }
      speechRecRef.current = null;
    }
    if (
      mediaRecorderRef.current &&
      mediaRecorderRef.current.state !== 'inactive'
    ) {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore
      }
    } else {
      mediaStreamRef.current?.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
      setRecordingTargetKey(null);
    }
    setLiveInterimText('');
  }, []);

  useEffect(() => {
    return () => {
      stopExaminerVoice();
      stopRecordingAndSpeech();
      Object.values(audioUrlsRef.current).forEach((url) => {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // Ignore
        }
      });
    };
  }, [stopExaminerVoice, stopRecordingAndSpeech]);

  // Reset Part 2 timers whenever switching tests
  useEffect(() => {
    setPrepRemaining(prepDuration);
    setSpeakRemaining(speakDuration);
    setTimerRunning(false);
    setTimerPhase('prep');
    setPart2CueBanner(null);
  }, [activeTest?.id, prepDuration, speakDuration]);

  // Recording elapsed seconds clock
  useEffect(() => {
    if (!recordingTargetKey) return;
    const id = window.setInterval(() => {
      setRecordingSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [recordingTargetKey]);

  const part1Questions = useMemo(
    () => (activeTest ? getPartQuestionsWithTopic(activeTest, 1) : []),
    [activeTest]
  );
  const part3Questions = useMemo(
    () => (activeTest ? getPartQuestionsWithTopic(activeTest, 3) : []),
    [activeTest]
  );

  const activePart1Idx = Math.min(
    Math.max(0, attempt.activeQuestionIndexByPart[1] ?? 0),
    Math.max(0, part1Questions.length - 1)
  );
  const activePart3Idx = Math.min(
    Math.max(0, attempt.activeQuestionIndexByPart[3] ?? 0),
    Math.max(0, part3Questions.length - 1)
  );

  const currentPart1Question = part1Questions[activePart1Idx];
  const currentPart3Question = part3Questions[activePart3Idx];

  const appendFinalTranscriptToKey = useCallback(
    (targetKey: string, spokenChunk: string) => {
      const clean = spokenChunk.trim();
      if (!clean) return;
      setAttempt((prev) => {
        if (targetKey === 'part2') {
          const joined = prev.part2Response.trim()
            ? `${prev.part2Response.trim()} ${clean}`
            : clean;
          return { ...prev, part2Response: joined };
        }
        if (targetKey.startsWith('p1:')) {
          const qId = targetKey.slice(3);
          const existing = (prev.part1Responses[qId] ?? '').trim();
          return {
            ...prev,
            part1Responses: {
              ...prev.part1Responses,
              [qId]: existing ? `${existing} ${clean}` : clean,
            },
          };
        }
        if (targetKey.startsWith('p3:')) {
          const qId = targetKey.slice(3);
          const existing = (prev.part3Responses[qId] ?? '').trim();
          return {
            ...prev,
            part3Responses: {
              ...prev.part3Responses,
              [qId]: existing ? `${existing} ${clean}` : clean,
            },
          };
        }
        return prev;
      });
    },
    []
  );

  const handleStartRecordingForKey = useCallback(
    async (targetKey: string) => {
      setRecordingNotice(null);
      setLiveInterimText('');
      if (recordingTargetKey) {
        stopRecordingAndSpeech();
      }

      const hasMedia =
        typeof navigator !== 'undefined' &&
        Boolean(navigator.mediaDevices?.getUserMedia) &&
        typeof MediaRecorder !== 'undefined';

      const recognition = createSpeechRecognition();
      if (recognition) {
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';
        recognition.onresult = (event) => {
          let interim = '';
          let finalText = '';
          for (let i = event.resultIndex; i < event.results.length; i += 1) {
            const result = event.results[i];
            const piece = result?.[0]?.transcript ?? '';
            if (result?.isFinal) {
              finalText += `${piece} `;
            } else {
              interim += piece;
            }
          }
          if (finalText.trim()) {
            appendFinalTranscriptToKey(targetKey, finalText);
          }
          setLiveInterimText(interim.trim());
        };
        recognition.onerror = () => {
          // Speech recognition errors handled cleanly via text fallback
        };
        speechRecRef.current = recognition;
        try {
          recognition.start();
        } catch {
          speechRecRef.current = null;
        }
      }

      if (!hasMedia) {
        if (recognition) {
          setRecordingSeconds(0);
          setRecordingTargetKey(targetKey);
          return;
        }
        setRecordingNotice(
          'Browser audio recording is unavailable in this environment. Type or paste your spoken response directly in the transcript box below.'
        );
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        audioChunksRef.current = [];
        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        recorder.onstop = () => {
          const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
          if (blob.size > 0) {
            const url = URL.createObjectURL(blob);
            setAudioUrlsByKey((prev) => {
              if (prev[targetKey]) {
                try {
                  URL.revokeObjectURL(prev[targetKey]);
                } catch {
                  // Ignore
                }
              }
              return { ...prev, [targetKey]: url };
            });
          }
          stream.getTracks().forEach((track) => track.stop());
          mediaStreamRef.current = null;
          setRecordingTargetKey(null);
        };

        setRecordingSeconds(0);
        setRecordingTargetKey(targetKey);
        recorder.start();
      } catch {
        if (speechRecRef.current) {
          try {
            speechRecRef.current.stop();
          } catch {
            // Ignore
          }
          speechRecRef.current = null;
        }
        setRecordingTargetKey(null);
        setRecordingNotice(
          'Microphone access was denied or unavailable. You can still type or edit your response directly in the transcript box.'
        );
      }
    },
    [appendFinalTranscriptToKey, recordingTargetKey, stopRecordingAndSpeech]
  );

  // Automatic Part 2 1-min Prep -> 2-min Speaking phase transition
  useEffect(() => {
    if (!timerRunning || viewMode !== 'workspace' || attempt.activePartNumber !== 2) {
      return;
    }
    const id = window.setInterval(() => {
      if (timerPhase === 'prep') {
        setPrepRemaining((prev) => {
          if (prev <= 1) {
            setTimerPhase('speak');
            setSpeakRemaining(speakDuration);
            setPart2CueBanner(
              '1-minute preparation finished — Speaking time (02:00) is now active!'
            );
            return 0;
          }
          return prev - 1;
        });
      } else {
        setSpeakRemaining((prev) => {
          if (prev <= 1) {
            setTimerRunning(false);
            setPart2CueBanner(
              '2-minute Speaking time completed. Review your transcript or continue to Part 3.'
            );
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timerPhase, viewMode, attempt.activePartNumber, speakDuration]);

  // Auto-speak active prompt only if user explicitly enabled auto-voice toggle
  useEffect(() => {
    if (!autoSpeakPrompt || viewMode !== 'workspace' || attempt.status !== 'in_progress') {
      return;
    }
    if (attempt.activePartNumber === 1 && currentPart1Question) {
      speakExaminerPrompt(currentPart1Question.text);
    } else if (attempt.activePartNumber === 3 && currentPart3Question) {
      speakExaminerPrompt(currentPart3Question.text);
    }
  }, [
    autoSpeakPrompt,
    viewMode,
    attempt.status,
    attempt.activePartNumber,
    currentPart1Question?.id,
    currentPart3Question?.id,
    currentPart1Question,
    currentPart3Question,
    speakExaminerPrompt,
  ]);

  const handleStartFreshTest = (targetTest: SpeakingTest) => {
    stopExaminerVoice();
    stopRecordingAndSpeech();
    const fresh = createInitialSpeakingAttempt(targetTest);
    saveSpeakingAttempt(fresh);
    setSelectedTestId(targetTest.id);
    setAttempt(fresh);
    setShowSampleKeyMap({});
    setPrepRemaining(targetTest.part2.prepSeconds ?? 60);
    setSpeakRemaining(targetTest.part2.speakSeconds ?? 120);
    setTimerPhase('prep');
    setTimerRunning(false);
    setPart2CueBanner(null);
    setViewMode('workspace');
  };

  const handleResumeOrViewTest = (targetTest: SpeakingTest) => {
    stopExaminerVoice();
    stopRecordingAndSpeech();
    const loaded = loadSpeakingAttempt(targetTest);
    setSelectedTestId(targetTest.id);
    setAttempt(loaded);
    setShowSampleKeyMap({});
    setViewMode('workspace');
  };

  const handleBackToLibrary = () => {
    stopExaminerVoice();
    stopRecordingAndSpeech();
    setTimerRunning(false);
    setViewMode('library');
  };

  const runSpeakingLocalGrading = useCallback(
    (targetTest: SpeakingTest, snapshot: SpeakingAttempt) => {
      const report = gradeSpeakingLocally({
        test: targetTest,
        part1Responses: snapshot.part1Responses,
        part2Response: snapshot.part2Response,
        part3Responses: snapshot.part3Responses,
        attempt: snapshot,
      });
      setAttempt((prev) =>
        prev.testId === targetTest.id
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

  const handleSubmitSpeakingTest = () => {
    if (!activeTest) return;
    stopExaminerVoice();
    stopRecordingAndSpeech();
    setTimerRunning(false);

    const report = gradeSpeakingLocally({
      test: activeTest,
      part1Responses: attempt.part1Responses,
      part2Response: attempt.part2Response,
      part3Responses: attempt.part3Responses,
      attempt,
    });

    const submittedAttempt: SpeakingAttempt = {
      ...attempt,
      status: 'submitted',
      submittedAt: new Date().toISOString(),
      gradingModel: LOCAL_GRADING_ENGINE_ID,
      gradingReport: report,
    };
    if (fullExamMode && onFullExamSubmit) {
      onFullExamSubmit(submittedAttempt);
      return;
    }
    setAttempt(submittedAttempt);
    saveSpeakingAttempt(submittedAttempt);
  };

  const toggleSampleKey = (key: string) => {
    setShowSampleKeyMap((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!activeTest) return null;

  if (viewMode === 'library') {
    return (
      <SpeakingLibraryLobby
        tests={orderedTests}
        activeTestId={activeTest.id}
        attemptByTestId={attemptByTestId}
        onStartTest={handleStartFreshTest}
        onResumeTest={handleResumeOrViewTest}
        onViewResults={handleResumeOrViewTest}
        onOpenThoughtBridge={onOpenThoughtBridge}
        palette={palette}
      />
    );
  }

  if (attempt.status === 'submitted') {
    return (
      <SpeakingResultsView
        test={activeTest}
        attempt={attempt}
        whatsAppNumber={whatsAppNumber}
        language={language}
        onReevaluate={() => runSpeakingLocalGrading(activeTest, attempt)}
        onRetake={() => handleStartFreshTest(activeTest)}
        onBackToLibrary={handleBackToLibrary}
        palette={palette}
      />
    );
  }

  const progress = countSpeakingAttemptResponses(activeTest, attempt);

  const renderRecordingAndTranscriptBox = (opts: {
    targetKey: string;
    value: string;
    onChangeValue: (val: string) => void;
    placeholder: string;
    rows?: number;
  }) => {
    const isActiveRec = recordingTargetKey === opts.targetKey;
    const savedAudioUrl = audioUrlsByKey[opts.targetKey];

    return (
      <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-3`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {!isActiveRec ? (
              <button
                type="button"
                data-testid={`speaking-record-start-${opts.targetKey}`}
                onClick={() => void handleStartRecordingForKey(opts.targetKey)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
              >
                <Mic className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Record &amp; Live Transcribe</span>
              </button>
            ) : (
              <button
                type="button"
                data-testid={`speaking-record-stop-${opts.targetKey}`}
                onClick={stopRecordingAndSpeech}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border border-red-600 bg-red-600 text-white cursor-pointer"
              >
                <Square className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Stop Recording ({formatMinuteSeconds(recordingSeconds)})</span>
              </button>
            )}

            {savedAudioUrl && !isActiveRec && (
              <button
                type="button"
                onClick={() => {
                  try {
                    URL.revokeObjectURL(savedAudioUrl);
                  } catch {
                    // Ignore
                  }
                  setAudioUrlsByKey((prev) => {
                    const next = { ...prev };
                    delete next[opts.targetKey];
                    return next;
                  });
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Audio</span>
              </button>
            )}
          </div>

          <span className={`text-[11px] font-timer ${palette.textMuted}`}>
            {opts.value.trim()
              ? `${opts.value.trim().split(/\s+/).length} words`
              : '0 words'}
          </span>
        </div>

        {isActiveRec && liveInterimText && (
          <div className={`text-xs italic px-2.5 py-1.5 border ${palette.border} ${palette.surfaceBg}`}>
            Listening: &ldquo;{liveInterimText}&rdquo;
          </div>
        )}

        {savedAudioUrl && (
          <audio controls src={savedAudioUrl} className="w-full h-9" />
        )}

        <label className="block space-y-1">
          <span className={`text-xs font-semibold ${palette.textMuted}`}>
            Spoken Transcript (Auto-filled via mic speech-to-text or type directly)
          </span>
          <textarea
            rows={opts.rows ?? 4}
            data-testid={`speaking-transcript-${opts.targetKey}`}
            value={opts.value}
            onChange={(e) => opts.onChangeValue(e.target.value)}
            spellCheck={false}
            placeholder={opts.placeholder}
            className={`w-full p-3 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
          />
        </label>

        {recordingNotice && (
          <p className={`text-xs ${palette.textMuted}`}>{recordingNotice}</p>
        )}
      </div>
    );
  };

  return (
    <main
      className={`flex-1 min-h-0 overflow-y-auto cd-scroll px-5 py-6 ${palette.appBg}`}
      data-testid="speaking-workspace"
    >
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Exam Room Top Card */}
        <div
          className={`border ${palette.border} ${palette.surfaceBg} p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4`}
        >
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              {!fullExamMode && (
                <>
                  <button
                    type="button"
                    data-testid="speaking-back-library"
                    onClick={handleBackToLibrary}
                    className={`inline-flex items-center gap-1 font-semibold ${palette.accentText} hover:underline cursor-pointer`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Speaking Library</span>
                  </button>
                  <span className={palette.textMuted}>·</span>
                  <button
                    type="button"
                    onClick={onBackToHome}
                    className={`hover:underline cursor-pointer ${palette.textMuted}`}
                  >
                    Home
                  </button>
                  <span className={palette.textMuted}>·</span>
                </>
              )}
              <span className="font-bold font-timer" data-testid="speaking-progress-pill">
                {progress.answered} / {progress.total} answered
              </span>
            </div>

            <h1 className="font-display text-lg sm:text-xl font-bold tracking-tight">
              {activeTest.title}
            </h1>
            <p className={`text-xs ${palette.textMuted}`}>
              {(() => {
                const rawSubtitle = activeTest.candidateHeader || activeTest.sourceLabel || '';
                return fullExamMode
                  ? rawSubtitle.replace(/,?\s*Academic\s+IELTS/gi, '').replace(/\bAcademic\s+/gi, '')
                  : rawSubtitle;
              })()}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className={`px-2.5 py-1 text-[11px] font-semibold border ${palette.border} ${palette.headerBg}`}>
              ET IELTS Smart Grader · Instant Local
            </span>

            <button
              type="button"
              data-testid="speaking-auto-voice-toggle"
              onClick={() => setAutoSpeakPrompt((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                autoSpeakPrompt
                  ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                  : `${palette.headerBg} ${palette.border} ${palette.optionHover}`
              }`}
            >
              {autoSpeakPrompt ? (
                <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>Auto Voice: {autoSpeakPrompt ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              data-testid="speaking-submit-btn"
              onClick={handleSubmitSpeakingTest}
              className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
            >
              <Send className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Finish &amp; Evaluate Speaking Test</span>
            </button>
          </div>
        </div>

        {/* Part Switcher Tabs */}
        <div
          className="flex flex-wrap items-center justify-between gap-2"
          role="tablist"
          aria-label="Speaking Test Parts"
        >
          <div className="flex flex-wrap items-center gap-2">
            {[
              {
                part: 1 as const,
                label: `Part 1: Interview (${part1Questions.length} Qs)`,
              },
              { part: 2 as const, label: 'Part 2: Cue Card (1m + 2m)' },
              {
                part: 3 as const,
                label: `Part 3: Discussion (${part3Questions.length} Qs)`,
              },
            ].map((tab) => {
              const selected = attempt.activePartNumber === tab.part;
              return (
                <button
                  key={tab.part}
                  type="button"
                  role="tab"
                  data-testid={`speaking-part-tab-${tab.part}`}
                  aria-selected={selected}
                  onClick={() => {
                    stopExaminerVoice();
                    setAttempt((prev) => ({
                      ...prev,
                      activePartNumber: tab.part,
                    }));
                  }}
                  className={`px-4 py-2 text-xs font-bold border cursor-pointer whitespace-nowrap ${
                    selected
                      ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                      : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {attempt.activePartNumber !== 2 && (
            <button
              type="button"
              onClick={() => setShowPartOverview((v) => !v)}
              className={`px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
            >
              {showPartOverview
                ? 'Hide Question List'
                : 'Jump / View All Questions in Part'}
            </button>
          )}
        </div>

        {/* PART 1: Question-by-Question Interview */}
        {attempt.activePartNumber === 1 && currentPart1Question && (
          <section className={`border ${palette.border} ${palette.surfaceBg} p-6 space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-300/60 pb-4">
              <div>
                <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                  Part 1 · Question {activePart1Idx + 1} of {part1Questions.length}
                </p>
                <h2 className="text-base font-bold mt-1">
                  {currentPart1Question.topic || activeTest.part1.topic}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="speaking-play-examiner-p1"
                  onClick={() =>
                    isExaminerSpeaking
                      ? stopExaminerVoice()
                      : speakExaminerPrompt(currentPart1Question.text)
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.headerBg} ${palette.optionHover} cursor-pointer`}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isExaminerSpeaking ? 'Stop Examiner Voice' : 'Play Examiner Voice'}
                  </span>
                </button>

                {!fullExamMode && (
                  <button
                    type="button"
                    data-testid={`speaking-toggle-sample-${currentPart1Question.id}`}
                    onClick={() => toggleSampleKey(currentPart1Question.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                      showSampleKeyMap[currentPart1Question.id]
                        ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                        : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                    }`}
                  >
                    {showSampleKeyMap[currentPart1Question.id] ? (
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {showSampleKeyMap[currentPart1Question.id]
                        ? 'Hide Sample Answer'
                        : 'Show Sample Answer'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Active Question Card */}
            <div className={`border ${palette.border} ${palette.headerBg} p-5 space-y-2`}>
              <div className={`text-xs font-semibold ${palette.textMuted}`}>
                Examiner asks:
              </div>
              <p className="text-lg font-bold leading-snug" data-testid="speaking-active-question-text">
                {currentPart1Question.text}
              </p>
            </div>

            {/* Sample Answer Box */}
            {!fullExamMode &&
              showSampleKeyMap[currentPart1Question.id] &&
              currentPart1Question.sampleAnswer && (
                <div
                  className={`border ${palette.accentBorder} ${palette.headerBg} p-4 space-y-2`}
                  data-testid="speaking-sample-answer-box"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${palette.accentText}`}>
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Band 9 Sample Answer</span>
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 border ${palette.border} ${palette.surfaceBg}`}
                      data-testid="speaking-sample-source-badge"
                    >
                      {getSpeakingSampleSourceLabel(
                        currentPart1Question.sampleAnswerSource
                      )}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    {currentPart1Question.sampleAnswer}
                  </p>
                </div>
              )}

            {/* Audio Recording + Live STT + Fallback Text */}
            {renderRecordingAndTranscriptBox({
              targetKey: `p1:${currentPart1Question.id}`,
              value: attempt.part1Responses[currentPart1Question.id] ?? '',
              onChangeValue: (val) =>
                setAttempt((prev) => ({
                  ...prev,
                  part1Responses: {
                    ...prev.part1Responses,
                    [currentPart1Question.id]: val,
                  },
                })),
              placeholder:
                'Click "Record & Live Transcribe" to speak aloud, or type a 2–3 sentence natural answer here...',
              rows: 4,
            })}

            {/* Sequential Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-300/60">
              <button
                type="button"
                disabled={activePart1Idx === 0}
                onClick={() =>
                  setAttempt((prev) => ({
                    ...prev,
                    activeQuestionIndexByPart: {
                      ...prev.activeQuestionIndexByPart,
                      1: Math.max(0, activePart1Idx - 1),
                    },
                  }))
                }
                className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} disabled:opacity-40 cursor-pointer`}
              >
                <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Previous Question</span>
              </button>

              <div className="flex flex-wrap items-center gap-1">
                {part1Questions.map((q, idx) => {
                  const answered =
                    (attempt.part1Responses[q.id] ?? '').trim().length > 0;
                  const isCurr = idx === activePart1Idx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      aria-label={`Part 1 Question ${idx + 1}`}
                      onClick={() =>
                        setAttempt((prev) => ({
                          ...prev,
                          activeQuestionIndexByPart: {
                            ...prev.activeQuestionIndexByPart,
                            1: idx,
                          },
                        }))
                      }
                      className={`w-7 h-7 text-xs font-bold font-timer border cursor-pointer ${
                        isCurr
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : answered
                            ? 'border-emerald-600 bg-emerald-500/15 text-emerald-700'
                            : `${palette.headerBg} ${palette.border}`
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {activePart1Idx < part1Questions.length - 1 ? (
                <button
                  type="button"
                  data-testid="speaking-next-q-p1"
                  onClick={() =>
                    setAttempt((prev) => ({
                      ...prev,
                      activeQuestionIndexByPart: {
                        ...prev.activeQuestionIndexByPart,
                        1: activePart1Idx + 1,
                      },
                    }))
                  }
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  data-testid="speaking-to-part2"
                  onClick={() =>
                    setAttempt((prev) => ({ ...prev, activePartNumber: 2 }))
                  }
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
                >
                  <span>Proceed to Part 2 Cue Card</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {showPartOverview && (
              <div className={`border-t ${palette.border} pt-4 space-y-2`}>
                <div className="text-xs font-bold uppercase tracking-wider">
                  All Part 1 Questions ({part1Questions.length})
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {part1Questions.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() =>
                        setAttempt((prev) => ({
                          ...prev,
                          activeQuestionIndexByPart: {
                            ...prev.activeQuestionIndexByPart,
                            1: idx,
                          },
                        }))
                      }
                      className={`text-left px-3 py-2 text-xs border cursor-pointer flex items-center justify-between gap-2 ${
                        idx === activePart1Idx
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : `${palette.headerBg} ${palette.border} ${palette.optionHover}`
                      }`}
                    >
                      <span>
                        <strong>{idx + 1}.</strong> [{q.topic}] {q.text}
                      </span>
                      {(attempt.part1Responses[q.id] ?? '').trim() && (
                        <span className="text-[11px] font-bold">Answered</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* PART 2: Cue Card + Automatic 1m Prep -> 2m Speaking Timer */}
        {attempt.activePartNumber === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section
              className={`lg:col-span-7 border ${palette.border} ${palette.surfaceBg} p-6 space-y-5`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                    Part 2 · Individual Long Turn Cue Card
                  </p>
                  <h2
                    className="font-display text-lg font-bold mt-1 leading-snug"
                    data-testid="speaking-cue-card-title"
                  >
                    {activeTest.part2.cueCardTitle}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      isExaminerSpeaking
                        ? stopExaminerVoice()
                        : speakExaminerPrompt(
                            `${activeTest.part2.cueCardTitle}. You should say: ${activeTest.part2.prompts.join('. ')}`
                          )
                    }
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border ${palette.border} ${palette.headerBg} ${palette.optionHover} cursor-pointer`}
                  >
                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isExaminerSpeaking ? 'Stop Voice' : 'Read Prompt'}</span>
                  </button>

                  {!fullExamMode && (
                    <button
                      type="button"
                      data-testid="speaking-toggle-sample-part2"
                      onClick={() => toggleSampleKey('part2')}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold border cursor-pointer ${
                        showSampleKeyMap.part2
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                      }`}
                    >
                      {showSampleKeyMap.part2 ? (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>
                        {showSampleKeyMap.part2
                          ? 'Hide Sample Answer'
                          : 'Show Sample Answer'}
                      </span>
                    </button>
                  )}
                </div>
              </div>

              <div className={`border ${palette.border} ${palette.headerBg} p-4 space-y-2`}>
                <div className="text-xs font-bold">You should say:</div>
                <ul className="list-disc pl-5 space-y-1.5 text-sm">
                  {activeTest.part2.prompts.map((prompt, idx) => (
                    <li key={idx}>{prompt}</li>
                  ))}
                </ul>
                <p className={`text-xs pt-2 ${palette.textMuted}`}>
                  {activeTest.part2.closingInstruction}
                </p>
              </div>

              {part2CueBanner && (
                <div
                  className={`border ${palette.accentBorder} ${palette.headerBg} p-3 text-xs font-bold ${palette.accentText}`}
                  data-testid="speaking-part2-phase-banner"
                >
                  {part2CueBanner}
                </div>
              )}

              <div className="space-y-2">
                <label
                  htmlFor="speaking-prep-notes"
                  className="block text-xs font-semibold"
                >
                  1-Minute Preparation Notes (Scratchpad)
                </label>
                <textarea
                  id="speaking-prep-notes"
                  rows={3}
                  value={attempt.part2Notes}
                  onChange={(e) =>
                    setAttempt((prev) => ({
                      ...prev,
                      part2Notes: e.target.value,
                    }))
                  }
                  spellCheck={false}
                  placeholder="Write quick bullet points or keywords during your 1-minute prep..."
                  className={`w-full p-3 text-sm border ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                />
              </div>

              {renderRecordingAndTranscriptBox({
                targetKey: 'part2',
                value: attempt.part2Response,
                onChangeValue: (val) =>
                  setAttempt((prev) => ({ ...prev, part2Response: val })),
                placeholder:
                  'Record your 1–2 minute long-turn speech or enter your complete response text here...',
                rows: 5,
              })}

              {!fullExamMode && showSampleKeyMap.part2 && activeTest.part2.sampleResponse && (
                <div
                  className={`border ${palette.accentBorder} ${palette.headerBg} p-4 space-y-2`}
                  data-testid="speaking-sample-answer-part2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${palette.accentText}`}>
                      Band 9 Fluent Cue Card Sample
                    </span>
                    <span className={`text-[11px] font-semibold px-2 py-0.5 border ${palette.border} ${palette.surfaceBg}`}>
                      {getSpeakingSampleSourceLabel(
                        activeTest.part2.sampleAnswerSource
                      )}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed whitespace-pre-line">
                    {activeTest.part2.sampleResponse}
                  </p>
                </div>
              )}
            </section>

            {/* Right Sidebar: Automated Prep -> Speak Countdown */}
            <aside className="lg:col-span-5 space-y-5">
              <div className={`border ${palette.border} ${palette.surfaceBg} p-5 space-y-4`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Official Part 2 Timers</span>
                  </div>
                  <span className={`text-xs font-timer ${palette.textMuted}`}>
                    Auto: 1m Prep → 2m Speak
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    data-testid="speaking-phase-prep"
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerPhase('prep');
                    }}
                    className={`px-3 py-2 text-xs font-semibold border cursor-pointer ${
                      timerPhase === 'prep'
                        ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                        : `${palette.headerBg} ${palette.border} ${palette.optionHover}`
                    }`}
                  >
                    1-Min Prep ({formatMinuteSeconds(prepRemaining)})
                  </button>
                  <button
                    type="button"
                    data-testid="speaking-phase-speak"
                    onClick={() => {
                      setTimerRunning(false);
                      setTimerPhase('speak');
                    }}
                    className={`px-3 py-2 text-xs font-semibold border cursor-pointer ${
                      timerPhase === 'speak'
                        ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                        : `${palette.headerBg} ${palette.border} ${palette.optionHover}`
                    }`}
                  >
                    2-Min Speak ({formatMinuteSeconds(speakRemaining)})
                  </button>
                </div>

                <div
                  className={`border ${palette.border} ${palette.headerBg} p-5 text-center space-y-1`}
                >
                  <div className={`text-xs font-semibold ${palette.textMuted}`}>
                    {timerPhase === 'prep'
                      ? 'Preparation Countdown (auto-advances to 2-min speak)'
                      : 'Speaking Long Turn Countdown'}
                  </div>
                  <div
                    className="font-timer text-4xl font-bold tracking-tight"
                    data-testid="speaking-timer-display"
                  >
                    {formatMinuteSeconds(
                      timerPhase === 'prep' ? prepRemaining : speakRemaining
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    data-testid="speaking-timer-toggle"
                    onClick={() => setTimerRunning((r) => !r)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold border cursor-pointer ${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`}
                  >
                    {timerRunning ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause Timer</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          Start {timerPhase === 'prep' ? '1m Prep' : '2m Speak'}
                        </span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTimerRunning(false);
                      setPart2CueBanner(null);
                      if (timerPhase === 'prep') {
                        setPrepRemaining(prepDuration);
                      } else {
                        setSpeakRemaining(speakDuration);
                      }
                    }}
                    className={`inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold border cursor-pointer ${palette.surfaceBg} ${palette.border} ${palette.optionHover}`}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-gray-300/60">
                  <button
                    type="button"
                    onClick={() =>
                      setAttempt((prev) => ({ ...prev, activePartNumber: 1 }))
                    }
                    className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Back to Part 1</span>
                  </button>
                  <button
                    type="button"
                    data-testid="speaking-to-part3"
                    onClick={() =>
                      setAttempt((prev) => ({ ...prev, activePartNumber: 3 }))
                    }
                    className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
                  >
                    <span>Proceed to Part 3</span>
                    <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {activeTest.rubricNotes && (
                <div className={`border ${palette.border} ${palette.headerBg} p-4 text-xs leading-relaxed`}>
                  <div className={`font-bold mb-1 ${palette.accentText}`}>
                    Band 9 Assessment Guidance
                  </div>
                  <p className={palette.textMuted}>{activeTest.rubricNotes}</p>
                </div>
              )}
            </aside>
          </div>
        )}

        {/* PART 3: Question-by-Question Abstract Discussion */}
        {attempt.activePartNumber === 3 && currentPart3Question && (
          <section className={`border ${palette.border} ${palette.surfaceBg} p-6 space-y-5`}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-300/60 pb-4">
              <div>
                <p className={`text-xs font-bold uppercase tracking-wider ${palette.accentText}`}>
                  Part 3 · Discussion Question {activePart3Idx + 1} of{' '}
                  {part3Questions.length}
                </p>
                <h2 className="text-base font-bold mt-1">
                  {currentPart3Question.topic || activeTest.part3.topic}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  data-testid="speaking-play-examiner-p3"
                  onClick={() =>
                    isExaminerSpeaking
                      ? stopExaminerVoice()
                      : speakExaminerPrompt(currentPart3Question.text)
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.headerBg} ${palette.optionHover} cursor-pointer`}
                >
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isExaminerSpeaking ? 'Stop Examiner Voice' : 'Play Examiner Voice'}
                  </span>
                </button>

                {!fullExamMode && (
                  <button
                    type="button"
                    data-testid={`speaking-toggle-sample-${currentPart3Question.id}`}
                    onClick={() => toggleSampleKey(currentPart3Question.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border cursor-pointer ${
                      showSampleKeyMap[currentPart3Question.id]
                        ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                        : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
                    }`}
                  >
                    {showSampleKeyMap[currentPart3Question.id] ? (
                      <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {showSampleKeyMap[currentPart3Question.id]
                        ? 'Hide Sample Answer'
                        : 'Show Sample Answer'}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className={`border ${palette.border} ${palette.headerBg} p-5 space-y-2`}>
              <div className={`text-xs font-semibold ${palette.textMuted}`}>
                Examiner follow-up:
              </div>
              <p className="text-lg font-bold leading-snug" data-testid="speaking-active-question-text">
                {currentPart3Question.text}
              </p>
            </div>

            {!fullExamMode &&
              showSampleKeyMap[currentPart3Question.id] &&
              currentPart3Question.sampleAnswer && (
                <div
                  className={`border ${palette.accentBorder} ${palette.headerBg} p-4 space-y-2`}
                  data-testid="speaking-sample-answer-box"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${palette.accentText}`}>
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Band 9 Sample Answer</span>
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 border ${palette.border} ${palette.surfaceBg}`}
                      data-testid="speaking-sample-source-badge"
                    >
                      {getSpeakingSampleSourceLabel(
                        currentPart3Question.sampleAnswerSource
                      )}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    {currentPart3Question.sampleAnswer}
                  </p>
                </div>
              )}

            {renderRecordingAndTranscriptBox({
              targetKey: `p3:${currentPart3Question.id}`,
              value: attempt.part3Responses[currentPart3Question.id] ?? '',
              onChangeValue: (val) =>
                setAttempt((prev) => ({
                  ...prev,
                  part3Responses: {
                    ...prev.part3Responses,
                    [currentPart3Question.id]: val,
                  },
                })),
              placeholder:
                'Click "Record & Live Transcribe" or develop a balanced 3–4 sentence discussion response...',
              rows: 4,
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-gray-300/60">
              {activePart3Idx > 0 ? (
                <button
                  type="button"
                  onClick={() =>
                    setAttempt((prev) => ({
                      ...prev,
                      activeQuestionIndexByPart: {
                        ...prev.activeQuestionIndexByPart,
                        3: Math.max(0, activePart3Idx - 1),
                      },
                    }))
                  }
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Previous Question</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setAttempt((prev) => ({ ...prev, activePartNumber: 2 }))
                  }
                  className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer`}
                >
                  <ChevronLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Back to Part 2</span>
                </button>
              )}

              <div className="flex flex-wrap items-center gap-1">
                {part3Questions.map((q, idx) => {
                  const answered =
                    (attempt.part3Responses[q.id] ?? '').trim().length > 0;
                  const isCurr = idx === activePart3Idx;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      aria-label={`Part 3 Question ${idx + 1}`}
                      onClick={() =>
                        setAttempt((prev) => ({
                          ...prev,
                          activeQuestionIndexByPart: {
                            ...prev.activeQuestionIndexByPart,
                            3: idx,
                          },
                        }))
                      }
                      className={`w-7 h-7 text-xs font-bold font-timer border cursor-pointer ${
                        isCurr
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : answered
                            ? 'border-emerald-600 bg-emerald-500/15 text-emerald-700'
                            : `${palette.headerBg} ${palette.border}`
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {activePart3Idx < part3Questions.length - 1 ? (
                <button
                  type="button"
                  data-testid="speaking-next-q-p3"
                  onClick={() =>
                    setAttempt((prev) => ({
                      ...prev,
                      activeQuestionIndexByPart: {
                        ...prev.activeQuestionIndexByPart,
                        3: activePart3Idx + 1,
                      },
                    }))
                  }
                  className={`inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
                >
                  <span>Next Question</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitSpeakingTest}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold border ${palette.accentBorder} ${palette.accentBg} cursor-pointer`}
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Finish &amp; Evaluate Speaking Test</span>
                </button>
              )}
            </div>

            {showPartOverview && (
              <div className={`border-t ${palette.border} pt-4 space-y-2`}>
                <div className="text-xs font-bold uppercase tracking-wider">
                  All Part 3 Questions ({part3Questions.length})
                </div>
                <div className="grid grid-cols-1 gap-1.5">
                  {part3Questions.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() =>
                        setAttempt((prev) => ({
                          ...prev,
                          activeQuestionIndexByPart: {
                            ...prev.activeQuestionIndexByPart,
                            3: idx,
                          },
                        }))
                      }
                      className={`text-left px-3 py-2 text-xs border cursor-pointer flex items-center justify-between gap-2 ${
                        idx === activePart3Idx
                          ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                          : `${palette.headerBg} ${palette.border} ${palette.optionHover}`
                      }`}
                    >
                      <span>
                        <strong>{idx + 1}.</strong> [{q.topic}] {q.text}
                      </span>
                      {(attempt.part3Responses[q.id] ?? '').trim() && (
                        <span className="text-[11px] font-bold">Answered</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
