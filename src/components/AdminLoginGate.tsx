import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Loader2,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  authenticateAdminSession,
  getLockoutRemainingSeconds,
  recordFailedAttempt,
} from '../utils/adminAuth';
import {
  t,
  type SupportedLanguage,
} from '../utils/i18n';
import type { ThemePalette } from '../utils/themeTokens';

interface AdminLoginGateProps {
  onLoginSuccess: () => void;
  palette: ThemePalette;
  logoUrl?: string;
}

const LANGUAGE_OPTIONS: Array<{ code: SupportedLanguage; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'bn', label: 'বাংলা' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'ar', label: 'العربية' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'zh', label: '中文' },
  { code: 'id', label: 'Bahasa' },
];

export function AdminLoginGate({
  onLoginSuccess,
  palette,
  logoUrl,
}: AdminLoginGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() =>
    getLockoutRemainingSeconds()
  );
  const [lang, setLang] = useState<SupportedLanguage>('en');

  // Handle brute-force countdown timer
  useEffect(() => {
    if (lockoutSeconds <= 0) return;
    const interval = setInterval(() => {
      setLockoutSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setErrorMsg(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [lockoutSeconds]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutSeconds > 0 || isVerifying) return;

    if (!password) {
      setErrorMsg(t('adminErrorMessage', lang));
      return;
    }

    setIsVerifying(true);
    setErrorMsg(null);

    try {
      const result = await authenticateAdminSession(password);
      if (result.ok) {
        onLoginSuccess();
      } else if (result.retryAfterSeconds && result.retryAfterSeconds > 0) {
        setLockoutSeconds(result.retryAfterSeconds);
        setErrorMsg(
          t('adminLockoutMessage', lang, {
            seconds: result.retryAfterSeconds,
          })
        );
      } else {
        const attemptResult = recordFailedAttempt();
        if (attemptResult.isLocked) {
          setLockoutSeconds(attemptResult.remainingSeconds);
          setErrorMsg(
            t('adminLockoutMessage', lang, {
              seconds: attemptResult.remainingSeconds,
            })
          );
        } else {
          setErrorMsg(t('adminErrorMessage', lang));
        }
      }
    } catch {
      setErrorMsg(t('adminErrorMessage', lang));
    } finally {
      setIsVerifying(false);
    }
  };

  const isLockedOut = lockoutSeconds > 0;

  return (
    <div
      data-testid="admin-login-gate"
      className={`min-h-[85vh] flex items-center justify-center px-4 py-12 ${palette.appBg}`}
    >
      <div className="w-full max-w-md">
        {/* Language Switcher Bar */}
        <div className="flex justify-end mb-3">
          <label className="inline-flex items-center gap-1.5 text-xs text-slate-500 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xs px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 shadow-2xs">
            <Globe className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            <select
              aria-label="Admin Interface Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as SupportedLanguage)}
              className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-200 outline-hidden cursor-pointer"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Login Card */}
        <div
          className={`rounded-2xl border shadow-xl overflow-hidden transition-all duration-300 ${
            palette.surfaceBg
          } ${palette.border}`}
        >
          {/* Top Brand Accent Strip */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#0f766e] via-[#0d9488] to-[#14b8a6]" />

          <div className="p-7 sm:p-9 space-y-6">
            {/* Header / Logo */}
            <div className="text-center space-y-3">
              {logoUrl ? (
                <div className="flex justify-center mb-1">
                  <img
                    src={logoUrl}
                    alt="ET IELTS"
                    className="h-12 w-auto object-contain"
                  />
                </div>
              ) : null}

              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-200 dark:border-teal-700/50 text-[#0f766e] dark:text-teal-300 shadow-2xs">
                <KeyRound className="w-6 h-6" aria-hidden="true" />
              </div>

              <div>
                <h1 className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                  {t('adminLoginTitle', lang)}
                </h1>
                <p className={`text-xs mt-1.5 leading-relaxed ${palette.textMuted}`}>
                  {t('adminLoginSubtitle', lang)}
                </p>
              </div>
            </div>

            {/* Error / Lockout Alert Banner */}
            {(errorMsg || isLockedOut) && (
              <div
                role="alert"
                data-testid="admin-login-error"
                className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-xs animate-shake ${
                  isLockedOut
                    ? 'border-amber-300 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                    : 'border-red-300 bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200'
                }`}
              >
                {isLockedOut ? (
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                )}
                <div className="font-medium">
                  {isLockedOut
                    ? t('adminLockoutMessage', lang, { seconds: lockoutSeconds })
                    : errorMsg}
                </div>
              </div>
            )}

            {/* Password Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label
                  htmlFor="admin-password-input"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  {t('adminPasswordLabel', lang)}
                </label>

                <div className="relative flex items-center">
                  <div className="absolute left-3.5 text-slate-400 pointer-events-none">
                    <Lock className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <input
                    id="admin-password-input"
                    data-testid="admin-password-input"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    autoFocus
                    disabled={isVerifying || isLockedOut}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder={t('adminPasswordPlaceholder', lang)}
                    className={`w-full pl-10 pr-11 py-2.5 text-sm rounded-xl border font-mono transition-all duration-200 ${palette.inputBg} ${palette.inputBorder} ${palette.inputText} focus:border-[#0f766e] focus:ring-2 focus:ring-[#0f766e]/20 outline-hidden disabled:opacity-60`}
                  />

                  <button
                    type="button"
                    tabIndex={-1}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 cursor-pointer transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                data-testid="admin-login-submit"
                disabled={isVerifying || isLockedOut || !password}
                className="w-full py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-[#0f766e] hover:bg-[#0d9488] active:bg-[#0f605a] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer transition-all duration-200 shadow-sm hover:shadow-md flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0f766e]"
              >
                {isVerifying ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t('adminVerifying', lang)}</span>
                  </>
                ) : isLockedOut ? (
                  <span>
                    Locked ({lockoutSeconds}s)
                  </span>
                ) : (
                  <span>{t('adminLoginButton', lang)}</span>
                )}
              </button>
            </form>

            {/* Security Notice */}
            <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>{t('adminSecurityNotice', lang)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
