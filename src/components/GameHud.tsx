import { Camera, Globe, Heart, Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  LANGUAGES,
  LanguageCode,
  TRANSLATIONS,
  getBadgeName,
  getLocale,
  getThemeName,
} from '../game/i18n';
import { CameraMode, GamePhase, HudSnapshot } from '../game/types';
import { VeganBadgeIcon } from './VeganBadgeIcon';

interface GameHudProps {
  hud: HudSnapshot;
  phase: GamePhase;
  language: LanguageCode;
  muted: boolean;
  musicMuted: boolean;
  onChangeLanguage: (lang: LanguageCode) => void;
  onToggleCamera: () => void;
  onToggleMute: () => void;
  onToggleMusicMute: () => void;
  onTogglePause: () => void;
}

export function GameHud({
  hud,
  phase,
  language,
  muted,
  musicMuted,
  onChangeLanguage,
  onToggleCamera,
  onToggleMute,
  onToggleMusicMute,
  onTogglePause,
}: GameHudProps) {
  const effectiveMusicMuted = muted || musicMuted;
  const isTopDown = hud.cameraMode === 'topdown';
  const t = TRANSLATIONS[language];
  const locale = getLocale(language);
  const badgeName = getBadgeName(language, hud.badgeLevel);
  const themeName = getThemeName(language, hud.themeIndex);
  const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl;

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="pointer-events-none absolute inset-x-0 top-0 z-20 flex flex-col gap-1.5 p-2.5 sm:p-3"
    >
      {/* Top Row: Lives, Score, Action Controls */}
      <div className="flex items-start justify-between gap-2">
        {/* Left: Lives + Chasers & Converted + Current Badge */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1 rounded-xl bg-slate-950/65 px-2.5 py-1.5 backdrop-blur-sm">
            {Array.from({ length: hud.maxLives }).map((_, i) => {
              const alive = i < hud.lives;
              return (
                <Heart
                  key={i}
                  className={`h-5 w-5 transition-transform duration-200 ${
                    alive
                      ? 'fill-rose-500 text-rose-400 drop-shadow-[0_0_6px_rgba(244,63,94,0.6)] scale-100'
                      : 'fill-slate-700/70 text-slate-600 scale-90'
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-slate-100 backdrop-blur-sm tabular-nums">
            <span title={t.converted} className="text-emerald-300">
              🥬 {hud.transformedCount}
            </span>
            <span className="text-slate-500" aria-hidden="true">
              ·
            </span>
            <span title={t.chasers} className="text-amber-300">
              🍖 {hud.chasersCount}
            </span>
            {hud.badgeLevel > 0 && (
              <>
                <span className="text-slate-500" aria-hidden="true">
                  ·
                </span>
                <span title={badgeName ?? ''} className="flex items-center">
                  <VeganBadgeIcon level={hud.badgeLevel} size={18} />
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleMusicMute}
            aria-label={effectiveMusicMuted ? t.unmuteMusic : t.muteMusic}
            title={effectiveMusicMuted ? t.unmuteMusic : t.muteMusic}
            className={`pointer-events-auto relative mt-0.5 flex min-h-[38px] min-w-[38px] self-start items-center justify-center rounded-xl border border-white/15 backdrop-blur-sm transition-all active:scale-95 cursor-pointer ${
              effectiveMusicMuted
                ? 'bg-slate-950/35 text-slate-300/70 hover:bg-slate-950/55'
                : 'bg-slate-950/45 text-emerald-300/90 hover:bg-slate-950/65'
            }`}
          >
            <Music className="h-4 w-4" />
            {effectiveMusicMuted && (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute h-0.5 w-5 -rotate-45 rounded-full bg-rose-400/90"
              />
            )}
          </button>
        </div>

        {/* Center: Score + Combo + Watermelon Flower Frenzy */}
        <div className="flex flex-col items-center rounded-xl bg-slate-950/70 px-3 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
            {t.score}
          </span>
          <span className="font-display text-xl font-black leading-none text-white tabular-nums sm:text-2xl">
            {hud.score.toLocaleString(locale)}
          </span>
          <span className="mt-0.5 max-w-[125px] truncate text-[10px] font-bold text-slate-300">
            {themeName}
          </span>
          {hud.combo >= 2 && (
            <div className="mt-1 flex w-full flex-col items-center gap-0.5">
              <span className="text-[10px] font-black leading-none text-amber-300 tabular-nums">
                {t.comboLabel} x{hud.combo}
              </span>
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-amber-300 transition-[width] duration-75"
                  style={{ width: `${Math.round(hud.comboProgress * 100)}%` }}
                />
              </div>
            </div>
          )}
          {hud.watermelonFrenzy && (
            <div className="mt-1 flex w-full flex-col items-center gap-0.5">
              <span className="text-[10px] font-black leading-none text-pink-300">
                🌸 {t.flowerFrenzy}
              </span>
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full bg-gradient-to-r from-pink-400 to-emerald-400 transition-[width] duration-75"
                  style={{ width: `${Math.round(hud.watermelonProgress * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Right: Camera Switch, Sound, Pause */}
        <div className="pointer-events-auto flex items-center gap-1">
          <button
            type="button"
            onClick={onToggleCamera}
            aria-label={t.cameraToggle}
            title={isTopDown ? t.cameraTop : t.camera3D}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center gap-1 rounded-xl bg-slate-950/75 px-2 text-xs font-extrabold text-white backdrop-blur-sm transition-transform active:scale-95 hover:bg-slate-900"
          >
            <Camera className="h-4 w-4 text-emerald-400" />
            <span className="whitespace-nowrap">
              {isTopDown ? t.cameraTopShort : t.camera3DShort}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? t.unmute : t.mute}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl bg-slate-950/75 text-white backdrop-blur-sm transition-transform active:scale-95 hover:bg-slate-900"
          >
            {muted ? <VolumeX className="h-4 w-4 text-rose-400" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onTogglePause}
            aria-label={phase === 'PAUSED' ? t.resume : t.pause}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl bg-slate-950/75 text-white backdrop-blur-sm transition-transform active:scale-95 hover:bg-slate-900"
          >
            {phase === 'PAUSED' ? (
              <Play className="h-4 w-4 fill-emerald-400 text-emerald-400" />
            ) : (
              <Pause className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Celebratory 100k Vegan Rank Badge Toast */}
      {hud.badgeToastActive && hud.badgeLevel > 0 && badgeName && (
        <div className="mt-1 flex items-center gap-2.5 self-center rounded-2xl border border-amber-300/45 bg-slate-950/85 px-4 py-2 shadow-xl backdrop-blur-md">
          <VeganBadgeIcon level={hud.badgeLevel} size={34} />
          <div className="flex flex-col text-start">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-300">
              {t.newBadgeUnlocked}
            </span>
            <span className="font-display text-sm font-black text-white">
              {badgeName} · {themeName}
            </span>
          </div>
        </div>
      )}

      {/* Pause Overlay Banner */}
      {phase === 'PAUSED' && (
        <div className="pointer-events-auto mt-20 flex flex-col items-center justify-center gap-4 self-center rounded-3xl bg-slate-950/92 px-8 py-6 text-center shadow-2xl backdrop-blur-md">
          <h2 className="font-display text-2xl font-black tracking-wide text-white">{t.pause}</h2>

          <label className="flex min-h-[40px] items-center gap-2 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-slate-100">
            <Globe className="h-4 w-4 text-emerald-400" />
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

          <button
            type="button"
            onClick={onTogglePause}
            className="min-h-[48px] rounded-2xl bg-emerald-500 px-8 py-3 font-display text-base font-black text-slate-950 shadow-lg shadow-emerald-500/30 transition-transform active:scale-95"
          >
            {t.resume}
          </button>
        </div>
      )}
    </div>
  );
}

export type { CameraMode };
