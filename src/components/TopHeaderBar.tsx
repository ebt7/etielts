import {
  Clock,
  Eye,
  EyeOff,
  FileSpreadsheet,
  HelpCircle,
  Pause,
  Play,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type {
  AnyIELTSTest,
  AppPortalMode,
  ContrastTheme,
  FontSizeOption,
  IELTSModule,
} from '../types/ielts';
import { formatCountdown, getTimerUrgency } from '../utils/readingEngine';
import type { ThemePalette } from '../utils/themeTokens';

interface TopHeaderBarProps {
  portalMode: AppPortalMode;
  onChangePortalMode: (mode: AppPortalMode) => void;
  availableTests: AnyIELTSTest[];
  activeTestId: string;
  activeTestModule: IELTSModule;
  onSelectActiveTest: (testId: string) => void;
  candidateId: string;
  remainingSeconds: number;
  timerHidden: boolean;
  onToggleTimerHidden: () => void;
  timerPaused: boolean;
  onToggleTimerPaused: () => void;
  fontSize: FontSizeOption;
  onChangeFontSize: (size: FontSizeOption) => void;
  contrast: ContrastTheme;
  onChangeContrast: (theme: ContrastTheme) => void;
  onOpenHelp: () => void;
  palette: ThemePalette;
  isSubmitted: boolean;
}

export function TopHeaderBar({
  portalMode,
  onChangePortalMode,
  availableTests,
  activeTestId,
  activeTestModule,
  onSelectActiveTest,
  candidateId,
  remainingSeconds,
  timerHidden,
  onToggleTimerHidden,
  timerPaused,
  onToggleTimerPaused,
  fontSize,
  onChangeFontSize,
  contrast,
  onChangeContrast,
  onOpenHelp,
  palette,
  isSubmitted,
}: TopHeaderBarProps) {
  const urgency = getTimerUrgency(remainingSeconds);
  const isWarning = urgency === 'warning' || urgency === 'expired';
  const showReadingControls =
    portalMode === 'student' && activeTestModule === 'reading';

  return (
    <header
      className={`${palette.headerBg} ${palette.border} border-b px-3 py-2 flex flex-wrap items-center justify-between gap-1.5 shrink-0`}
    >
      {/* Left: Portal Switcher, Active Test Selector & Candidate Identity */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 min-w-0">
        <div
          className="inline-flex items-center border-collapse"
          role="navigation"
          aria-label="Portal Switcher"
        >
          <button
            type="button"
            aria-pressed={portalMode === 'student'}
            onClick={() => onChangePortalMode('student')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold border cursor-pointer whitespace-nowrap transition-colors ${
              portalMode === 'student'
                ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
            }`}
          >
            <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Student Test Portal</span>
          </button>
          <button
            type="button"
            aria-pressed={portalMode === 'admin'}
            onClick={() => onChangePortalMode('admin')}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold border border-l-0 cursor-pointer whitespace-nowrap transition-colors ${
              portalMode === 'admin'
                ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                : `${palette.surfaceBg} ${palette.border} ${palette.optionHover}`
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Admin Panel</span>
          </button>
        </div>

        {portalMode === 'student' && (
          <>
            <select
              aria-label="Select Mock Test Pack"
              value={activeTestId}
              onChange={(e) => onSelectActiveTest(e.target.value)}
              className={`max-w-[185px] px-2 py-1 text-xs font-semibold border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText} cursor-pointer`}
            >
              {availableTests.map((pack) => (
                <option key={pack.id} value={pack.id}>
                  {pack.status === 'draft' ? '[Draft] ' : ''}
                  {pack.title} ({pack.module.toUpperCase()})
                </option>
              ))}
            </select>

            <div className="flex items-center gap-1.5 text-xs whitespace-nowrap">
              <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className={palette.textMuted}>
                <span className="hidden 2xl:inline">Candidate </span>ID:
              </span>
              <span className="font-semibold font-timer" data-testid="candidate-id">
                {candidateId}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Center: Live Countdown Timer + Pause & Hide Toggles (Reading Exam) */}
      {showReadingControls && (
        <div className="flex items-center gap-1.5">
          <div
            data-testid="countdown-timer"
            data-urgency={urgency}
            data-paused={timerPaused ? 'true' : 'false'}
            aria-live="polite"
            className={`flex items-center gap-1.5 px-2.5 py-1 border text-sm font-semibold whitespace-nowrap ${
              timerPaused && !isSubmitted
                ? `border-amber-500 ${palette.surfaceBg}`
                : isWarning && !isSubmitted
                  ? 'border-red-600 bg-red-600 text-white animate-pulse'
                  : `${palette.border} ${palette.surfaceBg}`
            }`}
          >
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="font-timer tracking-wide">
              {timerHidden
                ? timerPaused && !isSubmitted
                  ? 'Timer Hidden (Paused)'
                  : 'Timer Hidden'
                : formatCountdown(remainingSeconds)}
            </span>
            {timerPaused && !timerHidden && !isSubmitted && (
              <span
                className={`px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${palette.reviewBadgeBg} ${palette.reviewBadgeText}`}
              >
                Paused
              </span>
            )}
          </div>

          {!isSubmitted && (
            <button
              type="button"
              onClick={onToggleTimerPaused}
              aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
              aria-pressed={timerPaused}
              className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border cursor-pointer whitespace-nowrap ${
                timerPaused
                  ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                  : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
              }`}
            >
              {timerPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTimerHidden}
            aria-label={timerHidden ? 'Show timer' : 'Hide timer'}
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
          >
            {timerHidden ? (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Show</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Hide</span>
              </>
            )}
          </button>
        </div>
      )}

      {/* Right: Text Size, Contrast Theme & Help */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {showReadingControls && (
          <label className="flex items-center gap-1 text-xs whitespace-nowrap">
            <span className={palette.textMuted}>Text Size:</span>
            <select
              aria-label="Text Size"
              value={fontSize}
              onChange={(e) => onChangeFontSize(e.target.value as FontSizeOption)}
              className={`px-1.5 py-1 text-xs border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText} cursor-pointer`}
            >
              <option value="standard">Standard</option>
              <option value="large">Large</option>
              <option value="extra-large">Extra Large</option>
            </select>
          </label>
        )}

        <label className="flex items-center gap-1 text-xs whitespace-nowrap">
          <span className={palette.textMuted}>Contrast:</span>
          <select
            aria-label="Theme Contrast"
            value={contrast}
            onChange={(e) => onChangeContrast(e.target.value as ContrastTheme)}
            className={`px-1.5 py-1 text-xs border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText} cursor-pointer`}
          >
            <option value="black-on-white">Black on White</option>
            <option value="white-on-black">White on Black</option>
            <option value="yellow-on-black">Yellow on Black</option>
          </select>
        </label>

        {showReadingControls && (
          <button
            type="button"
            onClick={onOpenHelp}
            className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
          >
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Help</span>
          </button>
        )}
      </div>
    </header>
  );
}
