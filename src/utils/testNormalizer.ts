import type {
  AnyIELTSTest,
  ListeningTest,
  QuestionGroup,
  ReadingTest,
  SpeakingTest,
  WritingTest,
} from '../types/ielts';

function normalizeQuestionGroups(groups: QuestionGroup[] | undefined): QuestionGroup[] {
  if (!Array.isArray(groups)) return [];
  return groups.map((g, gIdx) => {
    const questions = Array.isArray(g.questions)
      ? g.questions.map((q, qIdx) => ({
          number: Number.isFinite(q.number) ? q.number : qIdx + 1,
          prompt: String(q.prompt ?? '').trim() || `Question ${q.number ?? qIdx + 1}`,
          options: Array.isArray(q.options) ? q.options : undefined,
          acceptedAnswers: Array.isArray(q.acceptedAnswers)
            ? q.acceptedAnswers.map((a) => String(a).trim()).filter(Boolean)
            : [],
          caseSensitive: Boolean(q.caseSensitive),
          explanation: q.explanation ? String(q.explanation).trim() : undefined,
          evidenceParagraph: q.evidenceParagraph
            ? String(q.evidenceParagraph).trim()
            : undefined,
        }))
      : [];

    const numbers = questions.map((q) => q.number);
    const start = numbers.length > 0 ? Math.min(...numbers) : gIdx + 1;
    const end = numbers.length > 0 ? Math.max(...numbers) : gIdx + 1;

    return {
      id: g.id || `group-${gIdx + 1}`,
      questionRange: g.questionRange ?? { start, end },
      type: g.type || 'true_false_not_given',
      title: g.title || `Questions ${start}–${end}`,
      instructions: g.instructions || 'Answer the questions below.',
      wordLimit: g.wordLimit,
      sharedOptions: Array.isArray(g.sharedOptions) ? g.sharedOptions : undefined,
      structuredTemplate: g.structuredTemplate,
      questions,
    };
  });
}

export function countTestQuestions(test: AnyIELTSTest): number {
  if (test.module === 'reading') {
    return test.passages.reduce(
      (sum, p) =>
        sum + p.questionGroups.reduce((gs, g) => gs + g.questions.length, 0),
      0
    );
  }
  if (test.module === 'listening') {
    return test.sections.reduce(
      (sum, s) =>
        sum + s.questionGroups.reduce((gs, g) => gs + g.questions.length, 0),
      0
    );
  }
  if (test.module === 'writing') {
    return test.tasks.length;
  }
  return (
    test.part1.questions.length +
    1 +
    test.part3.questions.length
  );
}

export function normalizeExtractedTest(
  raw: Record<string, unknown>,
  module: AnyIELTSTest['module'],
  opts?: { audioUrl?: string; sourceLabel?: string; status?: 'draft' | 'published' }
): AnyIELTSTest {
  const now = new Date().toISOString();
  const baseId =
    typeof raw.id === 'string' && raw.id.trim()
      ? raw.id.trim()
      : `ielts-${module}-${Date.now()}`;
  const title =
    typeof raw.title === 'string' && raw.title.trim()
      ? raw.title.trim()
      : `Extracted ${module.charAt(0).toUpperCase() + module.slice(1)} Test`;
  const variant = raw.variant === 'general' ? 'general' : 'academic';
  const sourceLabel =
    opts?.sourceLabel?.trim() ||
    (typeof raw.sourceLabel === 'string' && raw.sourceLabel.trim()) ||
    'Gemini Extracted Pack';
  const status = opts?.status ?? 'draft';

  if (module === 'reading') {
    const rawPassages = Array.isArray(raw.passages) ? raw.passages : [];
    const passages = rawPassages.map((p: Record<string, unknown>, idx: number) => {
      const partNum = ([1, 2, 3].includes(Number(p.partNumber))
        ? Number(p.partNumber)
        : Math.min(3, idx + 1)) as 1 | 2 | 3;
      const paragraphs = Array.isArray(p.paragraphs)
        ? p.paragraphs.map((para: Record<string, unknown>, pIdx: number) => ({
            id:
              typeof para.id === 'string' && para.id.trim()
                ? para.id.trim()
                : `p${partNum}-para-${pIdx + 1}`,
            label:
              typeof para.label === 'string' && para.label.trim()
                ? para.label.trim()
                : String.fromCharCode(65 + pIdx),
            text: String(para.text ?? '').trim(),
          }))
        : [];
      const questionGroups = normalizeQuestionGroups(
        p.questionGroups as QuestionGroup[] | undefined
      );
      return {
        id:
          typeof p.id === 'string' && p.id.trim()
            ? p.id.trim()
            : `passage-${partNum}`,
        partNumber: partNum,
        title:
          typeof p.title === 'string' && p.title.trim()
            ? p.title.trim()
            : `Reading Passage ${partNum}`,
        rubric:
          typeof p.rubric === 'string' && p.rubric.trim()
            ? p.rubric.trim()
            : `You should spend about 20 minutes on these questions, based on Reading Passage ${partNum}.`,
        paragraphs,
        questionGroups,
      };
    });

    const reading: ReadingTest = {
      id: baseId,
      module: 'reading',
      variant,
      title,
      sourceLabel,
      status,
      durationMinutes: Number(raw.durationMinutes) || 60,
      totalQuestions: 0,
      passages,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
      updatedAt: now,
    };
    reading.totalQuestions = countTestQuestions(reading);
    return reading;
  }

  if (module === 'listening') {
    const rawSections = Array.isArray(raw.sections) ? raw.sections : [];
    const sections = rawSections.map((s: Record<string, unknown>, idx: number) => {
      const partNum = ([1, 2, 3, 4].includes(Number(s.partNumber))
        ? Number(s.partNumber)
        : Math.min(4, idx + 1)) as 1 | 2 | 3 | 4;
      return {
        id:
          typeof s.id === 'string' && s.id.trim()
            ? s.id.trim()
            : `listening-sec-${partNum}`,
        partNumber: partNum,
        title:
          typeof s.title === 'string' && s.title.trim()
            ? s.title.trim()
            : `Part ${partNum}`,
        contextDescription: String(s.contextDescription ?? '').trim(),
        audioUrl:
          (typeof s.audioUrl === 'string' && s.audioUrl.trim()) ||
          opts?.audioUrl ||
          undefined,
        transcript: s.transcript ? String(s.transcript) : undefined,
        questionGroups: normalizeQuestionGroups(
          s.questionGroups as QuestionGroup[] | undefined
        ),
      };
    });

    const listening: ListeningTest = {
      id: baseId,
      module: 'listening',
      variant,
      title,
      sourceLabel,
      status,
      durationMinutes: Number(raw.durationMinutes) || 32,
      totalQuestions: 0,
      audioUrl:
        opts?.audioUrl ||
        (typeof raw.audioUrl === 'string' ? raw.audioUrl : undefined),
      sections,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
      updatedAt: now,
    };
    listening.totalQuestions = countTestQuestions(listening);
    return listening;
  }

  if (module === 'writing') {
    const rawTasks = Array.isArray(raw.tasks) ? raw.tasks : [];
    const tasks = rawTasks.map((t: Record<string, unknown>, idx: number) => {
      const taskNumber = (Number(t.taskNumber) === 2 ? 2 : idx === 1 ? 2 : 1) as 1 | 2;
      return {
        id:
          typeof t.id === 'string' && t.id.trim()
            ? t.id.trim()
            : `writing-task-${taskNumber}`,
        taskNumber,
        recommendedMinutes:
          Number(t.recommendedMinutes) || (taskNumber === 1 ? 20 : 40),
        minimumWords: Number(t.minimumWords) || (taskNumber === 1 ? 150 : 250),
        prompt: String(t.prompt ?? '').trim(),
        visualStimulusUrl: t.visualStimulusUrl
          ? String(t.visualStimulusUrl)
          : undefined,
        visualStimulusCaption: t.visualStimulusCaption
          ? String(t.visualStimulusCaption)
          : undefined,
        sampleResponse: t.sampleResponse ? String(t.sampleResponse) : undefined,
        bandDescriptors: t.bandDescriptors ? String(t.bandDescriptors) : undefined,
      };
    });

    const writing: WritingTest = {
      id: baseId,
      module: 'writing',
      variant,
      title,
      sourceLabel,
      status,
      durationMinutes: Number(raw.durationMinutes) || 60,
      totalQuestions: tasks.length,
      tasks,
      createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
      updatedAt: now,
    };
    return writing;
  }

  const p1Raw = (raw.part1 as Record<string, unknown> | undefined) ?? {};
  const p2Raw = (raw.part2 as Record<string, unknown> | undefined) ?? {};
  const p3Raw = (raw.part3 as Record<string, unknown> | undefined) ?? {};

  const speaking: SpeakingTest = {
    id: baseId,
    module: 'speaking',
    variant,
    testNumber:
      typeof raw.testNumber === 'number' && Number.isFinite(raw.testNumber)
        ? raw.testNumber
        : undefined,
    title,
    candidateHeader:
      typeof raw.candidateHeader === 'string' && raw.candidateHeader.trim()
        ? raw.candidateHeader.trim()
        : undefined,
    sourceLabel,
    status,
    durationMinutes: Number(raw.durationMinutes) || 14,
    totalQuestions: 0,
    part1: {
      topic: String(p1Raw.topic ?? 'Personal & Everyday Topics').trim(),
      topicGroups: Array.isArray(p1Raw.topicGroups)
        ? (p1Raw.topicGroups as SpeakingTest['part1']['topicGroups'])
        : undefined,
      questions: Array.isArray(p1Raw.questions)
        ? p1Raw.questions.map((q: Record<string, unknown>, idx: number) => ({
            id: typeof q.id === 'string' ? q.id : `sp-p1-${idx + 1}`,
            topic: typeof q.topic === 'string' ? q.topic.trim() : undefined,
            text: String(q.text ?? '').trim(),
            sampleAnswer: q.sampleAnswer ? String(q.sampleAnswer) : undefined,
            sampleAnswerSource:
              q.sampleAnswerSource === 'pdf_v3' ||
              q.sampleAnswerSource === 'ai_band9'
                ? q.sampleAnswerSource
                : undefined,
          }))
        : [],
    },
    part2: {
      cueCardTitle: String(p2Raw.cueCardTitle ?? 'Long Turn Cue Card').trim(),
      prompts: Array.isArray(p2Raw.prompts)
        ? p2Raw.prompts.map((item) => String(item).trim()).filter(Boolean)
        : [],
      closingInstruction: String(
        p2Raw.closingInstruction ?? 'Explain why this experience was memorable.'
      ).trim(),
      prepSeconds: Number(p2Raw.prepSeconds) || 60,
      speakSeconds: Number(p2Raw.speakSeconds) || 120,
      sampleResponse: p2Raw.sampleResponse
        ? String(p2Raw.sampleResponse)
        : undefined,
      sampleAnswerSource:
        p2Raw.sampleAnswerSource === 'pdf_v3' ||
        p2Raw.sampleAnswerSource === 'ai_band9'
          ? p2Raw.sampleAnswerSource
          : undefined,
    },
    part3: {
      topic: String(p3Raw.topic ?? 'Abstract Discussion').trim(),
      topicGroups: Array.isArray(p3Raw.topicGroups)
        ? (p3Raw.topicGroups as SpeakingTest['part3']['topicGroups'])
        : undefined,
      questions: Array.isArray(p3Raw.questions)
        ? p3Raw.questions.map((q: Record<string, unknown>, idx: number) => ({
            id: typeof q.id === 'string' ? q.id : `sp-p3-${idx + 1}`,
            topic: typeof q.topic === 'string' ? q.topic.trim() : undefined,
            text: String(q.text ?? '').trim(),
            sampleAnswer: q.sampleAnswer ? String(q.sampleAnswer) : undefined,
            sampleAnswerSource:
              q.sampleAnswerSource === 'pdf_v3' ||
              q.sampleAnswerSource === 'ai_band9'
                ? q.sampleAnswerSource
                : undefined,
          }))
        : [],
    },
    rubricNotes: raw.rubricNotes ? String(raw.rubricNotes) : undefined,
    createdAt: typeof raw.createdAt === 'string' ? raw.createdAt : now,
    updatedAt: now,
  };
  speaking.totalQuestions = countTestQuestions(speaking);
  return speaking;
}

export function validateTestPack(test: AnyIELTSTest): string[] {
  const errors: string[] = [];
  if (!test.title.trim()) {
    errors.push('Test title is required.');
  }
  if (test.module === 'reading') {
    if (test.passages.length === 0) {
      errors.push('Reading test must contain at least 1 passage.');
    }
    test.passages.forEach((p, idx) => {
      if (!p.title.trim()) errors.push(`Passage ${idx + 1} needs a title.`);
      if (p.paragraphs.length === 0) {
        errors.push(`Passage ${idx + 1} needs at least 1 paragraph.`);
      }
      const qCount = p.questionGroups.reduce((s, g) => s + g.questions.length, 0);
      if (qCount === 0) {
        errors.push(`Passage ${idx + 1} needs at least 1 question.`);
      }
      p.questionGroups.forEach((g) => {
        g.questions.forEach((q) => {
          if (q.acceptedAnswers.length === 0 && !q.answerKeyMissingInSource) {
            errors.push(`Question ${q.number} is missing an accepted answer key.`);
          }
        });
      });
    });
  } else if (test.module === 'listening') {
    if (test.sections.length === 0) {
      errors.push('Listening test must contain at least 1 section.');
    }
    test.sections.forEach((s, idx) => {
      if (s.questionGroups.length === 0) {
        errors.push(`Listening Part ${idx + 1} needs at least 1 question group.`);
      }
    });
  } else if (test.module === 'writing') {
    if (test.tasks.length === 0) {
      errors.push('Writing test must contain at least 1 task.');
    }
    test.tasks.forEach((t) => {
      if (!t.prompt.trim()) errors.push(`Writing Task ${t.taskNumber} needs a prompt.`);
    });
  } else if (test.module === 'speaking') {
    if (test.part1.questions.length === 0 && test.part3.questions.length === 0 && !test.part2.cueCardTitle.trim()) {
      errors.push('Speaking test needs Part 1, Part 2, or Part 3 content.');
    }
  }
  return errors;
}
