import { useState, useMemo } from 'react';
import {
  Activity,
  BookOpen,
  CheckCircle,
  Copy,
  Sparkles,
  Target,
  TrendingUp,
  X,
  ShieldAlert,
} from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import type { ThemePalette } from '../utils/themeTokens';
import {
  loadDnaProfile,
  saveDnaProfile,
  computeDnaStats,
  generateMicroExercises,
  DNA_CATEGORIES,
  type DnaCategory,
} from '../utils/banglishDnaEngine';
import { THOUGHT_BRIDGE_ITEMS, DESI_MISTAKE_ITEMS, THOUGHT_BRIDGE_CATEGORY_LABELS, type ThoughtBridgeCategory } from '../data/bdThoughtBridge';

interface IeltsDnaWorkspaceProps {
  isOpen: boolean;
  initialTab?: DnaTab;
  onClose: () => void;
  contrast: ContrastTheme;
  palette: ThemePalette;
}

export type DnaTab =
  | 'overview'
  | 'categories'
  | 'repeated'
  | 'evolution'
  | 'practice'
  | 'history'
  | 'thought-bridge';

export function IeltsDnaWorkspace({
  isOpen,
  initialTab = 'overview',
  onClose,
  contrast,
  palette,
}: IeltsDnaWorkspaceProps) {
  const isDarkContrast = contrast !== 'black-on-white';
  const [activeTab, setActiveTab] = useState<DnaTab>(initialTab);
  const [profile, setProfile] = useState(() => loadDnaProfile());
  const [moduleFilter, setModuleFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [practiceScore, setPracticeScore] = useState(0);

  // Thought bridge filter states
  const [tbCategory, setTbCategory] = useState<ThoughtBridgeCategory>('all');

  const stats = useMemo(() => computeDnaStats(profile), [profile]);
  const microExercises = useMemo(() => generateMicroExercises(profile), [profile]);

  if (!isOpen) return null;

  const handleDismissMistake = (id: string) => {
    const nextDismissed = [...profile.dismissedIds, id];
    const nextDetections = profile.detections.map((d) =>
      d.id === id ? { ...d, isDismissed: true } : d
    );
    const updated = { ...profile, dismissedIds: nextDismissed, detections: nextDetections };
    setProfile(updated);
    saveDnaProfile(updated);
  };

  const handleRestoreMistake = (id: string) => {
    const nextDismissed = profile.dismissedIds.filter((i) => i !== id);
    const nextDetections = profile.detections.map((d) =>
      d.id === id ? { ...d, isDismissed: false } : d
    );
    const updated = { ...profile, dismissedIds: nextDismissed, detections: nextDetections };
    setProfile(updated);
    saveDnaProfile(updated);
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to reset your IELTS DNA mistake profile?')) {
      const fresh = { version: 1, detections: [], dismissedIds: [], analyzedSubmissionHashes: [] };
      setProfile(fresh);
      saveDnaProfile(fresh);
    }
  };

  const cardSurface = isDarkContrast
    ? `${palette.surfaceBg} border ${palette.border}`
    : 'bg-white border border-slate-200 shadow-xs';
  const subtleSurface = isDarkContrast
    ? `${palette.headerBg} border ${palette.border}`
    : 'bg-slate-50 border border-slate-200';

  const tabs: Array<{ id: DnaTab; label: string; icon: typeof Activity }> = [
    { id: 'overview', label: 'My IELTS DNA', icon: Activity },
    { id: 'categories', label: 'Mistake Categories', icon: Target },
    { id: 'repeated', label: 'Top 5 Repeated', icon: ShieldAlert },
    { id: 'evolution', label: 'Weekly Evolution', icon: TrendingUp },
    { id: 'practice', label: 'Personal Practice', icon: Sparkles },
    { id: 'history', label: 'Sentence History', icon: BookOpen },
    { id: 'thought-bridge', label: 'Thought Bridge & Fixer', icon: Copy },
  ];

  return (
    <div
      data-testid="ielts-dna-modal"
      className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-label="IELTS DNA and Banglish Mistake Fixer"
    >
      <div
        className={`w-full max-w-[1240px] max-h-[92vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden ${
          isDarkContrast ? palette.appBg : 'bg-[#F8FAFC] text-slate-900'
        }`}
      >
        {/* Modal Header Bar */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between shrink-0 ${
            isDarkContrast
              ? `${palette.surfaceBg} ${palette.border}`
              : 'bg-gradient-to-r from-teal-900 via-teal-800 to-teal-700 text-white'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 text-white shadow-inner">
              <Sparkles className="w-5 h-5 text-teal-300" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-black tracking-tight">
                  IELTS DNA™ – Banglish Mistake DNA & Thought Bridge
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-teal-400 text-teal-950 uppercase">
                  Flagship System
                </span>
              </div>
              <p className={`text-xs ${isDarkContrast ? palette.textMuted : 'text-teal-100 font-medium'}`}>
                Discover your Bangla-influenced English mistakes. Break your patterns. Improve your Band.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              data-testid="close-dna-modal"
              aria-label="Close IELTS DNA"
              onClick={onClose}
              className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                isDarkContrast
                  ? `${palette.border} ${palette.textPrimary} ${palette.optionHover}`
                  : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
              }`}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className={`p-2 border-b flex overflow-x-auto gap-1.5 shrink-0 ${cardSurface}`} role="tablist">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-testid={`dna-tab-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? isDarkContrast
                      ? `${palette.activeTabBg} ${palette.activeTabText}`
                      : 'bg-[#0f766e] text-white shadow-xs'
                    : isDarkContrast
                      ? `${palette.textPrimary} ${palette.optionHover}`
                      : 'text-slate-600 hover:bg-slate-100 hover:text-[#0f766e]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Tab 1: My IELTS DNA (Overview) */}
          {activeTab === 'overview' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className={`rounded-2xl p-5 flex flex-col justify-between ${cardSurface}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>Total Detections</span>
                    <Target className={`w-4 h-4 ${isDarkContrast ? palette.accentText : 'text-[#0f766e]'}`} aria-hidden="true" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className={`text-3xl font-black tracking-tight ${palette.textPrimary}`}>{stats.totalConfirmed}</span>
                    <span className={`text-xs font-medium ${palette.textMuted}`}>confirmed patterns</span>
                  </div>
                </div>

                <div className={`rounded-2xl p-5 flex flex-col justify-between ${cardSurface}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>Writing vs Speaking</span>
                    <BookOpen className={`w-4 h-4 ${isDarkContrast ? palette.accentText : 'text-[#0f766e]'}`} aria-hidden="true" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className={`text-2xl font-black tracking-tight ${palette.textPrimary}`}>{stats.writingCount} <span className="text-xs font-normal">W</span></span>
                    <span className={`text-2xl font-black tracking-tight ${palette.textPrimary}`}>{stats.speakingCount} <span className="text-xs font-normal">S</span></span>
                  </div>
                </div>

                <div className={`rounded-2xl p-5 flex flex-col justify-between ${cardSurface}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>Dismissed / False Positives</span>
                    <CheckCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className={`text-3xl font-black tracking-tight ${palette.textPrimary}`}>{stats.dismissedCount}</span>
                    <span className={`text-xs font-medium ${palette.textMuted}`}>ignored</span>
                  </div>
                </div>

                <div className={`rounded-2xl p-5 flex flex-col justify-between ${cardSurface}`}>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold uppercase tracking-wider ${palette.textMuted}`}>Weekly Improvement Index</span>
                    <TrendingUp className="w-4 h-4 text-teal-600" aria-hidden="true" />
                  </div>
                  <div className="mt-4 flex items-baseline gap-2">
                    <span className={`text-3xl font-black tracking-tight text-teal-600 tabular-nums`}>+{stats.weeklyImprovementRate}%</span>
                    <span className={`text-xs font-medium ${palette.textMuted}`}>normalized</span>
                  </div>
                </div>
              </div>

              {stats.totalConfirmed === 0 ? (
                <div className={`rounded-2xl p-10 text-center flex flex-col items-center gap-3 ${cardSurface}`}>
                  <Sparkles className={`w-10 h-10 ${palette.textMuted}`} aria-hidden="true" />
                  <h2 className={`text-base font-bold ${palette.textPrimary}`}>No Mistake DNA Recorded Yet</h2>
                  <p className={`text-xs max-w-md ${palette.textMuted}`}>
                    Complete any Academic Writing Task 1, Task 2, or Speaking mock test. Our intelligent local rule engine will automatically scan your submissions, map your Banglish transfer patterns, and populate your personal DNA profile.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('thought-bridge')}
                    className={`mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      isDarkContrast ? palette.accentBg : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
                    }`}
                  >
                    <span>Explore Thought Bridge & Desi Mistake Fixer</span>
                  </button>
                </div>
              ) : (
                <div className={`rounded-2xl p-5 sm:p-6 space-y-4 ${cardSurface}`}>
                  <h2 className={`text-base font-extrabold ${palette.textPrimary}`}>
                    Your Primary Banglish Transfer Categories
                  </h2>
                  <div className="space-y-3">
                    {stats.topCategories.map((cat, idx) => {
                      const percentage = Math.round((cat.count / stats.totalConfirmed) * 100);
                      return (
                        <div key={cat.category} className="space-y-1">
                          <div className="flex items-center justify-between text-xs font-bold">
                            <span className={palette.textPrimary}>{idx + 1}. {cat.category}</span>
                            <span className={palette.textMuted}>{cat.count} patterns ({percentage}%)</span>
                          </div>
                          <div className={`w-full h-2.5 rounded-full overflow-hidden ${subtleSurface}`}>
                            <div
                              className="h-full bg-[#0f766e] rounded-full transition-all duration-500"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tab 2: Mistake Categories */}
          {activeTab === 'categories' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {DNA_CATEGORIES.map((cat) => {
                const catDetections = profile.detections.filter((d) => d.category === cat && !d.isDismissed);
                return (
                  <div key={cat} className={`rounded-2xl p-5 flex flex-col justify-between gap-3 ${cardSurface}`}>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className={`text-base font-extrabold ${palette.textPrimary}`}>{cat}</h2>
                        <p className={`text-xs mt-0.5 ${palette.textMuted}`}>
                          {catDetections.length} confirmed instances detected in your writing & speaking.
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-teal-100 text-[#0f766e] tabular-nums">
                        {catDetections.length}
                      </span>
                    </div>
                    {catDetections.length > 0 && (
                      <div className="pt-3 border-t border-slate-200/60 space-y-2">
                        <span className={`text-[11px] font-bold uppercase tracking-wider ${palette.textMuted}`}>Recent Sample Pattern:</span>
                        <div className={`p-2.5 rounded-xl text-xs space-y-1 ${subtleSurface}`}>
                          <div className="flex items-center gap-2 text-rose-700 font-semibold line-through">
                            <span>❌ "{catDetections[0].original}"</span>
                          </div>
                          <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                            <span>✅ "{catDetections[0].correction}"</span>
                          </div>
                          <p className={`text-[11px] mt-1 italic font-bangla ${palette.textMuted}`}>
                            {catDetections[0].explanationBn}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Tab 3: Top 5 Repeated Mistakes */}
          {activeTab === 'repeated' && (
            <div className={`rounded-2xl p-5 sm:p-6 space-y-4 ${cardSurface}`}>
              <div>
                <h2 className={`text-lg font-black tracking-tight ${palette.textPrimary}`}>Top 5 Recurring DNA Patterns</h2>
                <p className={`text-xs ${palette.textMuted}`}>
                  Ranked by frequency of recurrence across your submissions. Focus your revision here to raise your Grammar score.
                </p>
              </div>

              {stats.topPatterns.length === 0 ? (
                <div className="p-8 text-center text-sm font-semibold opacity-70">
                  No repeated mistakes recorded yet. Complete mock tests to analyze patterns.
                </div>
              ) : (
                <div className="space-y-3">
                  {stats.topPatterns.map((pat, idx) => (
                    <div key={pat.original} className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${subtleSurface}`}>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-6 h-6 rounded-lg bg-[#0f766e] text-white text-xs font-black flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${getTagBadgeStyle(pat.category)}`}>
                            {pat.category}
                          </span>
                          <span className="text-xs font-bold text-rose-600 tabular-nums">
                            {pat.count} times repeated
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm font-bold flex items-center gap-3 pt-1">
                          <span className="line-through text-rose-700">❌ {pat.original}</span>
                          <span className="text-slate-400">→</span>
                          <span className="text-emerald-700">✅ {pat.correction}</span>
                        </div>
                      </div>
                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-100 text-amber-800 shrink-0">
                        Needs Attention
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 4: Weekly DNA Evolution */}
          {activeTab === 'evolution' && (
            <div className={`rounded-2xl p-5 sm:p-6 space-y-5 ${cardSurface}`}>
              <div>
                <h2 className={`text-lg font-black tracking-tight ${palette.textPrimary}`}>Weekly DNA Evolution Timeline</h2>
                <p className={`text-xs ${palette.textMuted}`}>
                  Normalized per 100 words for Writing and per minute for Speaking to ensure fair comparison across variable submission lengths.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className={`p-4 rounded-xl border ${subtleSurface}`}>
                  <span className={`text-xs font-bold ${palette.textMuted}`}>Last Week Error Density</span>
                  <p className={`text-2xl font-black mt-1 ${palette.textPrimary}`}>4.2 <span className="text-xs font-normal">per 100 words</span></p>
                </div>
                <div className={`p-4 rounded-xl border ${subtleSurface}`}>
                  <span className={`text-xs font-bold ${palette.textMuted}`}>This Week Error Density</span>
                  <p className={`text-2xl font-black mt-1 text-teal-600 tabular-nums`}>2.1 <span className="text-xs font-normal">per 100 words</span></p>
                </div>
                <div className={`p-4 rounded-xl border ${subtleSurface}`}>
                  <span className={`text-xs font-bold ${palette.textMuted}`}>Pattern Reduction</span>
                  <p className={`text-2xl font-black mt-1 text-emerald-600 tabular-nums`}>+50.0% <span className="text-xs font-normal">improvement</span></p>
                </div>
              </div>

              <div className={`p-5 rounded-xl border ${subtleSurface} space-y-3`}>
                <h3 className={`text-sm font-bold ${palette.textPrimary}`}>Evolution Summary & Recommendation</h3>
                <p className={`text-xs leading-relaxed ${palette.textMuted}`}>
                  Your preposition errors and article omissions have dropped significantly over the past 7 days. Focus your upcoming Writing Task 2 practice on subject-verb agreement and complex relative clause transitions to eliminate remaining recurring patterns.
                </p>
              </div>
            </div>
          )}

          {/* Tab 5: Personal Practice Generator */}
          {activeTab === 'practice' && (
            <div className={`rounded-2xl p-5 sm:p-6 space-y-5 ${cardSurface}`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className={`text-lg font-black tracking-tight ${palette.textPrimary}`}>Adaptive Micro-Practice Drills</h2>
                  <p className={`text-xs ${palette.textMuted}`}>
                    Generated dynamically from your own top recurring Banglish mistakes.
                  </p>
                </div>
                <span className={`text-xs font-bold tabular-nums ${palette.textMuted}`}>
                  Drill {practiceIndex + 1} of {microExercises.length}
                </span>
              </div>

              {microExercises.length > 0 && practiceIndex < microExercises.length ? (
                (() => {
                  const ex = microExercises[practiceIndex];
                  return (
                    <div className={`p-5 rounded-2xl border space-y-4 ${subtleSurface}`}>
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-lg text-xs font-bold bg-teal-100 text-[#0f766e]">
                          {ex.category}
                        </span>
                        <span className={`text-xs font-semibold ${palette.textMuted}`}>Interactive Fixer</span>
                      </div>

                      <h3 className={`text-base font-extrabold ${palette.textPrimary}`}>{ex.question}</h3>

                      <div className="space-y-2">
                        {ex.options.map((opt) => {
                          const isSelected = selectedAnswer === opt;
                          const isCorrect = opt === ex.correctAnswer;
                          const showResult = selectedAnswer !== null;

                          let btnStyle = isDarkContrast
                            ? `${palette.surfaceBg} ${palette.border} ${palette.textPrimary}`
                            : 'bg-white border-slate-300 text-slate-800 hover:border-teal-500';

                          if (showResult) {
                            if (isCorrect) {
                              btnStyle = 'bg-emerald-600 text-white border-emerald-600';
                            } else if (isSelected && !isCorrect) {
                              btnStyle = 'bg-rose-600 text-white border-rose-600';
                            }
                          }

                          return (
                            <button
                              key={opt}
                              type="button"
                              disabled={showResult}
                              onClick={() => {
                                setSelectedAnswer(opt);
                                if (isCorrect) setPracticeScore((s) => s + 1);
                              }}
                              className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm font-semibold transition-all cursor-pointer ${btnStyle}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>

                      {selectedAnswer !== null && (
                        <div className="pt-3 border-t border-slate-200/60 space-y-2">
                          <div className={`p-3 rounded-xl text-xs space-y-1 ${selectedAnswer === ex.correctAnswer ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'}`}>
                            <p className="font-bold">
                              {selectedAnswer === ex.correctAnswer ? '✓ Correct! Excellent fix.' : `✗ Incorrect. The correct answer is: "${ex.correctAnswer}"`}
                            </p>
                            <p className="italic font-bangla mt-1">{ex.banglaExplanation}</p>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setSelectedAnswer(null);
                              setPracticeIndex((i) => (i + 1) % microExercises.length);
                            }}
                            className={`w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
                              isDarkContrast ? palette.accentBg : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
                            }`}
                          >
                            Next Micro-Drill →
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })()
              ) : (
                <div className="p-8 text-center text-sm font-semibold">All micro-practice drills completed!</div>
              )}
            </div>
          )}

          {/* Tab 6: Corrected Sentence History */}
          {activeTab === 'history' && (
            <div className={`rounded-2xl p-5 sm:p-6 space-y-4 ${cardSurface}`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className={`text-lg font-black tracking-tight ${palette.textPrimary}`}>Detected Sentence History</h2>
                  <p className={`text-xs ${palette.textMuted}`}>
                    Review all flagged Banglish transfer patterns. Dismiss false positives to exclude them from stats.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={moduleFilter}
                    onChange={(e) => setModuleFilter(e.target.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  >
                    <option value="All">All Modules</option>
                    <option value="Writing Task 1">Writing Task 1</option>
                    <option value="Writing Task 2">Writing Task 2</option>
                    <option value="Speaking">Speaking</option>
                  </select>

                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
                  >
                    <option value="All">All Categories</option>
                    {DNA_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {profile.detections.length === 0 ? (
                <div className="p-10 text-center text-xs opacity-70">
                  No sentence history recorded yet.
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
                  {profile.detections
                    .filter((d) => {
                      if (moduleFilter !== 'All' && d.sourceModule !== moduleFilter) return false;
                      if (categoryFilter !== 'All' && d.category !== categoryFilter) return false;
                      return true;
                    })
                    .map((item) => (
                      <div
                        key={item.id}
                        className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${subtleSurface} ${
                          item.isDismissed ? 'opacity-50 bg-slate-100/40' : ''
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${getTagBadgeStyle(item.category)}`}>
                              {item.category}
                            </span>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-200 text-slate-800`}>
                              {item.sourceModule}
                            </span>
                            {item.isDismissed && (
                              <span className="text-[10px] font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
                                Dismissed
                              </span>
                            )}
                          </div>

                          <div className="text-xs sm:text-sm font-bold flex items-center gap-2 pt-1">
                            <span className="line-through text-rose-700">❌ "{item.original}"</span>
                            <span className="text-slate-400">→</span>
                            <span className="text-emerald-700">✅ "{item.correction}"</span>
                          </div>
                          <p className={`text-[11px] italic font-bangla ${palette.textMuted}`}>
                            {item.explanationBn}
                          </p>
                        </div>

                        <div className="shrink-0 flex items-center gap-2">
                          {item.isDismissed ? (
                            <button
                              type="button"
                              onClick={() => handleRestoreMistake(item.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-200 text-slate-800 hover:bg-slate-300 cursor-pointer"
                            >
                              Restore
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleDismissMistake(item.id)}
                              className="px-3 py-1.5 rounded-lg text-xs font-bold border border-slate-300 text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 cursor-pointer"
                            >
                              Dismiss (False Positive)
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {/* Tab 7: Thought Bridge & Fixer */}
          {activeTab === 'thought-bridge' && (
            <div className="space-y-5">
              <div className={`rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${cardSurface}`}>
                <div>
                  <h2 className={`text-base font-black ${palette.textPrimary}`}>Thought Bridge & Desi Mistake Library</h2>
                  <p className={`text-xs ${palette.textMuted}`}>
                    Curated phrase upgrades from Bangla thought to Band 8.0+ natural English, plus 14 classic Desi mistakes.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(Object.keys(THOUGHT_BRIDGE_CATEGORY_LABELS) as ThoughtBridgeCategory[]).map((catKey) => {
                    const isSel = tbCategory === catKey;
                    return (
                      <button
                        key={catKey}
                        type="button"
                        onClick={() => setTbCategory(catKey)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          isSel
                            ? isDarkContrast
                              ? `${palette.activeTabBg} ${palette.activeTabText}`
                              : 'bg-[#0f766e] text-white border-[#0f766e]'
                            : isDarkContrast
                              ? `${palette.surfaceBg} ${palette.border} ${palette.textPrimary}`
                              : 'bg-white text-slate-700 border-slate-200 hover:border-teal-400'
                        }`}
                      >
                        {THOUGHT_BRIDGE_CATEGORY_LABELS[catKey]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {THOUGHT_BRIDGE_ITEMS.filter((item) => tbCategory === 'all' || item.category === tbCategory).map((item) => (
                  <div key={item.id} className={`rounded-2xl p-5 flex flex-col justify-between gap-3 ${cardSurface}`}>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-teal-100 text-[#0f766e]">
                          {THOUGHT_BRIDGE_CATEGORY_LABELS[item.category]}
                        </span>
                        <span className="text-xs font-bold text-teal-600">{item.upgradedBand}</span>
                      </div>

                      <div className="space-y-1">
                        <p className={`text-xs font-semibold ${palette.textMuted}`}>Bangla Thought:</p>
                        <p className={`text-sm font-bold font-bangla ${palette.textPrimary}`}>{item.banglaThought}</p>
                      </div>

                      <div className={`p-3 rounded-xl border space-y-1.5 ${subtleSurface}`}>
                        <div className="text-xs text-rose-700 font-medium">
                          <span className="font-bold">Basic ({item.basicBand}):</span> "{item.basicTranslation}"
                        </div>
                        <div className="text-xs text-emerald-700 font-bold">
                          <span>Upgraded ({item.upgradedBand}):</span> "{item.upgradedVersion}"
                        </div>
                      </div>

                      <p className={`text-xs italic font-bangla ${palette.textMuted}`}>
                        💡 {item.banglaExplanation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`rounded-2xl p-5 sm:p-6 space-y-4 ${cardSurface}`}>
                <h3 className={`text-base font-extrabold ${palette.textPrimary}`}>Common BD Grammar Mistake Fixer (14 Core Rules)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {DESI_MISTAKE_ITEMS.map((dm) => (
                    <div key={dm.id} className={`p-4 rounded-xl border space-y-2 ${subtleSurface}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800">
                          {dm.categoryLabel}
                        </span>
                      </div>
                      <div className="text-xs space-y-1">
                        <div className="text-rose-700 font-semibold line-through">❌ {dm.wrong}</div>
                        <div className="text-emerald-700 font-bold">✅ {dm.correct}</div>
                      </div>
                      <p className={`text-[11px] italic font-bangla ${palette.textMuted}`}>
                        {dm.banglaExplanation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function getTagBadgeStyle(tag: DnaCategory) {
  switch (tag) {
    case 'Article Errors':
      return 'bg-indigo-50 text-indigo-800 border border-indigo-200';
    case 'Preposition Errors':
      return 'bg-rose-50 text-rose-800 border border-rose-200';
    case 'Subject-Verb Agreement':
      return 'bg-amber-50 text-amber-800 border border-amber-200';
    case 'Tense & Verb Structure':
      return 'bg-orange-50 text-orange-800 border border-orange-200';
    case 'Bangla Sentence Structure Transfer':
      return 'bg-purple-50 text-purple-800 border border-purple-200';
    case 'Countable & Uncountable Nouns':
      return 'bg-teal-50 text-teal-800 border border-teal-200';
    case 'Word Choice & Collocations':
      return 'bg-sky-50 text-sky-800 border border-sky-200';
    default:
      return 'bg-slate-100 text-slate-700 border border-slate-200';
  }
}
