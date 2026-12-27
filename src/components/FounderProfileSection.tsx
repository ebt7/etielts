import { Compass, Target } from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';

interface FounderProfileSectionProps {
  contrast: ContrastTheme;
}

/**
 * Editable Founder / About Me profile content.
 * Replace the bracketed placeholders below with verified details anytime.
 */
const FOUNDER_PROFILE = {
  portraitUrl: '/assets/aistudio/Premium_ET_IELTS_Portrait_efe39003.png',
  portraitAlt: 'Estiak Bin Tanvir - Founder and Website Developer of ET IELTS',
  eyebrow: 'About ET IELTS',
  name: 'Estiak Bin Tanvir',
  title: 'Founder & Website Developer of ET IELTS',
  introduction:
    'I am the founder and website developer of ET IELTS, an educational platform designed to make IELTS preparation smarter, more accessible and effective. My goal is to bring together practical learning resources, intelligent tools and realistic exam practice to help learners improve their English proficiency and achieve their desired IELTS band scores.',
  visionLabel: 'Vision',
  visionText:
    'Building a calm, accessible computer-delivered preparation space where learners can practice faithfully and understand their own progress.',
  missionLabel: 'Mission',
  missionText:
    'Making structured Reading, Listening, Writing, and Speaking simulation tools freely available without unnecessary complexity or distraction.',
} as const;

export function FounderProfileSection({ contrast }: FounderProfileSectionProps) {
  const isYellow = contrast === 'yellow-on-black';
  const isDark = contrast === 'white-on-black';

  const sectionBg = isYellow
    ? 'bg-black border-t border-yellow-700/70 text-[#FEF08A]'
    : isDark
      ? 'bg-gradient-to-b from-[#090d11] via-[#0c1419] to-[#0b1216] border-t border-slate-800 text-slate-100'
      : 'bg-gradient-to-b from-[#FAFCFC] via-[#F2FAF6] to-[#E7FAF5] border-t border-[#CDE8DC] text-slate-900';

  const cardSurface = isYellow
    ? 'bg-[#0e0d00] border-yellow-600/80 shadow-none'
    : isDark
      ? 'bg-[#0f171e] border-slate-700/80 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.85)]'
      : 'bg-white border-[#CDE8DC] shadow-[0_24px_60px_-30px_rgba(8,127,106,0.16)]';

  const portraitMat = isYellow
    ? 'bg-[#171500] border-yellow-600/70'
    : isDark
      ? 'bg-[#121e25] border-slate-700/80'
      : 'bg-[#F0FDFA] border-[#CDE8DC]';

  const portraitFrame = isYellow
    ? 'border-yellow-500/70 bg-black'
    : isDark
      ? 'border-teal-800/70 bg-[#0b1216]'
      : 'border-[#CDE8DC] bg-[#E4F5EE] shadow-[0_14px_34px_-18px_rgba(15,118,110,0.22)]';

  const eyebrowText = isYellow
    ? 'text-[#FDE047]'
    : isDark
      ? 'text-teal-300'
      : 'text-[#0F766E]';

  const titleText = isYellow
    ? 'text-[#FDE047]/90'
    : isDark
      ? 'text-teal-300'
      : 'text-[#087F6A]';

  const bodyText = isYellow
    ? 'text-[#FEF08A]/85'
    : isDark
      ? 'text-slate-300'
      : 'text-slate-600';

  const dividerColor = isYellow
    ? 'border-yellow-700/70'
    : isDark
      ? 'border-slate-800'
      : 'border-[#CDE8DC]';

  const statementCard = isYellow
    ? 'bg-[#141200] border-yellow-700/70'
    : isDark
      ? 'bg-[#0b141a] border-slate-800'
      : 'bg-[#F2FAF6] border-[#CDE8DC]';

  const iconWrap = isYellow
    ? 'bg-[#1f1c00] border-yellow-600/70 text-[#FDE047]'
    : isDark
      ? 'bg-teal-950/60 border-teal-700/60 text-teal-300'
      : 'bg-[#E4F5EE] border-[#CDE8DC] text-[#0F766E]';

  return (
    <section
      aria-labelledby="founder-profile-heading"
      data-testid="founder-profile-section"
      className={sectionBg}
    >
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10 lg:px-12 py-16 sm:py-20">
        <div
          className={`rounded-3xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch ${cardSurface}`}
        >
          {/* Portrait Column */}
          <div
            className={`lg:col-span-5 p-6 sm:p-8 lg:p-9 flex items-center justify-center border-b lg:border-b-0 lg:border-r ${portraitMat}`}
          >
            <div
              className={`relative w-full max-w-[380px] aspect-square rounded-2xl overflow-hidden border ${portraitFrame}`}
            >
              <img
                src={FOUNDER_PROFILE.portraitUrl}
                alt={FOUNDER_PROFILE.portraitAlt}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover object-top block"
              />
            </div>
          </div>

          {/* Profile Content Column */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`h-[2px] w-7 rounded-full ${
                    isYellow
                      ? 'bg-[#FDE047]'
                      : isDark
                        ? 'bg-teal-400'
                        : 'bg-[#0D9488]'
                  }`}
                />
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.12em] ${eyebrowText}`}
                >
                  {FOUNDER_PROFILE.eyebrow}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2
                  id="founder-profile-heading"
                  className="font-display text-2xl sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.15]"
                >
                  {FOUNDER_PROFILE.name}
                </h2>
                <p className={`text-sm sm:text-[15px] font-semibold ${titleText}`}>
                  {FOUNDER_PROFILE.title}
                </p>
              </div>
            </div>

            <p className={`text-[15px] sm:text-base leading-[1.72] max-w-[56ch] ${bodyText}`}>
              {FOUNDER_PROFILE.introduction}
            </p>

            <div className={`border-t pt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 ${dividerColor}`}>
              <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${statementCard}`}>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border shrink-0 ${iconWrap}`}
                    aria-hidden="true"
                  >
                    <Compass className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-sm font-bold tracking-tight">
                    {FOUNDER_PROFILE.visionLabel}
                  </h3>
                </div>
                <p className={`text-xs sm:text-[13.5px] leading-[1.62] ${bodyText}`}>
                  {FOUNDER_PROFILE.visionText}
                </p>
              </div>

              <div className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${statementCard}`}>
                <div className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-lg border shrink-0 ${iconWrap}`}
                    aria-hidden="true"
                  >
                    <Target className="w-4 h-4" />
                  </span>
                  <h3 className="font-display text-sm font-bold tracking-tight">
                    {FOUNDER_PROFILE.missionLabel}
                  </h3>
                </div>
                <p className={`text-xs sm:text-[13.5px] leading-[1.62] ${bodyText}`}>
                  {FOUNDER_PROFILE.missionText}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
