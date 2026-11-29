export interface LevelTrack {
  bpm: number;
  leadWave: OscillatorType;
  bassWave: OscillatorType;
  bellShimmer?: boolean;
  lead: readonly number[];
  harmony: readonly number[];
  bass: readonly number[];
  drums: readonly ('K' | 'S' | 'H' | 'B' | '.')[];
}

// 8 cheerful arcade tracks — 1 per 100,000-point level (32 eighth-note steps per loop)
export const LEVEL_TRACKS: readonly LevelTrack[] = [
  // Level 0 (0 - 99,999): Old Town Market — Bouncy C Major street arcade
  {
    bpm: 126,
    leadWave: 'triangle',
    bassWave: 'triangle',
    lead: [
      72, 0, 76, 79, 76, 0, 72, 74,
      76, 79, 84, 79, 76, 0, 74, 0,
      72, 74, 76, 79, 81, 0, 79, 76,
      74, 77, 76, 74, 72, 0, 72, 0,
    ],
    harmony: [
      64, 0, 67, 0, 64, 0, 67, 0,
      67, 0, 71, 0, 67, 0, 71, 0,
      69, 0, 72, 0, 65, 0, 69, 0,
      67, 0, 71, 0, 64, 0, 67, 0,
    ],
    bass: [
      48, 0, 55, 0, 48, 0, 55, 0,
      43, 0, 50, 0, 43, 0, 50, 0,
      45, 0, 52, 0, 41, 0, 48, 0,
      43, 0, 50, 0, 48, 55, 48, 0,
    ],
    drums: [
      'K', 'H', 'S', 'H', 'K', 'H', 'S', 'H',
      'K', 'H', 'S', 'H', 'K', 'H', 'S', 'S',
      'K', 'H', 'S', 'H', 'K', 'H', 'S', 'H',
      'K', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 1 (100,000 - 199,999): Chinese Night Market — Bright D Major Pentatonic
  {
    bpm: 132,
    leadWave: 'square',
    bassWave: 'triangle',
    lead: [
      74, 76, 78, 81, 83, 0, 81, 78,
      74, 0, 78, 81, 76, 0, 74, 0,
      78, 81, 83, 86, 83, 81, 78, 76,
      78, 81, 76, 78, 74, 0, 74, 0,
    ],
    harmony: [
      66, 0, 69, 0, 66, 0, 69, 0,
      66, 0, 69, 0, 64, 0, 69, 0,
      71, 0, 74, 0, 69, 0, 74, 0,
      69, 0, 64, 0, 66, 0, 69, 0,
    ],
    bass: [
      38, 0, 45, 0, 38, 0, 45, 0,
      42, 0, 49, 0, 40, 0, 47, 0,
      47, 0, 54, 0, 45, 0, 52, 0,
      40, 0, 45, 0, 38, 45, 38, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'K', 'H', 'S', 'H',
      'B', 'H', 'S', 'H', 'K', 'H', 'S', 'H',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'K', 'H', 'S', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 2 (200,000 - 299,999): Oriental Bazaar — Lively A Mixolydian dance
  {
    bpm: 136,
    leadWave: 'triangle',
    bassWave: 'triangle',
    lead: [
      69, 73, 76, 0, 79, 78, 76, 74,
      73, 74, 76, 73, 71, 0, 69, 0,
      76, 78, 79, 81, 79, 78, 76, 74,
      73, 76, 74, 71, 69, 0, 69, 0,
    ],
    harmony: [
      61, 0, 64, 0, 67, 0, 62, 0,
      64, 0, 67, 0, 64, 0, 61, 0,
      69, 0, 73, 0, 67, 0, 71, 0,
      64, 0, 67, 0, 61, 0, 64, 0,
    ],
    bass: [
      45, 52, 45, 0, 43, 50, 43, 0,
      45, 52, 45, 0, 40, 47, 45, 0,
      45, 52, 45, 0, 43, 50, 43, 0,
      40, 47, 43, 47, 45, 52, 45, 0,
    ],
    drums: [
      'K', 'H', 'S', 'K', 'K', 'H', 'S', 'H',
      'K', 'H', 'S', 'K', 'K', 'H', 'S', 'S',
      'B', 'H', 'S', 'K', 'B', 'H', 'S', 'H',
      'K', 'H', 'S', 'K', 'B', 'S', 'B', 'H',
    ],
  },

  // Level 3 (300,000 - 399,999): Arabian Souk — Energetic E Hijaz chase groove
  {
    bpm: 140,
    leadWave: 'sawtooth',
    bassWave: 'triangle',
    lead: [
      76, 72, 71, 69, 68, 69, 71, 0,
      72, 71, 69, 68, 65, 68, 64, 0,
      76, 77, 80, 77, 76, 72, 71, 69,
      68, 69, 71, 72, 76, 0, 76, 0,
    ],
    harmony: [
      68, 0, 64, 0, 65, 0, 64, 0,
      68, 0, 64, 0, 65, 0, 64, 0,
      68, 0, 71, 0, 69, 0, 65, 0,
      68, 0, 65, 0, 64, 0, 68, 0,
    ],
    bass: [
      40, 47, 40, 52, 41, 48, 41, 0,
      40, 47, 40, 52, 41, 45, 40, 0,
      40, 47, 40, 52, 41, 48, 41, 0,
      44, 48, 47, 41, 40, 47, 40, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'K', 'S', 'H',
      'B', 'H', 'S', 'H', 'K', 'S', 'B', 'H',
      'B', 'H', 'S', 'K', 'B', 'H', 'S', 'H',
      'B', 'S', 'B', 'S', 'B', 'H', 'S', 'S',
    ],
  },

  // Level 4 (400,000 - 499,999): Japanese Market — Upbeat F Major chiptune
  {
    bpm: 144,
    leadWave: 'square',
    bassWave: 'triangle',
    lead: [
      77, 0, 72, 74, 77, 76, 74, 72,
      70, 72, 74, 77, 72, 0, 69, 0,
      74, 76, 77, 81, 79, 77, 76, 74,
      72, 74, 76, 79, 77, 0, 77, 0,
    ],
    harmony: [
      69, 0, 72, 0, 67, 0, 72, 0,
      65, 0, 70, 0, 67, 0, 72, 0,
      70, 0, 74, 0, 69, 0, 72, 0,
      67, 0, 72, 0, 69, 0, 72, 0,
    ],
    bass: [
      41, 53, 41, 0, 43, 55, 43, 0,
      46, 58, 46, 0, 48, 60, 48, 0,
      46, 58, 48, 60, 45, 57, 43, 55,
      48, 60, 48, 55, 41, 53, 41, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'B',
      'K', 'H', 'S', 'H', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'B',
      'K', 'S', 'K', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 5 (500,000 - 599,999): Latin Fiesta Market — Sunny G Major fiesta bounce
  {
    bpm: 148,
    leadWave: 'triangle',
    bassWave: 'triangle',
    lead: [
      79, 76, 74, 0, 79, 76, 74, 72,
      71, 72, 74, 76, 74, 0, 71, 0,
      79, 0, 81, 79, 78, 76, 74, 72,
      74, 76, 78, 81, 79, 0, 79, 0,
    ],
    harmony: [
      71, 0, 67, 0, 72, 0, 67, 0,
      69, 0, 74, 0, 67, 0, 71, 0,
      71, 0, 74, 0, 72, 0, 67, 0,
      69, 0, 74, 0, 71, 0, 74, 0,
    ],
    bass: [
      43, 0, 50, 43, 48, 0, 55, 48,
      50, 0, 57, 50, 43, 0, 50, 0,
      43, 0, 50, 43, 48, 0, 55, 48,
      50, 0, 57, 50, 43, 50, 43, 0,
    ],
    drums: [
      'B', 'H', 'S', 'K', 'H', 'B', 'S', 'H',
      'B', 'H', 'S', 'K', 'H', 'B', 'S', 'S',
      'B', 'H', 'S', 'K', 'H', 'B', 'S', 'H',
      'B', 'S', 'K', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 6 (600,000 - 699,999): Modern Supermarket — Bubbly Bb Major synth-pop
  {
    bpm: 152,
    leadWave: 'square',
    bassWave: 'triangle',
    lead: [
      70, 74, 77, 0, 82, 0, 79, 77,
      75, 74, 72, 74, 75, 77, 72, 0,
      70, 74, 77, 79, 82, 81, 79, 77,
      75, 77, 79, 74, 70, 0, 70, 0,
    ],
    harmony: [
      62, 0, 65, 0, 67, 0, 63, 0,
      67, 0, 63, 0, 65, 0, 69, 0,
      65, 0, 70, 0, 67, 0, 70, 0,
      67, 0, 69, 0, 65, 0, 70, 0,
    ],
    bass: [
      46, 58, 46, 0, 48, 60, 48, 0,
      51, 63, 51, 0, 53, 65, 53, 0,
      46, 58, 46, 0, 43, 55, 43, 0,
      51, 63, 53, 65, 46, 58, 46, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'H', 'S', 'H', 'B', 'S', 'B', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'S', 'B', 'S', 'B', 'H', 'S', 'S',
    ],
  },

  // Level 7 (700,000+): Christmas Fair — Joyful D Major sleigh-bell arcade anthem
  {
    bpm: 156,
    leadWave: 'triangle',
    bassWave: 'triangle',
    bellShimmer: true,
    lead: [
      78, 78, 78, 0, 78, 78, 78, 0,
      78, 81, 74, 76, 78, 0, 0, 0,
      79, 79, 79, 79, 79, 78, 78, 78,
      81, 81, 79, 76, 74, 0, 86, 0,
    ],
    harmony: [
      66, 0, 69, 0, 66, 0, 69, 0,
      66, 0, 69, 0, 66, 0, 69, 0,
      67, 0, 71, 0, 66, 0, 69, 0,
      69, 0, 67, 0, 66, 0, 74, 0,
    ],
    bass: [
      38, 50, 38, 50, 38, 50, 38, 50,
      38, 45, 50, 45, 38, 45, 38, 0,
      43, 55, 43, 55, 38, 50, 38, 50,
      45, 52, 45, 52, 38, 45, 38, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'S', 'B', 'S', 'B', 'H', 'S', 'S',
    ],
  },

  // Level 8 (800,000 - 899,999): African Market — Sunny Kalimba/Marimba Afro-groove
  {
    bpm: 158,
    leadWave: 'triangle',
    bassWave: 'triangle',
    bellShimmer: true,
    lead: [
      72, 76, 79, 0, 81, 79, 76, 72,
      74, 77, 81, 0, 79, 76, 74, 0,
      76, 79, 84, 0, 81, 79, 76, 74,
      72, 76, 79, 74, 72, 0, 72, 0,
    ],
    harmony: [
      64, 0, 67, 0, 69, 0, 64, 0,
      65, 0, 69, 0, 67, 0, 62, 0,
      67, 0, 72, 0, 69, 0, 67, 0,
      64, 0, 67, 0, 64, 0, 67, 0,
    ],
    bass: [
      48, 0, 48, 55, 41, 0, 48, 41,
      43, 0, 50, 43, 48, 0, 55, 0,
      48, 0, 48, 55, 41, 0, 48, 41,
      43, 50, 43, 50, 48, 55, 48, 0,
    ],
    drums: [
      'B', 'H', 'S', 'K', 'H', 'B', 'S', 'H',
      'B', 'H', 'S', 'K', 'H', 'B', 'S', 'S',
      'B', 'H', 'S', 'K', 'H', 'B', 'S', 'H',
      'B', 'S', 'K', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 9 (900,000 - 999,999): Chukotka Arctic Market — Crystalline Northern Lights bounce
  {
    bpm: 160,
    leadWave: 'triangle',
    bassWave: 'sine',
    bellShimmer: true,
    lead: [
      76, 0, 79, 83, 81, 79, 76, 74,
      72, 74, 76, 79, 74, 0, 71, 0,
      76, 79, 83, 86, 84, 83, 81, 79,
      76, 74, 72, 74, 76, 0, 76, 0,
    ],
    harmony: [
      69, 0, 72, 0, 71, 0, 67, 0,
      64, 0, 69, 0, 67, 0, 71, 0,
      69, 0, 72, 0, 71, 0, 67, 0,
      65, 0, 67, 0, 64, 0, 69, 0,
    ],
    bass: [
      45, 52, 45, 0, 43, 50, 43, 0,
      48, 55, 48, 0, 43, 50, 43, 0,
      45, 52, 45, 0, 41, 48, 43, 50,
      48, 55, 43, 50, 45, 52, 45, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'K', 'H', 'S', 'H', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'S', 'K', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 10 (1,000,000 - 1,099,999): Lunar Market — Space-Age Cosmic Synth
  {
    bpm: 162,
    leadWave: 'square',
    bassWave: 'triangle',
    bellShimmer: true,
    lead: [
      74, 81, 79, 81, 86, 0, 84, 81,
      79, 77, 76, 77, 79, 0, 74, 0,
      74, 81, 84, 86, 88, 0, 86, 84,
      81, 79, 77, 76, 74, 0, 74, 0,
    ],
    harmony: [
      62, 0, 69, 0, 65, 0, 69, 0,
      67, 0, 72, 0, 64, 0, 69, 0,
      62, 0, 69, 0, 65, 0, 72, 0,
      69, 0, 64, 0, 62, 0, 69, 0,
    ],
    bass: [
      38, 50, 38, 50, 41, 53, 41, 53,
      43, 55, 43, 55, 45, 57, 45, 0,
      38, 50, 38, 50, 46, 58, 46, 58,
      45, 57, 43, 55, 38, 50, 38, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'B',
      'K', 'H', 'S', 'H', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'B',
      'B', 'S', 'B', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 11 (1,100,000 - 1,199,999): Martian Market — Sci-Fi Red Planet Runner
  {
    bpm: 164,
    leadWave: 'square',
    bassWave: 'triangle',
    lead: [
      76, 79, 83, 0, 84, 83, 79, 76,
      74, 78, 81, 0, 79, 76, 74, 0,
      76, 83, 86, 88, 86, 83, 79, 78,
      76, 79, 81, 83, 88, 0, 76, 0,
    ],
    harmony: [
      64, 0, 67, 0, 71, 0, 67, 0,
      66, 0, 69, 0, 67, 0, 62, 0,
      64, 0, 71, 0, 72, 0, 67, 0,
      66, 0, 71, 0, 64, 0, 67, 0,
    ],
    bass: [
      40, 52, 40, 52, 48, 60, 48, 60,
      42, 54, 42, 54, 47, 59, 47, 0,
      40, 52, 40, 52, 43, 55, 45, 57,
      47, 59, 47, 54, 40, 52, 40, 0,
    ],
    drums: [
      'B', 'H', 'S', 'K', 'B', 'H', 'S', 'H',
      'B', 'H', 'S', 'K', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'K', 'B', 'H', 'S', 'H',
      'B', 'S', 'B', 'S', 'B', 'S', 'B', 'H',
    ],
  },

  // Level 12 (1,200,000 - 1,299,999): Underwater Market — Bubbly Coral Steel-Drum
  {
    bpm: 166,
    leadWave: 'triangle',
    bassWave: 'sine',
    bellShimmer: true,
    lead: [
      79, 83, 86, 0, 84, 83, 79, 76,
      78, 81, 84, 0, 83, 79, 78, 0,
      79, 83, 86, 91, 88, 86, 84, 83,
      81, 79, 78, 81, 79, 0, 79, 0,
    ],
    harmony: [
      71, 0, 74, 0, 72, 0, 67, 0,
      69, 0, 72, 0, 71, 0, 66, 0,
      71, 0, 74, 0, 76, 0, 72, 0,
      69, 0, 74, 0, 71, 0, 74, 0,
    ],
    bass: [
      43, 0, 50, 43, 48, 0, 55, 48,
      50, 0, 57, 50, 43, 0, 50, 0,
      43, 0, 50, 43, 48, 0, 55, 48,
      50, 0, 57, 50, 43, 50, 43, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'K', 'B', 'S', 'H',
      'B', 'H', 'S', 'H', 'K', 'B', 'S', 'S',
      'B', 'H', 'S', 'H', 'K', 'B', 'S', 'H',
      'B', 'S', 'K', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 13 (1,300,000 - 1,399,999): Halloween Market — Playful Spooky Arcade
  {
    bpm: 168,
    leadWave: 'sawtooth',
    bassWave: 'triangle',
    lead: [
      72, 75, 79, 0, 80, 79, 75, 72,
      71, 74, 79, 0, 75, 74, 72, 0,
      72, 75, 79, 84, 83, 79, 75, 74,
      72, 74, 75, 79, 72, 0, 84, 0,
    ],
    harmony: [
      60, 0, 67, 0, 68, 0, 67, 0,
      67, 0, 71, 0, 63, 0, 67, 0,
      60, 0, 67, 0, 71, 0, 67, 0,
      68, 0, 67, 0, 60, 0, 67, 0,
    ],
    bass: [
      36, 48, 36, 48, 44, 56, 44, 56,
      43, 55, 43, 55, 36, 48, 36, 0,
      36, 48, 36, 48, 43, 55, 43, 55,
      44, 56, 43, 55, 36, 48, 36, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'K',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'K',
      'B', 'S', 'B', 'S', 'B', 'H', 'S', 'S',
    ],
  },

  // Level 14 (1,400,000 - 1,499,999): Underground Market — Neon Synthwave Breakbeat
  {
    bpm: 170,
    leadWave: 'square',
    bassWave: 'triangle',
    lead: [
      69, 72, 76, 81, 79, 76, 72, 76,
      67, 71, 74, 79, 76, 0, 74, 0,
      69, 72, 76, 81, 84, 81, 79, 76,
      74, 76, 79, 83, 81, 0, 81, 0,
    ],
    harmony: [
      64, 0, 69, 0, 67, 0, 64, 0,
      62, 0, 67, 0, 64, 0, 67, 0,
      64, 0, 69, 0, 72, 0, 67, 0,
      67, 0, 71, 0, 64, 0, 69, 0,
    ],
    bass: [
      45, 45, 57, 45, 43, 43, 55, 43,
      41, 41, 53, 41, 40, 40, 52, 40,
      45, 45, 57, 45, 48, 48, 60, 48,
      43, 43, 55, 43, 45, 57, 45, 0,
    ],
    drums: [
      'B', 'H', 'S', 'K', 'B', 'K', 'S', 'H',
      'B', 'H', 'S', 'K', 'B', 'K', 'S', 'S',
      'B', 'H', 'S', 'K', 'B', 'K', 'S', 'H',
      'B', 'S', 'B', 'S', 'B', 'S', 'B', 'H',
    ],
  },

  // Level 15 (1,500,000 - 1,599,999): Subterranean Cavern — Crystal Chiptune Echo
  {
    bpm: 172,
    leadWave: 'triangle',
    bassWave: 'triangle',
    bellShimmer: true,
    lead: [
      73, 76, 80, 85, 83, 80, 76, 73,
      71, 75, 78, 83, 80, 0, 78, 0,
      73, 76, 80, 85, 88, 85, 83, 80,
      78, 80, 83, 87, 85, 0, 85, 0,
    ],
    harmony: [
      68, 0, 73, 0, 71, 0, 68, 0,
      66, 0, 71, 0, 68, 0, 71, 0,
      68, 0, 73, 0, 76, 0, 71, 0,
      71, 0, 75, 0, 68, 0, 73, 0,
    ],
    bass: [
      37, 49, 37, 49, 44, 56, 44, 56,
      47, 59, 47, 59, 44, 56, 44, 0,
      37, 49, 37, 49, 40, 52, 42, 54,
      44, 56, 47, 59, 37, 49, 37, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'B',
      'K', 'H', 'S', 'H', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'B',
      'B', 'S', 'K', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 16 (1,600,000 - 1,699,999): Paradise Market — Radiant Celestial Harp Fanfare
  {
    bpm: 174,
    leadWave: 'triangle',
    bassWave: 'sine',
    bellShimmer: true,
    lead: [
      74, 78, 81, 86, 83, 81, 78, 74,
      76, 79, 83, 88, 86, 0, 83, 0,
      86, 83, 81, 78, 79, 81, 83, 86,
      88, 86, 83, 81, 86, 0, 90, 0,
    ],
    harmony: [
      66, 0, 69, 0, 71, 0, 66, 0,
      67, 0, 71, 0, 74, 0, 71, 0,
      74, 0, 71, 0, 67, 0, 71, 0,
      76, 0, 74, 0, 69, 0, 74, 0,
    ],
    bass: [
      38, 50, 45, 50, 47, 59, 47, 59,
      40, 52, 47, 52, 43, 55, 43, 0,
      38, 50, 45, 50, 43, 55, 43, 55,
      45, 57, 45, 57, 38, 50, 38, 0,
    ],
    drums: [
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'S',
      'B', 'H', 'S', 'H', 'B', 'H', 'S', 'H',
      'B', 'S', 'B', 'S', 'B', 'H', 'S', 'H',
    ],
  },

  // Level 17 (1,700,000+): Hell Market — High-Octane Infernal Arcade Shred
  {
    bpm: 178,
    leadWave: 'sawtooth',
    bassWave: 'triangle',
    lead: [
      76, 76, 79, 76, 82, 81, 79, 76,
      76, 76, 79, 76, 83, 82, 81, 79,
      76, 79, 81, 82, 83, 86, 83, 82,
      81, 79, 76, 79, 88, 0, 88, 0,
    ],
    harmony: [
      64, 0, 67, 0, 70, 0, 67, 0,
      64, 0, 67, 0, 71, 0, 67, 0,
      64, 0, 69, 0, 71, 0, 70, 0,
      69, 0, 67, 0, 64, 0, 76, 0,
    ],
    bass: [
      40, 40, 52, 40, 46, 46, 58, 46,
      40, 40, 52, 40, 47, 47, 59, 47,
      40, 40, 52, 40, 43, 43, 55, 43,
      45, 45, 47, 47, 40, 52, 40, 0,
    ],
    drums: [
      'B', 'K', 'S', 'K', 'B', 'K', 'S', 'B',
      'B', 'K', 'S', 'K', 'B', 'S', 'B', 'S',
      'B', 'K', 'S', 'K', 'B', 'K', 'S', 'B',
      'B', 'S', 'B', 'S', 'B', 'S', 'B', 'S',
    ],
  },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class LevelMusicSequencer {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private leadFilter: BiquadFilterNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private timerId: number | null = null;
  private isPlaying = false;
  private muted = false;
  private trackIndex = 0;
  private stepIndex = 0;
  private nextNoteTime = 0;
  private speedRatio = 1;

  private ensureAudioNodes(ctx: AudioContext): boolean {
    if (this.ctx !== ctx) {
      this.ctx = ctx;
      this.musicGain = ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.muted || !this.isPlaying ? 0 : 0.16, ctx.currentTime);
      this.musicGain.connect(ctx.destination);

      this.leadFilter = ctx.createBiquadFilter();
      this.leadFilter.type = 'lowpass';
      this.leadFilter.frequency.setValueAtTime(2400, ctx.currentTime);
      this.leadFilter.Q.setValueAtTime(0.8, ctx.currentTime);
      this.leadFilter.connect(this.musicGain);

      // Short white-noise buffer for hi-hats / snares
      const len = Math.floor(ctx.sampleRate * 0.12);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buf;
    }
    return Boolean(this.musicGain && this.leadFilter);
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setTargetAtTime(
        this.muted || !this.isPlaying ? 0 : 0.16,
        now,
        0.025
      );
    }
    if (this.muted) {
      this.stopTimer();
    } else if (this.isPlaying && this.ctx) {
      this.startTimer();
    }
  }

  public sync(
    ctx: AudioContext | null,
    playing: boolean,
    levelIndex: number,
    currentSpeed: number,
    muted: boolean
  ): void {
    this.muted = muted;
    const nextTrackIndex = Math.max(0, levelIndex) % LEVEL_TRACKS.length;
    const nextSpeedRatio = Math.max(1, currentSpeed / 95);
    this.speedRatio = nextSpeedRatio;

    if (!playing || !ctx) {
      if (this.isPlaying) {
        this.isPlaying = false;
        this.stopTimer();
        if (this.ctx && this.musicGain) {
          this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
        }
      }
      if (!playing && levelIndex === 0) {
        this.trackIndex = 0;
        this.stepIndex = 0;
      }
      return;
    }

    this.ensureAudioNodes(ctx);

    const wasPlaying = this.isPlaying;
    const trackChanged = nextTrackIndex !== this.trackIndex;
    this.isPlaying = true;

    if (trackChanged) {
      this.trackIndex = nextTrackIndex;
      this.stepIndex = 0;
      this.nextNoteTime = Math.max(this.nextNoteTime, ctx.currentTime + 0.03);
    }

    if (this.musicGain) {
      this.musicGain.gain.setTargetAtTime(this.muted ? 0 : 0.16, ctx.currentTime, 0.03);
    }

    if (!wasPlaying && !this.muted) {
      this.nextNoteTime = ctx.currentTime + 0.04;
      this.startTimer();
    } else if (!this.muted && this.timerId === null) {
      this.nextNoteTime = ctx.currentTime + 0.04;
      this.startTimer();
    }
  }

  private startTimer(): void {
    if (this.timerId !== null || typeof window === 'undefined') return;
    this.timerId = window.setInterval(() => {
      this.schedulerTick();
    }, 30);
    this.schedulerTick();
  }

  private stopTimer(): void {
    if (this.timerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private schedulerTick(): void {
    if (!this.isPlaying || this.muted || !this.ctx || this.ctx.state !== 'running') return;

    const scheduleAheadTime = 0.14;
    if (this.nextNoteTime < this.ctx.currentTime - 0.15) {
      this.nextNoteTime = this.ctx.currentTime + 0.02;
    }

    while (this.nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
      const track = LEVEL_TRACKS[this.trackIndex];
      const tempoBoost = 1 + Math.min(0.24, (this.speedRatio - 1) * 0.14);
      const effectiveBpm = track.bpm * tempoBoost;
      const stepDuration = 60 / effectiveBpm / 2; // 8th-note steps

      this.scheduleStep(this.ctx, track, this.stepIndex, this.nextNoteTime, stepDuration);
      this.nextNoteTime += stepDuration;
      this.stepIndex = (this.stepIndex + 1) % track.lead.length;
    }
  }

  private scheduleStep(
    ctx: AudioContext,
    track: LevelTrack,
    step: number,
    time: number,
    stepDur: number
  ): void {
    if (!this.musicGain || !this.leadFilter) return;

    const leadMidi = track.lead[step];
    if (leadMidi > 0) {
      const freq = midiToFreq(leadMidi);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = track.leadWave;
      osc.frequency.setValueAtTime(freq, time);

      const peak = track.leadWave === 'triangle' ? 0.34 : track.leadWave === 'square' ? 0.18 : 0.16;
      const noteLen = Math.min(stepDur * 0.92, 0.24);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.001, time + noteLen);

      osc.connect(gain);
      gain.connect(this.leadFilter);
      osc.start(time);
      osc.stop(time + noteLen + 0.015);

      if (track.bellShimmer) {
        const bellOsc = ctx.createOscillator();
        const bellGain = ctx.createGain();
        bellOsc.type = 'sine';
        bellOsc.frequency.setValueAtTime(freq * 2, time);
        bellGain.gain.setValueAtTime(0.001, time);
        bellGain.gain.linearRampToValueAtTime(0.09, time + 0.008);
        bellGain.gain.exponentialRampToValueAtTime(0.001, time + noteLen * 0.8);
        bellOsc.connect(bellGain);
        bellGain.connect(this.musicGain);
        bellOsc.start(time);
        bellOsc.stop(time + noteLen);
      }
    }

    const harmMidi = track.harmony[step];
    if (harmMidi > 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(harmMidi), time);
      const dur = Math.min(stepDur * 0.78, 0.17);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.11, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.01);
    }

    const bassMidi = track.bass[step];
    if (bassMidi > 0) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = track.bassWave;
      osc.frequency.setValueAtTime(midiToFreq(bassMidi), time);
      const dur = Math.min(stepDur * 0.88, 0.22);
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(0.32, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, time + dur);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.01);
    }

    const drum = track.drums[step];
    if (drum === 'K' || drum === 'B') {
      const kick = ctx.createOscillator();
      const kickGain = ctx.createGain();
      kick.type = 'sine';
      kick.frequency.setValueAtTime(135, time);
      kick.frequency.exponentialRampToValueAtTime(46, time + 0.09);
      kickGain.gain.setValueAtTime(0.36, time);
      kickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);
      kick.connect(kickGain);
      kickGain.connect(this.musicGain);
      kick.start(time);
      kick.stop(time + 0.11);
    }

    if (drum === 'S' && this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1700, time);
      const snareGain = ctx.createGain();
      snareGain.gain.setValueAtTime(0.14, time);
      snareGain.gain.exponentialRampToValueAtTime(0.001, time + 0.08);
      noise.connect(filter);
      filter.connect(snareGain);
      snareGain.connect(this.musicGain);
      noise.start(time);
      noise.stop(time + 0.09);
    }

    if ((drum === 'H' || drum === 'B') && this.noiseBuffer) {
      const hat = ctx.createBufferSource();
      hat.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(6800, time);
      const hatGain = ctx.createGain();
      hatGain.gain.setValueAtTime(track.bellShimmer ? 0.09 : 0.06, time);
      hatGain.gain.exponentialRampToValueAtTime(0.001, time + 0.035);
      hat.connect(hp);
      hp.connect(hatGain);
      hatGain.connect(this.musicGain);
      hat.start(time);
      hat.stop(time + 0.04);
    }
  }
}
