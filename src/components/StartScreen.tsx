import { Globe, Play, Sparkles, Trophy } from 'lucide-react';
import { LANGUAGES, LanguageCode, TRANSLATIONS, getLocale } from '../game/i18n';
import type { LeaderboardModalTab } from './LeaderboardModal';

interface StartScreenProps {
  bestScore: number;
  language: LanguageCode;
  isAuthenticated: boolean;
  onChangeLanguage: (lang: LanguageCode) => void;
  onPlay: () => void;
  onOpenLeaderboard: (tab: LeaderboardModalTab) => void;
}

export function StartScreen({
  bestScore,
  language,
  isAuthenticated,
  onChangeLanguage,
  onPlay,
  onOpenLeaderboard,
}: StartScreenProps) {
  const t = TRANSLATIONS[language];
  const locale = getLocale(language);
  const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="absolute inset-0 z-30 flex flex-col justify-between bg-gradient-to-b from-slate-950/65 via-slate-950/35 to-slate-950/95 p-4 sm:p-5"
    >
      {/* Top Language Picker + Header Title */}
      <div className="flex flex-col items-center text-center">
        <div className="mb-1 flex w-full items-center justify-end">
          <label className="flex min-h-[36px] items-center gap-1.5 rounded-xl bg-slate-950/75 px-2.5 py-1 text-xs font-bold text-slate-100 backdrop-blur-sm">
            <Globe className="h-3.5 w-3.5 text-emerald-400" />
            <select
              aria-label={t.languageLabel}
              value={language}
              onChange={(e) => onChangeLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-xs font-bold text-white outline-none cursor-pointer"
            >
              {LANGUAGES.map((opt) => (
                <option key={opt.code} value={opt.code} className="bg-slate-900 text-white">
                  {opt.nativeName}
                </option>
              ))}
            </select>
          </label>
        </div>

        <span className="text-xs font-extrabold uppercase tracking-[0.22em] text-emerald-300">
          {t.brandSubtitle}
        </span>
        <h1 className="font-display mt-0.5 text-4xl font-black tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)] sm:text-5xl">
          VEGAN RUN
        </h1>
        {bestScore > 0 && (
          <p className="mt-1 text-xs font-bold text-amber-300 tabular-nums">
            {t.bestRecord}: {bestScore.toLocaleString(locale)}
          </p>
        )}
      </div>

      {/* Center Hero Artwork */}
      <div className="relative mx-auto my-2 flex w-full max-w-[265px] flex-1 items-center justify-center overflow-hidden rounded-3xl border border-emerald-400/35 bg-slate-900/60 shadow-2xl">
        <img
          src="/assets/aistudio/unnamed__1__441a7ce3.jpg"
          alt={t.heroAlt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20"
        />
        <div className="pointer-events-none absolute bottom-3 inset-x-3 flex items-center justify-center gap-1.5 text-center text-xs font-bold text-emerald-200 drop-shadow">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
          <span>{t.startTagline}</span>
        </div>
      </div>

      {/* Bottom Controls + PLAY CTA + Leaderboard Link */}
      <div className="mb-8 flex flex-col items-center gap-2.5">
        <div className="flex w-full items-center justify-center gap-2.5 text-center text-xs font-bold text-slate-200">
          <span>{t.hintSteer}</span>
          <span className="text-slate-500" aria-hidden="true">
            ·
          </span>
          <span>{t.hintTap}</span>
        </div>

        <button
          type="button"
          onClick={onPlay}
          className="flex min-h-[56px] w-full max-w-[300px] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-400 to-lime-400 px-8 py-3.5 font-display text-2xl font-black tracking-wide text-slate-950 shadow-[0_8px_28px_rgba(74,222,128,0.45)] transition-transform active:scale-95 hover:brightness-105 cursor-pointer"
        >
          <Play className="h-6 w-6 fill-slate-950" />
          <span>{t.play}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenLeaderboard(isAuthenticated ? 'ranking' : 'register')}
          className="flex min-h-[40px] items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-extrabold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 transition-colors hover:text-emerald-200 cursor-pointer"
        >
          <Trophy className="h-3.5 w-3.5 text-amber-300 shrink-0" />
          <span>{isAuthenticated ? t.leaderboardTitle : t.participateInRanking}</span>
        </button>
      </div>
    </div>
  );
}
