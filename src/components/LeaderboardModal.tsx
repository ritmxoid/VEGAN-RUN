import { User } from 'firebase/auth';
import { LogOut, Trophy, UserPlus, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { LANGUAGES, LanguageCode, TRANSLATIONS, getLocale } from '../game/i18n';
import {
  LeaderboardEntry,
  RunStatsPayload,
  registerPlayerWithEmail,
  signInPlayerWithEmail,
  signInPlayerWithGoogle,
  signOutPlayer,
  subscribeLeaderboard,
} from '../services/leaderboard';
import { VeganBadgeIcon } from './VeganBadgeIcon';

export type LeaderboardModalTab = 'ranking' | 'register' | 'signin';

interface LeaderboardModalProps {
  isOpen: boolean;
  initialTab: LeaderboardModalTab;
  language: LanguageCode;
  currentUser: User | null;
  pendingStats?: Partial<RunStatsPayload>;
  onClose: () => void;
}

export function LeaderboardModal({
  isOpen,
  initialTab,
  language,
  currentUser,
  pendingStats,
  onClose,
}: LeaderboardModalProps) {
  const t = TRANSLATIONS[language];
  const locale = getLocale(language);
  const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl;

  const [tab, setTab] = useState<LeaderboardModalTab>(initialTab);
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loadingBoard, setLoadingBoard] = useState(true);
  const [boardError, setBoardError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setTab(currentUser && initialTab !== 'ranking' ? 'ranking' : initialTab);
    setFormError(null);
  }, [isOpen, initialTab, currentUser]);

  useEffect(() => {
    if (!isOpen) return;
    setLoadingBoard(true);
    setBoardError(null);

    const unsubscribe = subscribeLeaderboard(
      (rows) => {
        setEntries(rows);
        setLoadingBoard(false);
      },
      () => {
        setBoardError(t.errGenericAuth);
        setLoadingBoard(false);
      }
    );

    return () => unsubscribe();
  }, [isOpen, t.errGenericAuth]);

  const currentUserRank = useMemo(() => {
    if (!currentUser) return -1;
    return entries.findIndex((e) => e.uid === currentUser.uid);
  }, [entries, currentUser]);

  if (!isOpen) return null;

  const mapFirebaseAuthError = (err: unknown): string => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code?: unknown }).code)
        : '';
    if (code === 'auth/email-already-in-use') return t.errEmailInUse;
    if (code === 'auth/invalid-email') return t.errInvalidEmail;
    if (code === 'auth/weak-password') return t.errWeakPassword;
    if (
      code === 'auth/invalid-credential' ||
      code === 'auth/wrong-password' ||
      code === 'auth/user-not-found'
    ) {
      return t.errInvalidCredentials;
    }
    if (code === 'auth/operation-not-allowed') return t.errAuthNotEnabled;
    if (code === 'auth/popup-blocked') return t.errPopupBlocked;
    return t.errGenericAuth;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanEmail = email.trim();
    const cleanName = name.trim();

    if (tab === 'register' && (cleanName.length < 1 || cleanName.length > 30)) {
      setFormError(t.errNameRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 120) {
      setFormError(t.errInvalidEmail);
      return;
    }
    if (password.length < 6) {
      setFormError(t.errWeakPassword);
      return;
    }

    setSubmitting(true);
    try {
      if (tab === 'register') {
        await registerPlayerWithEmail(cleanName, cleanEmail, password, pendingStats);
      } else {
        await signInPlayerWithEmail(cleanEmail, password, pendingStats);
      }
      setPassword('');
      setTab('ranking');
    } catch (err) {
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setFormError(null);
    setSubmitting(true);
    try {
      await signInPlayerWithGoogle(pendingStats);
      setPassword('');
      setTab('ranking');
    } catch (err) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code)
          : '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return;
      }
      setFormError(mapFirebaseAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    await signOutPlayer();
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="absolute inset-0 z-40 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={onClose}
    >
      <div
        className="flex max-h-[88dvh] w-full max-w-[350px] flex-col overflow-hidden rounded-3xl border border-emerald-400/25 bg-slate-900/95 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-300 shrink-0" />
            <h2 className="font-display text-lg font-black text-white truncate">
              {t.leaderboardTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl text-slate-300 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Tabs or Logged-in Bar */}
        <div className="border-b border-white/10 px-4 py-2.5">
          {currentUser ? (
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-bold text-emerald-300">
                  {t.signedInAsLabel}
                  {currentUserRank >= 0 ? ` · ${t.yourRankLabel} #${currentUserRank + 1}` : ''}
                </div>
                <div className="truncate text-sm font-black text-white">
                  {currentUser.displayName || currentUser.email}
                </div>
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2 text-xs font-bold text-slate-200 transition-colors hover:bg-slate-700 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span>{t.signOutLabel}</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-950/70 p-1">
              <button
                type="button"
                onClick={() => {
                  setTab('register');
                  setFormError(null);
                }}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'register' || tab === 'signin'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab === 'signin' ? t.signInTab : t.registerTab}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTab('ranking');
                  setFormError(null);
                }}
                className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-extrabold transition-colors whitespace-nowrap cursor-pointer ${
                  tab === 'ranking'
                    ? 'bg-emerald-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.rankingTab}
              </button>
            </div>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {tab === 'ranking' || currentUser ? (
            loadingBoard ? (
              <div className="py-10 text-center text-sm font-bold text-slate-400">
                {t.loadingLabel}
              </div>
            ) : boardError ? (
              <div className="py-8 text-center text-xs font-bold text-rose-300">{boardError}</div>
            ) : entries.length === 0 ? (
              <div className="py-10 text-center text-sm font-bold text-slate-300">
                {t.emptyLeaderboard}
              </div>
            ) : (
              <div className="flex flex-col divide-y divide-white/10">
                {entries.map((entry, idx) => {
                  const isMe = currentUser?.uid === entry.uid;
                  const rank = idx + 1;
                  const rankColor =
                    rank === 1
                      ? 'text-amber-300'
                      : rank === 2
                        ? 'text-slate-200'
                        : rank === 3
                          ? 'text-orange-300'
                          : 'text-slate-400';

                  return (
                    <div
                      key={entry.uid}
                      className={`flex items-center justify-between gap-3 py-2.5 ${
                        isMe ? 'rounded-xl bg-emerald-400/15 px-2.5 -mx-2.5' : ''
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className={`w-7 text-start text-sm font-black tabular-nums shrink-0 ${rankColor}`}
                        >
                          #{rank}
                        </span>
                        {entry.badgeLevel > 0 && (
                          <VeganBadgeIcon
                            level={entry.badgeLevel}
                            size={24}
                            className="shrink-0"
                          />
                        )}
                        <span className="truncate text-sm font-bold text-white">
                          {entry.displayName}
                        </span>
                      </div>

                      <span className="font-display text-sm font-black text-emerald-300 tabular-nums shrink-0">
                        {entry.bestScore.toLocaleString(locale)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <p className="text-xs font-semibold text-emerald-300/90">{t.noVerifyNote}</p>

              {tab === 'register' && (
                <label className="flex flex-col gap-1 text-start">
                  <span className="text-xs font-bold text-slate-300">{t.nameLabel}</span>
                  <input
                    type="text"
                    required
                    maxLength={30}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="min-h-[44px] w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                  />
                </label>
              )}

              <label className="flex flex-col gap-1 text-start">
                <span className="text-xs font-bold text-slate-300">{t.emailLabel}</span>
                <input
                  type="email"
                  required
                  maxLength={120}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.emailPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1 text-start">
                <span className="text-xs font-bold text-slate-300">{t.passwordLabel}</span>
                <input
                  type="password"
                  required
                  minLength={6}
                  maxLength={128}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t.passwordPlaceholder}
                  className="min-h-[44px] w-full rounded-xl border border-white/15 bg-slate-950/80 px-3.5 text-sm font-semibold text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
                />
              </label>

              {formError && (
                <p className="rounded-xl bg-rose-500/15 px-3 py-2 text-xs font-bold text-rose-300">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-1 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-lime-400 px-5 py-3 font-display text-sm font-black text-slate-950 shadow-lg shadow-emerald-500/25 transition active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                <UserPlus className="h-4 w-4 shrink-0" />
                <span>{tab === 'register' ? t.registerSubmit : t.signInSubmit}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTab(tab === 'register' ? 'signin' : 'register');
                  setFormError(null);
                }}
                className="mt-1 min-h-[40px] text-center text-xs font-bold text-emerald-300 underline underline-offset-4 hover:text-emerald-200 cursor-pointer"
              >
                {tab === 'register' ? t.alreadyRegisteredPrompt : t.needAccountPrompt}
              </button>

              <div className="my-0.5 flex items-center gap-3">
                <div className="h-px flex-1 bg-white/10" />
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {t.orDivider}
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={submitting}
                className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-2xl border border-white/15 bg-white px-5 py-3 text-sm font-extrabold text-slate-900 shadow-md transition hover:bg-slate-100 active:scale-95 disabled:opacity-60 cursor-pointer"
              >
                <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.3 0 6.08-1.09 8.11-2.96l-3.88-3.05c-1.1.74-2.51 1.18-4.23 1.18-3.25 0-6.01-2.19-6.99-5.14H1.01v3.14C3.05 21.22 7.24 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.01 14.03a7.17 7.17 0 0 1 0-4.06V6.83H1.01a11.99 11.99 0 0 0 0 10.34l4-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.83c1.8 0 3.41.62 4.68 1.83l3.51-3.51C18.07 1.19 15.3 0 12 0 7.24 0 3.05 2.78 1.01 6.83l4 3.14C5.99 7.02 8.75 4.83 12 4.83Z"
                  />
                </svg>
                <span>{t.continueWithGoogle}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
