import { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  FileDown,
  Headphones,
  Home,
  Mic,
  PenTool,
  RotateCcw,
  Share2,
  Trophy,
  X,
} from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import {
  addHallOfFameEntry,
  buildFullExamWhatsAppMessage,
  loadHallOfFame,
  saveHallOfFame,
  type FullExamCombinedResults,
  type FullExamStage,
  type HallOfFameEntry,
} from '../utils/fullExamEngine';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FullExamResultsViewProps {
  results: FullExamCombinedResults;
  whatsAppNumber?: string;
  onStartAnotherExam: () => void;
  onBackToHome: () => void;
  contrast: ContrastTheme;
}

const MODULE_ICONS: Record<FullExamStage, typeof Headphones> = {
  listening: Headphones,
  reading: BookOpen,
  writing: PenTool,
  speaking: Mic,
};

function formatBand(value: number | null): string {
  return typeof value === 'number' && Number.isFinite(value)
    ? value.toFixed(1)
    : '—';
}

function downloadBandCardPng(results: FullExamCombinedResults): void {
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 600;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 1080, 600);
  grad.addColorStop(0, '#0b2324');
  grad.addColorStop(0.55, '#0f3f3c');
  grad.addColorStop(1, '#0f766e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 600);

  // Subtle inner frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 1008, 528);

  // Header
  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('ET IELTS · OFFICIAL-STYLE MOCK EXAM REPORT', 72, 92);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(results.candidateName, 72, 152);

  ctx.fillStyle = 'rgba(255,255,255,0.78)';
  ctx.font = '22px sans-serif';
  ctx.fillText(
    `${results.setLabel}  ·  ${new Date(results.completedAt).toLocaleDateString()}`,
    72,
    190
  );

  // Overall Band Badge
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fillRect(740, 76, 268, 170);
  ctx.strokeStyle = '#5eead4';
  ctx.lineWidth = 2;
  ctx.strokeRect(740, 76, 268, 170);

  ctx.fillStyle = '#99f6e4';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('OVERALL BAND', 874, 118);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 78px sans-serif';
  ctx.fillText(formatBand(results.overallBand), 874, 206);
  ctx.textAlign = 'left';

  // 4 Module Boxes
  const boxes = [
    { label: 'LISTENING', band: formatBand(results.listeningBand), sub: `${results.listeningCorrect}/${results.listeningTotal}` },
    { label: 'READING', band: formatBand(results.readingBand), sub: `${results.readingCorrect}/${results.readingTotal}` },
    { label: 'WRITING', band: formatBand(results.writingBand), sub: `T1 ${results.writingTask1Words}w · T2 ${results.writingTask2Words}w` },
    { label: 'SPEAKING', band: formatBand(results.speakingBand), sub: results.speakingReport?.performanceBadge ?? '—' },
  ];

  boxes.forEach((box, idx) => {
    const x = 72 + idx * 240;
    const y = 300;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
    ctx.fillRect(x, y, 220, 172);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x, y, 220, 172);

    ctx.fillStyle = '#99f6e4';
    ctx.font = 'bold 16px sans-serif';
    ctx.fillText(box.label, x + 20, y + 38);

    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 54px sans-serif';
    ctx.fillText(box.band, x + 20, y + 108);

    ctx.fillStyle = 'rgba(255,255,255,0.78)';
    ctx.font = '15px sans-serif';
    ctx.fillText(box.sub, x + 20, y + 144);
  });

  // Footer
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  ctx.font = '18px sans-serif';
  ctx.fillText(
    'Complete 4-Module Exam Simulation  ·  ET IELTS Practice Suite',
    72,
    530
  );

  const link = document.createElement('a');
  link.download = `et-ielts-full-exam-band-${formatBand(results.overallBand)}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function FullExamResultsView({
  results,
  whatsAppNumber,
  onStartAnotherExam,
  onBackToHome,
  contrast,
}: FullExamResultsViewProps) {
  const [showShareModal, setShowShareModal] = useState(false);
  const [showHallOfFame, setShowHallOfFame] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [hallOfFame, setHallOfFame] = useState<HallOfFameEntry[]>(() =>
    loadHallOfFame()
  );

  useEffect(() => {
    const existing = loadHallOfFame();
    if (typeof results.overallBand === 'number' && Number.isFinite(results.overallBand)) {
      const updated = addHallOfFameEntry(existing, results);
      setHallOfFame(updated);
      saveHallOfFame(updated);
    } else {
      setHallOfFame(existing);
    }
  }, [results]);

  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';

  const pageBg = isYellow
    ? 'bg-black text-[#FEF08A]'
    : isDark
      ? 'bg-[#090d11] text-slate-100'
      : 'bg-[#f8fafc] text-slate-900';

  const cardSurface = isYellow
    ? 'bg-[#100e00] border-yellow-600/80'
    : isDark
      ? 'bg-[#111821] border-slate-800'
      : 'bg-white border-slate-200 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.16)]';

  const mutedText = isYellow
    ? 'text-yellow-200/80'
    : isDark
      ? 'text-slate-400'
      : 'text-slate-600';

  const accentText = isYellow
    ? 'text-[#FDE047]'
    : isDark
      ? 'text-teal-300'
      : 'text-[#0f766e]';

  const subtleBorder = isYellow
    ? 'border-yellow-700/70'
    : isDark
      ? 'border-slate-800'
      : 'border-slate-200';

  const whatsAppMessage = buildFullExamWhatsAppMessage(results);
  const whatsAppUrl = buildWhatsAppUrl(whatsAppMessage, whatsAppNumber);

  const handleCopySummary = async () => {
    const text = [
      `ET IELTS Full Mock Exam — ${results.setLabel}`,
      `Candidate: ${results.candidateName}`,
      `Overall Band: ${formatBand(results.overallBand)}`,
      `Listening: ${formatBand(results.listeningBand)} (${results.listeningCorrect}/${results.listeningTotal})`,
      `Reading: ${formatBand(results.readingBand)} (${results.readingCorrect}/${results.readingTotal})`,
      `Writing: ${formatBand(results.writingBand)} (T1: ${results.writingTask1Words}w, T2: ${results.writingTask2Words}w)`,
      `Speaking: ${formatBand(results.speakingBand)}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // ignore clipboard errors gracefully
    }
    setCopiedSummary(true);
    window.setTimeout(() => setCopiedSummary(false), 1800);
  };

  const handlePrintPdfReport = () => {
    window.print();
  };

  return (
    <div
      className={`flex-1 min-h-0 overflow-y-auto cd-scroll ${pageBg}`}
      data-testid="full-exam-results"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-6">
        {/* Official-Style Overall Band Hero */}
        <section
          className={`rounded-2xl border p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 ${
            isYellow
              ? 'bg-[#121000] border-[#FDE047]'
              : isDark
                ? 'bg-gradient-to-br from-[#0e2022] via-[#0f1c24] to-[#0f172a] border-teal-500/40'
                : 'bg-gradient-to-br from-[#0b2324] via-[#0f3836] to-[#0f766e] border-[#0f766e] text-white'
          }`}
        >
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-teal-200">
              <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Combined Official-Style Mock Exam Report</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {results.setLabel} — Complete Assessment
            </h1>
            <p className="text-sm opacity-85">
              Candidate: <strong>{results.candidateName}</strong> ({results.candidateId})
              {' · '}
              {results.completedStageCount} / 4 modules completed{' · '}
              {new Date(results.completedAt).toLocaleDateString()}
            </p>
            <p className="text-xs opacity-75">
              Overall Band calculated with IELTS half-band rounding rules.
            </p>
          </div>

          <div
            data-testid="full-exam-overall-band"
            className={`rounded-2xl border px-8 py-5 text-center shrink-0 min-w-[190px] ${
              isYellow
                ? 'bg-[#201d00] border-[#FDE047]'
                : 'bg-white/12 border-white/25 backdrop-blur-xs'
            }`}
          >
            <div className="text-xs font-bold uppercase tracking-widest opacity-80">
              Overall Band
            </div>
            <div className="font-display text-5xl sm:text-6xl font-extrabold font-timer leading-none mt-1.5">
              {formatBand(results.overallBand)}
            </div>
          </div>
        </section>

        {/* Action Toolbar: Shareable Card, PDF Report, Hall of Fame, WhatsApp */}
        <section className={`rounded-xl border p-4 sm:p-5 flex flex-wrap items-center gap-2.5 ${cardSurface}`}>
          <button
            type="button"
            data-testid="full-exam-share-card-btn"
            onClick={() => setShowShareModal(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold cursor-pointer transition-colors ${
              isYellow
                ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
                : isDark
                  ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
                  : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
            }`}
          >
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Shareable Band Card</span>
          </button>

          <button
            type="button"
            data-testid="full-exam-pdf-btn"
            onClick={handlePrintPdfReport}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${subtleBorder}`}
          >
            <FileDown className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Download PDF Report</span>
          </button>

          <button
            type="button"
            data-testid="full-exam-hof-btn"
            onClick={() => setShowHallOfFame((prev) => !prev)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${subtleBorder}`}
          >
            <Trophy className="w-4 h-4 shrink-0 text-amber-500" aria-hidden="true" />
            <span>Hall of Fame ({hallOfFame.length})</span>
          </button>

          <a
            href={whatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="full-exam-whatsapp-btn"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#15803d] hover:bg-[#166534] text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Request Teacher Review via WhatsApp</span>
          </a>
        </section>

        {/* 4 Individual Module Result Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {results.modules.map((mod) => {
            const Icon = MODULE_ICONS[mod.stage];
            return (
              <article
                key={mod.stage}
                data-testid={`result-card-${mod.stage}`}
                className={`rounded-xl border p-5 sm:p-6 space-y-4 ${cardSurface}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${
                        isYellow
                          ? 'bg-[#201d00] border-yellow-600 text-[#FDE047]'
                          : isDark
                            ? 'bg-teal-950/60 border-teal-500/40 text-teal-300'
                            : 'bg-[#f0fdfa] border-[#0d9488]/30 text-[#0f766e]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h2 className="font-display text-lg font-bold">{mod.label}</h2>
                      <p className={`text-xs ${mutedText}`}>
                        {mod.completed ? 'Completed' : 'Not Completed'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className={`text-[11px] font-bold uppercase tracking-wider ${mutedText}`}>
                      Band
                    </div>
                    <div className={`font-timer text-3xl font-extrabold leading-none ${accentText}`}>
                      {formatBand(mod.band)}
                    </div>
                  </div>
                </div>

                <div className={`pt-3 border-t flex items-center justify-between gap-2 text-xs ${subtleBorder}`}>
                  <span className={mutedText}>{mod.primaryStatLabel}</span>
                  <span className="font-bold font-timer">{mod.primaryStatValue}</span>
                </div>
                <p className={`text-xs leading-relaxed ${mutedText}`}>{mod.detailLine}</p>
              </article>
            );
          })}
        </section>

        {/* Hall of Fame Leaderboard (Collapsible) */}
        {showHallOfFame && (
          <section
            data-testid="full-exam-hof-panel"
            className={`rounded-xl border p-6 space-y-4 ${cardSurface}`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" aria-hidden="true" />
                <h2 className="font-display text-lg font-bold">
                  Full Mock Exam Hall of Fame
                </h2>
              </div>
              <span className={`text-xs ${mutedText}`}>
                Top {hallOfFame.length} saved sittings
              </span>
            </div>

            {hallOfFame.length === 0 ? (
              <p className={`text-sm ${mutedText}`}>
                Complete a full mock exam sitting to appear on your Hall of Fame.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className={`border-b ${subtleBorder} ${mutedText}`}>
                      <th className="py-2 pr-3 font-semibold">Rank</th>
                      <th className="py-2 pr-3 font-semibold">Candidate</th>
                      <th className="py-2 pr-3 font-semibold">Exam Set</th>
                      <th className="py-2 pr-3 font-semibold text-center">L</th>
                      <th className="py-2 pr-3 font-semibold text-center">R</th>
                      <th className="py-2 pr-3 font-semibold text-center">W</th>
                      <th className="py-2 pr-3 font-semibold text-center">S</th>
                      <th className="py-2 font-semibold text-right">Overall</th>
                    </tr>
                  </thead>
                  <tbody>
                    {hallOfFame.map((entry, idx) => (
                      <tr
                        key={entry.sessionId}
                        className={`border-b last:border-b-0 ${subtleBorder}`}
                      >
                        <td className="py-2.5 pr-3 font-timer font-bold">#{idx + 1}</td>
                        <td className="py-2.5 pr-3 font-semibold">{entry.candidateName}</td>
                        <td className={`py-2.5 pr-3 ${mutedText}`}>{entry.setLabel}</td>
                        <td className="py-2.5 pr-3 text-center font-timer">{formatBand(entry.listeningBand)}</td>
                        <td className="py-2.5 pr-3 text-center font-timer">{formatBand(entry.readingBand)}</td>
                        <td className="py-2.5 pr-3 text-center font-timer">{formatBand(entry.writingBand)}</td>
                        <td className="py-2.5 pr-3 text-center font-timer">{formatBand(entry.speakingBand)}</td>
                        <td className={`py-2.5 text-right font-timer font-extrabold ${accentText}`}>
                          {formatBand(entry.overallBand)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* Bottom Navigation Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={onBackToHome}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-semibold cursor-pointer ${subtleBorder}`}
          >
            <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            data-testid="full-exam-retake-btn"
            onClick={onStartAnotherExam}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold cursor-pointer ${
              isYellow
                ? 'bg-[#FDE047] text-black hover:bg-yellow-300'
                : isDark
                  ? 'bg-teal-500 text-slate-950 hover:bg-teal-400'
                  : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
            }`}
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Take Another Full Exam</span>
          </button>
        </div>
      </div>

      {/* Shareable Band Card Modal */}
      {showShareModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65"
          role="dialog"
          aria-modal="true"
          aria-label="Shareable Band Card"
          data-testid="shareable-band-card-modal"
          onClick={() => setShowShareModal(false)}
        >
          <div
            className={`w-full max-w-xl rounded-2xl border p-5 sm:p-6 space-y-5 shadow-2xl ${cardSurface}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-lg font-bold">Shareable Band Card</h2>
              <button
                type="button"
                aria-label="Close Shareable Band Card"
                onClick={() => setShowShareModal(false)}
                className={`p-1.5 rounded-lg border cursor-pointer ${subtleBorder}`}
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl bg-gradient-to-br from-[#0b2324] via-[#0f3f3c] to-[#0f766e] text-white p-6 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-teal-200">
                    ET IELTS · Complete Exam Simulation
                  </p>
                  <p className="font-display text-xl font-bold mt-1">
                    {results.candidateName}
                  </p>
                  <p className="text-xs text-white/75">{results.setLabel}</p>
                </div>
                <div className="rounded-xl bg-white/15 border border-teal-300/40 px-4 py-2 text-center">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-teal-200">
                    Overall
                  </div>
                  <div className="font-timer text-3xl font-extrabold">
                    {formatBand(results.overallBand)}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { k: 'L', v: results.listeningBand },
                  { k: 'R', v: results.readingBand },
                  { k: 'W', v: results.writingBand },
                  { k: 'S', v: results.speakingBand },
                ].map((item) => (
                  <div
                    key={item.k}
                    className="rounded-lg bg-white/10 border border-white/15 py-2.5"
                  >
                    <div className="text-[11px] font-bold text-teal-200">{item.k}</div>
                    <div className="font-timer text-xl font-extrabold">
                      {formatBand(item.v)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => downloadBandCardPng(results)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0f766e] hover:bg-[#0d9488] text-white text-xs sm:text-sm font-bold cursor-pointer"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Download PNG Card</span>
              </button>
              <button
                type="button"
                onClick={handleCopySummary}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer ${subtleBorder}`}
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copied Summary!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copy Score Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
