import { useEffect, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  Download,
  Share2,
  User,
  X,
} from 'lucide-react';
import {
  BAND_CARD_DOWNLOAD_FILENAME,
  buildBandCardShareCaption,
  DEFAULT_BAND_CARD_STUDENT_NAME,
  downloadBandCertificatePng,
  formatBandScoreValue,
  formatCertificateDate,
  generateBandCertificatePngBlob,
  loadBandCardStudentName,
  normalizeBandCardStudentName,
  saveBandCardStudentName,
  type BandCardData,
} from '../utils/bandCard';

interface ShareBandCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: BandCardData;
}

export function ShareBandCardModal({
  isOpen,
  onClose,
  data,
}: ShareBandCardModalProps) {
  const [studentNameInput, setStudentNameInput] = useState<string>(() => {
    const saved = loadBandCardStudentName();
    return saved === DEFAULT_BAND_CARD_STUDENT_NAME ? '' : saved;
  });
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [downloadedPng, setDownloadedPng] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const displayStudentName = normalizeBandCardStudentName(studentNameInput);
  const formattedBand = formatBandScoreValue(data.bandScore);
  const formattedDate = formatCertificateDate(data.dateIso);
  const shareCaption = buildBandCardShareCaption(data, displayStudentName);

  const handleStudentNameChange = (value: string) => {
    setStudentNameInput(value);
    saveBandCardStudentName(value);
  };

  const handleDownloadPng = () => {
    const ok = downloadBandCertificatePng(
      data,
      displayStudentName,
      BAND_CARD_DOWNLOAD_FILENAME
    );
    if (ok) {
      setDownloadedPng(true);
      setShareFeedback('Saved ET-IELTS-Band-Score.png');
      window.setTimeout(() => setDownloadedPng(false), 2400);
    }
  };

  const copyCaptionText = async () => {
    let copied = false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(shareCaption);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied) {
      try {
        const ta = document.createElement('textarea');
        ta.value = shareCaption;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch {
        copied = false;
      }
    }

    if (copied) {
      setCopiedCaption(true);
      setShareFeedback('Share caption copied to clipboard!');
      window.setTimeout(() => setCopiedCaption(false), 2400);
    } else {
      setShareFeedback('Select and copy the caption below.');
    }
  };

  const handleWebShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        const blob = await generateBandCertificatePngBlob(data, displayStudentName);
        if (blob && typeof File === 'function') {
          const file = new File([blob], BAND_CARD_DOWNLOAD_FILENAME, {
            type: 'image/png',
          });
          if (
            typeof navigator.canShare === 'function' &&
            navigator.canShare({ files: [file] })
          ) {
            await navigator.share({
              title: `ET IELTS — Band ${formattedBand} (${data.module})`,
              text: shareCaption,
              files: [file],
            });
            setShareFeedback('Shared certificate image successfully!');
            return;
          }
        }
        await navigator.share({
          title: `ET IELTS — Band ${formattedBand} (${data.module})`,
          text: shareCaption,
        });
        setShareFeedback('Shared score summary!');
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
      }
    }
    await copyCaptionText();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 flex items-start md:items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-band-card-title"
      data-testid="share-band-card-modal"
      onClick={onClose}
    >
      <div
        className="bg-white text-slate-900 border border-slate-200 rounded-2xl max-w-4xl w-full max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] shadow-2xl overflow-hidden flex flex-col my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-[#0f766e] text-white flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2
                id="share-band-card-title"
                className="text-sm sm:text-lg font-bold text-slate-900 leading-snug"
              >
                Shareable Band Score Certificate
              </h2>
              <p className="text-[11px] sm:text-xs text-slate-500">
                1080×1350 PNG · Instagram Story &amp; Facebook Ready
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-testid="band-card-close-btn"
            aria-label="Close Shareable Band Card modal"
            className="w-9 h-9 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 flex items-center justify-center cursor-pointer shrink-0 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body: Preview Left + Controls Right */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-start">
          {/* Live 4:5 Certificate Preview */}
          <div className="md:col-span-6 flex justify-center">
            <div
              data-testid="band-card-preview"
              className="w-full max-w-[336px] aspect-[4/5] rounded-2xl p-3.5 sm:p-4 bg-gradient-to-br from-[#0b3b38] via-[#0f766e] to-[#0d9488] shadow-lg flex flex-col select-none"
            >
              <div className="h-full w-full bg-white rounded-xl p-3 sm:p-3.5 border border-teal-200/80 flex flex-col justify-between gap-1.5 text-center">
                {/* Top Certificate Badge */}
                <div className="space-y-1">
                  <div className="inline-block px-2.5 py-0.5 rounded-md bg-[#f0fdfa] border border-[#0d9488]/50 text-[#0f766e] text-[9px] sm:text-[10px] font-bold tracking-wide uppercase">
                    ET IELTS · Official Simulation Certificate
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#0d9488]">
                    IELTS {data.module} Module
                  </div>
                </div>

                {/* Student Name */}
                <div className="pt-1 border-t border-slate-200/80">
                  <div className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                    Awarded To
                  </div>
                  <div
                    className="text-base sm:text-lg font-extrabold text-slate-900 truncate mt-0.5"
                    data-testid="band-card-preview-name"
                  >
                    {displayStudentName}
                  </div>
                </div>

                {/* Central Band Score Box */}
                <div className="rounded-xl bg-gradient-to-r from-[#0f766e] to-[#0d9488] text-white px-3.5 py-2.5 sm:py-3 border border-teal-200/30 shadow-xs">
                  <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-widest text-teal-100">
                    Achieved Score
                  </div>
                  <div
                    className="text-2xl sm:text-3xl font-extrabold font-timer tracking-tight mt-0.5"
                    data-testid="band-card-preview-score"
                  >
                    BAND {formattedBand}
                  </div>
                  <div className="text-[9px] font-medium text-teal-100/90 mt-0.5">
                    Computer-Delivered IELTS Scale
                  </div>
                </div>

                {/* Test Name & Raw Score / Accuracy */}
                <div className="space-y-1.5 text-left">
                  <div className="rounded-lg bg-slate-50 border border-slate-200 px-2.5 py-1.5 text-center">
                    <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#0f766e]">
                      Mock Test
                    </div>
                    <div
                      className="text-[11px] sm:text-xs font-bold text-slate-900 line-clamp-2 mt-0.5 leading-snug"
                      data-testid="band-card-preview-test"
                    >
                      {data.testName}
                    </div>
                  </div>

                  <div
                    className={`grid gap-1.5 ${
                      data.secondaryDetailLabel && data.secondaryDetailValue
                        ? 'grid-cols-2'
                        : 'grid-cols-1'
                    }`}
                  >
                    <div className="rounded-lg bg-[#f0fdfa] border border-teal-200 px-2 py-1 text-center">
                      <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#0f766e]">
                        {data.scoreDetailLabel}
                      </div>
                      <div
                        className="text-[11px] sm:text-xs font-extrabold font-timer text-slate-900 mt-0.5 truncate"
                        data-testid="band-card-preview-detail"
                      >
                        {data.scoreDetailValue}
                      </div>
                    </div>

                    {data.secondaryDetailLabel && data.secondaryDetailValue && (
                      <div className="rounded-lg bg-slate-50 border border-slate-200 px-2 py-1 text-center">
                        <div className="text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-[#0f766e]">
                          {data.secondaryDetailLabel}
                        </div>
                        <div className="text-[11px] sm:text-xs font-extrabold font-timer text-slate-900 mt-0.5 truncate">
                          {data.secondaryDetailValue}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Date & Footer */}
                <div className="space-y-1.5">
                  <div
                    className="text-[9px] sm:text-[10px] font-medium text-slate-500"
                    data-testid="band-card-preview-date"
                  >
                    {formattedDate}
                    {data.candidateId ? ` · ${data.candidateId}` : ''}
                  </div>
                  <div className="rounded-lg bg-[#0f766e] text-white py-1.5 px-3 text-[10px] sm:text-[11px] font-bold tracking-wide">
                    Free CD-IELTS Practice at ET IELTS
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Controls Right */}
          <div className="md:col-span-6 space-y-5">
            {/* Student Name Input */}
            <div className="space-y-1.5">
              <label
                htmlFor="band-card-student-name-input"
                className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider"
              >
                <User className="w-3.5 h-3.5 text-[#0f766e]" aria-hidden="true" />
                <span>Your Name on Certificate</span>
              </label>
              <input
                id="band-card-student-name-input"
                type="text"
                maxLength={60}
                value={studentNameInput}
                onChange={(e) => handleStudentNameChange(e.target.value)}
                placeholder={DEFAULT_BAND_CARD_STUDENT_NAME}
                data-testid="band-card-name-input"
                className="w-full px-3.5 py-2.5 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#0d9488] focus:border-[#0f766e]"
              />
              <p className="text-xs text-slate-500">
                Saved automatically in your browser for future mock tests.
              </p>
            </div>

            {/* Export & Share Buttons */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={handleDownloadPng}
                data-testid="band-card-download-png-btn"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0f766e] hover:bg-[#0d9488] text-white text-sm font-bold cursor-pointer transition-colors shadow-xs"
              >
                {downloadedPng ? (
                  <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {downloadedPng
                    ? 'Downloaded ET-IELTS-Band-Score.png!'
                    : 'Download PNG Certificate'}
                </span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleWebShare}
                  data-testid="band-card-share-btn"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#0f766e] bg-[#f0fdfa] hover:bg-teal-100/70 text-[#0f766e] text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Share Score</span>
                </button>

                <button
                  type="button"
                  onClick={copyCaptionText}
                  data-testid="band-card-copy-caption-btn"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold cursor-pointer transition-colors whitespace-nowrap"
                >
                  {copiedCaption ? (
                    <Check
                      className="w-3.5 h-3.5 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>{copiedCaption ? 'Copied Caption!' : 'Copy Share Caption'}</span>
                </button>
              </div>

              {shareFeedback && (
                <p
                  role="status"
                  aria-live="polite"
                  data-testid="band-card-feedback"
                  className="text-xs font-semibold text-[#0f766e]"
                >
                  {shareFeedback}
                </p>
              )}
            </div>

            {/* Share Caption Preview */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-1.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Share Caption Preview
              </div>
              <p
                className="text-xs leading-relaxed text-slate-700"
                data-testid="band-card-caption-preview"
              >
                {shareCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
