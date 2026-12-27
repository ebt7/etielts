import { ArrowUpRight } from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';

interface HeroFeatureShowcaseProps {
  contrast: ContrastTheme;
  onOpenWeaknessHeatmap?: () => void;
  onOpenBandDiff?: () => void;
  onOpenThoughtBridge?: () => void;
}

type FeatureId = 'weakness-heatmap' | 'band-diff' | 'ielts-dna';

interface ShowcaseItem {
  id: FeatureId;
  code: string;
  tag: string;
  label: string;
  subtitle: string;
  onClick?: () => void;
  staggerClass: string;
  ambientClass: string;
}

/**
 * Card 01 Artwork: 3D-inspired Isometric Emerald Analytics & Heatmap Radar
 */
function EmeraldAnalyticsIllustration({ isYellow }: { isYellow: boolean }) {
  const c1 = isYellow ? '#FDE047' : '#34D399';
  const c2 = isYellow ? '#FEF08A' : '#6EE7B7';
  const c3 = isYellow ? '#CA8A04' : '#059669';
  const cGlow = isYellow ? '#FDE047' : '#10B981';

  return (
    <svg
      viewBox="0 0 72 72"
      className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-0.5"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="emBarFront1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c2} />
          <stop offset="100%" stopColor={c3} />
        </linearGradient>
        <linearGradient id="emBarFront2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor={cGlow} />
        </linearGradient>
        <radialGradient id="emStageAura" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor={cGlow} stopOpacity="0.45" />
          <stop offset="100%" stopColor={cGlow} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Glowing stage floor */}
      <ellipse cx="36" cy="54" rx="28" ry="10" fill="url(#emStageAura)" />
      <path
        d="M12 52 L36 62 L60 52 L36 42 Z"
        fill={cGlow}
        fillOpacity="0.16"
        stroke={c1}
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />

      {/* Isometric Heatmap Grid Cells on Base */}
      <rect x="14" y="13" width="8" height="8" rx="2" fill={c1} fillOpacity="0.28" className="et-fsc-heat-cell" />
      <rect x="24" y="13" width="8" height="8" rx="2" fill={c2} fillOpacity="0.68" className="et-fsc-heat-cell" style={{ animationDelay: '0.35s' }} />
      <rect x="14" y="23" width="8" height="8" rx="2" fill={c2} fillOpacity="0.82" className="et-fsc-heat-cell" style={{ animationDelay: '0.7s' }} />

      {/* 3D Bar 1 */}
      <g className="et-fsc-bar-1">
        <rect x="16" y="38" width="9" height="15" rx="2.5" fill="url(#emBarFront1)" />
        <ellipse cx="20.5" cy="38" rx="4.5" ry="2" fill={c2} />
      </g>

      {/* 3D Bar 2 */}
      <g className="et-fsc-bar-2">
        <rect x="29.5" y="28" width="10" height="26" rx="2.5" fill="url(#emBarFront2)" />
        <ellipse cx="34.5" cy="28" rx="5" ry="2.2" fill="#ECFDF5" />
      </g>

      {/* 3D Bar 3 */}
      <g className="et-fsc-bar-3">
        <rect x="44" y="19" width="10.5" height="34" rx="2.5" fill="url(#emBarFront2)" stroke={c2} strokeOpacity="0.7" strokeWidth="1" />
        <ellipse cx="49.25" cy="19" rx="5.25" ry="2.3" fill="#FFFFFF" fillOpacity="0.92" />
      </g>

      {/* Rising Neon Trend Beam + Target Beacon */}
      <path
        d="M17 34 L34.5 22 L49.5 12"
        stroke={c2}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="49.5" cy="12" r="4" fill={c2} className="et-fsc-node-pulse" />
      <circle cx="49.5" cy="12" r="7.5" stroke={c1} strokeOpacity="0.5" strokeWidth="1.4" />
    </svg>
  );
}

/**
 * Card 02 Artwork: 3D Metallic Gold + Electric Cyan Band 7 -> Band 9 Upgrade Graphic
 */
function GoldCyanComparisonIllustration({ isYellow }: { isYellow: boolean }) {
  const goldTop = isYellow ? '#FEF08A' : '#FDE047';
  const goldMid = isYellow ? '#FDE047' : '#F59E0B';
  const goldDark = isYellow ? '#CA8A04' : '#B45309';
  const cyanBright = isYellow ? '#FDE047' : '#22D3EE';
  const cyanSoft = isYellow ? '#FEF08A' : '#67E8F9';

  return (
    <svg
      viewBox="0 0 72 72"
      className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:-translate-y-0.5"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="goldBlockGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={goldTop} />
          <stop offset="50%" stopColor={goldMid} />
          <stop offset="100%" stopColor={goldDark} />
        </linearGradient>
        <linearGradient id="cyanPillarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={cyanSoft} />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <radialGradient id="goldHalo" cx="65%" cy="35%" r="50%">
          <stop offset="0%" stopColor={goldTop} stopOpacity="0.45" />
          <stop offset="100%" stopColor={goldTop} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="48" cy="28" r="22" fill="url(#goldHalo)" />

      {/* Left Pillar: Band 7 */}
      <g>
        <rect
          x="10"
          y="34"
          width="19"
          height="24"
          rx="5"
          fill="url(#cyanPillarGrad)"
          fillOpacity="0.88"
          stroke={cyanBright}
          strokeWidth="1.5"
        />
        <text
          x="19.5"
          y="50"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="12"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          7
        </text>
      </g>

      {/* Elevated 3D Metallic Gold Block: Band 9 */}
      <g className="et-fsc-gold-pulse">
        <rect
          x="39"
          y="19"
          width="23"
          height="39"
          rx="6"
          fill="url(#goldBlockGrad)"
          stroke="#FEF9C3"
          strokeWidth="1.6"
        />
        {/* Crown crest atop Band 9 */}
        <path
          d="M42.5 16.5 L45.5 10.5 L50.5 14 L55.5 10.5 L58.5 16.5 Z"
          fill={goldTop}
          stroke="#FFFBEB"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <text
          x="50.5"
          y="44"
          textAnchor="middle"
          fill="#422006"
          fontSize="15"
          fontWeight="900"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          9
        </text>
      </g>

      {/* Electric Cyan Lightning Jump Arc (7 -> 9) */}
      <path
        d="M21 29 C24 18, 33 17, 37 22"
        stroke={cyanBright}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M33.5 17.5 L38 22.5 L32 23.5"
        stroke={cyanSoft}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sparkle particles */}
      <circle cx="31" cy="12" r="2.2" fill={goldTop} className="et-fsc-particle" />
      <circle cx="64" cy="24" r="1.8" fill={cyanBright} className="et-fsc-particle" style={{ animationDelay: '0.8s' }} />
      <circle cx="13" cy="24" r="1.6" fill={cyanSoft} className="et-fsc-particle" style={{ animationDelay: '1.4s' }} />
    </svg>
  );
}

/**
 * Card 03 Artwork: Futuristic 3D Double-Helix DNA in Electric Blue + Emerald Green
 */
function FuturisticDnaIllustration({ isYellow }: { isYellow: boolean }) {
  const blueNeon = isYellow ? '#FDE047' : '#38BDF8';
  const blueDeep = isYellow ? '#CA8A04' : '#0284C7';
  const emeraldNeon = isYellow ? '#FEF08A' : '#34D399';
  const emeraldBright = isYellow ? '#FDE047' : '#6EE7B7';

  return (
    <svg
      viewBox="0 0 72 72"
      className="w-14 h-14 sm:w-16 sm:h-16 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:rotate-12"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="dnaBlueStrand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor={blueDeep} />
        </linearGradient>
        <linearGradient id="dnaEmeraldStrand" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={emeraldBright} />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <radialGradient id="dnaCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={blueNeon} stopOpacity="0.45" />
          <stop offset="65%" stopColor={emeraldNeon} stopOpacity="0.18" />
          <stop offset="100%" stopColor={blueNeon} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Core Orbital Aura & Ring */}
      <circle cx="36" cy="36" r="28" fill="url(#dnaCoreGlow)" />
      <g className="et-fsc-orbit-ring">
        <ellipse
          cx="36"
          cy="36"
          rx="27"
          ry="12"
          transform="rotate(-24 36 36)"
          stroke={blueNeon}
          strokeOpacity="0.48"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <circle cx="58" cy="24" r="2.6" fill={emeraldBright} />
        <circle cx="14" cy="48" r="2.4" fill={blueNeon} />
      </g>

      {/* Futuristic Double-Helix Ribbons */}
      <g className="et-fsc-dna-helix">
        {/* Rungs */}
        <line x1="25" y1="16" x2="47" y2="16" stroke={emeraldBright} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.9" />
        <line x1="28" y1="24.5" x2="44" y2="24.5" stroke={blueNeon} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
        <line x1="28" y1="47.5" x2="44" y2="47.5" stroke={emeraldNeon} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.85" />
        <line x1="25" y1="56" x2="47" y2="56" stroke={blueNeon} strokeWidth="2.4" strokeLinecap="round" strokeOpacity="0.9" />

        {/* Twin 3D Twisted Strands */}
        <path
          d="M23 10 C23 25, 49 28, 49 36 C49 44, 23 47, 23 62"
          stroke="url(#dnaBlueStrand)"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <path
          d="M49 10 C49 25, 23 28, 23 36 C23 44, 49 47, 49 62"
          stroke="url(#dnaEmeraldStrand)"
          strokeWidth="4.6"
          strokeLinecap="round"
        />

        {/* Specular Highlights & Synaptic Core */}
        <circle cx="36" cy="36" r="4.5" fill="#FFFFFF" fillOpacity="0.92" className="et-fsc-node-pulse" />
        <circle cx="36" cy="36" r="7.5" stroke={emeraldBright} strokeOpacity="0.6" strokeWidth="1.6" />
        <circle cx="23" cy="10" r="2.6" fill="#BAE6FD" />
        <circle cx="49" cy="10" r="2.6" fill="#A7F3D0" />
        <circle cx="23" cy="62" r="2.6" fill="#BAE6FD" />
        <circle cx="49" cy="62" r="2.6" fill="#A7F3D0" />
      </g>
    </svg>
  );
}

export function HeroFeatureShowcase({
  contrast,
  onOpenWeaknessHeatmap,
  onOpenBandDiff,
  onOpenThoughtBridge,
}: HeroFeatureShowcaseProps) {
  const isYellow = contrast === 'yellow-on-black';

  const items: ShowcaseItem[] = [
    {
      id: 'weakness-heatmap' as const,
      code: '01 · ANALYTICS',
      tag: 'LIVE SCAN',
      label: 'Weakness Heatmap',
      subtitle: 'Pinpoint question-type gaps instantly',
      onClick: onOpenWeaknessHeatmap,
      staggerClass: 'et-fsc-enter-1',
      ambientClass: 'et-fsc-ambient-1',
    },
    {
      id: 'band-diff' as const,
      code: '02 · UPGRADE',
      tag: '7 → 9 DIFF',
      label: 'Band 7 vs 9 Diff',
      subtitle: 'Spot lexical & grammar leaps side by side',
      onClick: onOpenBandDiff,
      staggerClass: 'et-fsc-enter-2',
      ambientClass: 'et-fsc-ambient-2',
    },
    {
      id: 'ielts-dna' as const,
      code: '03 · SMART AI',
      tag: 'DIAGNOSTIC',
      label: 'IELTS DNA™',
      subtitle: 'Personalized error pattern & fix matrix',
      onClick: onOpenThoughtBridge,
      staggerClass: 'et-fsc-enter-3',
      ambientClass: 'et-fsc-ambient-3',
    },
  ].filter((item) => Boolean(item.onClick));

  if (items.length === 0) return null;

  const getCardClasses = (id: FeatureId) => {
    if (isYellow) {
      return 'et-fsc-card-yellow bg-[#141200] border-yellow-500 text-[#FDE047] hover:bg-[#1f1c00] hover:border-[#FEF08A] focus-visible:outline-[#FDE047]';
    }
    switch (id) {
      case 'weakness-heatmap':
        return 'et-fsc-card-emerald text-emerald-50 focus-visible:outline-emerald-300';
      case 'band-diff':
        return 'et-fsc-card-gold text-amber-50 focus-visible:outline-amber-300';
      case 'ielts-dna':
        return 'et-fsc-card-dna text-sky-50 focus-visible:outline-sky-300';
    }
  };

  const renderCardDecorations = (id: FeatureId) => {
    if (isYellow) return null;

    if (id === 'weakness-heatmap') {
      return (
        <>
          {/* Cyber Analytics Micro-Grid */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(rgba(52,211,153,0.35) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.35) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />
          {/* Animated Emerald Horizontal Scanline */}
          <span
            aria-hidden="true"
            className="et-fsc-scanline pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-300/80 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.9)]"
          />
          {/* Corner Luminous Emerald Halo */}
          <span
            aria-hidden="true"
            className="et-fsc-glow pointer-events-none -right-8 -top-8 absolute w-32 h-32 rounded-full bg-emerald-400/25 blur-2xl"
          />
        </>
      );
    }

    if (id === 'band-diff') {
      return (
        <>
          {/* Diagonal Gold & Cyan Kinetic Light Streaks */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(125deg, transparent 35%, rgba(251, 191, 36, 0.22) 48%, rgba(34, 211, 238, 0.2) 56%, transparent 68%)',
            }}
          />
          {/* Gold Top-Right & Cyan Bottom-Left Corner Flares */}
          <span
            aria-hidden="true"
            className="et-fsc-glow pointer-events-none -right-6 -top-8 absolute w-36 h-36 rounded-full bg-amber-400/28 blur-2xl"
          />
          <span
            aria-hidden="true"
            className="et-fsc-glow pointer-events-none -left-8 -bottom-8 absolute w-32 h-32 rounded-full bg-cyan-400/24 blur-2xl"
          />
          {/* Floating Gold Star Sparkles */}
          <span
            aria-hidden="true"
            className="et-fsc-particle pointer-events-none absolute right-14 top-3 w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_10px_#FDE047]"
          />
          <span
            aria-hidden="true"
            className="et-fsc-particle pointer-events-none absolute right-24 bottom-3 w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22D3EE]"
            style={{ animationDelay: '1.1s' }}
          />
        </>
      );
    }

    return (
      <>
        {/* Futuristic Concentric Cyber Rings */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -bottom-10 w-40 h-40 rounded-full border border-sky-400/25"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-4 w-28 h-28 rounded-full border border-emerald-400/25"
        />
        {/* Electric Blue + Emerald Dual Corner Auras */}
        <span
          aria-hidden="true"
          className="et-fsc-glow pointer-events-none -left-6 -top-6 absolute w-32 h-32 rounded-full bg-sky-400/28 blur-2xl"
        />
        <span
          aria-hidden="true"
          className="et-fsc-glow pointer-events-none -right-6 -bottom-6 absolute w-32 h-32 rounded-full bg-emerald-400/25 blur-2xl"
        />
        {/* Glowing Data Particles */}
        <span
          aria-hidden="true"
          className="et-fsc-particle pointer-events-none absolute left-16 top-3 w-1.5 h-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_#38BDF8]"
        />
        <span
          aria-hidden="true"
          className="et-fsc-particle pointer-events-none absolute right-14 bottom-4 w-1.5 h-1.5 rounded-full bg-emerald-300 shadow-[0_0_10px_#34D399]"
          style={{ animationDelay: '0.9s' }}
        />
      </>
    );
  };

  const renderBadgeAndArrowTheme = (id: FeatureId) => {
    if (isYellow) {
      return {
        eyebrow: 'text-[#FDE047]/80',
        pill: 'bg-[#211d00] border-yellow-500/70 text-[#FDE047]',
        title: 'text-[#FEF08A]',
        sub: 'text-[#FEF08A]/80',
        chamber: 'bg-[#211d00] border-yellow-500/70 group-hover:border-[#FEF08A]',
        arrow:
          'bg-[#211d00] border-yellow-500/70 text-[#FDE047] group-hover:bg-[#FDE047] group-hover:text-black',
      };
    }

    switch (id) {
      case 'weakness-heatmap':
        return {
          eyebrow: 'text-emerald-300/95',
          pill: 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.4)]',
          title: 'text-white drop-shadow-[0_0_12px_rgba(52,211,153,0.45)]',
          sub: 'text-emerald-100/80',
          chamber:
            'bg-gradient-to-br from-emerald-900/80 via-[#042f24]/90 to-teal-950/90 border-emerald-400/55 shadow-[inset_0_1px_0_rgba(167,243,208,0.35),0_0_22px_-4px_rgba(16,185,129,0.55)] group-hover:border-emerald-300 group-hover:shadow-[0_0_28px_rgba(52,211,153,0.75)]',
          arrow:
            'bg-emerald-400/15 border-emerald-300/50 text-emerald-200 shadow-[0_0_14px_rgba(16,185,129,0.35)] group-hover:bg-emerald-400 group-hover:text-emerald-950 group-hover:border-emerald-200',
        };
      case 'band-diff':
        return {
          eyebrow: 'text-amber-300/95',
          pill: 'bg-gradient-to-r from-amber-500/25 to-cyan-500/20 border-amber-300/65 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.35)]',
          title:
            'bg-gradient-to-r from-amber-100 via-yellow-200 to-cyan-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(251,191,36,0.35)]',
          sub: 'text-cyan-100/80',
          chamber:
            'bg-gradient-to-br from-[#0e263b]/95 via-[#0b3142]/90 to-[#2b2007]/85 border-amber-300/60 shadow-[inset_0_1px_0_rgba(254,240,138,0.4),0_0_22px_-4px_rgba(251,191,36,0.5),0_0_16px_-6px_rgba(34,211,238,0.45)] group-hover:border-amber-200 group-hover:shadow-[0_0_28px_rgba(251,191,36,0.72),0_0_18px_rgba(34,211,238,0.5)]',
          arrow:
            'bg-amber-400/15 border-amber-300/55 text-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.35)] group-hover:bg-gradient-to-br group-hover:from-amber-300 group-hover:to-cyan-300 group-hover:text-slate-950 group-hover:border-amber-100',
        };
      case 'ielts-dna':
        return {
          eyebrow: 'text-sky-300/95',
          pill: 'bg-gradient-to-r from-sky-500/25 to-emerald-500/25 border-sky-400/65 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.4)]',
          title:
            'bg-gradient-to-r from-white via-sky-100 to-emerald-200 bg-clip-text text-transparent drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]',
          sub: 'text-sky-100/80',
          chamber:
            'bg-gradient-to-br from-[#071f45]/95 via-[#072e4a]/90 to-[#063d39]/90 border-sky-400/60 shadow-[inset_0_1px_0_rgba(186,230,253,0.4),0_0_22px_-4px_rgba(56,189,248,0.55),0_0_16px_-6px_rgba(16,185,129,0.4)] group-hover:border-sky-300 group-hover:shadow-[0_0_28px_rgba(56,189,248,0.75),0_0_20px_rgba(52,211,153,0.45)]',
          arrow:
            'bg-sky-400/15 border-sky-300/55 text-sky-200 shadow-[0_0_14px_rgba(56,189,248,0.38)] group-hover:bg-gradient-to-br group-hover:from-sky-400 group-hover:to-emerald-400 group-hover:text-slate-950 group-hover:border-sky-100',
        };
    }
  };

  const renderIllustration = (id: FeatureId) => {
    switch (id) {
      case 'weakness-heatmap':
        return <EmeraldAnalyticsIllustration isYellow={isYellow} />;
      case 'band-diff':
        return <GoldCyanComparisonIllustration isYellow={isYellow} />;
      case 'ielts-dna':
        return <FuturisticDnaIllustration isYellow={isYellow} />;
    }
  };

  return (
    <div
      role="navigation"
      aria-label="IELTS Feature Quick Links"
      data-testid="hero-quick-links"
      className="relative z-10 mt-9 sm:mt-10 mx-auto max-w-[1060px] grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch"
    >
      {items.map((item) => {
        const theme = renderBadgeAndArrowTheme(item.id);
        return (
          <div key={item.id} className={`${item.staggerClass} h-full`}>
            <button
              type="button"
              data-testid={`hero-quick-link-${item.id}`}
              onClick={item.onClick}
              className={`et-fsc-card group relative w-full h-full min-h-[126px] sm:min-h-[138px] p-4 sm:p-5 rounded-2xl border-2 flex items-center gap-3.5 sm:gap-4 text-left overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${getCardClasses(
                item.id
              )}`}
            >
              {renderCardDecorations(item.id)}

              {/* Ambient moving reflection */}
              {!isYellow && (
                <span
                  aria-hidden="true"
                  className={`et-fsc-ambient-sheen ${item.ambientClass} pointer-events-none absolute inset-y-0 -left-1/2 w-[55%]`}
                />
              )}

              {/* Hover kinetic light sweep */}
              {!isYellow && (
                <span
                  aria-hidden="true"
                  className="et-fsc-hover-sweep pointer-events-none absolute inset-y-0 -left-full w-[75%]"
                />
              )}

              {/* Large 3D Illuminated Illustration Chamber */}
              <span
                className={`relative z-10 shrink-0 w-[68px] h-[68px] sm:w-[76px] sm:h-[76px] rounded-2xl border flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${theme.chamber}`}
              >
                {renderIllustration(item.id)}
              </span>

              {/* Text & Micro-Tag Stack */}
              <span className="relative z-10 flex-1 min-w-0 flex flex-col justify-center gap-1">
                <span className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`text-[10px] font-bold tracking-[0.1em] uppercase ${theme.eyebrow}`}
                  >
                    {item.code}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded-md border text-[9px] font-extrabold tracking-[0.06em] uppercase ${theme.pill}`}
                  >
                    {item.tag}
                  </span>
                </span>

                <span
                  className={`font-display text-[17px] sm:text-[18px] font-extrabold tracking-[-0.02em] leading-[1.18] ${theme.title}`}
                >
                  {item.label}
                </span>

                <span
                  className={`text-[12px] leading-[1.38] line-clamp-2 ${theme.sub}`}
                >
                  {item.subtitle}
                </span>
              </span>

              {/* Futuristic Animated Action Arrow */}
              <span
                aria-hidden="true"
                className={`relative z-10 shrink-0 flex items-center justify-center w-8 h-8 rounded-xl border transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${theme.arrow}`}
              >
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        );
      })}
    </div>
  );
}
