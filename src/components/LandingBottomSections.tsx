import { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Contrast,
  Highlighter,
  Lock,
  MessageSquareText,
  MonitorCheck,
  TrendingUp,
} from 'lucide-react';
import type { ContrastTheme, IELTSModule } from '../types/ielts';
import { t, type SupportedLanguage } from '../utils/i18n';
import { DEFAULT_BRAND_ASSETS } from '../utils/storage';
import {
  buildExpertQuestionMessage,
  buildLandingReviewMessage,
  buildWhatsAppUrl,
  EXPERT_WHATSAPP_NUMBER,
  type ExpertTeacherModule,
} from '../utils/whatsapp';
import { FounderProfileSection } from './FounderProfileSection';
import { WhatsAppIcon } from './WhatsAppIcon';

interface LandingBottomSectionsProps {
  readingStatLabel: string;
  writingStatLabel: string;
  contrast: ContrastTheme;
  logoUrl?: string;
  language?: SupportedLanguage;
  whatsAppNumber?: string;
  onStartMockTest: () => void;
  onOpenModule: (module: IELTSModule) => void;
  onScrollToTop: () => void;
  onScrollToModules: () => void;
  onOpenRestrictedAccess?: () => void;
}

const FAQ_ITEMS = [
  {
    id: 'free',
    question: 'Is it really free?',
    answer:
      'Yes. Every Reading mock test, Listening simulation, Academic Writing test, and Speaking practice set—including highlights, sticky notes, countdown timers, and offline Band Score evaluation—is completely free with no subscriptions or locked passages.',
  },
  {
    id: 'parity',
    question: 'Does it match the real IDP exam interface?',
    answer:
      'Yes. Reading and Writing use the authentic resizable split-screen workspace, numbered bottom question palette with review flags, Drag & Drop Matching Headings, disabled browser spellcheck during Writing, and locked Listening audio playback just like IDP and British Council computer-delivered centers.',
  },
  {
    id: 'grading',
    question: 'How does the Band Score grading work?',
    answer:
      'Reading and Listening mark your responses automatically out of 40 and convert your raw score to Academic IELTS bands with paragraph and transcript evidence. Writing calculates your weighted Overall Band Score (Task 2 counts twice as much as Task 1) across Task Achievement/Response, Coherence & Cohesion, Lexical Resource, and Grammatical Range & Accuracy.',
  },
  {
    id: 'offline',
    question: 'Do I need any API key or subscription for Writing & Speaking feedback?',
    answer:
      'No API key is required. ET IELTS Smart Grader runs 100% locally in your browser with zero external API keys or waiting time—delivering criterion-by-criterion Band Scores, vocabulary and grammar improvement tables, sentence upgrades, and Band 9 model answers offline.',
  },
  {
    id: 'persistence',
    question: 'Are my highlights, notes, and Band Scores saved automatically?',
    answer:
      'Yes. Your in-progress Reading and Listening answers, study highlights, draggable sticky notes, auto-saved Writing essays, and completed Band Scores are preserved in your browser so you can resume or review results anytime.',
  },
];

export function LandingBottomSections({
  readingStatLabel,
  writingStatLabel,
  contrast,
  logoUrl = DEFAULT_BRAND_ASSETS.logoUrl,
  language = 'en',
  whatsAppNumber = EXPERT_WHATSAPP_NUMBER,
  onStartMockTest,
  onOpenModule,
  onScrollToTop,
  onScrollToModules,
  onOpenRestrictedAccess,
}: LandingBottomSectionsProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedExpertModule, setSelectedExpertModule] =
    useState<ExpertTeacherModule>('Writing');
  const [expertMessage, setExpertMessage] = useState('');

  const expertModules: Array<{
    value: ExpertTeacherModule;
    labelKey:
      | 'expertModuleReading'
      | 'expertModuleListening'
      | 'expertModuleWriting'
      | 'expertModuleSpeaking'
      | 'expertModuleGeneral';
  }> = [
    { value: 'Reading', labelKey: 'expertModuleReading' },
    { value: 'Listening', labelKey: 'expertModuleListening' },
    { value: 'Writing', labelKey: 'expertModuleWriting' },
    { value: 'Speaking', labelKey: 'expertModuleSpeaking' },
    { value: 'General Question', labelKey: 'expertModuleGeneral' },
  ];

  const expertQuestionUrl = buildWhatsAppUrl(
    buildExpertQuestionMessage(selectedExpertModule, expertMessage),
    whatsAppNumber
  );
  const expertReviewUrl = buildWhatsAppUrl(
    buildLandingReviewMessage(selectedExpertModule, expertMessage),
    whatsAppNumber
  );
  const developerWhatsAppUrl = buildWhatsAppUrl(
    'Hi! I would like to connect with the ET IELTS Website Developer.',
    whatsAppNumber
  );

  const isDark = contrast === 'white-on-black';
  const isYellow = contrast === 'yellow-on-black';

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

  const cardSurface = isYellow
    ? 'bg-[#0c0b00] border-yellow-700/80'
    : isDark
      ? 'bg-[#0f161d] border-slate-800 shadow-[0_18px_42px_-24px_rgba(0,0,0,0.8)]'
      : 'bg-white border-slate-200/95 shadow-[0_16px_40px_-26px_rgba(15,23,42,0.12)]';

  const iconWrap = isYellow
    ? 'bg-[#1f1c00] border border-yellow-600/70 text-[#FDE047]'
    : isDark
      ? 'bg-teal-950/60 border border-teal-500/30 text-teal-300'
      : 'bg-[#f0fdfa] border border-[#0f766e]/20 text-[#0f766e]';

  const bandBadge = isYellow
    ? 'bg-[#1f1c00] border-yellow-500/80 text-[#FDE047]'
    : isDark
      ? 'bg-teal-950/50 border-teal-500/40 text-teal-200'
      : 'bg-[#f0fdfa] border-[#0f766e]/30 text-[#0f766e]';

  const footerSurface = isYellow
    ? 'bg-[#080700]'
    : isDark
      ? 'bg-[#0b1015]'
      : 'bg-slate-50/70';

  const faqDivide = isYellow
    ? 'divide-yellow-800/70'
    : isDark
      ? 'divide-slate-800'
      : 'divide-slate-200';

  const faqHover = isYellow
    ? 'hover:bg-[#151300]'
    : isDark
      ? 'hover:bg-[#141d26]'
      : 'hover:bg-slate-50/80';

  const steps = [
    {
      num: '01.',
      title: 'Choose a Module',
      description: `Select Academic Reading (${readingStatLabel} tests), Listening, Academic Writing (${writingStatLabel} tests), or guided Speaking practice from the four-skill suite.`,
    },
    {
      num: '02.',
      title: 'Simulate Real Exam Conditions',
      description:
        'Work inside the authentic computer-delivered split-screen workspace with countdown timers, Drag & Drop headings, highlights, sticky notes, and IDP audio lock.',
    },
    {
      num: '03.',
      title: 'Get Instant Band Score & Feedback',
      description:
        'Review exact passage or transcript evidence, weighted Band Scores, inline Writing grammar & vocabulary fixes, and side-by-side Band 9 model answers.',
    },
  ];

  const features = [
    {
      icon: MonitorCheck,
      title: 'CD-IELTS Parity',
      description:
        'Resizable split-screen passage and essay panes, bottom numbered question palette, review flags, and strict IDP audio-lock progression.',
    },
    {
      icon: Highlighter,
      title: 'Universal Highlight & Sticky Notes',
      description:
        'Select or right-click across reading passages, question statements, and listening prompts to highlight key phrases and attach movable study notes.',
    },
    {
      icon: Contrast,
      title: 'Dark & High-Contrast Modes',
      description:
        'Switch anytime between Black on White, White on Black, and Yellow on Black accessibility themes alongside Standard, Large, and XL text scaling.',
    },
    {
      icon: TrendingUp,
      title: 'Progress Tracking',
      description:
        'Automatic essay auto-save, completion indicators across every Reading, Listening, and Writing mock pack, and persisted Band Score history.',
    },
  ];

  const testimonials = [
    {
      name: 'Nadia Rahman',
      role: 'Postgraduate Applicant, Dhaka',
      band: 'Band 8.0',
      quote:
        'Practising Drag & Drop Matching Headings and sticky notes here made the real IDP test room feel completely familiar. My Reading jumped from 6.5 to 8.5 in three weeks.',
    },
    {
      name: 'Daniel Okafor',
      role: 'Structural Engineer, Lagos',
      band: 'Band 7.5',
      quote:
        'The strict audio-lock Listening player trained me to catch distractors without pausing. Checking exact transcript lines right beside missed answers fixed my Part 3 errors.',
    },
    {
      name: 'Min-Ji Park',
      role: 'Registered Nurse Applicant, Seoul',
      band: 'Band 8.5',
      quote:
        'Having 16 Academic Writing mock tests with side-by-side Band 9 model answers and weighted scoring saved me hours—zero distractions, just focused exam preparation.',
    },
  ];

  return (
    <>
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
        {/* 1. How It Works (3 Spacious Steps) */}
        <section
          data-reveal="true"
          data-testid="how-it-works-section"
          aria-labelledby="how-it-works-heading"
          className={`et-reveal py-20 sm:py-24 border-t ${dividerColor}`}
        >
          <div className="max-w-2xl mb-12">
            <p className={`text-sm font-medium mb-3 ${subtleEyebrow}`}>
              Simple Exam Workflow
            </p>
            <h2
              id="how-it-works-heading"
              className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-balance"
            >
              How It Works
            </h2>
            <p className={`mt-4 text-base leading-[1.65] ${mutedText}`}>
              Go from selecting a mock pack to reviewing your full Band Score
              breakdown in three calm, structured steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className={`rounded-xl border p-7 sm:p-8 flex flex-col justify-between gap-5 ${cardSurface}`}
              >
                <div className="space-y-4">
                  <div
                    className={`font-timer text-sm font-bold tracking-wide ${subtleEyebrow}`}
                  >
                    {step.num}
                  </div>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {step.title}
                  </h3>
                  <p className={`text-[15px] leading-[1.68] ${mutedText}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Why ET IELTS Stands Out */}
        <section
          data-reveal="true"
          data-testid="why-stands-out-section"
          aria-labelledby="why-stands-out-heading"
          className={`et-reveal py-20 sm:py-24 border-t ${dividerColor}`}
        >
          <div className="max-w-2xl mb-12">
            <p className={`text-sm font-medium mb-3 ${subtleEyebrow}`}>
              Engineered for Exam Accuracy
            </p>
            <h2
              id="why-stands-out-heading"
              className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-balance"
            >
              Why ET IELTS Stands Out
            </h2>
            <p className={`mt-4 text-base leading-[1.65] ${mutedText}`}>
              Built specifically around computer-delivered test
              ergonomics so nothing surprises you on exam day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className={`rounded-xl border p-7 sm:p-8 flex items-start gap-5 ${cardSurface}`}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${iconWrap}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-xl font-bold tracking-tight">
                      {feat.title}
                    </h3>
                    <p className={`text-[15px] leading-[1.68] ${mutedText}`}>
                      {feat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. Student Testimonials */}
        <section
          data-reveal="true"
          data-testid="testimonials-section"
          aria-labelledby="testimonials-heading"
          className={`et-reveal py-20 sm:py-24 border-t ${dividerColor}`}
        >
          <div className="max-w-2xl mb-12">
            <p className={`text-sm font-medium mb-3 ${subtleEyebrow}`}>
              Candidate Outcomes
            </p>
            <h2
              id="testimonials-heading"
              className="font-display text-3xl sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-balance"
            >
              Trusted by High-Scoring Candidates
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((item) => (
              <blockquote
                key={item.name}
                className={`rounded-xl border p-7 sm:p-8 flex flex-col justify-between gap-6 ${cardSurface}`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold font-timer whitespace-nowrap ${bandBadge}`}
                    >
                      {item.band}
                    </span>
                  </div>
                  <p className={`text-[15px] leading-[1.7] ${mutedText}`}>
                    {item.quote}
                  </p>
                </div>

                <footer className={`pt-4 border-t ${dividerColor}`}>
                  <div className="font-display text-sm font-bold">
                    {item.name}
                  </div>
                  <div className={`text-xs mt-0.5 ${mutedText}`}>
                    {item.role}
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </section>

        {/* 3.5. Connect with an Expert Teacher (WhatsApp Direct Integration) */}
        <section
          id="expert-teacher-anchor"
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          data-reveal="true"
          data-testid="expert-teacher-section"
          aria-labelledby="expert-teacher-heading"
          className={`et-reveal py-20 sm:py-24 border-t ${dividerColor} scroll-mt-6`}
        >
          <div
            className={`rounded-2xl border p-7 sm:p-10 lg:p-12 ${
              isYellow
                ? 'bg-[#0c0b00] border-yellow-600/80'
                : isDark
                  ? 'bg-gradient-to-br from-[#0e191e] via-[#0f161d] to-[#0c1a1c] border-teal-500/25 shadow-[0_22px_54px_-26px_rgba(0,0,0,0.85)]'
                  : 'bg-gradient-to-br from-[#f0fdfa] via-white to-slate-50/70 border-[#0f766e]/20 shadow-[0_24px_60px_-30px_rgba(15,118,110,0.18)]'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Copy Column */}
              <div className="lg:col-span-5 space-y-4">
                <p className={`text-sm font-medium tracking-[0.02em] ${subtleEyebrow}`}>
                  {t('expertEyebrow', language)}
                </p>
                <h2
                  id="expert-teacher-heading"
                  className="font-display text-3xl sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.15] text-balance"
                >
                  {t('expertTitle', language)}
                </h2>
                <p className={`text-[15px] sm:text-base leading-[1.68] ${mutedText}`}>
                  {t('expertSubtitle', language)}
                </p>

                <div
                  className={`pt-4 mt-2 border-t ${dividerColor} flex items-start gap-3 text-xs sm:text-[13px] leading-relaxed ${mutedText}`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${iconWrap}`}
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                  </div>
                  <span>{t('expertResponseNote', language)}</span>
                </div>
              </div>

              {/* Right Interactive Question & Review Card */}
              <div
                className={`lg:col-span-7 rounded-xl border p-6 sm:p-8 space-y-5 ${
                  isYellow
                    ? 'bg-[#141200] border-yellow-700/80'
                    : isDark
                      ? 'bg-[#0b1117] border-slate-800'
                      : 'bg-white border-slate-200/95 shadow-[0_14px_34px_-22px_rgba(15,23,42,0.12)]'
                }`}
              >
                {/* Module Selector Pills */}
                <div className="space-y-2.5">
                  <div
                    className={`text-xs font-semibold uppercase tracking-wider ${mutedText}`}
                  >
                    {t('expertModuleLabel', language)}
                  </div>
                  <div
                    className="flex flex-wrap gap-2"
                    role="group"
                    aria-label={t('expertModuleLabel', language)}
                  >
                    {expertModules.map((mod) => {
                      const isActive = selectedExpertModule === mod.value;
                      return (
                        <button
                          key={mod.value}
                          type="button"
                          data-testid={`expert-module-btn-${mod.value
                            .toLowerCase()
                            .replace(/\s+/g, '-')}`}
                          aria-pressed={isActive}
                          onClick={() => setSelectedExpertModule(mod.value)}
                          className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            isActive
                              ? isYellow
                                ? 'bg-[#FDE047] text-black border-[#FDE047]'
                                : isDark
                                  ? 'bg-[#0d9488] text-white border-[#0d9488]'
                                  : 'bg-[#0f766e] text-white border-[#0f766e]'
                              : isYellow
                                ? 'bg-black text-[#FEF08A] border-yellow-700/80 hover:border-[#FDE047]'
                                : isDark
                                  ? 'bg-[#101821] text-slate-200 border-slate-700 hover:border-teal-500/60'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-[#0f766e]/40 hover:bg-[#f0fdfa]'
                          }`}
                        >
                          {t(mod.labelKey, language)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Question / Excerpt Textarea */}
                <div className="space-y-2">
                  <label
                    htmlFor="expert-teacher-textarea"
                    className={`block text-xs font-semibold uppercase tracking-wider ${mutedText}`}
                  >
                    {t('expertInputLabel', language)}
                  </label>
                  <textarea
                    id="expert-teacher-textarea"
                    data-testid="expert-teacher-textarea"
                    rows={4}
                    value={expertMessage}
                    onChange={(e) => setExpertMessage(e.target.value)}
                    placeholder={t('expertInputPlaceholder', language)}
                    className={`w-full rounded-lg border px-4 py-3 text-sm leading-relaxed resize-y transition-colors focus:outline-none focus:ring-2 ${
                      isYellow
                        ? 'bg-black border-yellow-600/80 text-[#FEF08A] placeholder:text-yellow-200/50 focus:ring-[#FDE047]/50'
                        : isDark
                          ? 'bg-[#0f161d] border-slate-700 text-slate-100 placeholder:text-slate-400 focus:border-teal-400 focus:ring-teal-500/25'
                          : 'bg-slate-50/70 border-slate-300/90 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0f766e] focus:ring-[#0f766e]/20'
                    }`}
                  />
                </div>

                {/* Action Buttons (Safe anchor tags — no window.open) */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={expertQuestionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="expert-send-whatsapp-btn"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isYellow
                        ? 'bg-[#FDE047] text-black hover:bg-yellow-300 focus-visible:outline-[#FDE047]'
                        : isDark
                          ? 'bg-[#0d9488] text-white hover:bg-[#14b8a6] focus-visible:outline-teal-300'
                          : 'bg-[#0f766e] text-white hover:bg-[#0d9488] focus-visible:outline-[#0f766e]'
                    }`}
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>{t('expertSendBtn', language)}</span>
                  </a>

                  <a
                    href={expertReviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="expert-request-review-btn"
                    className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold border transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isYellow
                        ? 'border-yellow-500/80 text-[#FEF08A] hover:bg-[#1f1c00] focus-visible:outline-[#FDE047]'
                        : isDark
                          ? 'border-slate-600 text-slate-100 hover:bg-slate-800/80 focus-visible:outline-teal-300'
                          : 'border-[#0f766e]/40 text-[#0f766e] bg-white hover:bg-[#f0fdfa] focus-visible:outline-[#0f766e]'
                    }`}
                  >
                    <MessageSquareText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{t('expertRequestReviewBtn', language)}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Compact FAQ Accordion */}
        <section
          data-reveal="true"
          data-testid="faq-section"
          aria-labelledby="faq-heading"
          className={`et-reveal py-20 sm:py-24 border-t ${dividerColor}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <p className={`text-sm font-medium ${subtleEyebrow}`}>
                Common Questions
              </p>
              <h2
                id="faq-heading"
                className="font-display text-3xl sm:text-[32px] font-bold tracking-[-0.025em] leading-[1.18] text-balance"
              >
                Frequently Asked Questions
              </h2>
              <p className={`text-[15px] leading-[1.65] ${mutedText}`}>
                Quick answers on pricing, exam-interface accuracy, and how
                Band Scores are computed.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div
                className={`rounded-xl border overflow-hidden divide-y ${cardSurface} ${faqDivide}`}
              >
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-btn-${item.id}`;
                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          data-testid={`faq-toggle-${item.id}`}
                          onClick={() =>
                            setOpenFaqIndex((prev) => (prev === idx ? null : idx))
                          }
                          className={`w-full px-6 py-5 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer ${faqHover}`}
                        >
                          <span className="font-display text-base font-semibold tracking-tight">
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            } ${mutedText}`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      {isOpen && (
                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          className={`px-6 pb-5 text-[15px] leading-[1.68] ${mutedText}`}
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Founder / About Me Profile Section */}
      <FounderProfileSection contrast={contrast} />

      {/* Meet the ET IELTS Website Developer — Single WhatsApp Link */}
      <div
        className={`py-5 px-6 text-center border-t ${
          isYellow
            ? 'bg-black border-yellow-700/60'
            : isDark
              ? 'bg-[#0b1216] border-slate-800'
              : 'bg-[#F2FAF6] border-[#CDE8DC]'
        }`}
      >
        <a
          href={developerWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="meet-developer-whatsapp-link"
          className={`inline-flex items-center justify-center gap-2 text-xs sm:text-[13.5px] font-medium tracking-[0.005em] underline-offset-4 hover:underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 rounded ${
            isYellow
              ? 'text-[#FDE047] hover:text-white focus-visible:outline-[#FDE047]'
              : isDark
                ? 'text-teal-300 hover:text-teal-200 focus-visible:outline-teal-300'
                : 'text-[#0F766E] hover:text-[#087F6A] focus-visible:outline-[#0D9488]'
          }`}
        >
          <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
          <span>Meet the ET IELTS Website Developer</span>
        </a>
      </div>

      {/* 5. Minimal Professional Footer */}
      <footer
        data-testid="landing-footer"
        className={`border-t ${dividerColor} ${footerSurface}`}
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 py-14 space-y-12">
          {/* Replace with ad code later */}
          <div
            data-ad-slot="footer-banner"
            aria-label="Footer Advertisement Placeholder"
            className={`rounded-lg border px-5 py-4 flex flex-wrap items-center justify-between gap-4 ${cardSurface}`}
          >
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className={`font-semibold uppercase tracking-wider ${mutedText}`}>
                Advertisement
              </span>
              <span aria-hidden="true" className={mutedText}>
                ·
              </span>
              <span className={mutedText}>
                Sponsored horizontal slot ready for partner or study resource placement.
              </span>
            </div>
            <button
              type="button"
              onClick={onStartMockTest}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold ${subtleEyebrow} hover:underline cursor-pointer whitespace-nowrap`}
            >
              <span>Practice Free Mock Test</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
          {/* Replace with ad code later */}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-3">
              <button
                type="button"
                aria-label="ET IELTS — Back to Top"
                onClick={onScrollToTop}
                className={`inline-flex items-center cursor-pointer transition-opacity hover:opacity-85 ${
                  contrast === 'black-on-white'
                    ? 'py-0.5'
                    : 'bg-white rounded-md px-2.5 py-1'
                }`}
              >
                <img
                  src={logoUrl}
                  alt="ET IELTS — Learn, Practice, Achieve"
                  className="h-16 sm:h-20 w-auto object-contain block"
                />
              </button>
              <p className={`text-sm leading-[1.65] max-w-[38ch] ${mutedText}`}>
                Computer-delivered IELTS preparation across Reading, Listening,
                Academic Writing, and Speaking with zero distractions.
              </p>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <div className="text-xs font-semibold tracking-wide">
                Practice Modules
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModule('reading')}
                    className={`${mutedText} hover:underline cursor-pointer`}
                  >
                    Academic Reading ({readingStatLabel} Tests)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModule('listening')}
                    className={`${mutedText} hover:underline cursor-pointer`}
                  >
                    Listening Simulation (4 Parts)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModule('writing')}
                    className={`${mutedText} hover:underline cursor-pointer`}
                  >
                    Academic Writing ({writingStatLabel} Tests)
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenModule('speaking')}
                    className={`${mutedText} hover:underline cursor-pointer`}
                  >
                    Speaking Cue Card Practice
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <div className="text-xs font-semibold tracking-wide">
                Quick Actions
              </div>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={onStartMockTest}
                    className={`${mutedText} hover:underline cursor-pointer`}
                  >
                    Start Free Mock Test
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onScrollToModules}
                    className={`${mutedText} hover:underline cursor-pointer`}
                  >
                    Explore Modules
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onScrollToTop}
                    className={`inline-flex items-center gap-1.5 ${mutedText} hover:underline cursor-pointer`}
                  >
                    <span>Back to Top</span>
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div
            className={`pt-8 border-t ${dividerColor} flex flex-wrap items-center justify-between gap-4 text-xs ${mutedText}`}
          >
            <span>{t('copyright', language)}</span>
            <div className="flex items-center gap-2">
              <span>Computer-Delivered Simulation Practice Suite</span>
              {onOpenRestrictedAccess && (
                <button
                  type="button"
                  data-testid="footer-restricted-trigger"
                  aria-label="Restricted access"
                  onClick={onOpenRestrictedAccess}
                  className="inline-flex items-center justify-center w-5 h-5 rounded opacity-20 hover:opacity-70 focus-visible:opacity-75 transition-opacity cursor-pointer"
                >
                  <Lock className="w-2.5 h-2.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
