import type {
  WritingAttempt,
  WritingTask,
  WritingTest,
  WritingVisualType,
} from '../types/ielts';
import { sanitizeImageUrl } from './urlSafety';
import { countWords } from './writingEngine';

export const WRITING_VISUAL_LABELS: Record<WritingVisualType, string> = {
  bar_chart: 'Bar Chart',
  line_graph: 'Line Graph',
  table: 'Table',
  pie_chart: 'Pie Chart',
  process: 'Process Diagram',
  map: 'Map Comparison',
  mixed: 'Mixed Charts',
  image: 'Visual Chart',
};

export type WritingCompletionStatus = 'not_started' | 'in_progress' | 'completed';

export interface WritingAttemptSummary {
  testId: string;
  status: WritingCompletionStatus;
  task1Words: number;
  task2Words: number;
  lastBandScore?: number;
  task1Band?: number;
  task2Band?: number;
  submittedAt?: string;
  gradedAt?: string;
  modelUsed?: string;
}

export function getWritingTaskMinWords(task: WritingTask | undefined): number {
  if (!task) return 150;
  if (typeof task.minWords === 'number' && task.minWords > 0) {
    return task.minWords;
  }
  if (typeof task.minimumWords === 'number' && task.minimumWords > 0) {
    return task.minimumWords;
  }
  return task.taskNumber === 2 ? 250 : 150;
}

export function getWritingTaskModelAnswer(task: WritingTask | undefined): string {
  if (!task) return '';
  return (task.modelAnswer ?? task.sampleResponse ?? '').trim();
}

export function getWritingTaskImageUrl(task: WritingTask | undefined): string {
  if (!task) return '';
  return sanitizeImageUrl(task.imageUrl ?? task.visualStimulusUrl ?? '');
}

export function getWritingTaskVisualType(
  task: WritingTask | undefined
): WritingVisualType | null {
  if (!task) return null;
  if (task.visualType) return task.visualType;
  if (task.visualData) return task.visualData.kind;
  if (getWritingTaskImageUrl(task)) return 'image';
  return null;
}

export function getWritingTaskVisualTypeLabel(
  task: WritingTask | undefined
): string {
  const visualType = getWritingTaskVisualType(task);
  return visualType ? WRITING_VISUAL_LABELS[visualType] : 'Academic Task 1';
}

export function hasWritingTaskVisual(task: WritingTask | undefined): boolean {
  if (!task) return false;
  return Boolean(task.visualData || getWritingTaskImageUrl(task));
}

export function sortWritingTestsSerially(tests: WritingTest[]): WritingTest[] {
  return [...tests].sort((a, b) => {
    const aNum = typeof a.testNumber === 'number' ? a.testNumber : Number.MAX_SAFE_INTEGER;
    const bNum = typeof b.testNumber === 'number' ? b.testNumber : Number.MAX_SAFE_INTEGER;
    if (aNum !== bNum) return aNum - bNum;
    return a.title.localeCompare(b.title, undefined, { numeric: true });
  });
}

export function buildWritingAttemptSummary(
  test: WritingTest,
  attempt: WritingAttempt | undefined
): WritingAttemptSummary {
  if (!attempt || attempt.testId !== test.id) {
    return {
      testId: test.id,
      status: 'not_started',
      task1Words: 0,
      task2Words: 0,
    };
  }

  const task1Words = countWords(attempt.responses?.[1] ?? '');
  const task2Words = countWords(attempt.responses?.[2] ?? '');

  if (attempt.status === 'submitted') {
    const report = attempt.gradingReport;
    return {
      testId: test.id,
      status: 'completed',
      task1Words,
      task2Words,
      lastBandScore: report?.overallBand,
      task1Band: report?.task1.taskBand,
      task2Band: report?.task2.taskBand,
      submittedAt: attempt.submittedAt,
      gradedAt: report?.gradedAt,
      modelUsed: report?.modelUsed,
    };
  }

  const hasDraft = task1Words > 0 || task2Words > 0;
  return {
    testId: test.id,
    status: hasDraft ? 'in_progress' : 'not_started',
    task1Words,
    task2Words,
  };
}

export function getWritingStatusLabel(status: WritingCompletionStatus): string {
  if (status === 'completed') return 'Completed';
  if (status === 'in_progress') return 'In Progress';
  return 'Not Started';
}
