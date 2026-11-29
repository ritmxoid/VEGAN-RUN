import { User } from 'firebase/auth';
import { LogOut, Trophy, UserPlus, X } from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { LANGUAGES, LanguageCode, TRANSLATIONS, getLocale } from '../game/i18n';
import {
  LeaderboardEntry,
  RunStatsPayload,
  registerPlayerWithEmail,
  signInPlayerWithEmail,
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
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
