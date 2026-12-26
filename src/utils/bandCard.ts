export const BAND_CARD_STUDENT_NAME_STORAGE_KEY =
  'et_ielts_band_card_student_name_v1';
export const DEFAULT_BAND_CARD_STUDENT_NAME = 'IELTS Candidate';
export const BAND_CARD_DOWNLOAD_FILENAME = 'ET-IELTS-Band-Score.png';

export type BandCardModule = 'Reading' | 'Listening' | 'Writing' | 'Speaking';

export interface BandCardData {
  module: BandCardModule;
  testName: string;
  bandScore: number;
  scoreDetailLabel: string;
  scoreDetailValue: string;
  secondaryDetailLabel?: string;
  secondaryDetailValue?: string;
  dateIso?: string;
  candidateId?: string;
}

export interface KeyValueStorageLike {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}

function resolveStorage(customStorage?: KeyValueStorageLike): KeyValueStorageLike | null {
  if (customStorage) return customStorage;
  if (typeof window !== 'undefined' && window.localStorage) {
    return window.localStorage;
  }
  return null;
}

export function normalizeBandCardStudentName(raw?: string | null): string {
  const cleaned = typeof raw === 'string' ? raw.trim() : '';
  return cleaned.length > 0 ? cleaned.slice(0, 60) : DEFAULT_BAND_CARD_STUDENT_NAME;
}

export function loadBandCardStudentName(
  customStorage?: KeyValueStorageLike
): string {
  const storage = resolveStorage(customStorage);
  if (!storage) return DEFAULT_BAND_CARD_STUDENT_NAME;
  try {
    const stored = storage.getItem(BAND_CARD_STUDENT_NAME_STORAGE_KEY);
    return normalizeBandCardStudentName(stored);
  } catch {
    return DEFAULT_BAND_CARD_STUDENT_NAME;
  }
}

export function saveBandCardStudentName(
  name: string,
  customStorage?: KeyValueStorageLike
): string {
  const trimmed = typeof name === 'string' ? name.slice(0, 60) : '';
  const storage = resolveStorage(customStorage);
  if (storage) {
    try {
      storage.setItem(BAND_CARD_STUDENT_NAME_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage quota errors
    }
  }
  return normalizeBandCardStudentName(trimmed);
}

export function formatBandScoreValue(band: number): string {
  const safe = Number.isFinite(band) ? Math.max(0, Math.min(9, band)) : 0;
  return safe.toFixed(1);
}

export function formatCertificateDate(dateIso?: string): string {
  const date = dateIso ? new Date(dateIso) : new Date();
  const valid = Number.isNaN(date.getTime()) ? new Date() : date;
  return valid.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function calculateAccuracyPercent(rawScore: number, maxScore: number): number {
  if (!Number.isFinite(rawScore) || !Number.isFinite(maxScore) || maxScore <= 0) {
    return 0;
  }
  return Math.max(0, Math.min(100, Math.round((rawScore / maxScore) * 100)));
}

export function buildBandCardShareCaption(
  data: BandCardData,
  studentName?: string
): string {
  const bandText = formatBandScoreValue(data.bandScore);
  const name = normalizeBandCardStudentName(studentName);
  const hasCustomName = name !== DEFAULT_BAND_CARD_STUDENT_NAME;
  const intro = hasCustomName
    ? `${name} just scored Band ${bandText} in IELTS ${data.module} on ET IELTS's free Computer-Delivered Mock Test!`
    : `I just scored Band ${bandText} in IELTS ${data.module} on ET IELTS's free Computer-Delivered Mock Test!`;
  return `${intro} (${data.testName} · ${data.scoreDetailValue}) Can you beat my score?`;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + width - r, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + r);
  ctx.lineTo(x + width, y + height - r);
  ctx.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  ctx.lineTo(x + r, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return ['—'];
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  if (lines.length === maxLines && words.join(' ') !== lines.join(' ')) {
    const last = lines[maxLines - 1];
    lines[maxLines - 1] = last.length > 3 ? `${last.slice(0, -1)}…` : `${last}…`;
  }
  return lines;
}

/**
 * Renders an Instagram Story / Facebook ready 1080x1350 certificate onto a 2D canvas.
 */
export function renderBandCertificateToCanvas(
  canvas: HTMLCanvasElement,
  data: BandCardData,
  rawStudentName: string
): void {
  const WIDTH = 1080;
  const HEIGHT = 1350;
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const studentName = normalizeBandCardStudentName(rawStudentName);
  const bandStr = formatBandScoreValue(data.bandScore);
  const formattedDate = formatCertificateDate(data.dateIso);

  // 1. Rich ET IELTS Teal Backdrop (#0f766e -> #0d9488)
  const bgGrad = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  bgGrad.addColorStop(0, '#0b3b38');
  bgGrad.addColorStop(0.45, '#0f766e');
  bgGrad.addColorStop(1, '#0d9488');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Subtle decorative translucent geometry (zero neon/slop)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.10)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(980, 110, 260, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(100, 1240, 240, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 2. Crisp White Inner Certificate Card
  const cardX = 68;
  const cardY = 72;
  const cardW = WIDTH - cardX * 2; // 944
  const cardH = HEIGHT - cardY * 2; // 1206

  ctx.save();
  ctx.shadowColor = 'rgba(4, 28, 25, 0.34)';
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  drawRoundedRectPath(ctx, cardX, cardY, cardW, cardH, 36);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Double hairline certificate frame
  ctx.save();
  drawRoundedRectPath(ctx, cardX + 22, cardY + 22, cardW - 44, cardH - 44, 24);
  ctx.strokeStyle = '#99f6e4';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();

  const centerX = WIDTH / 2;

  // 3. Top Header Badge: "ET IELTS · Official Simulation Certificate"
  const badgeW = 640;
  const badgeH = 56;
  const badgeX = centerX - badgeW / 2;
  const badgeY = cardY + 64;
  drawRoundedRectPath(ctx, badgeX, badgeY, badgeW, badgeH, 28);
  ctx.fillStyle = '#f0fdfa';
  ctx.fill();
  ctx.strokeStyle = '#0d9488';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0f766e';
  ctx.font = '700 22px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ET IELTS · OFFICIAL SIMULATION CERTIFICATE', centerX, badgeY + badgeH / 2 + 1);

  // Subtitle Module Heading
  ctx.fillStyle = '#0d9488';
  ctx.font = '700 28px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(`IELTS ${data.module.toUpperCase()} MODULE`, centerX, badgeY + 106);

  // Subtle divider
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(centerX - 180, badgeY + 136, 360, 2);

  // 4. Awarded To + Editable Student Name
  ctx.fillStyle = '#64748b';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('AWARDED TO', centerX, badgeY + 186);

  let nameFontSize = 56;
  ctx.font = `800 ${nameFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  while (ctx.measureText(studentName).width > cardW - 140 && nameFontSize > 32) {
    nameFontSize -= 2;
    ctx.font = `800 ${nameFontSize}px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif`;
  }
  ctx.fillStyle = '#0f172a';
  ctx.fillText(studentName, centerX, badgeY + 244);

  // 5. Central Hero Score Box ("BAND X.X")
  const heroW = cardW - 148;
  const heroH = 290;
  const heroX = centerX - heroW / 2;
  const heroY = badgeY + 306;

  const scoreBoxGrad = ctx.createLinearGradient(heroX, heroY, heroX + heroW, heroY + heroH);
  scoreBoxGrad.addColorStop(0, '#0f766e');
  scoreBoxGrad.addColorStop(1, '#0d9488');
  drawRoundedRectPath(ctx, heroX, heroY, heroW, heroH, 28);
  ctx.fillStyle = scoreBoxGrad;
  ctx.fill();

  // Subtle gold/mint inner line inside Band box
  drawRoundedRectPath(ctx, heroX + 12, heroY + 12, heroW - 24, heroH - 24, 20);
  ctx.strokeStyle = 'rgba(204, 251, 241, 0.35)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#ccfbf1';
  ctx.font = '700 24px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('ACHIEVED SCORE', centerX, heroY + 62);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 124px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(`BAND ${bandStr}`, centerX, heroY + 178);

  ctx.fillStyle = '#99f6e4';
  ctx.font = '600 22px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('Official Computer-Delivered IELTS Scale (0.0 – 9.0)', centerX, heroY + 250);

  // 6. Test Details Grid (Test Name + Raw Score / Criteria)
  const metaY = heroY + heroH + 42;
  const metaW = heroW;

  // Test Name Panel
  drawRoundedRectPath(ctx, heroX, metaY, metaW, 134, 20);
  ctx.fillStyle = '#f8fafc';
  ctx.fill();
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0f766e';
  ctx.font = '700 20px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('MOCK TEST COMPLETED', centerX, metaY + 34);

  ctx.fillStyle = '#0f172a';
  ctx.font = '700 30px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  const testLines = wrapCanvasLines(ctx, data.testName, metaW - 72, 2);
  if (testLines.length === 1) {
    ctx.fillText(testLines[0], centerX, metaY + 84);
  } else {
    ctx.font = '700 26px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    ctx.fillText(testLines[0], centerX, metaY + 72);
    ctx.fillText(testLines[1], centerX, metaY + 105);
  }

  // Score Breakdown & Date Row
  const rowY = metaY + 156;
  const hasSecondary = Boolean(data.secondaryDetailLabel && data.secondaryDetailValue);
  const colGap = 20;
  const colW = hasSecondary ? (metaW - colGap) / 2 : metaW;

  // Primary Metric Box
  drawRoundedRectPath(ctx, heroX, rowY, colW, 126, 20);
  ctx.fillStyle = '#f0fdfa';
  ctx.fill();
  ctx.strokeStyle = '#99f6e4';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0f766e';
  ctx.font = '700 20px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText(
    data.scoreDetailLabel.toUpperCase(),
    heroX + colW / 2,
    rowY + 38
  );

  ctx.fillStyle = '#0f172a';
  ctx.font = '800 32px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  const detailLines = wrapCanvasLines(ctx, data.scoreDetailValue, colW - 40, 1);
  ctx.fillText(detailLines[0], heroX + colW / 2, rowY + 86);

  if (hasSecondary) {
    const rightX = heroX + colW + colGap;
    drawRoundedRectPath(ctx, rightX, rowY, colW, 126, 20);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#0f766e';
    ctx.font = '700 20px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    ctx.fillText(
      data.secondaryDetailLabel!.toUpperCase(),
      rightX + colW / 2,
      rowY + 38
    );

    ctx.fillStyle = '#0f172a';
    ctx.font = '800 32px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    const secLines = wrapCanvasLines(ctx, data.secondaryDetailValue!, colW - 40, 1);
    ctx.fillText(secLines[0], rightX + colW / 2, rowY + 86);
  }

  // Date & Verification Line
  const dateY = rowY + 168;
  ctx.fillStyle = '#475569';
  ctx.font = '600 23px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  const idPart = data.candidateId ? `  ·  ID: ${data.candidateId}` : '';
  ctx.fillText(`Issued on ${formattedDate}${idPart}`, centerX, dateY);

  // 7. Footer Callout Bar: "Free CD-IELTS Practice at ET IELTS"
  const footerW = cardW - 88;
  const footerH = 74;
  const footerX = centerX - footerW / 2;
  const footerY = cardY + cardH - footerH - 44;

  drawRoundedRectPath(ctx, footerX, footerY, footerW, footerH, 18);
  ctx.fillStyle = '#0f766e';
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 26px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
  ctx.fillText('Free CD-IELTS Practice at ET IELTS', centerX, footerY + footerH / 2 + 1);
}

export function generateBandCertificatePngDataUrl(
  data: BandCardData,
  studentName: string
): string | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  renderBandCertificateToCanvas(canvas, data, studentName);
  try {
    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

export async function generateBandCertificatePngBlob(
  data: BandCardData,
  studentName: string
): Promise<Blob | null> {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  renderBandCertificateToCanvas(canvas, data, studentName);
  return new Promise((resolve) => {
    try {
      canvas.toBlob((blob) => resolve(blob), 'image/png');
    } catch {
      resolve(null);
    }
  });
}

export function downloadBandCertificatePng(
  data: BandCardData,
  studentName: string,
  filename = BAND_CARD_DOWNLOAD_FILENAME
): boolean {
  const url = generateBandCertificatePngDataUrl(data, studentName);
  if (!url) return false;
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}
