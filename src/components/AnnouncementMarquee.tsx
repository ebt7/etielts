import type { ContrastTheme } from '../types/ielts';

interface AnnouncementMarqueeProps {
  contrast: ContrastTheme;
  onOpenToolsProgress?: () => void;
  onOpenWeaknessHeatmap?: () => void;
  onOpenBandDiff?: () => void;
  onOpenThoughtBridge?: () => void;
}

interface MarqueeItem {
  id: string;
  label: string;
  action?: 'tools-progress' | 'heatmap' | 'band-diff' | 'ielts-dna';
}

const MARQUEE_ITEMS: MarqueeItem[] = [
  { id: 'past-papers', label: '✦ Past Exam Papers' },
  { id: 'free-prep', label: '✦ Premium IELTS Preparation. 100% Free.' },
  { id: 'no-other-resources', label: '✦ No Need for Any Other Resources' },
  { id: 'tools-progress', label: '✦ Tools & Progress', action: 'tools-progress' },
  { id: 'weakness-heatmap', label: '✦ Weakness Heatmap', action: 'heatmap' },
  { id: 'band-diff', label: '✦ Band 7 vs 9 Diff', action: 'band-diff' },
  { id: 'ielts-dna', label: '✦ IELTS DNA™', action: 'ielts-dna' },
];

export function AnnouncementMarquee({
  contrast,
  onOpenToolsProgress,
  onOpenWeaknessHeatmap,
  onOpenBandDiff,
  onOpenThoughtBridge,
}: AnnouncementMarqueeProps) {
  const isYellow = contrast === 'yellow-on-black';
  const isDark = contrast === 'white-on-black';

  const getHandler = (action?: MarqueeItem['action']) => {
    if (action === 'tools-progress') return onOpenToolsProgress;
    if (action === 'heatmap') return onOpenWeaknessHeatmap;
    if (action === 'band-diff') return onOpenBandDiff;
    if (action === 'ielts-dna') return onOpenThoughtBridge;
    return undefined;
  };

  const barClasses = isYellow
    ? 'bg-[#0d0c00] border-b border-yellow-600/80 text-[#FDE047]'
    : isDark
      ? 'bg-[#0b161a] border-b border-teal-800/70 text-teal-200'
      : 'bg-[#F0FDFA] border-b border-[#CCFBF1] text-[#0F766E]';

  const linkHoverClasses = isYellow
    ? 'hover:text-white focus-visible:outline-[#FDE047]'
    : isDark
      ? 'hover:text-white focus-visible:outline-teal-300'
      : 'hover:text-[#087F6A] focus-visible:outline-[#0D9488]';

  const renderGroup = (groupKey: string, isDuplicate: boolean) => (
    <div
      key={groupKey}
      aria-hidden={isDuplicate ? true : undefined}
      className={`et-marquee-group flex items-center shrink-0 ${
        isDuplicate ? 'et-marquee-duplicate' : ''
      }`}
    >
      {MARQUEE_ITEMS.map((item) => {
        const handler = getHandler(item.action);
        const [symbol, ...rest] = item.label.split(' ');
        const text = rest.join(' ');
        const symbolClass = isYellow
          ? 'text-[#FDE047]'
          : isDark
            ? 'text-teal-400'
            : 'text-[#0D9488]';

        if (handler) {
          return (
            <button
              key={`${groupKey}-${item.id}`}
              type="button"
              tabIndex={isDuplicate ? -1 : undefined}
              onClick={handler}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap px-5 sm:px-7 py-1 text-[12px] sm:text-[13.5px] font-semibold tracking-[0.005em] transition-colors cursor-pointer rounded focus-visible:outline-2 focus-visible:outline-offset-2 underline-offset-4 hover:underline ${linkHoverClasses}`}
            >
              <span className={symbolClass} aria-hidden="true">
                {symbol}
              </span>
              <span>{text}</span>
            </button>
          );
        }

        return (
          <span
            key={`${groupKey}-${item.id}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap px-5 sm:px-7 py-1 text-[12px] sm:text-[13.5px] font-medium tracking-[0.005em]"
          >
            <span className={symbolClass} aria-hidden="true">
              {symbol}
            </span>
            <span>{text}</span>
          </span>
        );
      })}
    </div>
  );

  return (
    <div
      role="region"
      aria-label="ET IELTS Announcements"
      data-testid="announcement-marquee"
      className={`et-marquee-bar relative w-full h-[38px] overflow-hidden flex items-center select-none ${barClasses}`}
    >
      <div className="et-marquee-track flex items-center w-max will-change-transform">
        {renderGroup('primary', false)}
        {renderGroup('duplicate', true)}
      </div>
    </div>
  );
}
