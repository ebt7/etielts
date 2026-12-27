import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  ListeningExamMode,
  ListeningSpeakerRole,
  ListeningTest,
  ListeningTranscriptLine,
  PartNumber4,
} from '../types/ielts';
import { sanitizeAudioUrl } from '../utils/urlSafety';

export type ListeningAudioSourceType = 'audio_file' | 'speech_synthesis' | 'none';
export type ListeningAudioStatus =
  | 'idle'
  | 'playing'
  | 'paused'
  | 'waiting'
  | 'ended'
  | 'error';

export interface UseListeningAudioOptions {
  test: ListeningTest;
  active: boolean;
  examMode: ListeningExamMode;
  volume: number;
  onPartChange?: (partNumber: PartNumber4) => void;
  onPartCompleted?: (partNumber: PartNumber4) => void;
}

export interface UseListeningAudioResult {
  sourceType: ListeningAudioSourceType;
  status: ListeningAudioStatus;
  currentPartNumber: PartNumber4;
  currentLineIndex: number;
  totalLinesInPart: number;
  currentLine: ListeningTranscriptLine | null;
  progressPercent: number;
  statusMessage: string;
  errorMessage: string | null;
  speechSupported: boolean;
  currentTimeSeconds: number;
  durationSeconds: number;
  startFromPart: (partNumber: PartNumber4) => void;
  togglePauseResume: () => void;
  replayCurrentPart: () => void;
  skipCue: (delta: -1 | 1) => void;
  seekAudioRatio: (ratio: number) => void;
  stopAll: () => void;
}

function getPreferredVoice(
  role: ListeningSpeakerRole,
  voices: SpeechSynthesisVoice[]
): { voice: SpeechSynthesisVoice | null; pitch: number; rate: number } {
  const englishVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith('en')
  );
  const pool = englishVoices.length > 0 ? englishVoices : voices;
  const gbVoices = pool.filter((v) => v.lang.toLowerCase().includes('gb'));
  const usVoices = pool.filter((v) => v.lang.toLowerCase().includes('us'));
  const auVoices = pool.filter((v) => v.lang.toLowerCase().includes('au'));

  const pickByKeywords = (
    list: SpeechSynthesisVoice[],
    keywords: string[]
  ): SpeechSynthesisVoice | null => {
    for (const kw of keywords) {
      const match = list.find((v) => v.name.toLowerCase().includes(kw));
      if (match) return match;
    }
    return null;
  };

  const femaleKeys = [
    'female',
    'hazel',
    'serena',
    'martha',
    'libby',
    'sonia',
    'samantha',
    'karen',
    'moira',
    'tessa',
    'zira',
    'victoria',
    'kate',
    'aria',
    'emma',
  ];
  const maleKeys = [
    'male',
    'george',
    'daniel',
    'oliver',
    'arthur',
    'ryan',
    'david',
    'mark',
    'alex',
    'lee',
    'thomas',
    'gordon',
    'guy',
    'brian',
  ];

  let voice: SpeechSynthesisVoice | null = null;
  let pitch = 1;
  let rate = 0.96;

  if (role === 'narrator') {
    voice =
      pickByKeywords(gbVoices, femaleKeys) ??
      pickByKeywords(gbVoices, maleKeys) ??
      gbVoices[0] ??
      pool[0] ??
      null;
    pitch = 1.0;
    rate = 0.93;
  } else if (role === 'female1') {
    voice =
      pickByKeywords(gbVoices, femaleKeys) ??
      pickByKeywords(auVoices, femaleKeys) ??
      pickByKeywords(pool, femaleKeys) ??
      pool[1] ??
      pool[0] ??
      null;
    pitch = 1.12;
    rate = 0.97;
  } else if (role === 'female2') {
    voice =
      pickByKeywords(usVoices, femaleKeys) ??
      pickByKeywords(auVoices, femaleKeys) ??
      pickByKeywords(pool, femaleKeys) ??
      pool[2] ??
      pool[0] ??
      null;
    pitch = 1.22;
    rate = 1.0;
  } else if (role === 'male1') {
    voice =
      pickByKeywords(gbVoices, maleKeys) ??
      pickByKeywords(pool, maleKeys) ??
      pool[0] ??
      null;
    pitch = 0.88;
    rate = 0.96;
  } else {
    voice =
      pickByKeywords(auVoices, maleKeys) ??
      pickByKeywords(usVoices, maleKeys) ??
      pickByKeywords(pool, maleKeys) ??
      pool[pool.length - 1] ??
      pool[0] ??
      null;
    pitch = 0.78;
    rate = 0.94;
  }

  return { voice, pitch, rate };
}

/**
 * Plays a gentle Web Audio chime followed by an optional brief voice test cue
 * so candidates can verify headphones/speakers before starting the Listening test.
 */
export function playAudioTestCheck(volume: number): Promise<void> {
  return new Promise((resolve) => {
    const safeVol = Math.max(0.05, Math.min(1, volume));
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const now = ctx.currentTime;
        const freqs = [523.25, 659.25];
        freqs.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.16);
          gain.gain.setValueAtTime(0.001, now + idx * 0.16);
          gain.gain.exponentialRampToValueAtTime(
            0.18 * safeVol,
            now + idx * 0.16 + 0.03
          );
          gain.gain.exponentialRampToValueAtTime(
            0.001,
            now + idx * 0.16 + 0.35
          );
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.16);
          osc.stop(now + idx * 0.16 + 0.38);
        });
        window.setTimeout(() => {
          void ctx.close().catch(() => undefined);
        }, 900);
      }
    } catch {
      // Ignore AudioContext restrictions
    }

    if (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window
    ) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(
          'Audio check. You should hear this message clearly through your headphones or speakers.'
        );
        utter.volume = safeVol;
        utter.rate = 0.96;
        utter.pitch = 1.0;
        const voices = window.speechSynthesis.getVoices();
        const { voice } = getPreferredVoice('narrator', voices);
        if (voice) utter.voice = voice;
        utter.onend = () => resolve();
        utter.onerror = () => resolve();
        window.speechSynthesis.speak(utter);
        // Safety fallback if speechSynthesis callback does not fire in headless browsers
        window.setTimeout(resolve, 4000);
        return;
      } catch {
        // Fallback resolve below
      }
    }

    window.setTimeout(resolve, 650);
  });
}

export function useListeningAudio({
  test,
  active,
  examMode,
  volume,
  onPartChange,
  onPartCompleted,
}: UseListeningAudioOptions): UseListeningAudioResult {
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const [status, setStatus] = useState<ListeningAudioStatus>('idle');
  const [currentPartNumber, setCurrentPartNumber] = useState<PartNumber4>(1);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [currentTimeSeconds, setCurrentTimeSeconds] = useState<number>(0);
  const [durationSeconds, setDurationSeconds] = useState<number>(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const pauseTimeoutRef = useRef<number | null>(null);
  const sessionTokenRef = useRef<number>(0);
  const isPausedRef = useRef<boolean>(false);
  const volumeRef = useRef<number>(volume);
  const activeRef = useRef<boolean>(active);
  const examModeRef = useRef<ListeningExamMode>(examMode);
  const onPartChangeRef = useRef(onPartChange);
  const onPartCompletedRef = useRef(onPartCompleted);
  const currentPartRef = useRef<PartNumber4>(1);
  const currentLineRef = useRef<number>(0);

  volumeRef.current = volume;
  activeRef.current = active;
  examModeRef.current = examMode;
  onPartChangeRef.current = onPartChange;
  onPartCompletedRef.current = onPartCompleted;

  const sortedSections = useMemo(
    () => [...test.sections].sort((a, b) => a.partNumber - b.partNumber),
    [test.sections]
  );

  const hasPerSectionAudio = useMemo(
    () => sortedSections.some((s) => Boolean(s.audioUrl?.trim())),
    [sortedSections]
  );
  const hasTestLevelAudio = Boolean(test.audioUrl?.trim());
  const hasAnyScriptLines = useMemo(
    () => sortedSections.some((s) => (s.scriptLines?.length ?? 0) > 0),
    [sortedSections]
  );

  const sourceType: ListeningAudioSourceType = useMemo(() => {
    if (hasTestLevelAudio || hasPerSectionAudio) return 'audio_file';
    if (hasAnyScriptLines) return 'speech_synthesis';
    return 'none';
  }, [hasAnyScriptLines, hasPerSectionAudio, hasTestLevelAudio]);

  // Load browser speech synthesis voices safely
  useEffect(() => {
    if (!speechSupported) return;
    const syncVoices = () => {
      try {
        setVoices(window.speechSynthesis.getVoices());
      } catch {
        // Ignore browser errors
      }
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, [speechSupported]);

  // Keep live volume in sync for active HTMLAudioElement
  useEffect(() => {
    if (audioElRef.current) {
      audioElRef.current.volume = Math.max(0, Math.min(1, volume));
    }
  }, [volume]);

  const clearScheduled = useCallback(() => {
    if (pauseTimeoutRef.current !== null) {
      window.clearTimeout(pauseTimeoutRef.current);
      pauseTimeoutRef.current = null;
    }
  }, []);

  const stopAll = useCallback(() => {
    sessionTokenRef.current += 1;
    isPausedRef.current = false;
    clearScheduled();
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.removeAttribute('src');
      audioElRef.current.load();
      audioElRef.current = null;
    }
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    setStatus('idle');
    setErrorMessage(null);
    setCurrentTimeSeconds(0);
    setDurationSeconds(0);
  }, [clearScheduled, speechSupported]);

  // Play HTMLAudioElement for uploaded MP3/WAV/URL sources
  const startAudioFilePlayback = useCallback(
    (partNumber: PartNumber4, token: number) => {
      const section = sortedSections.find((s) => s.partNumber === partNumber);
      const rawUrl = section?.audioUrl?.trim() || test.audioUrl?.trim();
      if (!rawUrl) {
        setErrorMessage('No audio file URL found for this Listening part.');
        setStatus('error');
        return;
      }

      const url = sanitizeAudioUrl(rawUrl);
      if (!url) {
        setErrorMessage('Invalid or unsafe audio URL for this Listening part.');
        setStatus('error');
        return;
      }

      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }

      const audio = new Audio(url);
      audio.volume = Math.max(0, Math.min(1, volumeRef.current));
      audioElRef.current = audio;

      currentPartRef.current = partNumber;
      setCurrentPartNumber(partNumber);
      setCurrentTimeSeconds(0);
      setErrorMessage(null);
      setStatus('playing');
      onPartChangeRef.current?.(partNumber);

      audio.onloadedmetadata = () => {
        if (token !== sessionTokenRef.current) return;
        setDurationSeconds(Number.isFinite(audio.duration) ? audio.duration : 0);
      };

      audio.ontimeupdate = () => {
        if (token !== sessionTokenRef.current) return;
        setCurrentTimeSeconds(audio.currentTime);
      };

      audio.onended = () => {
        if (token !== sessionTokenRef.current) return;
        onPartCompletedRef.current?.(partNumber);
        // If per-section audio exists and there's a next section, auto-advance
        if (!hasTestLevelAudio && hasPerSectionAudio) {
          const nextSection = sortedSections.find(
            (s) => s.partNumber > partNumber
          );
          if (nextSection) {
            pauseTimeoutRef.current = window.setTimeout(() => {
              if (token !== sessionTokenRef.current || !activeRef.current) return;
              startAudioFilePlayback(nextSection.partNumber, token);
            }, 1200);
            return;
          }
        }
        setStatus('ended');
      };

      audio.onerror = () => {
        if (token !== sessionTokenRef.current) return;
        setErrorMessage(
          'Unable to play the attached audio file. Check the audio URL or file format.'
        );
        setStatus('error');
      };

      audio.play().catch(() => {
        if (token !== sessionTokenRef.current) return;
        setStatus('paused');
        isPausedRef.current = true;
        setErrorMessage(
          'Audio autoplay was blocked by your browser. Click Play to begin.'
        );
      });
    },
    [hasPerSectionAudio, hasTestLevelAudio, sortedSections, test.audioUrl]
  );

  // Recursive cue runner for Web Speech API multi-voice script playback
  const speakCueAt = useCallback(
    (partNumber: PartNumber4, lineIdx: number, token: number) => {
      if (token !== sessionTokenRef.current || !activeRef.current) return;
      if (isPausedRef.current) return;

      const section = sortedSections.find((s) => s.partNumber === partNumber);
      if (!section) {
        setStatus('ended');
        return;
      }

      const lines = section.scriptLines ?? [];
      if (lineIdx >= lines.length) {
        onPartCompletedRef.current?.(partNumber);
        const nextSection = sortedSections.find(
          (s) => s.partNumber > partNumber
        );
        if (nextSection) {
          setStatus('waiting');
          pauseTimeoutRef.current = window.setTimeout(() => {
            if (token !== sessionTokenRef.current || !activeRef.current) return;
            currentPartRef.current = nextSection.partNumber;
            currentLineRef.current = 0;
            setCurrentPartNumber(nextSection.partNumber);
            setCurrentLineIndex(0);
            onPartChangeRef.current?.(nextSection.partNumber);
            speakCueAt(nextSection.partNumber, 0, token);
          }, 1400);
        } else {
          setStatus('ended');
        }
        return;
      }

      const line = lines[lineIdx];
      currentPartRef.current = partNumber;
      currentLineRef.current = lineIdx;
      setCurrentPartNumber(partNumber);
      setCurrentLineIndex(lineIdx);
      setErrorMessage(null);
      setStatus('playing');

      const scheduleNext = () => {
        if (token !== sessionTokenRef.current || !activeRef.current) return;
        if (isPausedRef.current) return;
        const delayMs = Math.min(Math.max(line.pauseAfterMs ?? 650, 250), 4000);
        setStatus('waiting');
        pauseTimeoutRef.current = window.setTimeout(() => {
          if (token !== sessionTokenRef.current || !activeRef.current) return;
          if (isPausedRef.current) return;
          speakCueAt(partNumber, lineIdx + 1, token);
        }, delayMs);
      };

      if (!speechSupported) {
        // Silent visual progression fallback for browsers without SpeechSynthesis
        const approxMs = Math.max(1800, Math.min(5000, line.text.length * 42));
        pauseTimeoutRef.current = window.setTimeout(scheduleNext, approxMs);
        return;
      }

      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(line.text);
        const liveVoices =
          voices.length > 0 ? voices : window.speechSynthesis.getVoices();
        const { voice, pitch, rate } = getPreferredVoice(
          line.speaker,
          liveVoices
        );
        if (voice) utter.voice = voice;
        utter.pitch = pitch;
        utter.rate = rate;
        utter.volume = Math.max(0, Math.min(1, volumeRef.current));

        let settled = false;
        const finishOnce = () => {
          if (settled) return;
          settled = true;
          scheduleNext();
        };

        utter.onend = finishOnce;
        utter.onerror = (evt) => {
          if (evt.error === 'interrupted' || evt.error === 'canceled') return;
          finishOnce();
        };

        window.speechSynthesis.speak(utter);

        // Guard against headless/mobile browsers dropping `onend`
        const fallbackMs = Math.max(
          2600,
          Math.min(14000, line.text.length * 95 + 1500)
        );
        pauseTimeoutRef.current = window.setTimeout(() => {
          if (
            token === sessionTokenRef.current &&
            !isPausedRef.current &&
            !settled &&
            !window.speechSynthesis.speaking
          ) {
            finishOnce();
          }
        }, fallbackMs);
      } catch {
        scheduleNext();
      }
    },
    [sortedSections, speechSupported, voices]
  );

  const startFromPart = useCallback(
    (partNumber: PartNumber4) => {
      if (!activeRef.current) return;
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;
      isPausedRef.current = false;
      clearScheduled();
      if (speechSupported) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }

      if (sourceType === 'audio_file') {
        startAudioFilePlayback(partNumber, token);
      } else if (sourceType === 'speech_synthesis') {
        currentPartRef.current = partNumber;
        currentLineRef.current = 0;
        setCurrentPartNumber(partNumber);
        setCurrentLineIndex(0);
        onPartChangeRef.current?.(partNumber);
        speakCueAt(partNumber, 0, token);
      } else {
        setStatus('idle');
        setErrorMessage('No audio track or transcript script is attached.');
      }
    },
    [
      clearScheduled,
      sourceType,
      speakCueAt,
      speechSupported,
      startAudioFilePlayback,
    ]
  );

  const togglePauseResume = useCallback(() => {
    if (examModeRef.current === 'strict') return;

    if (sourceType === 'audio_file' && audioElRef.current) {
      if (audioElRef.current.paused) {
        isPausedRef.current = false;
        setErrorMessage(null);
        setStatus('playing');
        void audioElRef.current.play().catch(() => {
          setStatus('paused');
        });
      } else {
        isPausedRef.current = true;
        audioElRef.current.pause();
        setStatus('paused');
      }
      return;
    }

    if (sourceType === 'speech_synthesis') {
      if (isPausedRef.current || status === 'paused') {
        isPausedRef.current = false;
        sessionTokenRef.current += 1;
        const token = sessionTokenRef.current;
        speakCueAt(currentPartRef.current, currentLineRef.current, token);
      } else {
        isPausedRef.current = true;
        clearScheduled();
        if (speechSupported) {
          try {
            window.speechSynthesis.cancel();
          } catch {
            // Ignore
          }
        }
        setStatus('paused');
      }
    }
  }, [clearScheduled, sourceType, speakCueAt, speechSupported, status]);

  const replayCurrentPart = useCallback(() => {
    if (examModeRef.current === 'strict') return;
    startFromPart(currentPartRef.current);
  }, [startFromPart]);

  const skipCue = useCallback(
    (delta: -1 | 1) => {
      if (examModeRef.current === 'strict') return;
      if (sourceType !== 'speech_synthesis') return;
      const section = sortedSections.find(
        (s) => s.partNumber === currentPartRef.current
      );
      if (!section) return;
      const maxIdx = Math.max(0, (section.scriptLines?.length ?? 1) - 1);
      const nextIdx = Math.max(
        0,
        Math.min(maxIdx, currentLineRef.current + delta)
      );
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;
      isPausedRef.current = false;
      clearScheduled();
      speakCueAt(currentPartRef.current, nextIdx, token);
    },
    [clearScheduled, sortedSections, sourceType, speakCueAt]
  );

  const seekAudioRatio = useCallback(
    (ratio: number) => {
      if (examModeRef.current === 'strict') return;
      const clamped = Math.max(0, Math.min(1, ratio));
      if (
        sourceType === 'audio_file' &&
        audioElRef.current &&
        Number.isFinite(audioElRef.current.duration) &&
        audioElRef.current.duration > 0
      ) {
        audioElRef.current.currentTime = clamped * audioElRef.current.duration;
        setCurrentTimeSeconds(audioElRef.current.currentTime);
        return;
      }
      if (sourceType === 'speech_synthesis') {
        const section = sortedSections.find(
          (s) => s.partNumber === currentPartRef.current
        );
        const total = section?.scriptLines?.length ?? 0;
        if (total > 0) {
          const idx = Math.min(total - 1, Math.floor(clamped * total));
          sessionTokenRef.current += 1;
          const token = sessionTokenRef.current;
          isPausedRef.current = false;
          clearScheduled();
          speakCueAt(currentPartRef.current, idx, token);
        }
      }
    },
    [clearScheduled, sortedSections, sourceType, speakCueAt]
  );

  // Clean up on unmount or when deactivated
  useEffect(() => {
    if (!active) {
      stopAll();
    }
    return () => {
      stopAll();
    };
  }, [active, stopAll]);

  const activeSection = sortedSections.find(
    (s) => s.partNumber === currentPartNumber
  );
  const totalLinesInPart = activeSection?.scriptLines?.length ?? 0;
  const currentLine = activeSection?.scriptLines?.[currentLineIndex] ?? null;

  const progressPercent = useMemo(() => {
    if (sourceType === 'audio_file' && durationSeconds > 0) {
      return Math.min(100, Math.round((currentTimeSeconds / durationSeconds) * 100));
    }
    if (sourceType === 'speech_synthesis' && totalLinesInPart > 0) {
      if (status === 'ended') return 100;
      return Math.min(
        100,
        Math.round(((currentLineIndex + 1) / totalLinesInPart) * 100)
      );
    }
    return 0;
  }, [
    currentLineIndex,
    currentTimeSeconds,
    durationSeconds,
    sourceType,
    status,
    totalLinesInPart,
  ]);

  const statusMessage = useMemo(() => {
    if (status === 'error') {
      return errorMessage ?? 'Audio playback error';
    }
    if (status === 'ended') {
      return 'Audio finished — Review your answers before submitting';
    }
    if (examMode === 'strict') {
      if (status === 'playing' || status === 'waiting') {
        return `Playing Part ${currentPartNumber} — Audio cannot be paused`;
      }
      if (status === 'paused') {
        return `Part ${currentPartNumber} paused by browser — Click Play to continue`;
      }
      return `Ready to play Part ${currentPartNumber} — Strict Exam Audio Lock`;
    }
    if (status === 'paused') {
      return `Part ${currentPartNumber} paused (Practice Mode)`;
    }
    if (status === 'playing' || status === 'waiting') {
      return `Playing Part ${currentPartNumber} (Practice Mode)`;
    }
    return `Part ${currentPartNumber} ready (Practice Mode)`;
  }, [currentPartNumber, errorMessage, examMode, status]);

  return {
    sourceType,
    status,
    currentPartNumber,
    currentLineIndex,
    totalLinesInPart,
    currentLine,
    progressPercent,
    statusMessage,
    errorMessage,
    speechSupported,
    currentTimeSeconds,
    durationSeconds,
    startFromPart,
    togglePauseResume,
    replayCurrentPart,
    skipCue,
    seekAudioRatio,
    stopAll,
  };
}
