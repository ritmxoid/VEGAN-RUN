import { RotateCcw, Trophy } from 'lucide-react';
import {
  LANGUAGES,
  LanguageCode,
  TRANSLATIONS,
  getBadgeName,
  getLocale,
} from '../game/i18n';
import { HudSnapshot } from '../game/types';
import type { LeaderboardModalTab } from './LeaderboardModal';
import { VeganBadgeIcon } from './VeganBadgeIcon';

interface GameOverModalProps {
  hud: HudSnapshot;
  language: LanguageCode;
  isAuthenticated: boolean;
  onRestart: () => void;
  onOpenLeaderboard: (tab: LeaderboardModalTab) => void;
}

export function GameOverModal({
  hud,
  language,
  isAuthenticated,
  onRestart,
  onOpenLeaderboard,
}: GameOverModalProps) {
  const t = TRANSLATIONS[language];
  const locale = getLocale(language);
  const badgeName = getBadgeName(language, hud.badgeLevel);
  const isNewRecord = hud.score > 0 && hud.score >= hud.bestScore;
  const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/80 p-5 backdrop-blur-sm"
    >
      <div className="flex w-full max-w-[325px] flex-col items-center rounded-3xl bg-slate-900/95 p-6 text-center shadow-2xl">
        <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-rose-400">
          {t.caughtSubtitle}
        </span>
        <h2 className="font-display mt-1 text-4xl font-black tracking-tight text-white">
          {t.gameOver}
        </h2>

        <div className="mt-4 flex w-full flex-col items-center rounded-2xl bg-slate-950/70 px-4 py-3.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
            {t.finalScore}
          </span>
          <span className="font-display mt-0.5 text-4xl font-black text-emerald-400 tabular-nums">
            {hud.score.toLocaleString(locale)}
          </span>
          <span className="mt-1 text-xs font-bold text-amber-300 tabular-nums">
            {isNewRecord
              ? t.newRecord
              : `${t.bestRecord}: ${hud.bestScore.toLocaleString(locale)}`}
          </span>
        </div>

        {hud.badgeLevel > 0 && badgeName && (
          <div className="mt-3 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-slate-950/60 px-3.5 py-2">
            <VeganBadgeIcon level={hud.badgeLevel} size={32} />
            <div className="flex flex-col text-start">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {t.rankLabel}
              </span>
              <span className="font-display text-sm font-black text-amber-300">{badgeName}</span>
            </div>
          </div>
        )}

        <div className="mt-3 grid w-full grid-cols-3 gap-2 text-center tabular-nums">
          <div className="rounded-xl bg-slate-950/55 px-2 py-2.5">
            <div className="text-lg font-black text-emerald-300">{hud.transformedCount}</div>
            <div className="text-[11px] font-bold text-slate-400">{t.products}</div>
          </div>
          <div className="rounded-xl bg-slate-950/55 px-2 py-2.5">
            <div className="text-lg font-black text-lime-300">{hud.stallsCleared}</div>
            <div className="text-[11px] font-bold text-slate-400">{t.stalls}</div>
          </div>
          <div className="rounded-xl bg-slate-950/55 px-2 py-2.5">
            <div className="text-lg font-black text-amber-300">{hud.peakChasers}</div>
            <div className="text-[11px] font-bold text-slate-400">{t.chasePeak}</div>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-5 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-400 to-lime-400 px-6 py-3 font-display text-xl font-black tracking-wide text-slate-950 shadow-[0_8px_24px_rgba(74,222,128,0.4)] transition-transform active:scale-95 hover:brightness-105 cursor-pointer"
        >
          <RotateCcw className="h-5 w-5 stroke-[2.6]" />
          <span>{t.restart}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenLeaderboard(isAuthenticated ? 'ranking' : 'register')}
          className="mt-2.5 flex min-h-[40px] items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-extrabold text-emerald-300 underline decoration-emerald-400/50 underline-offset-4 transition-colors hover:text-emerald-200 cursor-pointer"
        >
          <Trophy className="h-3.5 w-3.5 text-amber-300 shrink-0" />
          <span>{isAuthenticated ? t.leaderboardTitle : t.participateInRanking}</span>
        </button>
      </div>
    </div>
  );
}
