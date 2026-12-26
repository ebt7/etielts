import type {
  OptionItem,
  QuestionGroup,
  ReadingPassage,
  ReadingQuestion,
} from '../types/ielts';

export interface ParagraphHeadingSlot {
  paragraphId: string;
  paragraphLabel: string;
  question: ReadingQuestion;
  group: QuestionGroup;
}

export interface MatchingHeadingsLayout {
  group: QuestionGroup;
  slotByParagraphId: Record<string, ParagraphHeadingSlot>;
  unmappedQuestions: ReadingQuestion[];
}

/**
 * Extracts a paragraph letter label (e.g. "A", "B", "G") from a matching_headings question prompt
 * like "Paragraph A", "Section B", or its evidenceParagraph field.
 */
export function extractTargetParagraphLabel(question: ReadingQuestion): string | null {
  const promptMatch = question.prompt.match(
    /(?:paragraph|section|part)\s+([A-Z])\b/i
  );
  if (promptMatch) {
    return promptMatch[1].toUpperCase();
  }
  const bareLetter = question.prompt.trim().match(/^([A-Z])$/);
  if (bareLetter) {
    return bareLetter[1].toUpperCase();
  }
  if (question.evidenceParagraph && /^[A-Z]$/i.test(question.evidenceParagraph.trim())) {
    return question.evidenceParagraph.trim().toUpperCase();
  }
  return null;
}

/**
 * Maps matching_headings questions in a passage directly onto their target paragraphs
 * so the Left Pane can render authentic CD-IELTS dashed drop zones above each paragraph.
 */
export function buildMatchingHeadingsLayout(
  passage: ReadingPassage
): MatchingHeadingsLayout | null {
  const group = passage.questionGroups.find(
    (g) => g.type === 'matching_headings' && (g.sharedOptions?.length ?? 0) > 0
  );
  if (!group) return null;

  const paragraphByLabel = new Map<string, { id: string; label: string }>();
  passage.paragraphs.forEach((p, idx) => {
    const label = (p.label?.trim() || String.fromCharCode(65 + idx)).toUpperCase();
    paragraphByLabel.set(label, { id: p.id, label });
  });

  const slotByParagraphId: Record<string, ParagraphHeadingSlot> = {};
  const unmappedQuestions: ReadingQuestion[] = [];

  for (const q of group.questions) {
    const targetLabel = extractTargetParagraphLabel(q);
    const para = targetLabel ? paragraphByLabel.get(targetLabel) : undefined;
    if (para && !slotByParagraphId[para.id]) {
      slotByParagraphId[para.id] = {
        paragraphId: para.id,
        paragraphLabel: para.label,
        question: q,
        group,
      };
    } else {
      unmappedQuestions.push(q);
    }
  }

  return {
    group,
    slotByParagraphId,
    unmappedQuestions,
  };
}

/**
 * Assigns a draggable option/heading/word chip into a target question slot.
 * If reuse is not allowed and the same chip is already placed in another slot within the group:
 * - If target slot already had a chip, swaps them cleanly.
 * - Otherwise moves the chip from the previous slot to the target slot.
 */
export function assignDraggableItemToSlot(
  answers: Record<number, string>,
  group: QuestionGroup,
  targetQuestionNumber: number,
  itemKey: string,
  allowReuse = false
): Record<number, string> {
  const next: Record<number, string> = { ...answers };
  const normalizedTargetVal = next[targetQuestionNumber]?.trim() ?? '';

  if (!allowReuse) {
    const existingHolder = group.questions.find(
      (q) =>
        q.number !== targetQuestionNumber &&
        (next[q.number]?.trim() ?? '').toLowerCase() === itemKey.trim().toLowerCase()
    );
    if (existingHolder) {
      if (normalizedTargetVal) {
        // Swap the two slots
        next[existingHolder.number] = normalizedTargetVal;
      } else {
        next[existingHolder.number] = '';
      }
    }
  }

  next[targetQuestionNumber] = itemKey;
  return next;
}

/**
 * Returns the question number(s) within a group currently using the given option key.
 */
export function getAssignedQuestionsForOption(
  answers: Record<number, string>,
  group: QuestionGroup,
  optionKey: string
): number[] {
  const norm = optionKey.trim().toLowerCase();
  return group.questions
    .filter((q) => (answers[q.number]?.trim() ?? '').toLowerCase() === norm)
    .map((q) => q.number);
}

/**
 * Determines whether a completion group uses a draggable Word Bank.
 */
export function hasWordBank(group: QuestionGroup): boolean {
  const isCompletion =
    group.type === 'summary_completion' ||
    group.type === 'sentence_completion' ||
    group.type === 'note_completion' ||
    group.type === 'flow_chart_completion';
  return isCompletion && Array.isArray(group.sharedOptions) && group.sharedOptions.length > 0;
}

export interface MultiSelectCluster {
  id: string;
  questionNumbers: number[];
  maxSelections: number;
  prompt: string;
  options: OptionItem[];
  questions: ReadingQuestion[];
}

/**
 * Detects whether a multiple-choice group is a multi-select ("Choose TWO/THREE letters") group,
 * either via explicit `type: 'multiple_choice_multi'` or official IELTS paired items
 * (e.g., "Questions 21 and 22 ... (Choice 1 of 2)").
 */
export function getMultiSelectClusters(
  group: QuestionGroup
): MultiSelectCluster[] | null {
  const explicitMulti = group.type === 'multiple_choice_multi';
  const instructionText = `${group.title} ${group.instructions}`;
  const inferredCountMatch = instructionText.match(
    /choose\s+(two|three|four|2|3|4)\s+letters?/i
  );

  if (!explicitMulti && !inferredCountMatch) {
    return null;
  }

  const wordToNum: Record<string, number> = {
    two: 2,
    three: 3,
    four: 4,
    '2': 2,
    '3': 3,
    '4': 4,
  };
  const defaultMax =
    group.maxSelections ??
    (inferredCountMatch ? wordToNum[inferredCountMatch[1].toLowerCase()] : 2) ??
    2;

  // Group consecutive questions sharing the same base prompt (stripping "(Choice X of Y)")
  const clusters: MultiSelectCluster[] = [];
  const stripChoiceSuffix = (p: string) =>
    p.replace(/\s*\(Choice\s+\d+\s+of\s+\d+\)\s*$/i, '').trim();

  let i = 0;
  while (i < group.questions.length) {
    const first = group.questions[i];
    const basePrompt = stripChoiceSuffix(first.prompt);
    const matched: ReadingQuestion[] = [first];

    let j = i + 1;
    while (j < group.questions.length && matched.length < defaultMax) {
      const candidate = group.questions[j];
      const candBase = stripChoiceSuffix(candidate.prompt);
      const samePrompt = candBase === basePrompt;
      const sameOptionCount =
        (candidate.options?.length ?? 0) === (first.options?.length ?? 0);
      if (samePrompt && sameOptionCount) {
        matched.push(candidate);
        j += 1;
      } else {
        break;
      }
    }

    // If single question explicitly typed as multiple_choice_multi with no paired sibling,
    // allow up to defaultMax selections stored comma-separated.
    const maxSelections =
      matched.length > 1 ? matched.length : Math.max(2, defaultMax);

    clusters.push({
      id: `${group.id}-cluster-${matched[0].number}`,
      questionNumbers: matched.map((q) => q.number),
      maxSelections,
      prompt: basePrompt,
      options: first.options ?? group.sharedOptions ?? [],
      questions: matched,
    });

    i = j;
  }

  return clusters;
}

/**
 * Reads the currently selected option keys for a multi-select cluster.
 */
export function getClusterSelectedLetters(
  answers: Record<number, string>,
  cluster: MultiSelectCluster
): string[] {
  if (cluster.questionNumbers.length === 1) {
    const raw = answers[cluster.questionNumbers[0]] ?? '';
    return raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  const selected: string[] = [];
  for (const qNum of cluster.questionNumbers) {
    const val = (answers[qNum] ?? '').trim();
    if (val && !selected.includes(val)) {
      selected.push(val);
    }
  }
  return selected;
}

/**
 * Toggles an option letter inside a multi-select cluster, enforcing `cluster.maxSelections`.
 * Maps selected letters deterministically onto each question number in the cluster so
 * the bottom question palette immediately reflects answered slots.
 */
export function toggleClusterOption(
  answers: Record<number, string>,
  cluster: MultiSelectCluster,
  optionKey: string
): Record<number, string> {
  const current = getClusterSelectedLetters(answers, cluster);
  let nextSelected: string[];

  if (current.includes(optionKey)) {
    nextSelected = current.filter((k) => k !== optionKey);
  } else {
    if (current.length >= cluster.maxSelections) {
      // Max selection limit enforced
      return answers;
    }
    nextSelected = [...current, optionKey].sort();
  }

  const nextAnswers: Record<number, string> = { ...answers };
  if (cluster.questionNumbers.length === 1) {
    nextAnswers[cluster.questionNumbers[0]] = nextSelected.join(', ');
  } else {
    cluster.questionNumbers.forEach((qNum, idx) => {
      nextAnswers[qNum] = nextSelected[idx] ?? '';
    });
  }

  return nextAnswers;
}

/**
 * Checks if a question group should render as the official CD-IELTS Matrix/Grid Table.
 */
export function isMatrixGridGroup(group: QuestionGroup): boolean {
  return (
    (group.type === 'matching_information' || group.type === 'matching_features') &&
    Array.isArray(group.sharedOptions) &&
    group.sharedOptions.length > 0
  );
}

/**
 * Resolves a stored answer key (like "iv" or "C") into a friendly display label
 * using sharedOptions or question.options for the Results breakdown screen.
 */
export function formatAnswerWithOptionLabel(
  group: QuestionGroup,
  question: ReadingQuestion,
  rawAnswer: string
): string {
  const trimmed = rawAnswer.trim();
  if (!trimmed) return '';
  const options = group.sharedOptions ?? question.options;
  if (!options || options.length === 0) return trimmed;
  const matched = options.find(
    (opt) => opt.key.trim().toLowerCase() === trimmed.toLowerCase()
  );
  if (!matched) return trimmed;
  if (
    group.type === 'matching_headings' ||
    group.type === 'matching_features' ||
    group.type === 'matching_sentence_endings' ||
    hasWordBank(group)
  ) {
    return `${matched.key} — ${matched.text}`;
  }
  return trimmed;
}
