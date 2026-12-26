import {
  Activity,
  BookOpen,
  ChevronsLeft,
  ChevronsRight,
  ClipboardCheck,
  GitCompareArrows,
  Headphones,
  Home,
  Languages,
  MessageCircle,
  Mic,
  PenTool,
  Sparkles,
  StickyNote,
  X,
} from 'lucide-react';
import type { AppSection, ContrastTheme } from '../types/ielts';
import { t, type SupportedLanguage } from '../utils/i18n';
import type { ThemePalette } from '../utils/themeTokens';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export type SidebarToolKey = 'heatmap' | 'band-diff' | 'thought-bridge';

interface SidebarNavProps {
  activeSection: AppSection;
  activeTool?: SidebarToolKey | null;
  isExpanded: boolean;
  isMobileOpen: boolean;
  isExamModeHidden: boolean;
  onToggleExpand: () => void;
  onCloseMobile: () => void;
  onSelectSection: (section: AppSection) => void;
  onOpenWeaknessHeatmap: () => void;
  onOpenBandDiff: () => void;
  onOpenThoughtBridge: () => void;
  whatsAppNumber?: string;
  language: SupportedLanguage;
  contrast: ContrastTheme;
  palette: ThemePalette;
}

export function SidebarNav({
  activeSection,
  activeTool = null,
  isExpanded,
  isMobileOpen,
  isExamModeHidden,
  onToggleExpand,
  onCloseMobile,
  onSelectSection,
  onOpenWeaknessHeatmap,
  onOpenBandDiff,
  onOpenThoughtBridge,
  whatsAppNumber,
  language,
  contrast,
  palette,
}: SidebarNavProps) {
  const isDarkContrast = contrast !== 'black-on-white';

  const coreItems: Array<{
    id: AppSection;
    label: string;
    icon: typeof Home;
  }> = [
    { id: 'home', label: t('navHome', language) || 'Home', icon: Home },
    { id: 'reading', label: t('navReading', language) || 'Reading', icon: BookOpen },
    {
      id: 'listening',
      label: t('navListening', language) || 'Listening',
      icon: Headphones,
    },
    { id: 'writing', label: t('navWriting', language) || 'Writing', icon: PenTool },
    { id: 'speaking', label: t('navSpeaking', language) || 'Speaking', icon: Mic },
    {
      id: 'mock-exam',
      label: t('navMockExam', language) || 'Mock Exam',
      icon: ClipboardCheck,
    },
    { id: 'notes', label: t('navNotes', language) || 'Notes', icon: StickyNote },
  ];

  const toolItems: Array<{
    id: SidebarToolKey;
    label: string;
    icon: typeof Activity;
    onClick: () => void;
  }> = [
    {
      id: 'heatmap',
      label: t('sidebarWeaknessHeatmap', language) || 'Weakness Heatmap',
      icon: Activity,
      onClick: onOpenWeaknessHeatmap,
    },
    {
      id: 'band-diff',
      label: t('sidebarBandDiff', language) || 'Band 7 vs 9 Diff',
      icon: GitCompareArrows,
      onClick: onOpenBandDiff,
    },
    {
      id: 'thought-bridge',
      label: t('sidebarThoughtBridge', language) || 'IELTS DNA™',
      icon: Sparkles,
      onClick: onOpenThoughtBridge,
    },
  ];

  const whatsAppHref = buildWhatsAppUrl(
    'Hi ET IELTS Expert Teacher! I would like guidance on my IELTS preparation.',
    whatsAppNumber
  );

  const surfaceClasses = isDarkContrast
    ? `${palette.surfaceBg} border-r ${palette.border}`
    : 'bg-white border-r border-slate-200';

  const getItemButtonClasses = (isActive: boolean, showLabels: boolean) => {
    const base = `w-full flex items-center ${
      showLabels ? 'justify-start gap-2.5 px-3 py-2' : 'justify-center px-2 py-2.5'
    } rounded-xl text-xs font-semibold transition-colors cursor-pointer`;
    if (isActive) {
      if (contrast === 'yellow-on-black') {
        return `${base} bg-[#262300] text-[#FDE047] border border-[#FDE047]/60`;
      }
      if (contrast === 'white-on-black') {
        return `${base} bg-[#0C2D42] text-sky-300 border border-sky-400/60`;
      }
      return `${base} bg-teal-50 text-[#0f766e] border border-[#0d9488]/30`;
    }
    if (isDarkContrast) {
      return `${base} border border-transparent ${palette.textPrimary} ${palette.optionHover}`;
    }
    return `${base} border border-transparent text-slate-700 hover:bg-slate-100/80 hover:text-[#0f766e]`;
  };

  const renderNavContent = (showLabels: boolean, isMobileDrawer: boolean) => (
    <div className="flex flex-col h-full min-h-0">
      {/* Sidebar Top Control Header */}
      <div
        className={`px-3 py-2.5 border-b flex items-center ${
          showLabels ? 'justify-between gap-2' : 'justify-center'
        } ${isDarkContrast ? palette.border : 'border-slate-200/80'}`}
      >
        {showLabels && (
          <span
            className={`text-[11px] font-extrabold uppercase tracking-wider ${
              isDarkContrast ? palette.accentText : 'text-[#0f766e]'
            }`}
          >
            ET IELTS Menu
          </span>
        )}

        {isMobileDrawer ? (
          <button
            type="button"
            data-testid="mobile-sidebar-close-btn"
            aria-label={t('sidebarCollapse', language) || 'Close sidebar'}
            onClick={onCloseMobile}
            className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
              isDarkContrast
                ? `${palette.border} ${palette.textPrimary} ${palette.optionHover}`
                : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            data-testid="desktop-sidebar-collapse-btn"
            aria-label={
              isExpanded
                ? t('sidebarCollapse', language) || 'Collapse sidebar'
                : t('sidebarExpand', language) || 'Expand sidebar'
            }
            title={
              isExpanded
                ? t('sidebarCollapse', language) || 'Collapse sidebar'
                : t('sidebarExpand', language) || 'Expand sidebar'
            }
            onClick={onToggleExpand}
            className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
              isDarkContrast
                ? `${palette.border} ${palette.textPrimary} ${palette.optionHover}`
                : 'border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-[#0f766e]'
            }`}
          >
            {isExpanded ? (
              <ChevronsLeft className="w-4 h-4" aria-hidden="true" />
            ) : (
              <ChevronsRight className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Scrollable Sections */}
      <div className="flex-1 min-h-0 overflow-y-auto px-2.5 py-3 flex flex-col gap-4">
        {/* Core Practice */}
        <div>
          {showLabels && (
            <p
              className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${palette.textMuted}`}
            >
              {t('sidebarCorePractice', language) || 'Core Practice'}
            </p>
          )}
          <nav aria-label="Core Practice" className="space-y-1">
            {coreItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTool === null && activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`sidebar-item-${item.id}`}
                  title={!showLabels ? item.label : undefined}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    onSelectSection(item.id);
                    if (isMobileDrawer) onCloseMobile();
                  }}
                  className={getItemButtonClasses(isActive, showLabels)}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {showLabels && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tools & Progress */}
        <div
          className={`pt-3 border-t ${
            isDarkContrast ? palette.border : 'border-slate-200/80'
          }`}
        >
          {showLabels && (
            <p
              className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${palette.textMuted}`}
            >
              {t('sidebarToolsProgress', language) || 'Tools & Progress'}
            </p>
          )}
          <div className="space-y-1">
            {toolItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTool === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  data-testid={`sidebar-tool-${item.id}`}
                  title={!showLabels ? item.label : undefined}
                  aria-label={item.label}
                  onClick={() => {
                    item.onClick();
                    if (isMobileDrawer) onCloseMobile();
                  }}
                  className={getItemButtonClasses(isActive, showLabels)}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  {showLabels && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom-Pinned Support */}
        <div
          className={`mt-auto pt-3 border-t ${
            isDarkContrast ? palette.border : 'border-slate-200/80'
          }`}
        >
          {showLabels && (
            <p
              className={`px-2.5 mb-1.5 text-[10px] font-bold uppercase tracking-wider ${palette.textMuted}`}
            >
              {t('sidebarSupport', language) || 'Support'}
            </p>
          )}
          <a
            href={whatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="sidebar-whatsapp-teacher"
            title={
              !showLabels
                ? t('sidebarWhatsAppTeacher', language) || 'WhatsApp Teacher'
                : undefined
            }
            aria-label={
              t('sidebarWhatsAppTeacher', language) || 'WhatsApp Teacher'
            }
            onClick={() => {
              if (isMobileDrawer) onCloseMobile();
            }}
            className={`w-full flex items-center ${
              showLabels
                ? 'justify-start gap-2.5 px-3 py-2'
                : 'justify-center px-2 py-2.5'
            } rounded-xl text-xs font-bold transition-colors ${
              isDarkContrast
                ? `${palette.surfaceBg} border ${palette.border} ${palette.accentText} ${palette.optionHover}`
                : 'bg-[#F0FDFA] text-[#0f766e] border border-[#0d9488]/30 hover:bg-teal-100/70'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            {showLabels && (
              <span className="truncate">
                {t('sidebarWhatsAppTeacher', language) || 'WhatsApp Teacher'}
              </span>
            )}
          </a>
        </div>
      </div>
    </div>
  );

  // When an active timed exam workspace or Full Mock Exam is active, keep desktop rail collapsed/hidden unless explicitly expanded
  const desktopWidthClass =
    isExamModeHidden && !isExpanded
      ? 'w-0 border-r-0 overflow-hidden opacity-0 pointer-events-none'
      : isExpanded
        ? 'w-[252px]'
        : 'w-16';

  return (
    <>
      {/* Desktop Collapsible Left Sidebar Rail / Expanded Panel */}
      <aside
        data-testid="desktop-sidebar"
        data-expanded={isExpanded ? 'true' : 'false'}
        data-exam-hidden={isExamModeHidden && !isExpanded ? 'true' : 'false'}
        aria-label="Workspace sidebar navigation"
        className={`hidden lg:flex flex-col shrink-0 transition-all duration-300 ease-in-out ${surfaceClasses} ${desktopWidthClass}`}
      >
        {renderNavContent(isExpanded, false)}
      </aside>

      {/* Mobile Off-Canvas Drawer */}
      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          isMobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isMobileOpen}
      >
        <button
          type="button"
          data-testid="mobile-sidebar-backdrop"
          aria-label="Close navigation menu"
          onClick={onCloseMobile}
          className="fixed inset-0 bg-slate-950/45 backdrop-blur-[1px] cursor-pointer"
        />
        <aside
          data-testid="mobile-sidebar-drawer"
          aria-label="Mobile sidebar navigation"
          className={`fixed inset-y-0 left-0 z-10 w-[264px] max-w-[85vw] shadow-2xl transition-transform duration-300 ease-in-out ${surfaceClasses} ${
            isMobileOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {renderNavContent(true, true)}
        </aside>
      </div>
    </>
  );
}
