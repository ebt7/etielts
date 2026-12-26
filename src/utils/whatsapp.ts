/**
 * Centralized WhatsApp configuration & pre-filled message builders
 * for ET IELTS Expert Teacher support and human review requests.
 *
 * Edit EXPERT_WHATSAPP_NUMBER below (international format, digits only)
 * or override it anytime from the Admin Panel Settings.
 */
export const EXPERT_WHATSAPP_NUMBER = '8801810174792';

export type ExpertTeacherModule =
  | 'Reading'
  | 'Listening'
  | 'Writing'
  | 'Speaking'
  | 'General Question';

export interface WritingReviewMessageParams {
  testTitle: string;
  testNumber?: number | string;
  task1Words: number;
  task2Words: number;
  overallBand?: number;
  task1Band?: number;
  task2Band?: number;
}

export interface SpeakingReviewMessageParams {
  testTitle: string;
  testNumber?: number | string;
  cueCardTitle?: string;
  overallBand?: number | null;
}

export function sanitizeWhatsAppNumber(raw?: string): string {
  const digits = (raw ?? '').replace(/[^0-9]/g, '');
  return digits.length >= 6 ? digits : EXPERT_WHATSAPP_NUMBER;
}

export function buildWhatsAppUrl(
  message: string,
  phoneNumber?: string
): string {
  const number = sanitizeWhatsAppNumber(phoneNumber);
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildExpertQuestionMessage(
  moduleLabel: string,
  questionText: string
): string {
  const cleanModule = moduleLabel.trim() || 'General Question';
  const cleanQuestion = questionText.trim();
  if (cleanQuestion) {
    return `Hi ET IELTS Expert Teacher! I have a question about ${cleanModule}:\n\n${cleanQuestion}`;
  }
  return `Hi ET IELTS Expert Teacher! I have a question about ${cleanModule}. Could you please guide me?`;
}

export function buildLandingReviewMessage(
  moduleLabel: string,
  noteText: string
): string {
  const cleanModule = moduleLabel.trim() || 'General Question';
  const cleanNote = noteText.trim();
  if (cleanNote) {
    return `Hi ET IELTS Teacher, I'd like a human review for ${cleanModule}. Here is my note / answer:\n\n${cleanNote}`;
  }
  return `Hi ET IELTS Teacher, I'd like a human review for ${cleanModule}. Please guide me on how to improve!`;
}

function formatBandScore(score: number): string {
  return score.toFixed(1);
}

function deriveMockTestLabel(
  prefix: 'Writing' | 'Speaking',
  testTitle: string,
  testNumber?: number | string
): string {
  if (
    testNumber !== undefined &&
    testNumber !== null &&
    String(testNumber).trim() !== ''
  ) {
    return `${prefix} Mock Test ${String(testNumber).trim()}`;
  }
  const cleanTitle = testTitle.trim();
  if (!cleanTitle) {
    return `${prefix} Mock Test`;
  }
  return cleanTitle;
}

export function buildWritingReviewMessage({
  testTitle,
  testNumber,
  task1Words,
  task2Words,
  overallBand,
  task1Band,
  task2Band,
}: WritingReviewMessageParams): string {
  const label = deriveMockTestLabel('Writing', testTitle, testNumber);
  const safeT1Words = Math.max(0, Math.round(task1Words));
  const safeT2Words = Math.max(0, Math.round(task2Words));
  const task1Meta =
    typeof task1Band === 'number' && Number.isFinite(task1Band)
      ? `${safeT1Words} words, Band ${formatBandScore(task1Band)}`
      : `${safeT1Words} words`;
  const task2Meta =
    typeof task2Band === 'number' && Number.isFinite(task2Band)
      ? `${safeT2Words} words, Band ${formatBandScore(task2Band)}`
      : `${safeT2Words} words`;

  if (typeof overallBand === 'number' && Number.isFinite(overallBand)) {
    return `Hi ET IELTS Teacher, I'd like a human review for ${label}. My auto-graded score is Band ${formatBandScore(overallBand)} (Task 1: ${task1Meta}; Task 2: ${task2Meta}). Please guide me on how to improve!`;
  }

  return `Hi ET IELTS Teacher, I'd like a human review for ${label} (Task 1: ${task1Meta}; Task 2: ${task2Meta}). Please guide me on how to improve!`;
}

export function buildSpeakingReviewMessage({
  testTitle,
  testNumber,
  cueCardTitle,
  overallBand,
}: SpeakingReviewMessageParams): string {
  const label = deriveMockTestLabel('Speaking', testTitle, testNumber);
  const cleanCueCard = (cueCardTitle ?? '').trim();
  const cuePart = cleanCueCard ? ` (Cue Card: ${cleanCueCard})` : '';

  if (typeof overallBand === 'number' && Number.isFinite(overallBand)) {
    return `Hi ET IELTS Teacher, I'd like a human review for ${label}${cuePart}. My auto-graded score is Band ${formatBandScore(overallBand)}. Please guide me on how to improve!`;
  }

  return `Hi ET IELTS Teacher, I'd like a human review for ${label}${cuePart}. Please guide me on how to improve!`;
}
