import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  Clock,
  Columns2,
  Gauge,
  GripVertical,
  Headphones,
  Languages,
  Lock,
  Mic,
  PenTool,
} from 'lucide-react';
import type { AnyIELTSTest, ContrastTheme, IELTSModule } from '../types/ielts';
import { t, type SupportedLanguage } from '../utils/i18n';
import { DEFAULT_BRAND_ASSETS } from '../utils/storage';
import { LandingBottomSections } from './LandingBottomSections';
import { WeaknessHeatmapCard } from './WeaknessHeatmapCard';

interface LandingHomePageProps {
  readingTestCount: number;
  writingTestCount: number;
  listeningTestCount: number;
  contrast: ContrastTheme;
  logoUrl?: string;
  studyAbroadBannerUrl?: string;
  language?: SupportedLanguage;
  whatsAppNumber?: string;
  tests?: AnyIELTSTest[];
  diagnosticVersion?: number;
  onStartMockTest: () => void;
  onStartFullExam?: () => void;
  onOpenModule: (module: IELTSModule) => void;
  onOpenThoughtBridge?: () => void;
  onPracticeWeakness?: (testId: string) => void;
  onDiagnosticReset?: () => void;
  onOpenRestrictedAccess?: () => void;
}

export function LandingHomePage({
  readingTestCount,
  writingTestCount,
  listeningTestCount,
  contrast,
  logoUrl = DEFAULT_BRAND_ASSETS.logoUrl,
  studyAbroadBannerUrl = DEFAULT_BRAND_ASSETS.studyAbroadBannerUrl,
  language = 'en',
  whatsAppNumber = DEFAULT_BRAND_ASSETS.whatsAppNumber,
  tests = [],
  diagnosticVersion = 0,
  onStartMockTest,
  onStartFullExam,
  onOpenModule,
  onOpenThoughtBridge,
  onPracticeWeakness,
  onDiagnosticReset,
  onOpenRestrictedAccess,
}: LandingHomePageProps) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';

  const handleScrollToModules = () => {
    const anchor = document.getElementById('modules-anchor');
    if (anchor) {
      anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScrollToTop = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const targets = Array.from(
      container.querySelectorAll<HTMLElement>('[data-reveal="true"]')
    );
    if (targets.length === 0) return;

    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh + 60) {
          el.classList.add('et-reveal-visible');
        }
      }
    };

    revealVisible();

    if (typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('et-reveal-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= (window.innerHeight || 900)) {
            entry.target.classList.add('et-reveal-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { root: container, threshold: 0.01, rootMargin: '0px 0px 80px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    container.addEventListener('scroll', revealVisible, { passive: true });

    return () => {
      observer.disconnect();
      container.removeEventListener('scroll', revealVisible);
    };
  }, []);

  const readingStatLabel =
    readingTestCount >= 41 ? '41+' : `${readingTestCount}`;
  const writingStatLabel = `${writingTestCount}`;
  const listeningStatLabel = `${listeningTestCount}`;

  // Palette helpers keeping high-contrast accessibility modes crisp
  const pageSurface = isYellow
    ? 'bg-black text-[#FEF08A]'
    : isDark
      ? 'bg-[#090d11] text-slate-100'
      : 'bg-white text-slate-900';

  const mutedText = isYellow
    ? 'text-[#FEF08A]/80'
    : isDark
      ? 'text-slate-300'
      : 'text-slate-600';

  const subtleEyebrow = isYellow
    ? 'text-[#FDE047]'
    : isDark
      ? 'text-teal-300'
      : 'text-[#0f766e]';

  const dividerColor = isYellow
    ? 'border-yellow-700/70'
    : isDark
      ? 'border-slate-800'
      : 'border-slate-200/90';

  const primaryBtn = isYellow
    ? 'bg-[#FDE047] text-black hover:bg-yellow-300 focus-visible:outline-[#FDE047]'
    : isDark
      ? 'bg-[#0d9488] text-white hover:bg-[#14b8a6] focus-visible:outline-teal-300'
      : 'bg-[#0f766e] text-white hover:bg-[#0d9488] focus-visible:outline-[#0f766e]';

  const secondaryBtn = isYellow
    ? 'border-yellow-500/80 text-[#FEF08A] hover:bg-[#1C1A00] focus-visible:outline-[#FDE047]'
    : isDark
      ? 'border-slate-700 text-slate-100 hover:bg-slate-900 focus-visible:outline-teal-300'
      : 'border-slate-300 text-slate-800 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-[#0f766e]';

  const previewShell = isYellow
    ? 'bg-[#0f0e00] border-yellow-600/80 shadow-none'
    : isDark
      ? 'bg-[#0f161d] border-slate-700/80 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85)]'
      : 'bg-white border-slate-200 shadow-[0_32px_80px_-28px_rgba(15,23,42,0.16)]';

  const previewSubSurface = isYellow
    ? 'bg-[#171500] border-yellow-700/60'
    : isDark
      ? 'bg-[#141d26] border-slate-800'
      : 'bg-slate-50/90 border-slate-200/90';

  const scoreCardSurface = isYellow
    ? 'bg-[#161400] border-yellow-500/80 text-[#FEF08A]'
    : isDark
      ? 'bg-[#111922] border-slate-700/90 text-slate-100 shadow-[0_24px_50px_-16px_rgba(0,0,0,0.8)]'
      : 'bg-white border-slate-200 text-slate-900 shadow-[0_22px_50px_-16px_rgba(15,23,42,0.18)]';

  const trustBg = isYellow
    ? 'bg-[#0b0a00]'
    : isDark
      ? 'bg-[#0c1218]'
      : 'bg-slate-50/60';

  const lineMuted = isYellow
    ? 'bg-yellow-300/25'
    : isDark
      ? 'bg-slate-700/80'
      : 'bg-slate-200';

  const lineStrong = isYellow
    ? 'bg-yellow-300/45'
    : isDark
      ? 'bg-slate-600'
      : 'bg-slate-300/90';

  const moduleCardSurface = isYellow
    ? 'bg-[#0c0b00] border-yellow-700/80 hover:border-[#FDE047] focus-visible:outline-[#FDE047]'
    : isDark
      ? 'bg-[#0f161d] border-slate-800 hover:border-teal-500/60 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.85)] focus-visible:outline-teal-300'
      : 'bg-white border-slate-200/95 hover:border-[#0f766e]/45 shadow-[0_18px_44px_-26px_rgba(15,23,42,0.14)] hover:shadow-[0_26px_54px_-22px_rgba(15,118,110,0.18)] focus-visible:outline-[#0f766e]';

  const moduleIconWrap = isYellow
    ? 'bg-[#1f1c00] border border-yellow-600/70 text-[#FDE047]'
    : isDark
      ? 'bg-teal-950/60 border border-teal-500/30 text-teal-300'
      : 'bg-[#f0fdfa] border border-[#0f766e]/20 text-[#0f766e]';

  const bannerDarkSurface = isYellow
    ? 'bg-[#0e0d00] border-yellow-500/80 text-[#FEF08A]'
    : isDark
      ? 'bg-gradient-to-r from-[#0e1b20] via-[#102629] to-[#0f1e24] border-slate-700/80 text-white'
      : 'bg-gradient-to-r from-[#0b2324] via-[#0f3836] to-[#0f4f4b] border-[#0f766e]/40 text-white shadow-[0_24px_60px_-24px_rgba(15,118,110,0.35)]';

  const bannerLightSurface = isYellow
    ? 'bg-[#0c0b00] border-yellow-600/80 text-[#FEF08A]'
    : isDark
      ? 'bg-[#101821] border-slate-800 text-slate-100'
      : 'bg-slate-50/90 border-slate-200 text-slate-900 shadow-[0_20px_50px_-28px_rgba(15,23,42,0.12)]';

  return (
    <div
      ref={scrollContainerRef}
      className={`flex-1 min-h-0 overflow-y-auto overflow-x-hidden cd-scroll ${pageSurface}`}
      data-testid="landing-home-page"
    >
      {/* Hero Section (Redesigned World-Class SaaS Presentation) */}
      <section
        className={`relative overflow-hidden ${
          isYellow
            ? 'bg-black'
            : isDark
              ? 'bg-gradient-to-b from-[#090d11] via-[#0b1117] to-[#0c131a]'
              : 'bg-gradient-to-b from-white via-[#fcfefe] to-[#f8fafc]'
        }`}
      >
        {/* Subtle ambient radial glows & gently drifting background orbs */}
        {!isYellow && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            <div
              className="absolute inset-0"
              style={{
                background: isDark
                  ? 'radial-gradient(58% 54% at 76% 36%, rgba(13, 148, 136, 0.16) 0%, rgba(9, 13, 17, 0) 70%), radial-gradient(45% 42% at 14% 20%, rgba(15, 118, 110, 0.09) 0%, rgba(9, 13, 17, 0) 72%)'
                  : 'radial-gradient(58% 54% at 78% 36%, rgba(13, 148, 136, 0.09) 0%, rgba(255, 255, 255, 0) 70%), radial-gradient(46% 42% at 12% 18%, rgba(16, 185, 129, 0.06) 0%, rgba(255, 255, 255, 0) 72%)',
              }}
            />
            <div
              className={`et-hero-orb-1 absolute -top-24 right-[10%] w-[360px] h-[360px] rounded-full blur-3xl ${
                isDark ? 'bg-teal-500/10' : 'bg-[#0d9488]/[0.06]'
              }`}
            />
            <div
              className={`et-hero-orb-2 absolute bottom-[-80px] left-[4%] w-[300px] h-[300px] rounded-full blur-3xl ${
                isDark ? 'bg-emerald-500/8' : 'bg-emerald-400/[0.05]'
              }`}
            />
          </div>
        )}

        <div className="relative mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 min-w-0 space-y-6">
              {/* Premium Pill Badge with Pulsing Status Dot */}
              <div className="et-hero-stagger-1">
                <span
                  data-testid="hero-badge"
                  className={`inline-flex items-center gap-2.5 rounded-2xl sm:rounded-full border px-3.5 py-1.5 text-xs sm:text-[13px] font-medium tracking-[0.01em] backdrop-blur-sm max-w-full ${
                    isYellow
                      ? 'border-yellow-500/80 bg-[#1a1800] text-[#FDE047]'
                      : isDark
                        ? 'border-teal-500/35 bg-teal-500/10 text-teal-200'
                        : 'border-[#0d9488]/25 bg-[#0d9488]/[0.08] text-[#0f766e]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="relative flex h-2 w-2 shrink-0"
                  >
                    <span
                      className={`et-status-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                        isYellow ? 'bg-[#FDE047]' : 'bg-[#0d9488]'
                      }`}
                    />
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        isYellow ? 'bg-[#FDE047]' : 'bg-[#0d9488]'
                      }`}
                    />
                  </span>
                  <span>{t('heroEyebrow', language)}</span>
                </span>
              </div>

              {/* Headline Typography with Refined Teal Gradient Highlight */}
              <h1
                className="et-hero-stagger-2 font-display font-bold tracking-[-0.032em] leading-[1.09] text-balance"
                style={{ fontSize: 'clamp(1.95rem, 3.25vw, 3.05rem)' }}
              >
                Master IELTS with the{' '}
                <span
                  className={
                    isYellow
                      ? 'text-[#FDE047]'
                      : isDark
                        ? 'bg-gradient-to-r from-teal-300 via-teal-400 to-emerald-300 bg-clip-text text-transparent'
                        : 'bg-gradient-to-r from-[#0f766e] to-[#0d9488] bg-clip-text text-transparent'
                  }
                >
                  Real Computer-Delivered
                </span>{' '}
                Exam Experience
              </h1>

              {/* Subheadline */}
              <p
                className={`et-hero-stagger-3 text-[16px] sm:text-[17px] leading-[1.68] max-w-[54ch] ${mutedText}`}
              >
                Prepare calmly in a workspace built to match IDP and
                British Council exams—with resizable split-screen passages,
                drag-and-drop headings, strict audio-lock timing, and instant
                browser-based Band Score feedback.
              </p>

              {/* CTA Buttons (Handlers & Routes 100% Untouched) */}
              <div className="et-hero-stagger-4 pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <button
                  type="button"
                  data-testid="hero-start-mock-btn"
                  onClick={onStartMockTest}
                  className={`inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl text-[15px] font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                    isYellow
                      ? `${primaryBtn}`
                      : isDark
                        ? `${primaryBtn} shadow-[0_10px_28px_-10px_rgba(13,148,136,0.55)] hover:shadow-[0_14px_34px_-10px_rgba(20,184,166,0.65)]`
                        : `${primaryBtn} shadow-[0_10px_26px_-10px_rgba(15,118,110,0.45)] hover:shadow-[0_14px_32px_-8px_rgba(13,148,136,0.55)]`
                  }`}
                >
                  <span>Start Free Mock Test</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  data-testid="hero-explore-modules-btn"
                  onClick={handleScrollToModules}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-medium border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${secondaryBtn}`}
                >
                  <span>Explore Modules</span>
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                {onStartFullExam && (
                  <button
                    type="button"
                    data-testid="hero-start-full-exam-btn"
                    onClick={onStartFullExam}
                    className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isYellow
                        ? 'bg-[#171500] border-yellow-500 text-[#FDE047] hover:bg-[#242100]'
                        : isDark
                          ? 'bg-teal-950/55 border-teal-500/45 text-teal-200 hover:bg-teal-900/65'
                          : 'bg-[#f0fdfa] border-[#0d9488]/40 text-[#0f766e] hover:bg-teal-100/70'
                    }`}
                  >
                    <ClipboardCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t('startFullExamCta', language)}</span>
                  </button>
                )}
              </div>

              {/* 4-Item Feature Highlights Strip */}
              <div
                data-testid="hero-feature-strip"
                className="et-hero-stagger-5 pt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-[520px]"
              >
                {[
                  { icon: Columns2, label: 'Resizable Split-Screen' },
                  { icon: GripVertical, label: 'Drag-and-Drop Headings' },
                  { icon: Lock, label: 'Strict Audio-Lock' },
                  { icon: Gauge, label: 'Instant Band Feedback' },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className={`inline-flex items-center gap-2.5 rounded-lg border px-3 py-2 text-xs sm:text-[13px] font-medium ${
                      isYellow
                        ? 'border-yellow-700/70 bg-[#141200] text-[#FEF08A]'
                        : isDark
                          ? 'border-slate-800/90 bg-slate-900/60 text-slate-200'
                          : 'border-slate-200/85 bg-white/80 text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.03)]'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isYellow
                          ? 'text-[#FDE047]'
                          : isDark
                            ? 'text-teal-300'
                            : 'text-[#0d9488]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Hero Video Preview Card (video_2.mp4 — Preserved & Elevated) */}
            <div className="lg:col-span-6 et-hero-stagger-6">
              <div className="relative mx-auto max-w-[590px]">
                {/* Soft breathing teal halo behind video frame */}
                {!isYellow && (
                  <div
                    aria-hidden="true"
                    className={`et-video-aura pointer-events-none absolute -inset-3 rounded-[26px] blur-2xl ${
                      isDark
                        ? 'bg-gradient-to-tr from-teal-500/20 via-emerald-400/10 to-teal-400/15'
                        : 'bg-gradient-to-tr from-[#0f766e]/16 via-[#0d9488]/10 to-emerald-400/12'
                    }`}
                  />
                )}

                {/* Glassmorphic outer frame */}
                <div
                  className={`relative rounded-2xl p-1.5 sm:p-2 border backdrop-blur-sm ${
                    isYellow
                      ? 'border-yellow-500/80 bg-[#141200]'
                      : isDark
                        ? 'border-teal-500/30 bg-white/[0.04] shadow-[0_32px_70px_-24px_rgba(0,0,0,0.85)]'
                        : 'border-[#0d9488]/20 bg-white/80 shadow-[0_28px_70px_-24px_rgba(15,118,110,0.22),0_12px_30px_-18px_rgba(15,23,42,0.16)]'
                  }`}
                >
                  <div
                    className="relative rounded-xl overflow-hidden bg-black"
                    aria-label="ET IELTS Study Hub Preview"
                  >
                    <video
                      src="/video_2.mp4"
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="w-full h-auto object-cover block"
                    />
                  </div>

                  {/* Subtle decorative Band Score pill (does not block video content) */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex pointer-events-none absolute -top-3.5 right-5 items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold backdrop-blur-md ${
                      isYellow
                        ? 'border-yellow-500/80 bg-black text-[#FDE047]'
                        : isDark
                          ? 'border-teal-500/40 bg-[#0f1720]/90 text-teal-200 shadow-lg'
                          : 'border-slate-200/90 bg-white/95 text-slate-800 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.22)]'
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0d9488]" />
                    <span className="font-timer tracking-tight">Band 9.0</span>
                  </div>

                  {/* Subtle decorative exam timer pill (does not block video content) */}
                  <div
                    aria-hidden="true"
                    className={`hidden sm:flex pointer-events-none absolute -bottom-3.5 left-5 items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium backdrop-blur-md ${
                      isYellow
                        ? 'border-yellow-500/80 bg-black text-[#FEF08A]'
                        : isDark
                          ? 'border-slate-700/90 bg-[#0f1720]/90 text-slate-200 shadow-lg'
                          : 'border-slate-200/90 bg-white/95 text-slate-700 shadow-[0_10px_24px_-12px_rgba(15,23,42,0.22)]'
                    }`}
                  >
                    <Clock className="w-3 h-3 text-[#0d9488]" aria-hidden="true" />
                    <span className="font-timer font-semibold tracking-tight">59:42</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Trust Strip */}
      <section
        aria-label="Platform Highlights"
        className={`border-y ${dividerColor} ${trustBg}`}
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 py-10 lg:py-11">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
            <div className="space-y-1.5">
              <div className="font-display text-2xl sm:text-[28px] font-bold tracking-tight tabular-nums">
                {readingStatLabel}
              </div>
              <div className={`text-sm ${mutedText}`}>
                Full Reading Mock Tests
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-display text-2xl sm:text-[28px] font-bold tracking-tight tabular-nums">
                {writingStatLabel}
              </div>
              <div className={`text-sm ${mutedText}`}>
                Academic Writing Tests
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-display text-2xl sm:text-[28px] font-bold tracking-tight">
                Real CD-IELTS
              </div>
              <div className={`text-sm ${mutedText}`}>
                Split-Screen Exam Interface
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="font-display text-2xl sm:text-[28px] font-bold tracking-tight">
                Smart Grader
              </div>
              <div className={`text-sm ${mutedText}`}>
                Instant Band Score &amp; Model Answers
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Seamless Study Abroad Promotional Banner */}
      <section
        aria-label="Study Abroad — Dream Bigger, Go Global"
        className="w-full my-6 sm:my-10 relative overflow-hidden group cursor-pointer"
      >
        <button
          type="button"
          data-testid="study-abroad-banner-btn"
          onClick={handleScrollToModules}
          aria-label="Study Abroad — Dream Bigger, Learn Global, Build Your Future. Start Your Journey to explore IELTS preparation modules"
          className="relative block w-full overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
        >
          {/* Subtle top ambient gradient fade */}
          <div
            aria-hidden="true"
            className={`absolute top-0 inset-x-0 h-16 pointer-events-none z-10 ${
              isYellow
                ? 'bg-gradient-to-b from-black via-black/40 to-transparent'
                : isDark
                  ? 'bg-gradient-to-b from-[#090d11] via-[#090d11]/40 to-transparent'
                  : 'bg-gradient-to-b from-white via-white/40 to-transparent'
            }`}
          />

          <img
            src={studyAbroadBannerUrl}
            alt="Study Abroad — Dream Bigger, Learn Global, Build Your Future across USA, UK, Canada, Australia, Europe, Finland, and Germany"
            className="block w-full h-auto object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.01]"
          />

          {/* Seamless bottom ambient gradient fade melting into page background */}
          <div
            aria-hidden="true"
            className={`absolute bottom-0 inset-x-0 h-24 sm:h-32 pointer-events-none z-10 ${
              isYellow
                ? 'bg-gradient-to-t from-black via-black/60 to-transparent'
                : isDark
                  ? 'bg-gradient-to-t from-[#090d11] via-[#090d11]/60 to-transparent'
                  : 'bg-gradient-to-t from-white via-white/70 to-transparent'
            }`}
          />

          {/* Soft Teal Brand Glow underlay */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none border-y border-teal-500/15 shadow-[inset_0_0_60px_rgba(15,118,110,0.12)]"
          />
        </button>
      </section>

      {/* Step 2: Interactive 4-Module Cards Grid + Animated Promotional / Future Ad Slots */}
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <section
          id="modules-anchor"
          aria-labelledby="modules-section-heading"
          className="pt-20 sm:pt-24 pb-4 scroll-mt-4"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className={`text-sm font-medium mb-3 ${subtleEyebrow}`}>
                Complete Four-Skill Practice Suite
              </p>
              <h2
                id="modules-section-heading"
                className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-balance"
              >
                Choose Your IELTS Module
              </h2>
              <p className={`mt-4 text-base leading-[1.65] ${mutedText}`}>
                Every section mirrors real computer-delivered test mechanics,
                timing rules, and scoring criteria—select any module below to begin.
              </p>
            </div>
            {onOpenThoughtBridge && (
              <button
                type="button"
                data-testid="home-open-thought-bridge"
                onClick={onOpenThoughtBridge}
                className={`inline-flex items-center gap-2 self-start lg:self-end px-4 py-2.5 rounded-lg border text-sm font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  isYellow
                    ? 'bg-[#171500] border-yellow-600 text-[#FDE047] hover:bg-[#242100]'
                    : isDark
                      ? 'bg-teal-950/50 border-teal-500/45 text-teal-200 hover:bg-teal-900/60'
                      : 'bg-[#f0fdfa] border-[#0d9488]/35 text-[#0f766e] hover:bg-teal-100/70'
                }`}
              >
                <Languages className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>BD Thought Bridge &amp; Fixer</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Module 1: Reading */}
            <button
              type="button"
              data-testid="module-card-reading"
              onClick={() => onOpenModule('reading')}
              className={`group text-left rounded-xl border p-7 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isYellow
                  ? 'bg-[#0c0b00] border-yellow-700/80 hover:border-[#FDE047]'
                  : isDark
                    ? 'bg-[#0f161d] border-slate-800 hover:border-indigo-500/60 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.85)]'
                    : 'bg-white border-slate-200/95 hover:border-[#4F46E5]/50 shadow-[0_18px_44px_-26px_rgba(15,23,42,0.14)] hover:shadow-[0_26px_54px_-22px_rgba(79,70,229,0.18)]'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    isYellow
                      ? 'bg-[#1f1c00] border-yellow-600/70 text-[#FDE047]'
                      : isDark
                        ? 'bg-indigo-950/60 border-indigo-500/35 text-indigo-300'
                        : 'bg-[#EEF2FF] border-[#4F46E5]/25 text-[#4F46E5]'
                  }`}>
                    <BookOpen className="w-5 h-5" aria-hidden="true" />
                  </div>

                  {/* Subtle animated Reading highlight micro-preview */}
                  <div
                    aria-hidden="true"
                    className={`w-28 rounded-md border px-2.5 py-2 space-y-1.5 ${previewSubSurface}`}
                  >
                    <div className={`h-1.5 w-full rounded-sm ${lineMuted}`} />
                    <div className="relative h-2 flex items-center">
                      <div
                        className={`et-highlight-sweep absolute inset-0 rounded-[2px] ${
                          isYellow
                            ? 'bg-yellow-400/45'
                            : isDark
                              ? 'bg-indigo-300/35'
                              : 'bg-indigo-200'
                        }`}
                      />
                      <div className={`relative h-1 w-4/5 rounded-sm ${lineStrong}`} />
                    </div>
                  </div>
                </div>

                <div>
                  <div className={`text-xs font-medium ${mutedText}`}>
                    Module 01 · {readingStatLabel} Authentic Tests
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight mt-1.5">
                    Reading
                  </h3>
                  <p className={`mt-2.5 text-[15px] leading-[1.65] ${mutedText}`}>
                    Drag &amp; Drop Matching Headings, universal highlight and
                    sticky notes across both panes, and {readingStatLabel}{' '}
                    authentic academic tests.
                  </p>
                </div>
              </div>

              <div className={`pt-4 border-t ${dividerColor} flex items-center justify-between text-sm font-semibold text-[#4F46E5]`}>
                <span>Open Reading Section</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>

            {/* Module 2: Listening */}
            <button
              type="button"
              data-testid="module-card-listening"
              onClick={() => onOpenModule('listening')}
              className={`group text-left rounded-xl border p-7 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isYellow
                  ? 'bg-[#0c0b00] border-yellow-700/80 hover:border-[#FDE047]'
                  : isDark
                    ? 'bg-[#0f161d] border-slate-800 hover:border-rose-500/60 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.85)]'
                    : 'bg-white border-slate-200/95 hover:border-[#E11D48]/50 shadow-[0_18px_44px_-26px_rgba(15,23,42,0.14)] hover:shadow-[0_26px_54px_-22px_rgba(225,29,72,0.18)]'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    isYellow
                      ? 'bg-[#1f1c00] border-yellow-600/70 text-[#FDE047]'
                      : isDark
                        ? 'bg-rose-950/60 border-rose-500/35 text-rose-300'
                        : 'bg-[#FFF1F2] border-[#E11D48]/25 text-[#E11D48]'
                  }`}>
                    <Headphones className="w-5 h-5" aria-hidden="true" />
                  </div>

                  {/* Subtle animated audio waveform micro-preview */}
                  <div
                    aria-hidden="true"
                    className={`w-28 h-10 rounded-md border px-3 flex items-end justify-between gap-1.5 py-2 ${previewSubSurface}`}
                  >
                    <span
                      className={`et-eq-bar-1 w-2 h-full rounded-[2px] ${
                        isYellow
                          ? 'bg-[#FDE047]'
                          : isDark
                            ? 'bg-rose-400'
                            : 'bg-[#E11D48]'
                      }`}
                    />
                    <span
                      className={`et-eq-bar-2 w-2 h-full rounded-[2px] ${
                        isYellow
                          ? 'bg-[#FDE047]/80'
                          : isDark
                            ? 'bg-rose-300'
                            : 'bg-[#BE123C]'
                      }`}
                    />
                    <span
                      className={`et-eq-bar-3 w-2 h-full rounded-[2px] ${
                        isYellow
                          ? 'bg-[#FDE047]'
                          : isDark
                            ? 'bg-rose-400'
                            : 'bg-[#E11D48]'
                      }`}
                    />
                    <span
                      className={`et-eq-bar-4 w-2 h-full rounded-[2px] ${
                        isYellow
                          ? 'bg-[#FDE047]/80'
                          : isDark
                            ? 'bg-rose-300'
                            : 'bg-[#BE123C]'
                      }`}
                    />
                    <span className={`ml-auto text-[10px] font-timer self-center ${mutedText}`}>
                      4P
                    </span>
                  </div>
                </div>

                <div>
                  <div className={`text-xs font-medium ${mutedText}`}>
                    Module 02 · {listeningStatLabel} Mock Packs · 4 Parts
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight mt-1.5">
                    Listening
                  </h3>
                  <p className={`mt-2.5 text-[15px] leading-[1.65] ${mutedText}`}>
                    Authentic IDP audio-lock player across all 4 parts with
                    strict timing mode, interactive map labeling, and transcript
                    evidence feedback.
                  </p>
                </div>
              </div>

              <div className={`pt-4 border-t ${dividerColor} flex items-center justify-between text-sm font-semibold text-[#E11D48]`}>
                <span>Open Listening Section</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>

            {/* Module 3: Writing */}
            <button
              type="button"
              data-testid="module-card-writing"
              onClick={() => onOpenModule('writing')}
              className={`group text-left rounded-xl border p-7 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isYellow
                  ? 'bg-[#0c0b00] border-yellow-700/80 hover:border-[#FDE047]'
                  : isDark
                    ? 'bg-[#0f161d] border-slate-800 hover:border-orange-500/60 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.85)]'
                    : 'bg-white border-slate-200/95 hover:border-[#EA580C]/50 shadow-[0_18px_44px_-26px_rgba(15,23,42,0.14)] hover:shadow-[0_26px_54px_-22px_rgba(234,88,12,0.18)]'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    isYellow
                      ? 'bg-[#1f1c00] border-yellow-600/70 text-[#FDE047]'
                      : isDark
                        ? 'bg-orange-950/60 border-orange-500/35 text-orange-300'
                        : 'bg-[#FFF7ED] border-[#EA580C]/25 text-[#EA580C]'
                  }`}>
                    <PenTool className="w-5 h-5" aria-hidden="true" />
                  </div>

                  {/* Subtle animated live word count bar */}
                  <div
                    aria-hidden="true"
                    className={`w-28 rounded-md border px-2.5 py-2 space-y-1.5 ${previewSubSurface}`}
                  >
                    <div className="flex items-center justify-between text-[9px] font-timer">
                      <span className={mutedText}>Words</span>
                      <span className="text-[#EA580C] font-semibold">268</span>
                    </div>
                    <div
                      className={`h-1.5 w-full rounded-full overflow-hidden ${
                        isYellow
                          ? 'bg-yellow-900/50'
                          : isDark
                            ? 'bg-slate-800'
                            : 'bg-slate-200'
                      }`}
                    >
                      <div
                        className={`et-word-meter h-full rounded-full ${
                          isYellow
                            ? 'bg-[#FDE047]'
                            : isDark
                              ? 'bg-orange-400'
                              : 'bg-[#EA580C]'
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className={`text-xs font-medium ${mutedText}`}>
                    Module 03 · {writingStatLabel} Academic Tests
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight mt-1.5">
                    Writing
                  </h3>
                  <p className={`mt-2.5 text-[15px] leading-[1.65] ${mutedText}`}>
                    Split-screen Task 1 &amp; Task 2 editor with live word
                    count, instant ET IELTS Smart Grader band feedback, and{' '}
                    {writingStatLabel} complete tests with Band 9 model answers.
                  </p>
                </div>
              </div>

              <div className={`pt-4 border-t ${dividerColor} flex items-center justify-between text-sm font-semibold text-[#EA580C]`}>
                <span>Open Writing Section</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>

            {/* Module 4: Speaking */}
            <button
              type="button"
              data-testid="module-card-speaking"
              onClick={() => onOpenModule('speaking')}
              className={`group text-left rounded-xl border p-7 sm:p-8 transition-all duration-300 ease-out hover:-translate-y-1 cursor-pointer flex flex-col justify-between gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                isYellow
                  ? 'bg-[#0c0b00] border-yellow-700/80 hover:border-[#FDE047]'
                  : isDark
                    ? 'bg-[#0f161d] border-slate-800 hover:border-teal-500/60 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.85)]'
                    : 'bg-white border-slate-200/95 hover:border-[#0D9488]/50 shadow-[0_18px_44px_-26px_rgba(15,23,42,0.14)] hover:shadow-[0_26px_54px_-22px_rgba(13,148,136,0.18)]'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border ${
                    isYellow
                      ? 'bg-[#1f1c00] border-yellow-600/70 text-[#FDE047]'
                      : isDark
                        ? 'bg-teal-950/60 border-teal-500/35 text-teal-300'
                        : 'bg-[#F0FDFA] border-[#0D9488]/25 text-[#0D9488]'
                  }`}>
                    <Mic className="w-5 h-5" aria-hidden="true" />
                  </div>

                  {/* Subtle animated cue card prep/speak timer micro-preview */}
                  <div
                    aria-hidden="true"
                    className={`w-28 rounded-md border px-2.5 py-2 flex items-center justify-between ${previewSubSurface}`}
                  >
                    <div className="relative w-5 h-5 flex items-center justify-center">
                      <span
                        className={`et-timer-ring absolute inset-0 rounded-full border ${
                          isYellow
                            ? 'border-[#FDE047]'
                            : isDark
                              ? 'border-teal-400'
                              : 'border-[#0D9488]'
                        }`}
                      />
                      <Clock className="w-3 h-3 text-[#0D9488]" />
                    </div>
                    <span className="text-[10px] font-timer font-semibold">
                      1m · 2m
                    </span>
                  </div>
                </div>

                <div>
                  <div className={`text-xs font-medium ${mutedText}`}>
                    Module 04 · Parts 1, 2 &amp; 3 Simulation
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight mt-1.5">
                    Speaking
                  </h3>
                  <p className={`mt-2.5 text-[15px] leading-[1.65] ${mutedText}`}>
                    Cue card practice with 1-min prep &amp; 2-min speaking
                    timer, browser voice recording, and Band 9 fluent sample
                    answers.
                  </p>
                </div>
              </div>

              <div className={`pt-4 border-t ${dividerColor} flex items-center justify-between text-sm font-semibold text-[#0D9488]`}>
                <span>Open Speaking Section</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </button>
          </div>
        </section>

        {/* Cumulative Skill Diagnostic & Weakness Heatmap */}
        {onPracticeWeakness && (
          <div className="mt-14 sm:mt-16" data-testid="dashboard-diagnostic-section">
            <WeaknessHeatmapCard
              tests={tests}
              diagnosticVersion={diagnosticVersion}
              contrast={contrast}
              variant="dashboard"
              onPracticeWeakness={onPracticeWeakness}
              onStartModule={onOpenModule}
              onDiagnosticReset={onDiagnosticReset}
            />
          </div>
        )}

        {/* Replace with ad code later */}
        <div
          data-ad-slot="banner-1"
          className="my-20"
          aria-label="Promotional Feature Banner 1"
        >
          <div
            onClick={handleScrollToModules}
            className="w-full max-w-5xl mx-auto aspect-video rounded-2xl overflow-hidden shadow-xl border border-teal-500/20 bg-black cursor-pointer group transition-transform duration-500 hover:scale-[1.01]"
            aria-label="Master IELTS 4-Module Animated Showcase — Click to explore modules"
          >
            <video
              src="/video_1.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover block"
            />
          </div>
        </div>
        {/* Replace with ad code later */}

        {/* Replace with ad code later */}
        <div
          data-ad-slot="banner-2"
          className="my-20"
          aria-label="Promotional Feature Banner 2"
        >
          <div
            className={`relative overflow-hidden rounded-xl border p-8 sm:p-10 ${bannerLightSurface}`}
          >
            {!isYellow && (
              <div
                aria-hidden="true"
                className="et-banner-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-teal-500/8 to-transparent"
              />
            )}

            <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Animated Band Progression Visual (Left) */}
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div
                  aria-hidden="true"
                  className={`rounded-lg border p-5 space-y-4 ${previewShell}`}
                >
                  <div className="flex items-baseline justify-between">
                    <span className={`text-xs font-medium ${mutedText}`}>
                      Targeted Band Readiness
                    </span>
                    <span className={`font-display text-xl font-bold tabular-nums ${subtleEyebrow}`}>
                      Band 7.5 – 9.0
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-3 pt-1">
                    {[
                      { skill: 'Read', value: '8.5', width: '92%' },
                      { skill: 'List', value: '8.0', width: '86%' },
                      { skill: 'Write', value: '7.5', width: '80%' },
                      { skill: 'Speak', value: '8.5', width: '90%' },
                    ].map((col) => (
                      <div
                        key={col.skill}
                        className={`rounded-md border p-2.5 text-center space-y-2 ${previewSubSurface}`}
                      >
                        <div className={`text-[10px] font-medium ${mutedText}`}>
                          {col.skill}
                        </div>
                        <div className="font-display text-base font-bold tabular-nums">
                          {col.value}
                        </div>
                        <div
                          className={`h-1 w-full rounded-full overflow-hidden ${
                            isYellow
                              ? 'bg-yellow-900/50'
                              : isDark
                                ? 'bg-slate-800'
                                : 'bg-slate-200'
                          }`}
                        >
                          <div
                            className={`et-word-meter h-full rounded-full ${
                              isYellow
                                ? 'bg-[#FDE047]'
                                : isDark
                                  ? 'bg-teal-400'
                                  : 'bg-[#0f766e]'
                            }`}
                            style={{ width: col.width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Kinetic Feature Story (Right) */}
              <div className="lg:col-span-7 order-1 lg:order-2 space-y-4">
                <p className={`text-xs font-medium tracking-[0.03em] ${subtleEyebrow}`}>
                  Built for Serious Score Gains
                </p>

                <div className="relative h-16 sm:h-11 overflow-hidden">
                  <div className="et-kinetic-1 absolute inset-0 flex items-center font-display text-xl sm:text-[26px] font-bold tracking-tight">
                    16 Serial Academic Writing Mock Tests
                  </div>
                  <div className="et-kinetic-2 absolute inset-0 flex items-center font-display text-xl sm:text-[26px] font-bold tracking-tight">
                    Side-by-Side Band 9 Model Comparisons
                  </div>
                  <div className="et-kinetic-3 absolute inset-0 flex items-center font-display text-xl sm:text-[26px] font-bold tracking-tight">
                    Instant Browser Band Scoring — Zero API Keys
                  </div>
                </div>

                <p className={`text-sm sm:text-[15px] leading-[1.65] max-w-[54ch] ${mutedText}`}>
                  Practice Task 1 charts, tables, and process diagrams alongside
                  Task 2 essays, then review weighted band scores, inline grammar
                  suggestions, and matched model answers.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModule('writing')}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${primaryBtn}`}
                  >
                    <span>Explore Writing Mock Tests</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Replace with ad code later */}
      </div>

      {/* Step 3: How It Works, Why ET IELTS Stands Out, Testimonials, FAQ & Footer */}
      <LandingBottomSections
        readingStatLabel={readingStatLabel}
        writingStatLabel={writingStatLabel}
        contrast={contrast}
        logoUrl={logoUrl}
        language={language}
        whatsAppNumber={whatsAppNumber}
        onStartMockTest={onStartMockTest}
        onOpenModule={onOpenModule}
        onScrollToTop={handleScrollToTop}
        onScrollToModules={handleScrollToModules}
        onOpenRestrictedAccess={onOpenRestrictedAccess}
      />
    </div>
  );
}
