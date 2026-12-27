import { useEffect, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Contrast,
  Eye,
  EyeOff,
  Globe,
  Headphones,
  HelpCircle,
  Home,
  Menu,
  Mic,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  StickyNote,
  UserCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type {
  AnyIELTSTest,
  AppSection,
  ContrastTheme,
  FontSizeOption,
  IELTSModule,
  ListeningExamMode,
} from '../types/ielts';
import {
  t,
  type SupportedLanguage,
  type TranslationKey,
} from '../utils/i18n';
import { getListeningTimerUrgency } from '../utils/listeningEngine';
import { formatCountdown, getTimerUrgency } from '../utils/readingEngine';
import { DEFAULT_BRAND_ASSETS } from '../utils/storage';
import type { ThemePalette } from '../utils/themeTokens';

interface TopHeaderBarProps {
  activeSection: AppSection;
  onSelectSection: (section: AppSection) => void;
  logoUrl?: string;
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
  listeningExamMode?: ListeningExamMode;
  listeningVolume?: number;
  onChangeListeningVolume?: (volume: number) => void;
  isListeningLobby?: boolean;
  isWritingLobby?: boolean;
  language?: SupportedLanguage;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  fontSize: FontSizeOption;
  onChangeFontSize: (size: FontSizeOption) => void;
  contrast: ContrastTheme;
  onChangeContrast: (theme: ContrastTheme) => void;
  onOpenRestart: () => void;
  onOpenHelp: () => void;
  palette: ThemePalette;
  isSubmitted: boolean;
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const MODULE_COLOR_CLASSES: Record<AppSection | string, {
  solid: string;
  hover: string;
  borderBottom: string;
}> = {
  home: {
    solid: 'bg-[#0f766e] text-white shadow-sm border-[#0f766e]',
    hover: 'hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40',
    borderBottom: 'border-b-2 border-b-[#0f766e]',
  },
  reading: {
    solid: 'bg-[#4F46E5] text-white shadow-sm border-[#4F46E5]',
    hover: 'hover:bg-[#EEF2FF] hover:text-[#4F46E5] hover:border-[#4F46E5]/40',
    borderBottom: 'border-b-2 border-b-[#4F46E5]',
  },
  listening: {
    solid: 'bg-[#E11D48] text-white shadow-sm border-[#E11D48]',
    hover: 'hover:bg-[#FFF1F2] hover:text-[#E11D48] hover:border-[#E11D48]/40',
    borderBottom: 'border-b-2 border-b-[#E11D48]',
  },
  writing: {
    solid: 'bg-[#EA580C] text-white shadow-sm border-[#EA580C]',
    hover: 'hover:bg-[#FFF7ED] hover:text-[#EA580C] hover:border-[#EA580C]/40',
    borderBottom: 'border-b-2 border-b-[#EA580C]',
  },
  speaking: {
    solid: 'bg-[#0D9488] text-white shadow-sm border-[#0D9488]',
    hover: 'hover:bg-[#F0FDFA] hover:text-[#0D9488] hover:border-[#0D9488]/40',
    borderBottom: 'border-b-2 border-b-[#0D9488]',
  },
  notes: {
    solid: 'bg-[#0f766e] text-white shadow-sm border-[#0f766e]',
    hover: 'hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40',
    borderBottom: 'border-b-2 border-b-[#0f766e]',
  },
  'mock-exam': {
    solid: 'bg-[#0f766e] text-white shadow-sm border-[#0f766e]',
    hover: 'hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40',
    borderBottom: 'border-b-2 border-b-[#0f766e]',
  },
  admin: {
    solid: 'bg-[#334155] text-white shadow-sm border-[#334155]',
    hover: 'hover:bg-[#F1F5F9] hover:text-[#334155] hover:border-[#334155]/40',
    borderBottom: 'border-b-2 border-b-[#334155]',
  },
};

export function TopHeaderBar({
  activeSection,
  onSelectSection,
  logoUrl = DEFAULT_BRAND_ASSETS.logoUrl,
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
  listeningExamMode = 'strict',
  listeningVolume = 0.85,
  onChangeListeningVolume,
  isListeningLobby = false,
  isWritingLobby = false,
  language = 'en',
  onChangeLanguage,
  fontSize,
  onChangeFontSize,
  contrast,
  onChangeContrast,
  onOpenRestart,
  onOpenHelp,
  palette,
  isSubmitted,
  isSidebarOpen,
  onToggleSidebar,
}: TopHeaderBarProps) {
  const [logoFailed, setLogoFailed] = useState(false);

  useEffect(() => {
    setLogoFailed(false);
  }, [logoUrl]);

  const isListening = activeSection === 'listening';
  const isLobby = isListeningLobby || isWritingLobby;
  const urgency = isListening
    ? getListeningTimerUrgency(remainingSeconds)
    : getTimerUrgency(remainingSeconds);
  const isWarning = urgency === 'warning' || urgency === 'expired';

  const isHome = activeSection === 'home';
  const showExamControls =
    activeSection === 'reading' ||
    (activeSection === 'writing' && !isWritingLobby) ||
    (activeSection === 'listening' && !isListeningLobby);

  const allowPauseTimer =
    showExamControls &&
    !isSubmitted &&
    !(isListening && listeningExamMode === 'strict');

  const activeColorConfig = MODULE_COLOR_CLASSES[activeSection] || MODULE_COLOR_CLASSES.home;

  const navItems: Array<{
    id: AppSection;
    labelKey: TranslationKey;
    defaultLabel: string;
    icon: typeof BookOpen;
  }> = [
    { id: 'home', labelKey: 'navHome', defaultLabel: 'Home', icon: Home },
    { id: 'reading', labelKey: 'navReading', defaultLabel: 'Reading', icon: BookOpen },
    { id: 'listening', labelKey: 'navListening', defaultLabel: 'Listening', icon: Headphones },
    { id: 'writing', labelKey: 'navWriting', defaultLabel: 'Writing', icon: PenTool },
    { id: 'speaking', labelKey: 'navSpeaking', defaultLabel: 'Speaking', icon: Mic },
    { id: 'notes', labelKey: 'navNotes', defaultLabel: 'Notes', icon: StickyNote },
    { id: 'mock-exam', labelKey: 'navMockExam', defaultLabel: 'Mock Exam', icon: ClipboardCheck },
  ];

  const sectionTests = availableTests.filter((t) => {
    if (activeSection === 'reading') return t.module === 'reading';
    if (activeSection === 'listening') return t.module === 'listening';
    if (activeSection === 'writing') return t.module === 'writing';
    return true;
  });

  const handleGoHome = () => {
    onSelectSection('home');
    try {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const landingEl = document.querySelector('[data-testid="landing-home-page"]');
      if (landingEl) {
        landingEl.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } catch {
      // safe fallback
    }
  };

  return (
    <header
      className={`${contrast !== 'black-on-white' ? palette.headerBg : 'bg-[#8FBEA2]'} ${activeColorConfig.borderBottom} px-3 py-2 flex flex-wrap xl:flex-nowrap items-center justify-between gap-2 shrink-0 transition-all duration-300`}
    >
      {/* Left: Sidebar Toggle, ET IELTS Brand Home Button, Module Navigation Tabs, Test Selector & Candidate ID */}
      <div className="flex flex-wrap xl:flex-nowrap items-center gap-x-2 gap-y-1.5 min-w-0 max-w-full">
        <button
          type="button"
          data-testid="sidebar-toggle-btn"
          aria-label={
            isSidebarOpen
              ? t('sidebarCollapse', language) || 'Collapse Sidebar'
              : t('sidebarExpand', language) || 'Expand Sidebar'
          }
          aria-expanded={isSidebarOpen}
          title={
            isSidebarOpen
              ? t('sidebarCollapse', language) || 'Collapse Sidebar'
              : t('sidebarExpand', language) || 'Expand Sidebar'
          }
          onClick={onToggleSidebar}
          className={`inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors cursor-pointer shrink-0 ${
            contrast !== 'black-on-white'
              ? `${palette.border} ${palette.surfaceBg} ${palette.textPrimary} ${palette.optionHover}`
              : isSidebarOpen
                ? 'bg-teal-50 text-[#0f766e] border-[#0d9488]/40'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-teal-50/70 hover:text-[#0f766e] hover:border-teal-300'
          }`}
        >
          <Menu className="w-4.5 h-4.5" aria-hidden="true" />
        </button>

        <button
          type="button"
          data-testid="brand-home-btn"
          aria-label="ET IELTS Home"
          aria-current={isHome ? 'page' : undefined}
          onClick={handleGoHome}
          className={`inline-flex items-center shrink-0 cursor-pointer transition-opacity hover:opacity-85 ${
            contrast === 'black-on-white'
              ? 'pr-0.5'
              : 'bg-white rounded px-1.5 py-0.5 mr-0.5'
          }`}
        >
          {logoFailed || !logoUrl ? (
            <span className="inline-flex items-center gap-1.5 pr-1">
              <span className="w-7 h-7 rounded-lg bg-[#0f766e] text-white text-xs font-extrabold flex items-center justify-center tracking-tight">
                ET
              </span>
              <span className="text-sm font-extrabold tracking-tight text-slate-900 whitespace-nowrap">
                ET IELTS
              </span>
            </span>
          ) : (
            <img
              src={logoUrl}
              alt="ET IELTS — Learn, Practice, Achieve"
              onError={() => setLogoFailed(true)}
              className="h-8 sm:h-9 w-auto object-contain shrink-0 block"
            />
          )}
        </button>

        <div
          className={`flex flex-wrap items-center gap-1 max-w-full ${
            contrast === 'black-on-white'
              ? 'bg-[#ACD0B8] rounded-lg ring-1 ring-[#729F84]'
              : ''
          }`}
          role="navigation"
          aria-label="Primary IELTS Sections"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            const itemColors = MODULE_COLOR_CLASSES[item.id] || MODULE_COLOR_CLASSES.home;
            const itemLabel = t(item.labelKey, language) || item.defaultLabel;
            return (
              <button
                key={item.id}
                type="button"
                data-testid={`nav-tab-${item.id}`}
                aria-pressed={isActive}
                onClick={() => {
                  if (item.id === 'home') {
                    handleGoHome();
                  } else {
                    onSelectSection(item.id);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border transition-all duration-300 ease-out cursor-pointer whitespace-nowrap ${
                  isActive
                    ? itemColors.solid
                    : `bg-white text-slate-700 border-slate-200 shadow-2xs ${itemColors.hover}`
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{itemLabel}</span>
              </button>
            );
          })}
        </div>

        {activeSection !== 'admin' && activeSection !== 'speaking' && activeSection !== 'mock-exam' && activeSection !== 'notes' && !isHome && !isLobby && sectionTests.length > 0 && (
          <select
            aria-label="Select Mock Test Pack"
            value={activeTestId}
            onChange={(e) => onSelectActiveTest(e.target.value)}
            className={`max-w-[165px] xl:max-w-[205px] px-1.5 py-1 text-xs font-semibold border ${palette.inputBorder} ${palette.inputBg} ${palette.inputText} cursor-pointer`}
          >
            {sectionTests.map((pack) => (
              <option key={pack.id} value={pack.id}>
                {pack.status === 'draft' ? '[Draft] ' : ''}
                {pack.title}
              </option>
            ))}
          </select>
        )}

        {activeSection !== 'admin' && activeSection !== 'speaking' && activeSection !== 'mock-exam' && activeSection !== 'notes' && !isHome && !isLobby && (
          <div className="hidden sm:flex items-center gap-1 text-xs whitespace-nowrap">
            <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-semibold font-timer" data-testid="candidate-id">
              {candidateId}
            </span>
          </div>
        )}
      </div>

      {/* Center: Live Countdown Timer + Listening Volume + Controls */}
      {showExamControls && (
        <div className="flex items-center gap-1 flex-wrap">
          <div
            data-testid="countdown-timer"
            data-urgency={urgency}
            data-paused={timerPaused ? 'true' : 'false'}
            aria-live="polite"
            className={`flex items-center gap-1 px-2 py-1 border text-xs sm:text-sm font-semibold whitespace-nowrap ${
              timerPaused && !isSubmitted
                ? `border-amber-500 ${palette.surfaceBg}`
                : isWarning && !isSubmitted
                  ? 'border-red-600 bg-red-600 text-white animate-pulse'
                  : `${palette.border} ${palette.surfaceBg}`
            }`}
          >
            <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span className="font-timer tracking-wide">
              {timerHidden
                ? timerPaused && !isSubmitted
                  ? 'Hidden (Paused)'
                  : 'Timer Hidden'
                : formatCountdown(remainingSeconds)}
            </span>
            {timerPaused && !timerHidden && !isSubmitted && (
              <span
                className={`px-1 py-0.5 text-[10px] font-bold uppercase ${palette.reviewBadgeBg} ${palette.reviewBadgeText}`}
              >
                Paused
              </span>
            )}
          </div>

          {isListening && onChangeListeningVolume && (
            <label
              className={`inline-flex items-center gap-1 px-1.5 py-1 border ${palette.border} ${palette.surfaceBg}`}
              title={`Audio Volume: ${Math.round(listeningVolume * 100)}%`}
            >
              {listeningVolume <= 0.01 ? (
                <VolumeX className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={listeningVolume}
                aria-label="Listening audio volume"
                data-testid="header-volume-slider"
                onChange={(e) => onChangeListeningVolume(Number(e.target.value))}
                className="w-16 xl:w-20 accent-teal-700 cursor-pointer"
              />
            </label>
          )}

          {allowPauseTimer && (
            <button
              type="button"
              onClick={onToggleTimerPaused}
              aria-label={timerPaused ? 'Resume timer' : 'Pause timer'}
              aria-pressed={timerPaused}
              className={`inline-flex items-center gap-1 px-1.5 py-1 text-xs font-medium border cursor-pointer whitespace-nowrap ${
                timerPaused
                  ? `${palette.activeTabBg} ${palette.activeTabText} ${palette.accentBorder}`
                  : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
              }`}
            >
              {timerPaused ? (
                <>
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden xl:inline">Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden xl:inline">Pause</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleTimerHidden}
            aria-label={timerHidden ? 'Show timer' : 'Hide timer'}
            className={`inline-flex items-center gap-1 px-1.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
          >
            {timerHidden ? (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">Show</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden xl:inline">Hide</span>
              </>
            )}
          </button>

          {!isSubmitted && (
            <button
              type="button"
              data-testid="restart-exam-btn"
              onClick={onOpenRestart}
              aria-label="Restart exam"
              title="Restart exam and reset timer"
              className={`inline-flex items-center gap-1 px-1.5 py-1 text-xs font-medium border ${palette.border} ${palette.surfaceBg} ${palette.optionHover} cursor-pointer whitespace-nowrap`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden xl:inline">Restart</span>
            </button>
          )}
        </div>
      )}

      {/* Right: Text Size, Contrast Theme & Help */}
      <div className="flex items-center gap-1.5 flex-nowrap shrink-0 ml-auto">
        {showExamControls && (
          <select
            aria-label="Text Size"
            value={fontSize}
            onChange={(e) => onChangeFontSize(e.target.value as FontSizeOption)}
            className={`h-[30px] px-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              contrast === 'black-on-white'
                ? 'bg-white text-slate-700 border-slate-200 shadow-2xs hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40'
                : `${palette.inputBorder} ${palette.inputBg} ${palette.inputText}`
            }`}
          >
            <option value="standard">Text: Standard</option>
            <option value="large">Text: Large</option>
            <option value="extra-large">Text: XL</option>
          </select>
        )}

        {onChangeLanguage && (
          <label
            className={`relative inline-flex items-center gap-1.5 h-[30px] px-2.5 text-xs font-semibold rounded-lg border transition-all duration-200 cursor-pointer whitespace-nowrap ${
              contrast === 'black-on-white'
                ? 'bg-white text-slate-700 border-slate-200 shadow-2xs hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40'
                : `${palette.inputBorder} ${palette.inputBg} ${palette.inputText} ${palette.optionHover}`
            }`}
            title="Multi-Language Switcher"
          >
            <Globe className="w-3.5 h-3.5 text-[#0f766e] shrink-0" aria-hidden="true" />
            <select
              aria-label="Multi-Language Switcher"
              data-testid="header-language-select"
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as SupportedLanguage)}
              className="appearance-none bg-transparent text-xs font-semibold outline-hidden cursor-pointer pr-3.5 leading-none"
            >
              <option value="en">English (EN)</option>
              <option value="bn">বাংলা (BN)</option>
              <option value="hi">हिन्दी (HI)</option>
              <option value="ar">العربية (AR)</option>
              <option value="es">Español (ES)</option>
              <option value="fr">Français (FR)</option>
              <option value="zh">中文 (ZH)</option>
              <option value="id">Bahasa (ID)</option>
            </select>
            <ChevronDown
              className="w-3 h-3 opacity-60 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
          </label>
        )}

        <label
          className={`relative inline-flex items-center gap-1.5 h-[30px] px-2.5 text-xs font-semibold rounded-lg border transition-all duration-200 cursor-pointer whitespace-nowrap ${
            contrast === 'black-on-white'
              ? 'bg-white text-slate-700 border-slate-200 shadow-2xs hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40'
              : `${palette.inputBorder} ${palette.inputBg} ${palette.inputText} ${palette.optionHover}`
          }`}
          title="Theme Contrast"
        >
          <Contrast className="w-3.5 h-3.5 text-slate-500 shrink-0" aria-hidden="true" />
          <select
            aria-label="Theme Contrast"
            data-testid="header-contrast-select"
            value={contrast}
            onChange={(e) => onChangeContrast(e.target.value as ContrastTheme)}
            className="appearance-none bg-transparent text-xs font-semibold outline-hidden cursor-pointer pr-3.5 leading-none"
          >
            <option value="black-on-white">Black on White</option>
            <option value="white-on-black">White on Black</option>
            <option value="yellow-on-black">Yellow on Black</option>
          </select>
          <ChevronDown
            className="w-3 h-3 opacity-60 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
        </label>

        {showExamControls && (
          <button
            type="button"
            onClick={onOpenHelp}
            aria-label="Help"
            className={`inline-flex items-center gap-1 h-[30px] px-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              contrast === 'black-on-white'
                ? 'bg-white text-slate-700 border-slate-200 shadow-2xs hover:bg-[#F0FDFA] hover:text-[#0f766e] hover:border-[#0f766e]/40'
                : `${palette.border} ${palette.surfaceBg} ${palette.optionHover}`
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Help</span>
          </button>
        )}
      </div>
    </header>
  );
}
