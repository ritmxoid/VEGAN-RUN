import { soundEngine } from './audio';
import { LanguageCode, TRANSLATIONS, loadSavedLanguage } from './i18n';
import {
  AnimalKind,
  Butcher,
  CameraMode,
  GameWorld,
  HudSnapshot,
  MeatKind,
  MeatStall,
  PickupKind,
  StallItem,
  StallSide,
  VeganKind,
  WORLD,
  projectWorld,
} from './types';

const ANIMAL_KINDS: AnimalKind[] = ['cow', 'sheep', 'chicken', 'pig', 'horse'];

const MEAT_KINDS: MeatKind[] = ['ham', 'kielbasa', 'sausages', 'chicken', 'steak'];
const VEGAN_KINDS: VeganKind[] = [
  'watermelon',
  'banana',
  'apple',
  'carrot',
  'tomato',
  'cabbage',
  'broccoli',
  'bouquet',
];

const AWNING_PALETTES: Array<[string, string]> = [
  ['#D93829', '#FFF5E6'],
  ['#2A8C82', '#FFF7E8'],
  ['#E07A22', '#FFF4DC'],
  ['#C83E4D', '#FDF6EC'],
  ['#3B6E8C', '#F8F4EA'],
];

const SHIRT_COLORS = ['#4A6B5D', '#5B7083', '#8C5E3C', '#6B5B95', '#7A6855'];
const BANNER_PALETTES = [
  ['#E63946', '#F4A261', '#2A9D8F', '#E9C46A'],
  ['#43AA8B', '#F9C74F', '#F3722C', '#90BE6D'],
];

const BEST_SCORE_KEY = 'vegan_run_best_score_v1';

function loadBestScore(): number {
  try {
    const raw = localStorage.getItem(BEST_SCORE_KEY);
    return raw ? Math.max(0, parseInt(raw, 10) || 0) : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(score: number): void {
  try {
    localStorage.setItem(BEST_SCORE_KEY, String(Math.floor(score)));
  } catch {
    // ignore storage failures
  }
}

function randRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function createButcher(
  world: GameWorld,
  x: number,
  z: number,
  stallId: number,
  options?: { isBoss?: boolean; state?: Butcher['state'] }
): Butcher {
  const isBoss = Boolean(options?.isBoss);
  const hairStyles: Array<Butcher['hairStyle']> = ['bald', 'side', 'hat'];
  const butcher: Butcher = {
    id: world.nextId++,
    x,
    z,
    vx: 0,
    vz: 0,
    radius: isBoss ? 38 : 21,
    state: options?.state ?? 'sleeping',
    alertTimer: options?.state === 'alert' ? 0.9 : 0,
    graceTimer: options?.state === 'alert' ? 1.15 : 0,
    fallTimer: 0,
    fallReason: null,
    sleepPhase: randRange(0, Math.PI * 2),
    runCycle: randRange(0, Math.PI * 2),
    clubAngle: 0,
    clubSwingSpeed: randRange(8.5, 11.5),
    bumpTimer: 0,
    shirtColor: isBoss ? '#991B1B' : pickRandom(SHIRT_COLORS),
    hairStyle: isBoss ? 'hat' : pickRandom(hairStyles),
    scale: isBoss ? 2.0 : randRange(0.95, 1.1),
    stallId,
    speedFactor: isBoss ? 1.04 : randRange(0.92, 1.04),
    isBoss,
    damage: isBoss ? 2 : 1,
  };
  world.butchers.push(butcher);
  return butcher;
}

function createStall(world: GameWorld, side: StallSide, z: number): MeatStall {
  const id = world.nextId++;
  const palette = pickRandom(AWNING_PALETTES);
  const x = side === 'left' ? -WORLD.STALL_CENTER_X : WORLD.STALL_CENTER_X;
  const items: StallItem[] = [];

  // 5 to 6 meat items arranged on the counter & hanging rail
  const count = Math.random() < 0.55 ? 6 : 5;
  for (let i = 0; i < count; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const dirToRoad = side === 'left' ? 1 : -1;
    const offsetX = dirToRoad * (col === 0 ? -10 : 14) + randRange(-3, 3);
    const offsetZ = -34 + row * 32 + randRange(-4, 4);
    const hanging = i === 1 || (count === 6 && i === 4);
    items.push({
      id: world.nextId++,
      offsetX,
      offsetZ,
      offsetY: hanging ? 56 : 28,
      meatKind: pickRandom(MEAT_KINDS),
      veganKind: pickRandom(VEGAN_KINDS),
      transformed: false,
      transformProgress: 0,
      transformDelay: 0,
      hanging,
    });
  }

  const hasSleepingButcher = Math.random() < 0.88;
  if (hasSleepingButcher) {
    const butcherX = side === 'left' ? x - 26 : x + 26;
    createButcher(world, butcherX, z + randRange(-12, 12), id, { state: 'sleeping' });
  }

  return {
    id,
    side,
    x,
    z,
    width: WORLD.STALL_WIDTH,
    length: WORLD.STALL_LENGTH,
    awningColorA: palette[0],
    awningColorB: palette[1],
    items,
    state: 'meat',
    fullyConverted: false,
    isFlowerBed: false,
    butcherAwakened: false,
    hasSleepingButcher,
    pulseTimer: randRange(0, Math.PI * 2),
  };
}

export function createInitialWorld(
  cameraMode: CameraMode = 'chase',
  language: LanguageCode = loadSavedLanguage()
): GameWorld {
  const world: GameWorld = {
    phase: 'TITLE_MENU',
    language,
    cameraMode,
    topDownBlend: cameraMode === 'topdown' ? 1 : 0,
    hero: {
      x: 0,
      z: 0,
      targetX: 0,
      vx: 0,
      radius: 17,
      runCycle: 0,
      jumpHeight: 0,
      jumpProgress: 0,
      boostTimer: 0,
      stampedeTimer: 0,
      wandGlow: 1,
      castTimer: 0,
      castTargetX: 0,
      castTargetZ: 0,
      invulnTimer: 0,
      hurtFlash: 0,
      lives: 3,
      maxLives: 3,
    },
    stalls: [],
    butchers: [],
    obstacles: [],
    pickups: [],
    animals: [],
    banners: [],
    beams: [],
    particles: [],
    floatingTexts: [],
    nextId: 1,
    nextStallZLeft: 165,
    nextStallZRight: 255,
    nextObstacleZ: 520,
    nextPickupZ: 340,
    nextGiantPickupZ: 920,
    nextBannerZ: 180,
    baseSpeed: 95,
    currentSpeed: 95,
    elapsedSeconds: 0,
    survivalPointAccum: 0,
    score: 0,
    bestScore: loadBestScore(),
    transformedCount: 0,
    stallsCleared: 0,
    combo: 0,
    comboTimer: 0,
    maxComboTime: 5.5,
    peakChasers: 0,
    screenShake: 0,
    ambientSparkleTimer: 0,
    watermelonFrenzyTimer: 0,
    watermelonFrenzyDuration: 8.5,
    bossSpawnTimer: 5.0,
    badgeLevel: 0,
    themeIndex: 0,
    badgeToastTimer: 0,
  };

  populateWorldAhead(world);
  return world;
}

export function startNewRun(world: GameWorld): void {
  const preservedMode = world.cameraMode;
  const preservedLang = world.language;
  const fresh = createInitialWorld(preservedMode, preservedLang);
  Object.assign(world, fresh);
  world.phase = 'PLAYING';
  world.topDownBlend = preservedMode === 'topdown' ? 1 : 0;
}

const ROAD_PICKUP_KINDS: PickupKind[] = ['banana', 'tomato', 'apple', 'watermelon', 'carrot'];

function populateAheadTo(world: GameWorld, horizonZ: number): void {
  const difficulty = Math.min(2.5, world.elapsedSeconds / 60);

  // Stall spacing tightens gently over time
  const minGap = Math.max(135, 215 - difficulty * 28);
  const maxGap = Math.max(170, 275 - difficulty * 36);

  while (world.nextStallZLeft < horizonZ) {
    world.stalls.push(createStall(world, 'left', world.nextStallZLeft));
    world.nextStallZLeft += randRange(minGap, maxGap);
  }

  while (world.nextStallZRight < horizonZ) {
    world.stalls.push(createStall(world, 'right', world.nextStallZRight));
    world.nextStallZRight += randRange(minGap, maxGap);
  }

  // Overhead banners
  while (world.nextBannerZ < horizonZ) {
    world.banners.push({
      id: world.nextId++,
      z: world.nextBannerZ,
      colors: pickRandom(BANNER_PALETTES),
      swayOffset: randRange(0, Math.PI * 2),
    });
    world.nextBannerZ += randRange(250, 340);
  }

  // Road obstacles (barrels & crates) — trip up butchers while hero leaps over them!
  const obstacleGapMin = Math.max(210, 360 - difficulty * 55);
  const obstacleGapMax = Math.max(290, 490 - difficulty * 75);
  while (world.nextObstacleZ < horizonZ) {
    const laneChoices = [-84, -38, 0, 38, 84];
    const x = pickRandom(laneChoices) + randRange(-10, 10);
    world.obstacles.push({
      id: world.nextId++,
      x,
      z: world.nextObstacleZ,
      radius: 19,
      kind: Math.random() < 0.5 ? 'crate' : 'barrel',
      hitCooldown: 0,
    });
    world.nextObstacleZ += randRange(obstacleGapMin, obstacleGapMax);
  }

  // Road fruit & vegetable pickups
  while (world.nextPickupZ < horizonZ) {
    const laneChoices = [-86, -42, 0, 42, 86];
    const x = pickRandom(laneChoices) + randRange(-8, 8);
    const kind =
      Math.random() < 0.52
        ? Math.random() < 0.55
          ? 'banana'
          : 'tomato'
        : pickRandom(ROAD_PICKUP_KINDS);
    world.pickups.push({
      id: world.nextId++,
      x,
      z: world.nextPickupZ,
      radius: 18,
      kind,
      state: 'fresh',
      bobPhase: randRange(0, Math.PI * 2),
      splatAge: 0,
    });
    world.nextPickupZ += randRange(260, 420);
  }

  // Special 2x Giant Strawberry, Giant Watermelon & Giant Orange with Halo pickups!
  const giantChoices: PickupKind[] = ['giant_strawberry', 'giant_watermelon', 'giant_orange'];
  while (world.nextGiantPickupZ < horizonZ) {
    const laneChoices = [-72, 0, 72];
    const x = pickRandom(laneChoices) + randRange(-10, 10);
    const kind = pickRandom(giantChoices);
    world.pickups.push({
      id: world.nextId++,
      x,
      z: world.nextGiantPickupZ,
      radius: 27,
      kind,
      state: 'fresh',
      bobPhase: randRange(0, Math.PI * 2),
      splatAge: 0,
    });
    world.nextGiantPickupZ += randRange(1250, 1850);
  }
}

function populateWorldAhead(world: GameWorld): void {
  populateAheadTo(world, world.hero.z + WORLD.SPAWN_AHEAD_Z);
}

function spawnMagicBurst(
  world: GameWorld,
  x: number,
  z: number,
  y: number,
  count: number,
  ring = false,
  customColors?: string[]
): void {
  const colors = customColors ?? ['#4ADE80', '#22C55E', '#FACC15', '#A3E635', '#FDE047', '#FFFFFF'];
  if (ring) {
    world.particles.push({
      x,
      z,
      y,
      vx: 0,
      vz: 0,
      vy: 0,
      size: 12,
      color: colors[0],
      life: 0.42,
      maxLife: 0.42,
      shape: 'ring',
      rotation: 0,
      rotSpeed: 0,
    });
  }
  for (let i = 0; i < count; i++) {
    const angle = randRange(0, Math.PI * 2);
    const speed = randRange(35, 130);
    world.particles.push({
      x,
      z,
      y,
      vx: Math.cos(angle) * speed,
      vz: Math.sin(angle) * speed * 0.7,
      vy: randRange(40, 120),
      size: randRange(4, 9),
      color: pickRandom(colors),
      life: randRange(0.35, 0.72),
      maxLife: 0.72,
      shape: Math.random() < 0.35 ? 'leaf' : 'star',
      rotation: randRange(0, Math.PI * 2),
      rotSpeed: randRange(-6, 6),
    });
  }
}

function wakeButcherForStall(
  world: GameWorld,
  stall: MeatStall,
  options?: { forceKnockdownOnRoad?: boolean; alertTime?: number }
): void {
  if (stall.butcherAwakened && !options?.forceKnockdownOnRoad) return;
  stall.butcherAwakened = true;
  let butcher = world.butchers.find((b) => b.stallId === stall.id);

  if (!butcher && options?.forceKnockdownOnRoad) {
    const bx = stall.side === 'left' ? -WORLD.STALL_CENTER_X + 25 : WORLD.STALL_CENTER_X - 25;
    butcher = createButcher(world, bx, stall.z, stall.id, { state: 'chasing' });
  }

  if (!butcher) return;

  if (options?.forceKnockdownOnRoad) {
    // Tumble helplessly onto the street from behind the stall!
    butcher.state = 'chasing';
    butcher.x = stall.side === 'left' ? randRange(-105, -25) : randRange(25, 105);
    butcher.z = stall.z + randRange(-14, 14);
    butcher.vx = stall.side === 'left' ? 40 : -40;
    butcher.vz = 0;
    butcher.fallTimer = 7.5;
    butcher.fallReason = 'slip';
    butcher.graceTimer = 1.0;
    return;
  }

  if (butcher.state === 'sleeping') {
    butcher.state = 'alert';
    butcher.alertTimer = options?.alertTime ?? 0.85;
    butcher.graceTimer = 1.0;
    soundEngine.playButcherWake();
    world.floatingTexts.push({
      x: butcher.x,
      z: butcher.z,
      y: 72,
      text: '!',
      color: '#EF4444',
      life: 0.75,
      maxLife: 0.75,
      scale: 1.35,
    });
  }
}

function getStallsPerSideByScore(score: number): number {
  return Math.min(10, 2 + Math.floor(score / 100_000));
}

function triggerGiantStrawberry(world: GameWorld): void {
  const t = TRANSLATIONS[world.language];
  const hero = world.hero;
  const perSide = getStallsPerSideByScore(world.score);
  populateAheadTo(world, hero.z + 3200);

  const leftStalls = world.stalls
    .filter((s) => s.side === 'left' && s.state === 'meat' && s.z >= hero.z + 125)
    .sort((a, b) => a.z - b.z)
    .slice(0, perSide);

  const rightStalls = world.stalls
    .filter((s) => s.side === 'right' && s.state === 'meat' && s.z >= hero.z + 125)
    .sort((a, b) => a.z - b.z)
    .slice(0, perSide);

  const targets = [...leftStalls, ...rightStalls];
  world.combo += 2;
  world.comboTimer = world.maxComboTime;
  hero.castTimer = 0.65;

  targets.forEach((stall, idx) => {
    stall.state = 'transforming';
    const waveDelay = Math.floor(idx / 2) * 0.045;
    stall.items.forEach((item, itemIdx) => {
      item.transformDelay = waveDelay + itemIdx * 0.018;
    });
    if (idx < 8) {
      world.beams.push({
        id: world.nextId++,
        targetStallId: stall.id,
        targetX: stall.x,
        targetZ: stall.z,
        life: 0.35 + waveDelay,
        maxLife: 0.35 + waveDelay,
      });
    }
    // Simultaneously ALL butchers from these stalls run out ahead!
    wakeButcherForStall(world, stall, { alertTime: 0.55 });
  });

  soundEngine.playStallCleared(world.combo + 2);
  spawnMagicBurst(world, hero.x, hero.z, 34, 24, true, ['#FB7185', '#F43F5E', '#FDE047', '#4ADE80']);
  world.floatingTexts.push({
    x: hero.x,
    z: hero.z,
    y: 86,
    text: t.strawberryText,
    color: '#FB7185',
    life: 1.4,
    maxLife: 1.4,
    scale: 1.35,
  });
}

function triggerGiantWatermelon(world: GameWorld): void {
  const t = TRANSLATIONS[world.language];
  const hero = world.hero;
  const perSide = getStallsPerSideByScore(world.score);
  populateAheadTo(world, hero.z + 3200);

  world.watermelonFrenzyTimer = world.watermelonFrenzyDuration;
  world.combo += 1;
  world.comboTimer = world.maxComboTime;

  const leftAhead = world.stalls
    .filter((s) => s.side === 'left' && s.z >= hero.z + 125)
    .sort((a, b) => a.z - b.z)
    .slice(0, perSide);

  const rightAhead = world.stalls
    .filter((s) => s.side === 'right' && s.z >= hero.z + 125)
    .sort((a, b) => a.z - b.z)
    .slice(0, perSide);

  for (const stall of [...leftAhead, ...rightAhead]) {
    wakeButcherForStall(world, stall, { forceKnockdownOnRoad: true });
    spawnMagicBurst(world, stall.x * 0.5, stall.z, 20, 6, false, ['#4ADE80', '#F472B6', '#FACC15']);
  }

  // Bloom the very first pair ahead immediately into visible 2x flower beds while player taps the rest!
  for (const firstStall of [leftAhead[0], rightAhead[0]]) {
    if (firstStall && firstStall.state === 'meat') {
      firstStall.state = 'transforming';
      firstStall.isFlowerBed = true;
      firstStall.scoreMultiplier = 2;
      firstStall.items.forEach((item, itemIdx) => {
        item.veganKind = 'bouquet';
        item.transformDelay = itemIdx * 0.035;
      });
    }
  }

  soundEngine.playPowerup();
  spawnMagicBurst(world, hero.x, hero.z, 34, 24, true, ['#22C55E', '#4ADE80', '#F472B6', '#FDE047']);
  world.floatingTexts.push({
    x: hero.x,
    z: hero.z,
    y: 86,
    text: t.watermelonText,
    color: '#4ADE80',
    life: 1.5,
    maxLife: 1.5,
    scale: 1.32,
  });
}

function triggerGiantOrange(world: GameWorld): void {
  const t = TRANSLATIONS[world.language];
  const hero = world.hero;
  const perSide = getStallsPerSideByScore(world.score);
  populateAheadTo(world, hero.z + 3200);

  const leftStalls = world.stalls
    .filter((s) => s.side === 'left' && s.state === 'meat' && s.z >= hero.z + 125)
    .sort((a, b) => a.z - b.z)
    .slice(0, perSide);

  const rightStalls = world.stalls
    .filter((s) => s.side === 'right' && s.state === 'meat' && s.z >= hero.z + 125)
    .sort((a, b) => a.z - b.z)
    .slice(0, perSide);

  const targets = [...leftStalls, ...rightStalls];
  const stampedeDuration = Math.min(4.8, 1.35 + perSide * 0.35);

  hero.stampedeTimer = Math.max(hero.stampedeTimer, stampedeDuration);
  hero.invulnTimer = Math.max(hero.invulnTimer, stampedeDuration + 0.45);
  hero.castTimer = 0.65;
  world.combo += 2;
  world.comboTimer = world.maxComboTime;

  targets.forEach((stall, idx) => {
    stall.state = 'transforming';
    stall.isOrangeMiracle = true;
    stall.scoreMultiplier = 3;
    const waveDelay = Math.floor(idx / 2) * 0.05;
    stall.items.forEach((item, itemIdx) => {
      item.transformDelay = waveDelay + itemIdx * 0.015;
    });
    spawnMagicBurst(world, stall.x, stall.z, 34, 10, true, ['#FB923C', '#FDE047', '#FFFFFF', '#4ADE80']);

    // Spawn 2 freed farm animals bursting out of each stall onto the road!
    for (let k = 0; k < 2; k++) {
      const laneX = randRange(-88, 88);
      const startX = stall.side === 'left' ? -115 : 115;
      const aheadOffset = 48 + idx * 14 + k * 24;
      world.animals.push({
        id: world.nextId++,
        kind: pickRandom(ANIMAL_KINDS),
        x: startX,
        z: Math.max(hero.z + aheadOffset, stall.z * 0.35 + hero.z * 0.65),
        vx: (laneX - startX) * 1.4,
        vz: randRange(12, 34),
        runCycle: randRange(0, Math.PI * 2),
        life: stampedeDuration + 0.75,
        maxLife: stampedeDuration + 0.75,
      });
    }
  });

  // Always guarantee a lively front vanguard of animals even if stalls were already cleared
  if (targets.length < 2) {
    for (let k = 0; k < 5; k++) {
      world.animals.push({
        id: world.nextId++,
        kind: ANIMAL_KINDS[k % ANIMAL_KINDS.length],
        x: randRange(-82, 82),
        z: hero.z + 55 + k * 34,
        vx: randRange(-18, 18),
        vz: randRange(15, 36),
        runCycle: randRange(0, Math.PI * 2),
        life: stampedeDuration + 0.75,
        maxLife: stampedeDuration + 0.75,
      });
    }
  }

  soundEngine.playStallCleared(world.combo + 2);
  soundEngine.playPowerup();
  spawnMagicBurst(world, hero.x, hero.z, 38, 28, true, ['#FB923C', '#FACC15', '#FEF08A', '#FFFFFF']);
  world.floatingTexts.push({
    x: hero.x,
    z: hero.z,
    y: 92,
    text: `${t.orangeText} x3!`,
    color: '#FB923C',
    life: 1.55,
    maxLife: 1.55,
    scale: 1.35,
  });
}

export function castMagicAtStall(world: GameWorld, stall: MeatStall): boolean {
  if (world.phase !== 'PLAYING') return false;
  if (stall.state !== 'meat') return false;

  stall.state = 'transforming';
  const flowerBed = world.watermelonFrenzyTimer > 0;
  stall.isFlowerBed = flowerBed;
  if (flowerBed) {
    stall.scoreMultiplier = Math.max(stall.scoreMultiplier ?? 1, 2);
  }

  world.hero.castTimer = 0.32;
  world.hero.castTargetX = stall.x;
  world.hero.castTargetZ = stall.z;

  // Increment combo streak
  world.combo += 1;
  world.comboTimer = world.maxComboTime;

  world.beams.push({
    id: world.nextId++,
    targetStallId: stall.id,
    targetX: stall.x,
    targetZ: stall.z,
    life: 0.28,
    maxLife: 0.28,
  });

  soundEngine.playMagicCast(world.combo);

  // Stagger item transformations; during watermelon frenzy everything turns into lush flower bouquets!
  stall.items.forEach((item, idx) => {
    if (flowerBed) {
      item.veganKind = 'bouquet';
    }
    item.transformDelay = idx * 0.04;
  });

  // Wake up the stall's butcher in comic outrage (unless already tumbled by watermelon!)
  wakeButcherForStall(world, stall);

  // On higher difficulty (after first 30s), adjacent sleeping butchers may also wake up from the noise
  const extraWakeChance = Math.max(0, Math.min(0.4, (world.elapsedSeconds - 30) / 140));
  if (Math.random() < extraWakeChance) {
    const nearby = world.butchers.find(
      (b) => b.state === 'sleeping' && Math.abs(b.z - stall.z) < 240 && b.stallId !== stall.id
    );
    if (nearby) {
      nearby.state = 'alert';
      nearby.alertTimer = 0.85;
      nearby.graceTimer = 1.0;
    }
  }

  return true;
}

export function hitTestStall(
  world: GameWorld,
  tapX: number,
  tapY: number,
  viewW: number,
  viewH: number
): MeatStall | null {
  let bestStall: MeatStall | null = null;
  let bestDist = Infinity;

  for (const stall of world.stalls) {
    if (stall.state !== 'meat') continue;
    const dz = stall.z - world.hero.z;
    if (dz < -150 || dz > 950) continue;

    const frontLeft = projectWorld(
      stall.x - stall.width * 0.55,
      stall.z - stall.length * 0.52,
      36,
      world.hero.z,
      viewW,
      viewH,
      world.topDownBlend
    );
    const backRight = projectWorld(
      stall.x + stall.width * 0.55,
      stall.z + stall.length * 0.52,
      36,
      world.hero.z,
      viewW,
      viewH,
      world.topDownBlend
    );
    const center = projectWorld(
      stall.x,
      stall.z,
      30,
      world.hero.z,
      viewW,
      viewH,
      world.topDownBlend
    );

    const minX = Math.min(frontLeft.sx, backRight.sx) - 24;
    const maxX = Math.max(frontLeft.sx, backRight.sx) + 24;
    const minY = Math.min(frontLeft.sy, backRight.sy) - 42;
    const maxY = Math.max(frontLeft.sy, backRight.sy) + 26;

    if (tapX >= minX && tapX <= maxX && tapY >= minY && tapY <= maxY) {
      const dist = Math.hypot(tapX - center.sx, tapY - center.sy);
      if (dist < bestDist) {
        bestDist = dist;
        bestStall = stall;
      }
    }
  }

  return bestStall;
}

export function screenXToWorldX(
  screenX: number,
  viewW: number,
  viewH: number,
  topDownBlend: number
): number {
  const unitScale = viewW / WORLD.LOGICAL_WIDTH;
  void viewH;
  void topDownBlend;
  const wx = (screenX - viewW * 0.5) / unitScale;
  const limit = WORLD.ROAD_HALF_WIDTH - 16;
  return Math.max(-limit, Math.min(limit, wx));
}

export function getHudSnapshot(world: GameWorld): HudSnapshot {
  const chasersCount = world.butchers.filter((b) => b.state === 'chasing' || b.state === 'alert').length;
  return {
    score: Math.floor(world.score),
    bestScore: Math.floor(world.bestScore),
    transformedCount: world.transformedCount,
    stallsCleared: world.stallsCleared,
    chasersCount,
    peakChasers: world.peakChasers,
    lives: world.hero.lives,
    maxLives: world.hero.maxLives,
    combo: world.combo,
    comboProgress: world.combo > 0 ? Math.max(0, world.comboTimer / world.maxComboTime) : 0,
    speedLevel: Math.round((world.currentSpeed / world.baseSpeed) * 10) / 10,
    elapsedSeconds: Math.floor(world.elapsedSeconds),
    cameraMode: world.cameraMode,
    badgeLevel: world.badgeLevel,
    themeIndex: world.themeIndex,
    badgeToastActive: world.badgeToastTimer > 0,
    watermelonFrenzy: world.watermelonFrenzyTimer > 0,
    watermelonProgress:
      world.watermelonFrenzyTimer > 0
        ? Math.max(0, world.watermelonFrenzyTimer / world.watermelonFrenzyDuration)
        : 0,
  };
}

export function updateWorld(world: GameWorld, rawDt: number): void {
  const dt = Math.min(0.05, Math.max(0.001, rawDt));
  const t = TRANSLATIONS[world.language];

  // Smooth camera transition even when paused or on menu
  const targetBlend = world.cameraMode === 'topdown' ? 1 : 0;
  world.topDownBlend += (targetBlend - world.topDownBlend) * Math.min(1, dt * 8.5);

  if (world.phase === 'TITLE_MENU') {
    world.hero.z += 75 * dt;
    world.hero.runCycle += dt * 7;
    world.hero.wandGlow += dt * 4;
    populateWorldAhead(world);
    cleanupBehind(world);
    return;
  }

  if (world.phase !== 'PLAYING') {
    return;
  }

  world.elapsedSeconds += dt;
  const minutes = world.elapsedSeconds / 60;

  if (world.watermelonFrenzyTimer > 0) {
    world.watermelonFrenzyTimer = Math.max(0, world.watermelonFrenzyTimer - dt);
  }
  if (world.badgeToastTimer > 0) {
    world.badgeToastTimer = Math.max(0, world.badgeToastTimer - dt);
  }

  // Escalating speed gradually every minute (calm start + fruit boost + orange animal stampede!)
  const hero = world.hero;
  if (hero.boostTimer > 0) hero.boostTimer = Math.max(0, hero.boostTimer - dt);
  if (hero.stampedeTimer > 0) hero.stampedeTimer = Math.max(0, hero.stampedeTimer - dt);
  const boostMult = hero.stampedeTimer > 0 ? 2.25 : hero.boostTimer > 0 ? 1.42 : 1.0;
  const basePace = world.baseSpeed * (1 + Math.min(1.75, minutes * 0.28));
  world.currentSpeed = basePace * boostMult;

  // Survival score (+30 per second)
  world.survivalPointAccum += dt;
  if (world.survivalPointAccum >= 1) {
    const ticks = Math.floor(world.survivalPointAccum);
    world.survivalPointAccum -= ticks;
    world.score += ticks * 30;
  }

  // Combo decay
  if (world.combo > 0) {
    world.comboTimer -= dt;
    if (world.comboTimer <= 0) {
      world.combo = 0;
      world.comboTimer = 0;
    }
  }

  if (world.screenShake > 0) {
    world.screenShake = Math.max(0, world.screenShake - dt * 28);
  }

  // Hero movement & vault jump arc
  hero.z += world.currentSpeed * dt;
  const dx = hero.targetX - hero.x;
  const steerSpeed = 14;
  const prevX = hero.x;
  hero.x += dx * Math.min(1, dt * steerSpeed);
  const roadLimit = WORLD.ROAD_HALF_WIDTH - hero.radius - 4;
  hero.x = Math.max(-roadLimit, Math.min(roadLimit, hero.x));
  hero.vx = (hero.x - prevX) / dt;
  const cycleMult = hero.stampedeTimer > 0 ? 1.55 : hero.boostTimer > 0 ? 1.3 : 1;
  hero.runCycle += dt * (9.5 + minutes * 2.2) * cycleMult;
  hero.wandGlow += dt * 6;
  if (hero.castTimer > 0) hero.castTimer = Math.max(0, hero.castTimer - dt);
  if (hero.invulnTimer > 0) hero.invulnTimer = Math.max(0, hero.invulnTimer - dt);
  if (hero.hurtFlash > 0) hero.hurtFlash = Math.max(0, hero.hurtFlash - dt);

  if (hero.jumpProgress > 0) {
    hero.jumpProgress += dt * 2.5;
    if (hero.jumpProgress >= 1) {
      hero.jumpProgress = 0;
      hero.jumpHeight = 0;
    } else {
      hero.jumpHeight = Math.sin(hero.jumpProgress * Math.PI) * 40;
    }
  }

  // Hero ambient wand sparkles
  world.ambientSparkleTimer -= dt;
  if (world.ambientSparkleTimer <= 0) {
    world.ambientSparkleTimer = hero.boostTimer > 0 ? 0.04 : 0.08;
    world.particles.push({
      x: hero.x + 14,
      z: hero.z + 6,
      y: 36 + hero.jumpHeight,
      vx: randRange(-18, 18),
      vz: -world.currentSpeed * 0.25,
      vy: randRange(12, 34),
      size: randRange(2.5, 5),
      color: Math.random() < 0.5 ? '#4ADE80' : '#FDE047',
      life: 0.38,
      maxLife: 0.38,
      shape: Math.random() < 0.3 ? 'leaf' : 'star',
      rotation: randRange(0, Math.PI * 2),
      rotSpeed: randRange(-4, 4),
    });
  }

  // Hero effortlessly leaps OVER crates & barrels!
  for (const obs of world.obstacles) {
    if (obs.hitCooldown > 0) obs.hitCooldown -= dt;
    const dzAhead = obs.z - hero.z;
    if (
      hero.jumpProgress === 0 &&
      dzAhead > -12 &&
      dzAhead < 48 &&
      Math.abs(hero.x - obs.x) < hero.radius + obs.radius + 14
    ) {
      hero.jumpProgress = 0.01;
      hero.jumpHeight = 2;
      soundEngine.playJump();
    }
  }

  // Road fruit, vegetable & giant special pickups!
  for (const p of world.pickups) {
    p.bobPhase += dt * 3.8;
    if (p.state === 'splat') {
      p.splatAge += dt;
      continue;
    }
    const dist = Math.hypot(hero.x - p.x, hero.z - p.z);
    if (dist < hero.radius + p.radius + 8) {
      if (p.kind === 'giant_strawberry') {
        p.state = 'splat';
        p.splatAge = 0;
        triggerGiantStrawberry(world);
        continue;
      }
      if (p.kind === 'giant_watermelon') {
        p.state = 'splat';
        p.splatAge = 0;
        triggerGiantWatermelon(world);
        continue;
      }
      if (p.kind === 'giant_orange') {
        p.state = 'splat';
        p.splatAge = 0;
        triggerGiantOrange(world);
        continue;
      }

      p.state = 'splat';
      p.splatAge = 0;
      hero.boostTimer = 3.2;

      let healed = false;
      if (hero.lives < hero.maxLives) {
        hero.lives += 1;
        healed = true;
      } else {
        world.score += 200;
      }

      soundEngine.playPowerup();
      spawnMagicBurst(world, p.x, p.z, 18, 10, true);
      world.floatingTexts.push({
        x: hero.x,
        z: hero.z,
        y: 70,
        text: healed ? `${t.speedText} +1 ❤️` : `${t.speedText} +200`,
        color: '#4ADE80',
        life: 1.05,
        maxLife: 1.05,
        scale: 1.15,
      });
    }
  }

  // Update stalls & cascade item transformations
  for (const stall of world.stalls) {
    stall.pulseTimer += dt * 4;

    // Gentle auto-wake only after first 15 seconds so start is never chaotic
    const autoWakeRate = Math.max(0, (world.elapsedSeconds - 15) / 60) * 0.45;
    if (
      autoWakeRate > 0 &&
      !stall.butcherAwakened &&
      stall.z < hero.z + 95 &&
      stall.z > hero.z - 20 &&
      Math.random() < dt * autoWakeRate
    ) {
      wakeButcherForStall(world, stall);
    }

    if (stall.state === 'transforming') {
      let allDone = true;
      const stallMult = stall.scoreMultiplier ?? (stall.isFlowerBed ? 2 : 1);

      stall.items.forEach((item, idx) => {
        if (!item.transformed) {
          allDone = false;
          item.transformDelay -= dt;
          if (item.transformDelay <= 0) {
            item.transformed = true;
            item.transformProgress = 0.01;
            world.transformedCount += 1;
            const multiplier = Math.max(1, Math.min(5, world.combo));
            const pts = 55 * multiplier * stallMult;
            world.score += pts;

            soundEngine.playTransformSparkle(idx, world.combo);
            spawnMagicBurst(
              world,
              stall.x + item.offsetX,
              stall.z + item.offsetZ,
              item.offsetY,
              7,
              idx === 0,
              stall.isFlowerBed
                ? ['#F472B6', '#A78BFA', '#4ADE80', '#FDE047']
                : stall.isOrangeMiracle
                  ? ['#FB923C', '#FACC15', '#FFFFFF']
                  : undefined
            );
          }
        } else if (item.transformProgress < 1) {
          allDone = false;
          item.transformProgress = Math.min(1, item.transformProgress + dt * 5.2);
        }
      });

      if (allDone && !stall.fullyConverted) {
        stall.fullyConverted = true;
        stall.state = 'vegan';
        world.stallsCleared += 1;
        const multiplier = Math.max(1, Math.min(5, world.combo));
        const bonus = (380 + (multiplier - 1) * 140) * stallMult;
        world.score += bonus;
        soundEngine.playStallCleared(world.combo);
        spawnMagicBurst(world, stall.x, stall.z, 36, 16, true);

        const subLabel = stall.isOrangeMiracle
          ? '3x!'
          : stall.isFlowerBed
            ? t.flowerBedText
            : world.combo >= 2
              ? `${t.comboLabel} x${world.combo}!`
              : undefined;
        world.floatingTexts.push({
          x: stall.x,
          z: stall.z,
          y: 66,
          text: `+${bonus}`,
          subText: subLabel,
          color: stall.isOrangeMiracle ? '#FB923C' : stall.isFlowerBed ? '#F472B6' : '#FDE047',
          life: 1.05,
          maxLife: 1.05,
          scale: world.combo >= 2 || stall.isFlowerBed || stall.isOrangeMiracle ? 1.28 : 1.05,
        });
      }
    } else if (stall.state === 'vegan') {
      for (const item of stall.items) {
        if (item.transformProgress < 1) {
          item.transformProgress = Math.min(1, item.transformProgress + dt * 5);
        }
      }
    }
  }

  // Boss Butcher (2x size, 2 damage) spawns after 100,000 pts, more often every +100k!
  if (world.score >= 100_000) {
    const bossTier = Math.floor(world.score / 100_000);
    world.bossSpawnTimer -= dt;
    if (world.bossSpawnTimer <= 0) {
      const sideX = Math.random() < 0.5 ? -WORLD.ROAD_HALF_WIDTH + 34 : WORLD.ROAD_HALF_WIDTH - 34;
      const boss = createButcher(world, sideX, hero.z + 230, -1, { isBoss: true, state: 'alert' });
      soundEngine.playButcherWake();
      world.floatingTexts.push({
        x: boss.x,
        z: boss.z,
        y: 108,
        text: t.bossText,
        color: '#EF4444',
        life: 1.25,
        maxLife: 1.25,
        scale: 1.35,
      });
      world.bossSpawnTimer = Math.max(4.5, 14 - (bossTier - 1) * 2.2);
    }
  }

  // Check Vegan Rank Badges (1..7) & Regional/World Street Themes (0..17) every 100,000 points!
  const rawTier = Math.floor(world.score / 100_000);
  const targetBadge = Math.min(7, rawTier);
  const targetTheme = Math.min(17, rawTier);
  if (targetTheme > world.themeIndex || targetBadge > world.badgeLevel) {
    if (targetBadge > world.badgeLevel) {
      world.badgeLevel = targetBadge;
      world.badgeToastTimer = 4.4;
    }
    world.themeIndex = targetTheme;
    soundEngine.playPowerup();
    spawnMagicBurst(world, hero.x, hero.z, 54, 28, true, ['#FDE047', '#4ADE80', '#38BDF8', '#FFFFFF']);
    world.floatingTexts.push({
      x: hero.x,
      z: hero.z,
      y: 96,
      text: t.themes[targetTheme],
      color: '#FDE047',
      life: 1.8,
      maxLife: 1.8,
      scale: 1.28,
    });
  }

  // Update Butcher AI
  const maxActiveChasers = Math.min(18, 3 + Math.floor(minutes * 3.5));
  let activeChasers = 0;

  for (const b of world.butchers) {
    if (b.state === 'sleeping') {
      b.sleepPhase += dt * 2.6;
      continue;
    }

    if (b.graceTimer > 0) b.graceTimer = Math.max(0, b.graceTimer - dt);

    if (b.state === 'alert') {
      activeChasers++;
      b.alertTimer -= dt;
      const roadEntryX = b.x < 0 ? -WORLD.ROAD_HALF_WIDTH + (b.isBoss ? 34 : 24) : WORLD.ROAD_HALF_WIDTH - (b.isBoss ? 34 : 24);
      b.x += (roadEntryX - b.x) * Math.min(1, dt * 4.5);
      b.z += basePace * 0.2 * dt;
      if (b.alertTimer <= 0) {
        b.state = 'chasing';
      }
      continue;
    }

    activeChasers++;
    if (b.bumpTimer > 0) b.bumpTimer = Math.max(0, b.bumpTimer - dt);

    if (b.fallTimer > 0) {
      b.fallTimer = Math.max(0, b.fallTimer - dt);
      b.vx *= Math.pow(0.15, dt);
      b.vz *= Math.pow(0.08, dt);
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      if (b.fallTimer <= 0) {
        b.fallReason = null;
      }
      continue;
    }

    const dzToHero = hero.z - b.z;
    const dxToHero = hero.x - b.x;

    const chasePaceRatio = 0.72 + Math.min(0.45, minutes * 0.14);
    let desiredVx = Math.max(-135, Math.min(135, dxToHero * 1.65));
    let desiredVz: number;

    if (dzToHero > 0) {
      const rubberBand = dzToHero > 235 ? (dzToHero - 235) * 0.6 : 0;
      const stumblePenalty = b.bumpTimer > 0 ? 0.8 : 1.0;
      desiredVz =
        basePace * chasePaceRatio * b.speedFactor * stumblePenalty +
        Math.min(60, rubberBand);
    } else {
      desiredVz = basePace * 0.22;
      desiredVx = Math.max(-155, Math.min(155, dxToHero * 1.8));
    }

    // Clumsy Obstacle Avoidance
    for (const obs of world.obstacles) {
      const ox = b.x - obs.x;
      const oz = b.z - obs.z;
      const dist = Math.hypot(ox, oz);
      const avoidDist = b.radius + obs.radius + 14;
      if (dist < avoidDist && dist > 0.001) {
        const strength = ((avoidDist - dist) / avoidDist) * 115;
        desiredVx += (ox / dist) * strength;
      }
    }

    const accel = 6.2;
    b.vx += (desiredVx - b.vx) * Math.min(1, dt * accel);
    b.vz += (desiredVz - b.vz) * Math.min(1, dt * accel);

    b.x += b.vx * dt;
    b.z += b.vz * dt;

    const curbLimit = WORLD.ROAD_HALF_WIDTH - b.radius;
    if (b.x < -curbLimit) {
      b.x = -curbLimit;
      b.vx = Math.abs(b.vx) * 0.4;
    } else if (b.x > curbLimit) {
      b.x = curbLimit;
      b.vx = -Math.abs(b.vx) * 0.4;
    }

    // Butcher trips & falls over Crates/Barrels
    for (const obs of world.obstacles) {
      const ox = b.x - obs.x;
      const oz = b.z - obs.z;
      const dist = Math.hypot(ox, oz);
      const minD = b.radius + obs.radius - 2;
      if (dist < minD && dist > 0.001) {
        const nx = ox / dist;
        b.x += nx * (minD - dist);
        if (obs.hitCooldown <= 0) {
          obs.hitCooldown = 0.5;
          b.fallTimer = b.isBoss ? 1.1 : 1.45;
          b.fallReason = 'trip';
          b.vz = -18;
          b.vx = nx * 45;
          soundEngine.playSlip();
          spawnMagicBurst(world, b.x, b.z, 24, 6, false);
          world.floatingTexts.push({
            x: b.x,
            z: b.z,
            y: 62,
            text: t.crashText,
            color: '#FBBF24',
            life: 0.75,
            maxLife: 0.75,
            scale: 1.05,
          });
          break;
        }
      }
    }

    if (b.fallTimer > 0) continue;

    // Butcher slips & falls on Road Fruits / Banana Peels / Tomato Splats!
    for (const p of world.pickups) {
      if (
        p.kind === 'giant_strawberry' ||
        p.kind === 'giant_watermelon' ||
        p.kind === 'giant_orange'
      ) {
        continue;
      }
      const dist = Math.hypot(b.x - p.x, b.z - p.z);
      if (dist < b.radius + p.radius) {
        if (p.state === 'fresh') {
          p.state = 'splat';
          p.splatAge = 0;
        }
        b.fallTimer = b.isBoss ? 1.25 : 1.65;
        b.fallReason = 'slip';
        b.vz = -35;
        b.vx = (Math.random() < 0.5 ? -1 : 1) * 75;
        soundEngine.playSlip();
        spawnMagicBurst(world, p.x, p.z, 18, 7, false);
        world.floatingTexts.push({
          x: b.x,
          z: b.z,
          y: 66,
          text: t.oopsText,
          color: '#FDE047',
          life: 0.8,
          maxLife: 0.8,
          scale: 1.15,
        });
        break;
      }
    }

    b.runCycle += dt * (8.5 + minutes * 1.6);
    b.clubAngle = Math.sin(b.runCycle * 1.15) * 0.95;
  }

  if (activeChasers > world.peakChasers) {
    world.peakChasers = activeChasers;
  }

  // Pairwise Crowd Separation & Collisions between active Butchers
  const chasingList = world.butchers.filter((b) => b.state === 'chasing' && b.fallTimer <= 0);
  for (let i = 0; i < chasingList.length; i++) {
    for (let j = i + 1; j < chasingList.length; j++) {
      const a = chasingList[i];
      const b = chasingList[j];
      const dx = b.x - a.x;
      const dz = b.z - a.z;
      const dist = Math.hypot(dx, dz);
      const minDist = a.radius + b.radius + 2;
      if (dist < minDist && dist > 0.001) {
        const overlap = (minDist - dist) * 0.5;
        const nx = dx / dist;
        const nz = dz / dist;
        a.x -= nx * overlap;
        a.z -= nz * overlap;
        b.x += nx * overlap;
        b.z += nz * overlap;

        a.vx -= nx * 55;
        b.vx += nx * 55;
        if (a.bumpTimer <= 0 && b.bumpTimer <= 0 && Math.random() < 0.25) {
          a.bumpTimer = 0.24;
          b.bumpTimer = 0.24;
        }
      }
    }
  }

  // Trim excess distant chasers (never trim bosses unless way behind)
  const allChasing = world.butchers.filter((b) => b.state === 'chasing' && !b.isBoss);
  if (allChasing.length > maxActiveChasers) {
    allChasing.sort((a, b) => a.z - b.z);
    const excess = allChasing.length - maxActiveChasers;
    const toRemoveIds = new Set<number>();
    for (let i = 0; i < excess; i++) {
      if (hero.z - allChasing[i].z > 150) {
        toRemoveIds.add(allChasing[i].id);
      }
    }
    if (toRemoveIds.size > 0) {
      world.butchers = world.butchers.filter((b) => !toRemoveIds.has(b.id));
    }
  }

  // Butcher Bone-Club Hit Detection vs Hero
  if (hero.invulnTimer <= 0 && hero.jumpHeight < 20) {
    for (const b of world.butchers) {
      if (b.state !== 'chasing' || b.fallTimer > 0 || b.graceTimer > 0) continue;
      const dist = Math.hypot(hero.x - b.x, hero.z - b.z);
      if (dist < hero.radius + b.radius * 0.85) {
        hero.lives -= b.damage;
        hero.invulnTimer = 2.0;
        hero.hurtFlash = 0.45;
        world.combo = 0;
        world.comboTimer = 0;
        world.screenShake = b.isBoss ? 16 : 11;
        soundEngine.playHeroHit();

        spawnMagicBurst(world, hero.x, hero.z, 34, 14, true);
        world.floatingTexts.push({
          x: hero.x,
          z: hero.z,
          y: 78,
          text: b.isBoss ? `${t.bonkText} -2 ❤️` : t.bonkText,
          color: '#EF4444',
          life: 0.9,
          maxLife: 0.9,
          scale: 1.35,
        });

        for (const chaser of world.butchers) {
          if (chaser.state === 'chasing') {
            chaser.z -= 115;
            chaser.bumpTimer = 0.6;
          }
        }

        if (hero.lives <= 0) {
          hero.lives = 0;
          world.phase = 'GAME_OVER';
          if (world.score > world.bestScore) {
            world.bestScore = Math.floor(world.score);
            saveBestScore(world.bestScore);
          }
          soundEngine.playGameOver();
        }
        break;
      }
    }
  }

  // Update freed stampeding animals ahead of the hero
  for (const animal of world.animals) {
    animal.life -= dt;
    animal.runCycle += dt * 15;
    const minAheadZ = hero.z + 44;
    const forwardBoost = animal.life < 0.7 ? world.currentSpeed + 190 : world.currentSpeed * 1.03 + animal.vz;
    animal.z = Math.max(minAheadZ, animal.z + forwardBoost * dt);
    animal.x += animal.vx * dt;
    animal.vx *= Math.pow(0.35, dt);
    const laneLimit = WORLD.ROAD_HALF_WIDTH - 22;
    if (animal.x < -laneLimit) {
      animal.x = -laneLimit;
      animal.vx = Math.abs(animal.vx) + 28;
    } else if (animal.x > laneLimit) {
      animal.x = laneLimit;
      animal.vx = -Math.abs(animal.vx) - 28;
    }

    // Stampeding animals bump any chasing butchers out of the way!
    for (const b of world.butchers) {
      if (b.state !== 'chasing' || b.fallTimer > 0) continue;
      if (Math.hypot(animal.x - b.x, animal.z - b.z) < b.radius + 22) {
        b.fallTimer = 1.35;
        b.fallReason = 'trip';
        b.vz = -25;
        b.vx = (b.x >= animal.x ? 1 : -1) * 70;
      }
    }
  }
  world.animals = world.animals.filter((a) => a.life > 0);

  // Update beams
  for (const beam of world.beams) {
    beam.life -= dt;
  }
  world.beams = world.beams.filter((b) => b.life > 0);

  // Update particles
  for (const p of world.particles) {
    p.life -= dt;
    p.x += p.vx * dt;
    p.z += p.vz * dt;
    p.y += p.vy * dt;
    p.vy -= 140 * dt;
    if (p.y < 2) p.y = 2;
    p.rotation += p.rotSpeed * dt;
  }
  world.particles = world.particles.filter((p) => p.life > 0);

  // Update floating texts
  for (const ft of world.floatingTexts) {
    ft.life -= dt;
    ft.y += 38 * dt;
  }
  world.floatingTexts = world.floatingTexts.filter((ft) => ft.life > 0);

  if (world.score > world.bestScore) {
    world.bestScore = Math.floor(world.score);
    saveBestScore(world.bestScore);
  }

  populateWorldAhead(world);
  cleanupBehind(world);
}

function cleanupBehind(world: GameWorld): void {
  const cutoff = world.hero.z + WORLD.DESPAWN_BEHIND_Z;
  world.stalls = world.stalls.filter((s) => s.z > cutoff);
  world.obstacles = world.obstacles.filter((o) => o.z > cutoff);
  world.pickups = world.pickups.filter((p) => p.z > cutoff);
  world.animals = world.animals.filter((a) => a.z > cutoff);
  world.banners = world.banners.filter((b) => b.z > cutoff);
  world.butchers = world.butchers.filter((b) => {
    if (b.state === 'sleeping') return b.z > cutoff;
    return b.z > world.hero.z - 285;
  });
}
