import { LanguageCode } from './i18n';

export type GamePhase = 'TITLE_MENU' | 'PLAYING' | 'PAUSED' | 'GAME_OVER';

export type CameraMode = 'chase' | 'topdown';

export type StreetThemeId =
  | 'european'
  | 'chinese'
  | 'oriental'
  | 'arabian'
  | 'japanese'
  | 'latin'
  | 'supermarket'
  | 'christmas'
  | 'african'
  | 'chukotka'
  | 'lunar'
  | 'mars'
  | 'underwater'
  | 'halloween'
  | 'underground'
  | 'subterranean'
  | 'paradise'
  | 'hell';

export type MeatKind = 'ham' | 'kielbasa' | 'sausages' | 'chicken' | 'steak';

export type VeganKind =
  | 'watermelon'
  | 'banana'
  | 'apple'
  | 'carrot'
  | 'tomato'
  | 'cabbage'
  | 'broccoli'
  | 'bouquet';

export type StallSide = 'left' | 'right';

export interface StallItem {
  id: number;
  offsetX: number; // relative to stall center (-26..26)
  offsetZ: number; // relative to stall center (-42..42)
  offsetY: number; // height on counter/rack
  meatKind: MeatKind;
  veganKind: VeganKind;
  transformed: boolean;
  transformProgress: number; // 0..1 pop animation
  transformDelay: number; // seconds remaining before pop
  hanging?: boolean;
}

export interface MeatStall {
  id: number;
  side: StallSide;
  x: number; // world X center (-176 or +176)
  z: number; // world Z along the street
  width: number; // 78
  length: number; // 116
  awningColorA: string;
  awningColorB: string;
  items: StallItem[];
  state: 'meat' | 'transforming' | 'vegan';
  fullyConverted: boolean;
  isFlowerBed?: boolean;
  isOrangeMiracle?: boolean;
  scoreMultiplier?: number;
  butcherAwakened: boolean;
  hasSleepingButcher: boolean;
  pulseTimer: number;
}

export type ButcherState = 'sleeping' | 'alert' | 'chasing';

export interface Butcher {
  id: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  radius: number;
  state: ButcherState;
  alertTimer: number;
  graceTimer: number;
  fallTimer: number;
  fallReason: 'trip' | 'slip' | null;
  sleepPhase: number;
  runCycle: number;
  clubAngle: number;
  clubSwingSpeed: number;
  bumpTimer: number;
  shirtColor: string;
  hairStyle: 'bald' | 'side' | 'hat';
  scale: number;
  stallId: number;
  speedFactor: number;
  isBoss?: boolean;
  damage: number;
}

export interface StreetObstacle {
  id: number;
  x: number;
  z: number;
  radius: number;
  kind: 'barrel' | 'crate';
  hitCooldown: number;
}

export type PickupKind =
  | 'banana'
  | 'tomato'
  | 'apple'
  | 'watermelon'
  | 'carrot'
  | 'giant_strawberry'
  | 'giant_watermelon'
  | 'giant_orange';

export type AnimalKind = 'cow' | 'sheep' | 'chicken' | 'pig' | 'horse';

export interface FreedAnimal {
  id: number;
  kind: AnimalKind;
  x: number;
  z: number;
  vx: number;
  vz: number;
  runCycle: number;
  life: number;
  maxLife: number;
}

export interface RoadPickup {
  id: number;
  x: number;
  z: number;
  radius: number;
  kind: PickupKind;
  state: 'fresh' | 'splat';
  bobPhase: number;
  splatAge: number;
}

export interface OverheadBanner {
  id: number;
  z: number;
  colors: string[];
  swayOffset: number;
}

export interface MagicBeam {
  id: number;
  targetStallId: number;
  targetX: number;
  targetZ: number;
  life: number;
  maxLife: number;
}

export interface Particle {
  x: number;
  z: number;
  y: number;
  vx: number;
  vz: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  shape: 'star' | 'circle' | 'leaf' | 'ring';
  rotation: number;
  rotSpeed: number;
}

export interface FloatingText {
  x: number;
  z: number;
  y: number;
  text: string;
  subText?: string;
  color: string;
  life: number;
  maxLife: number;
  scale: number;
}

export interface Hero {
  x: number;
  z: number;
  targetX: number;
  vx: number;
  radius: number;
  runCycle: number;
  jumpHeight: number;
  jumpProgress: number; // 0 = ground, >0..1 = jumping arc
  boostTimer: number;
  stampedeTimer: number;
  wandGlow: number;
  castTimer: number;
  castTargetX: number;
  castTargetZ: number;
  invulnTimer: number;
  hurtFlash: number;
  lives: number;
  maxLives: number;
}

export interface HudSnapshot {
  score: number;
  bestScore: number;
  transformedCount: number;
  stallsCleared: number;
  chasersCount: number;
  peakChasers: number;
  lives: number;
  maxLives: number;
  combo: number;
  comboProgress: number; // 0..1
  speedLevel: number;
  elapsedSeconds: number;
  cameraMode: CameraMode;
  badgeLevel: number;
  themeIndex: number;
  badgeToastActive: boolean;
  watermelonFrenzy: boolean;
  watermelonProgress: number; // 0..1
}

export interface GameWorld {
  phase: GamePhase;
  language: LanguageCode;
  cameraMode: CameraMode;
  topDownBlend: number; // 0 = 3D chase, 1 = pure top-down
  hero: Hero;
  stalls: MeatStall[];
  butchers: Butcher[];
  obstacles: StreetObstacle[];
  pickups: RoadPickup[];
  animals: FreedAnimal[];
  banners: OverheadBanner[];
  beams: MagicBeam[];
  particles: Particle[];
  floatingTexts: FloatingText[];
  nextId: number;
  nextStallZLeft: number;
  nextStallZRight: number;
  nextObstacleZ: number;
  nextPickupZ: number;
  nextGiantPickupZ: number;
  nextBannerZ: number;
  baseSpeed: number;
  currentSpeed: number;
  elapsedSeconds: number;
  survivalPointAccum: number;
  score: number;
  bestScore: number;
  transformedCount: number;
  stallsCleared: number;
  combo: number;
  comboTimer: number;
  maxComboTime: number;
  peakChasers: number;
  screenShake: number;
  ambientSparkleTimer: number;
  watermelonFrenzyTimer: number;
  watermelonFrenzyDuration: number;
  bossSpawnTimer: number;
  badgeLevel: number;
  themeIndex: number;
  badgeToastTimer: number;
}

export const WORLD = {
  LOGICAL_WIDTH: 450,
  LOGICAL_HEIGHT: 800,
  ROAD_HALF_WIDTH: 128,
  STALL_CENTER_X: 176,
  STALL_WIDTH: 76,
  STALL_LENGTH: 112,
  HERO_SCREEN_Y_RATIO: 0.72,
  SPAWN_AHEAD_Z: 1380,
  DESPAWN_BEHIND_Z: -320,
} as const;

export interface ProjectedPoint {
  sx: number;
  sy: number;
  scale: number;
}

export function projectWorld(
  wx: number,
  worldZ: number,
  heightOffset: number,
  heroZ: number,
  viewW: number,
  viewH: number,
  topDownBlend: number
): ProjectedPoint {
  const dz = worldZ - heroZ;
  const unitScale = viewW / WORLD.LOGICAL_WIDTH;
  const heroScreenY = viewH * WORLD.HERO_SCREEN_Y_RATIO;

  // 3D Arcade Chase projection
  const focal = 600;
  const clampedDz = Math.max(-440, dz);
  const p = focal / Math.max(135, focal + clampedDz * 0.85);
  const chaseX = viewW * 0.5 + wx * p * unitScale;
  const chaseY = heroScreenY - clampedDz * 0.78 * p * (viewH / WORLD.LOGICAL_HEIGHT) - heightOffset * p * unitScale;

  // Pure Top-Down projection
  const topX = viewW * 0.5 + wx * unitScale;
  const topY = heroScreenY - clampedDz * unitScale * 0.92 - heightOffset * 0.22 * unitScale;

  const t = topDownBlend;
  return {
    sx: chaseX + (topX - chaseX) * t,
    sy: chaseY + (topY - chaseY) * t,
    scale: (p + (1 - p) * t) * unitScale,
  };
}
