import { useEffect, useRef } from 'react';
import { soundEngine } from '../game/audio';
import {
  castMagicAtStall,
  getHudSnapshot,
  hitTestStall,
  screenXToWorldX,
  updateWorld,
} from '../game/engine';
import { renderGameWorld } from '../game/renderer';
import { GameWorld, HudSnapshot } from '../game/types';

interface GameCanvasProps {
  worldRef: React.MutableRefObject<GameWorld>;
  onHudUpdate: (snapshot: HudSnapshot) => void;
  onPhaseChange: (phase: GameWorld['phase']) => void;
  onToggleCameraShortcut: () => void;
}

export function GameCanvas({
  worldRef,
  onHudUpdate,
  onPhaseChange,
  onToggleCameraShortcut,
}: GameCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const steerPointerIdRef = useRef<number | null>(null);
  const keysHeldRef = useRef<{ left: boolean; right: boolean }>({ left: false, right: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;
    let lastReportedPhase = worldRef.current.phase;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) {
      observer.observe(canvas.parentElement);
    }

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      const world = worldRef.current;

      // Optional keyboard horizontal steering
      if (world.phase === 'PLAYING') {
        const keys = keysHeldRef.current;
        if (keys.left && !keys.right) {
          world.hero.targetX = Math.max(-112, world.hero.targetX - 300 * Math.min(0.05, dt));
        } else if (keys.right && !keys.left) {
          world.hero.targetX = Math.min(112, world.hero.targetX + 300 * Math.min(0.05, dt));
        }
      }

      updateWorld(world, dt);
      soundEngine.syncMusic(
        world.phase === 'PLAYING' && !document.hidden,
        Math.floor(world.score / 100_000),
        world.currentSpeed
      );

      const rect = canvas.getBoundingClientRect();
      renderGameWorld(ctx, world, rect.width, rect.height);

      if (world.phase !== lastReportedPhase) {
        lastReportedPhase = world.phase;
        onPhaseChange(world.phase);
        onHudUpdate(getHudSnapshot(world));
      } else {
        hudSyncAccum += dt;
        if (hudSyncAccum >= 0.08) {
          hudSyncAccum = 0;
          onHudUpdate(getHudSnapshot(world));
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        soundEngine.syncMusic(false, 0, 95);
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      soundEngine.syncMusic(false, 0, 95);
      observer.disconnect();
    };
  }, [worldRef, onHudUpdate, onPhaseChange]);

  // Keyboard support for desktop testing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const world = worldRef.current;
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysHeldRef.current.left = true;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysHeldRef.current.right = true;
      } else if (e.key === ' ' && world.phase === 'PLAYING') {
        e.preventDefault();
        // Zap nearest untransformed stall ahead
        const candidates = world.stalls
          .filter((s) => s.state === 'meat' && s.z > world.hero.z - 80 && s.z < world.hero.z + 550)
          .sort((a, b) => a.z - b.z);
        if (candidates[0]) {
          castMagicAtStall(world, candidates[0]);
        }
      } else if (e.key === 'c' || e.key === 'C') {
        onToggleCameraShortcut();
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        keysHeldRef.current.left = false;
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        keysHeldRef.current.right = false;
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [worldRef, onToggleCameraShortcut]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    soundEngine.unlock();
    const world = worldRef.current;
    if (world.phase !== 'PLAYING') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // 1. Check if player tapped a meat stall to fire magic beam
    const stall = hitTestStall(world, x, y, rect.width, rect.height);
    if (stall) {
      castMagicAtStall(world, stall);
      onHudUpdate(getHudSnapshot(world));
      return;
    }

    // 2. Otherwise track finger to steer hero smoothly left/right
    steerPointerIdRef.current = e.pointerId;
    canvas.setPointerCapture(e.pointerId);
    world.hero.targetX = screenXToWorldX(x, rect.width, rect.height, world.topDownBlend);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const world = worldRef.current;
    if (world.phase !== 'PLAYING') return;
    if (steerPointerIdRef.current !== e.pointerId) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    world.hero.targetX = screenXToWorldX(x, rect.width, rect.height, world.topDownBlend);
  };

  const handlePointerUpOrCancel = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (steerPointerIdRef.current === e.pointerId) {
      steerPointerIdRef.current = null;
    }
  };

  return (
    <canvas
      ref={canvasRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUpOrCancel}
      onPointerCancel={handlePointerUpOrCancel}
      className="block h-full w-full touch-none select-none cursor-pointer"
    />
  );
}
