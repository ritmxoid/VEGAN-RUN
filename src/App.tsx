import { User, onAuthStateChanged } from 'firebase/auth';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GameCanvas } from './components/GameCanvas';
import { GameHud } from './components/GameHud';
import { GameOverModal } from './components/GameOverModal';
import { LeaderboardModal, LeaderboardModalTab } from './components/LeaderboardModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { StartScreen } from './components/StartScreen';
import { auth } from './firebase';
import { soundEngine } from './game/audio';
import { createInitialWorld, getHudSnapshot, startNewRun } from './game/engine';
import { LANGUAGES, LanguageCode, TRANSLATIONS, loadSavedLanguage, saveLanguage } from './game/i18n';
import { GamePhase, GameWorld, HudSnapshot } from './game/types';
import { usePWAInstall } from './hooks/usePWAInstall';
import { submitPlayerScore } from './services/leaderboard';

const MUSIC_MUTE_KEY = 'vegan_run_music_muted_v1';

function loadMusicMuted(): boolean {
  try {
    return localStorage.getItem(MUSIC_MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [language, setLanguage] = useState<LanguageCode>(() => loadSavedLanguage());
  const worldRef = useRef<GameWorld>(createInitialWorld('chase', language));
  const [phase, setPhase] = useState<GamePhase>('TITLE_MENU');
  const [hud, setHud] = useState<HudSnapshot>(() => getHudSnapshot(worldRef.current));
  const [muted, setMuted] = useState(false);
  const [musicMuted, setMusicMuted] = useState<boolean>(() => {
    const initial = loadMusicMuted();
    soundEngine.setMusicMuted(initial);
    return initial;
  });
  const { isInstalled } = usePWAInstall();

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [leaderboardOpen, setLeaderboardOpen] = useState(false);
  const [leaderboardTab, setLeaderboardTab] = useState<LeaderboardModalTab>('register');
  const lastSubmittedRef = useRef<string | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const t = TRANSLATIONS[language];
    const isRtl = LANGUAGES.find((l) => l.code === language)?.rtl;
    document.documentElement.lang = language;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = t.seoTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };
    updateMeta('meta[name="description"]', t.seoDescription);
    updateMeta('meta[property="og:title"]', t.seoTitle);
    updateMeta('meta[property="og:description"]', t.seoDescription);
    updateMeta('meta[name="twitter:title"]', t.seoTitle);
    updateMeta('meta[name="twitter:description"]', t.seoDescription);
  }, [language]);

  // Automatically submit score on Game Over if player is signed in
  useEffect(() => {
    if (phase !== 'GAME_OVER' || !currentUser) return;
    const runSignature = `${currentUser.uid}:${hud.score}:${hud.stallsCleared}:${hud.transformedCount}`;
    if (lastSubmittedRef.current === runSignature) return;
    lastSubmittedRef.current = runSignature;

    void submitPlayerScore(currentUser, {
      score: Math.max(hud.score, hud.bestScore),
      badgeLevel: hud.badgeLevel,
      stallsCleared: hud.stallsCleared,
      transformedCount: hud.transformedCount,
    }).catch(() => {});
  }, [phase, currentUser, hud.score, hud.bestScore, hud.badgeLevel, hud.stallsCleared, hud.transformedCount]);

  const handleChangeLanguage = useCallback((lang: LanguageCode) => {
    setLanguage(lang);
    saveLanguage(lang);
    worldRef.current.language = lang;
  }, []);

  const handlePlay = useCallback(() => {
    soundEngine.unlock();
    startNewRun(worldRef.current);
    setPhase('PLAYING');
    setHud(getHudSnapshot(worldRef.current));
  }, []);

  const handleRestart = useCallback(() => {
    soundEngine.unlock();
    startNewRun(worldRef.current);
    setPhase('PLAYING');
    setHud(getHudSnapshot(worldRef.current));
  }, []);

  const handleToggleCamera = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playCameraToggle();
    const world = worldRef.current;
    world.cameraMode = world.cameraMode === 'chase' ? 'topdown' : 'chase';
    setHud(getHudSnapshot(world));
  }, []);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleToggleMusicMute = useCallback(() => {
    soundEngine.unlock();
    setMusicMuted((prev) => {
      const next = !prev;
      soundEngine.setMusicMuted(next);
      try {
        localStorage.setItem(MUSIC_MUTE_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  const handleTogglePause = useCallback(() => {
    const world = worldRef.current;
    if (world.phase === 'PLAYING') {
      world.phase = 'PAUSED';
      setPhase('PAUSED');
    } else if (world.phase === 'PAUSED') {
      world.phase = 'PLAYING';
      setPhase('PLAYING');
    }
  }, []);

  const handleOpenLeaderboard = useCallback((tab: LeaderboardModalTab) => {
    setLeaderboardTab(tab);
    setLeaderboardOpen(true);
  }, []);

  const pendingStats =
    phase === 'GAME_OVER'
      ? {
          score: Math.max(hud.score, hud.bestScore),
          badgeLevel: hud.badgeLevel,
          stallsCleared: hud.stallsCleared,
          transformedCount: hud.transformedCount,
        }
      : {
          score: hud.bestScore,
          badgeLevel: Math.min(7, Math.floor(hud.bestScore / 100_000)),
          stallsCleared: 0,
          transformedCount: 0,
        };

  return (
    <main className="relative flex h-[100dvh] w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#171d14] via-[#11150f] to-[#0a0d09]">
      {/* 9:16 Vertical Mobile Arcade Viewport (completely borderless fullscreen in installed PWA) */}
      <div
        className={
          isInstalled
            ? 'relative h-full w-full overflow-hidden bg-[#1e241b]'
            : 'relative h-full w-full overflow-hidden bg-[#1e241b] shadow-[0_0_60px_rgba(0,0,0,0.75)] sm:aspect-[9/16] sm:h-[96dvh] sm:max-h-[900px] sm:w-auto sm:rounded-[28px] sm:border sm:border-white/10'
        }
      >
        <GameCanvas
          worldRef={worldRef}
          onHudUpdate={setHud}
          onPhaseChange={setPhase}
          onToggleCameraShortcut={handleToggleCamera}
        />

        {(phase === 'PLAYING' || phase === 'PAUSED') && (
          <GameHud
            hud={hud}
            phase={phase}
            language={language}
            muted={muted}
            musicMuted={musicMuted}
            onChangeLanguage={handleChangeLanguage}
            onToggleCamera={handleToggleCamera}
            onToggleMute={handleToggleMute}
            onToggleMusicMute={handleToggleMusicMute}
            onTogglePause={handleTogglePause}
          />
        )}

        {phase === 'TITLE_MENU' && (
          <StartScreen
            bestScore={hud.bestScore}
            language={language}
            isAuthenticated={Boolean(currentUser)}
            onChangeLanguage={handleChangeLanguage}
            onPlay={handlePlay}
            onOpenLeaderboard={handleOpenLeaderboard}
          />
        )}

        {phase === 'GAME_OVER' && (
          <GameOverModal
            hud={hud}
            language={language}
            isAuthenticated={Boolean(currentUser)}
            onRestart={handleRestart}
            onOpenLeaderboard={handleOpenLeaderboard}
          />
        )}

        <LeaderboardModal
          isOpen={leaderboardOpen}
          initialTab={leaderboardTab}
          language={language}
          currentUser={currentUser}
          pendingStats={pendingStats}
          onClose={() => setLeaderboardOpen(false)}
        />

        <PWAInstallButton language={language} isPlaying={phase === 'PLAYING'} />
      </div>
    </main>
  );
}
