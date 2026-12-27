import React, { useEffect, useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock, X } from 'lucide-react';
import type { ContrastTheme } from '../types/ielts';
import {
  authenticateAdminSession,
  getLockoutRemainingSeconds,
  recordFailedAttempt,
} from '../utils/adminAuth';
import type { ThemePalette } from '../utils/themeTokens';

interface RestrictedAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUnlockSuccess: () => void;
  contrast: ContrastTheme;
  palette: ThemePalette;
}

export function RestrictedAccessModal({
  isOpen,
  onClose,
  onUnlockSuccess,
  contrast,
  palette,
}: RestrictedAccessModalProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [lockoutSeconds, setLockoutSeconds] = useState<number>(() =>
    getLockoutRemainingSeconds()
  );

  const isDarkContrast = contrast !== 'black-on-white';

  useEffect(() => {
    if (!isOpen) {
      setPassword('');
      setShowPassword(false);
      setErrorMsg(null);
      setIsVerifying(false);
    } else {
      setLockoutSeconds(getLockoutRemainingSeconds());
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || lockoutSeconds <= 0) return;
    const interval = window.setInterval(() => {
      setLockoutSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          setErrorMsg(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isOpen, lockoutSeconds]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isLockedOut = lockoutSeconds > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isVerifying || isLockedOut) return;

    if (!password) {
      setErrorMsg('Incorrect password');
      return;
    }

    setIsVerifying(true);
    setErrorMsg(null);
    try {
      const result = await authenticateAdminSession(password);
      if (result.ok) {
        setPassword('');
        onUnlockSuccess();
      } else if (result.retryAfterSeconds && result.retryAfterSeconds > 0) {
        setLockoutSeconds(result.retryAfterSeconds);
        setErrorMsg(
          result.error ||
            `Too many failed attempts. Please try again in ${result.retryAfterSeconds} seconds.`
        );
      } else {
        const attemptResult = recordFailedAttempt();
        if (attemptResult.isLocked) {
          setLockoutSeconds(attemptResult.remainingSeconds);
          setErrorMsg(
            `Too many failed attempts. Please try again in ${attemptResult.remainingSeconds} seconds.`
          );
        } else {
          setErrorMsg(result.error || 'Incorrect password');
        }
      }
    } catch {
      setErrorMsg('Incorrect password');
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="restricted-access-title"
      data-testid="restricted-access-modal"
    >
      <div
        className="fixed inset-0 cursor-pointer"
        aria-hidden="true"
        onClick={onClose}
      />

      <div
        className={`relative z-10 w-full max-w-sm rounded-2xl border shadow-2xl overflow-hidden ${
          isDarkContrast
            ? `${palette.modalBg} ${palette.border}`
            : 'bg-white text-slate-900 border-slate-200'
        }`}
      >
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 ${
            isDarkContrast ? palette.border : 'border-slate-200'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                isDarkContrast
                  ? `${palette.activeTabBg} ${palette.activeTabText}`
                  : 'bg-slate-100 text-slate-700'
              }`}
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
            </span>
            <h2
              id="restricted-access-title"
              className={`text-sm font-bold tracking-tight ${palette.textPrimary}`}
            >
              Restricted Access
            </h2>
          </div>

          <button
            type="button"
            data-testid="restricted-access-close-btn"
            aria-label="Close restricted access modal"
            onClick={onClose}
            className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
              isDarkContrast
                ? `${palette.border} ${palette.textPrimary} ${palette.optionHover}`
                : 'border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
            }`}
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {(errorMsg || isLockedOut) && (
            <div
              role="alert"
              data-testid="restricted-access-error"
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold ${
                isLockedOut
                  ? 'border-amber-300 bg-amber-50 text-amber-800'
                  : 'border-rose-300 bg-rose-50 text-rose-700'
              }`}
            >
              <AlertCircle
                className={`w-4 h-4 shrink-0 ${
                  isLockedOut ? 'text-amber-600' : 'text-rose-600'
                }`}
                aria-hidden="true"
              />
              <span>
                {isLockedOut
                  ? `Too many failed attempts. Try again in ${lockoutSeconds}s.`
                  : errorMsg}
              </span>
            </div>
          )}

          <div className="space-y-1.5">
            <label
              htmlFor="restricted-access-password"
              className={`block text-xs font-semibold ${palette.textMuted}`}
            >
              Passcode
            </label>
            <div className="relative flex items-center">
              <input
                id="restricted-access-password"
                data-testid="restricted-password-input"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                autoFocus
                disabled={isVerifying || isLockedOut}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMsg) setErrorMsg(null);
                }}
                placeholder="Enter passcode"
                className={`w-full pl-3.5 pr-10 py-2.5 rounded-xl border text-sm font-mono outline-hidden disabled:opacity-60 ${palette.inputBg} ${palette.inputBorder} ${palette.inputText}`}
              />
              <button
                type="button"
                tabIndex={-1}
                aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
                onClick={() => setShowPassword((v) => !v)}
                className={`absolute right-2.5 p-1 cursor-pointer ${palette.textMuted}`}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                isDarkContrast
                  ? `${palette.border} ${palette.textPrimary} ${palette.optionHover}`
                  : 'border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              Cancel
            </button>
            <button
              type="submit"
              data-testid="restricted-unlock-btn"
              disabled={isVerifying || isLockedOut}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer disabled:opacity-50 ${
                isDarkContrast
                  ? palette.accentBg
                  : 'bg-[#0f766e] text-white hover:bg-[#0d9488]'
              }`}
            >
              {isVerifying
                ? 'Checking...'
                : isLockedOut
                  ? `Locked (${lockoutSeconds}s)`
                  : 'Unlock'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
