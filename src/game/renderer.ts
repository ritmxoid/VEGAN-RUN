import { TRANSLATIONS } from './i18n';
import {
  Butcher,
  FreedAnimal,
  GameWorld,
  MeatKind,
  MeatStall,
  OverheadBanner,
  RoadPickup,
  StallItem,
  StreetObstacle,
  StreetThemeId,
  VeganKind,
  WORLD,
  projectWorld,
} from './types';

interface ThemePalette {
  id: StreetThemeId;
  skyTop: string;
  skyMid: string;
  skyLow: string;
  skyBottom: string;
  sunGlow: string;
  sidewalkA: string;
  sidewalkB: string;
  roadA: string;
  roadB: string;
  tileLine: string;
  cobbleHighlight: string;
  curbA: string;
  curbB: string;
  counterSide: string;
  counterFront: string;
  counterTop: string;
  counterTopVegan: string;
  counterStroke: string;
  postColor: string;
  awningPairs: Array<[string, string]>;
  butcherShirt: string;
  butcherApron: string;
}

const THEME_PALETTES: ThemePalette[] = [
  {
    id: 'european',
    skyTop: '#78C2F5',
    skyMid: '#F6DDA4',
    skyLow: '#594D43',
    skyBottom: '#473E36',
    sunGlow: 'rgba(255, 245, 200, 0.85)',
    sidewalkA: '#CBB698',
    sidewalkB: '#C1AA8A',
    roadA: '#7D756D',
    roadB: '#736B64',
    tileLine: 'rgba(42, 34, 28, 0.22)',
    cobbleHighlight: 'rgba(255, 245, 225, 0.08)',
    curbA: '#A69888',
    curbB: '#968878',
    counterSide: '#734423',
    counterFront: '#8B542D',
    counterTop: '#B57B45',
    counterTopVegan: '#C99B66',
    counterStroke: '#4A2811',
    postColor: '#522E14',
    awningPairs: [
      ['#D93829', '#FFF5E6'],
      ['#2A8C82', '#FFF7E8'],
      ['#E07A22', '#FFF4DC'],
    ],
    butcherShirt: '#4A6B5D',
    butcherApron: '#F7F3EA',
  },
  {
    id: 'chinese',
    skyTop: '#1E1B4B',
    skyMid: '#991B1B',
    skyLow: '#450A0A',
    skyBottom: '#291515',
    sunGlow: 'rgba(253, 224, 71, 0.72)',
    sidewalkA: '#A8553A',
    sidewalkB: '#96472F',
    roadA: '#44403C',
    roadB: '#383431',
    tileLine: 'rgba(250, 204, 21, 0.16)',
    cobbleHighlight: 'rgba(254, 240, 138, 0.07)',
    curbA: '#B91C1C',
    curbB: '#991B1B',
    counterSide: '#7F1D1D',
    counterFront: '#991B1B',
    counterTop: '#B45309',
    counterTopVegan: '#D97706',
    counterStroke: '#450A0A',
    postColor: '#7F1D1D',
    awningPairs: [
      ['#DC2626', '#FACC15'],
      ['#B91C1C', '#FEF08A'],
    ],
    butcherShirt: '#B91C1C',
    butcherApron: '#FEF3C7',
  },
  {
    id: 'oriental',
    skyTop: '#0E7490',
    skyMid: '#F59E0B',
    skyLow: '#6B4423',
    skyBottom: '#4A2E16',
    sunGlow: 'rgba(253, 230, 138, 0.85)',
    sidewalkA: '#D9B382',
    sidewalkB: '#CDA372',
    roadA: '#9A7B56',
    roadB: '#8C6E4B',
    tileLine: 'rgba(13, 148, 136, 0.22)',
    cobbleHighlight: 'rgba(253, 230, 138, 0.12)',
    curbA: '#0D9488',
    curbB: '#0F766E',
    counterSide: '#78350F',
    counterFront: '#92400E',
    counterTop: '#B45309',
    counterTopVegan: '#D97706',
    counterStroke: '#451A03',
    postColor: '#78350F',
    awningPairs: [
      ['#B45309', '#FDE68A'],
      ['#0F766E', '#FBBF24'],
      ['#9D174D', '#FDE68A'],
    ],
    butcherShirt: '#0F766E',
    butcherApron: '#FFFBEB',
  },
  {
    id: 'arabian',
    skyTop: '#1D4ED8',
    skyMid: '#FB923C',
    skyLow: '#7C5836',
    skyBottom: '#573D24',
    sunGlow: 'rgba(254, 240, 138, 0.9)',
    sidewalkA: '#E7D5B8',
    sidewalkB: '#DEC9A8',
    roadA: '#B89F7D',
    roadB: '#AD9472',
    tileLine: 'rgba(120, 53, 15, 0.2)',
    cobbleHighlight: 'rgba(255, 251, 235, 0.14)',
    curbA: '#1E40AF',
    curbB: '#D97706',
    counterSide: '#92400E',
    counterFront: '#B45309',
    counterTop: '#D97706',
    counterTopVegan: '#F59E0B',
    counterStroke: '#451A03',
    postColor: '#78350F',
    awningPairs: [
      ['#1E40AF', '#FACC15'],
      ['#B91C1C', '#FEF3C7'],
      ['#047857', '#FDE68A'],
    ],
    butcherShirt: '#E2E8F0',
    butcherApron: '#FEF3C7',
  },
  {
    id: 'japanese',
    skyTop: '#312E81',
    skyMid: '#F472B6',
    skyLow: '#334155',
    skyBottom: '#1E293B',
    sunGlow: 'rgba(251, 207, 232, 0.85)',
    sidewalkA: '#CBD5E1',
    sidewalkB: '#BAC6D6',
    roadA: '#475569',
    roadB: '#3E4C5E',
    tileLine: 'rgba(15, 23, 42, 0.28)',
    cobbleHighlight: 'rgba(248, 250, 252, 0.08)',
    curbA: '#DC2626',
    curbB: '#B91C1C',
    counterSide: '#3E2723',
    counterFront: '#4E342E',
    counterTop: '#8D6E63',
    counterTopVegan: '#A1887F',
    counterStroke: '#1E1411',
    postColor: '#3E2723',
    awningPairs: [
      ['#1E3A8A', '#F8FAFC'],
      ['#BE123C', '#FFF1F2'],
      ['#0F766E', '#F0FDFA'],
    ],
    butcherShirt: '#1E3A8A',
    butcherApron: '#F8FAFC',
  },
  {
    id: 'latin',
    skyTop: '#0284C7',
    skyMid: '#2DD4BF',
    skyLow: '#7C3E2A',
    skyBottom: '#582B1D',
    sunGlow: 'rgba(253, 224, 71, 0.88)',
    sidewalkA: '#FDE68A',
    sidewalkB: '#FCD34D',
    roadA: '#9A5B42',
    roadB: '#8D5139',
    tileLine: 'rgba(124, 45, 18, 0.22)',
    cobbleHighlight: 'rgba(254, 249, 195, 0.12)',
    curbA: '#DB2777',
    curbB: '#059669',
    counterSide: '#9A3412',
    counterFront: '#C2410C',
    counterTop: '#EA580C',
    counterTopVegan: '#FB923C',
    counterStroke: '#431407',
    postColor: '#7C2D12',
    awningPairs: [
      ['#E11D48', '#FACC15'],
      ['#059669', '#FB923C'],
      ['#7C3AED', '#2DD4BF'],
    ],
    butcherShirt: '#E11D48',
    butcherApron: '#FEF9C3',
  },
  {
    id: 'supermarket',
    skyTop: '#E0F2FE',
    skyMid: '#CBD5E1',
    skyLow: '#94A3B8',
    skyBottom: '#64748B',
    sunGlow: 'rgba(255, 255, 255, 0.92)',
    sidewalkA: '#F1F5F9',
    sidewalkB: '#E2E8F0',
    roadA: '#CBD5E1',
    roadB: '#E2E8F0',
    tileLine: 'rgba(148, 163, 184, 0.35)',
    cobbleHighlight: 'rgba(255, 255, 255, 0.45)',
    curbA: '#0EA5E9',
    curbB: '#10B981',
    counterSide: '#64748B',
    counterFront: '#94A3B8',
    counterTop: '#E2E8F0',
    counterTopVegan: '#ECFDF5',
    counterStroke: '#334155',
    postColor: '#475569',
    awningPairs: [
      ['#0284C7', '#F8FAFC'],
      ['#059669', '#ECFDF5'],
    ],
    butcherShirt: '#0284C7',
    butcherApron: '#FFFFFF',
  },
  {
    id: 'christmas',
    skyTop: '#0F172A',
    skyMid: '#1E3A5F',
    skyLow: '#334155',
    skyBottom: '#1E293B',
    sunGlow: 'rgba(253, 224, 71, 0.78)',
    sidewalkA: '#E2E8F0',
    sidewalkB: '#F1F5F9',
    roadA: '#64748B',
    roadB: '#52637A',
    tileLine: 'rgba(248, 250, 252, 0.25)',
    cobbleHighlight: 'rgba(255, 255, 255, 0.18)',
    curbA: '#F8FAFC',
    curbB: '#BAE6FD',
    counterSide: '#5C3317',
    counterFront: '#78350F',
    counterTop: '#92400E',
    counterTopVegan: '#B45309',
    counterStroke: '#29150A',
    postColor: '#451A03',
    awningPairs: [
      ['#DC2626', '#16A34A'],
      ['#B91C1C', '#F8FAFC'],
    ],
    butcherShirt: '#DC2626',
    butcherApron: '#F8FAFC',
  },
  {
    id: 'african',
    skyTop: '#C2410C',
    skyMid: '#F59E0B',
    skyLow: '#9A3412',
    skyBottom: '#6B2810',
    sunGlow: 'rgba(254, 240, 138, 0.92)',
    sidewalkA: '#E7B977',
    sidewalkB: '#DDA963',
    roadA: '#A85832',
    roadB: '#994E2B',
    tileLine: 'rgba(120, 53, 15, 0.24)',
    cobbleHighlight: 'rgba(253, 224, 71, 0.14)',
    curbA: '#FACC15',
    curbB: '#16A34A',
    counterSide: '#78350F',
    counterFront: '#92400E',
    counterTop: '#B45309',
    counterTopVegan: '#D97706',
    counterStroke: '#451A03',
    postColor: '#5C2D0E',
    awningPairs: [
      ['#EA580C', '#FEF08A'],
      ['#15803D', '#FACC15'],
      ['#B91C1C', '#FDE68A'],
    ],
    butcherShirt: '#EA580C',
    butcherApron: '#FEF3C7',
  },
  {
    id: 'chukotka',
    skyTop: '#042F2E',
    skyMid: '#0F766E',
    skyLow: '#334155',
    skyBottom: '#1E293B',
    sunGlow: 'rgba(110, 231, 183, 0.65)',
    sidewalkA: '#E0F2FE',
    sidewalkB: '#BAE6FD',
    roadA: '#94A3B8',
    roadB: '#7DD3FC',
    tileLine: 'rgba(255, 255, 255, 0.42)',
    cobbleHighlight: 'rgba(224, 242, 254, 0.3)',
    curbA: '#F8FAFC',
    curbB: '#38BDF8',
    counterSide: '#38BDF8',
    counterFront: '#7DD3FC',
    counterTop: '#BAE6FD',
    counterTopVegan: '#E0F2FE',
    counterStroke: '#0369A1',
    postColor: '#0284C7',
    awningPairs: [
      ['#0284C7', '#F0F9FF'],
      ['#0D9488', '#ECFEFF'],
    ],
    butcherShirt: '#0369A1',
    butcherApron: '#F0F9FF',
  },
  {
    id: 'lunar',
    skyTop: '#020617',
    skyMid: '#0F172A',
    skyLow: '#1E293B',
    skyBottom: '#0F172A',
    sunGlow: 'rgba(147, 197, 253, 0.55)',
    sidewalkA: '#94A3B8',
    sidewalkB: '#8595AA',
    roadA: '#64748B',
    roadB: '#55657B',
    tileLine: 'rgba(226, 232, 240, 0.2)',
    cobbleHighlight: 'rgba(248, 250, 252, 0.14)',
    curbA: '#E2E8F0',
    curbB: '#38BDF8',
    counterSide: '#334155',
    counterFront: '#475569',
    counterTop: '#CBD5E1',
    counterTopVegan: '#E0F2FE',
    counterStroke: '#0F172A',
    postColor: '#94A3B8',
    awningPairs: [
      ['#334155', '#38BDF8'],
      ['#1E293B', '#E2E8F0'],
    ],
    butcherShirt: '#E2E8F0',
    butcherApron: '#38BDF8',
  },
  {
    id: 'mars',
    skyTop: '#451A03',
    skyMid: '#C2410C',
    skyLow: '#7C2D12',
    skyBottom: '#431407',
    sunGlow: 'rgba(253, 186, 116, 0.78)',
    sidewalkA: '#EA580C',
    sidewalkB: '#D94E0A',
    roadA: '#9A3412',
    roadB: '#862B0E',
    tileLine: 'rgba(254, 215, 170, 0.2)',
    cobbleHighlight: 'rgba(251, 146, 60, 0.18)',
    curbA: '#F97316',
    curbB: '#E2E8F0',
    counterSide: '#7C2D12',
    counterFront: '#9A3412',
    counterTop: '#CBD5E1',
    counterTopVegan: '#DCFCE7',
    counterStroke: '#431407',
    postColor: '#CBD5E1',
    awningPairs: [
      ['#EA580C', '#F8FAFC'],
      ['#B91C1C', '#FDBA74'],
    ],
    butcherShirt: '#F97316',
    butcherApron: '#F8FAFC',
  },
  {
    id: 'underwater',
    skyTop: '#082F49',
    skyMid: '#0E7490',
    skyLow: '#115E59',
    skyBottom: '#064E3B',
    sunGlow: 'rgba(103, 232, 249, 0.65)',
    sidewalkA: '#2DD4BF',
    sidewalkB: '#14B8A6',
    roadA: '#0F766E',
    roadB: '#0D9488',
    tileLine: 'rgba(165, 243, 252, 0.25)',
    cobbleHighlight: 'rgba(254, 240, 138, 0.14)',
    curbA: '#F472B6',
    curbB: '#22D3EE',
    counterSide: '#0E7490',
    counterFront: '#0891B2',
    counterTop: '#5EEAD4',
    counterTopVegan: '#99F6E4',
    counterStroke: '#134E4A',
    postColor: '#0F766E',
    awningPairs: [
      ['#06B6D4', '#FDE047'],
      ['#EC4899', '#A5F3FC'],
    ],
    butcherShirt: '#0891B2',
    butcherApron: '#ECFEFF',
  },
  {
    id: 'halloween',
    skyTop: '#0F0720',
    skyMid: '#4C1D95',
    skyLow: '#2E1065',
    skyBottom: '#1A0B2E',
    sunGlow: 'rgba(251, 146, 60, 0.8)',
    sidewalkA: '#4C1D95',
    sidewalkB: '#3B0764',
    roadA: '#312E81',
    roadB: '#252166',
    tileLine: 'rgba(249, 115, 22, 0.25)',
    cobbleHighlight: 'rgba(192, 132, 252, 0.14)',
    curbA: '#F97316',
    curbB: '#A855F7',
    counterSide: '#3B0764',
    counterFront: '#581C87',
    counterTop: '#7E22CE',
    counterTopVegan: '#9333EA',
    counterStroke: '#1E1B4B',
    postColor: '#2E1065',
    awningPairs: [
      ['#F97316', '#18181B'],
      ['#7E22CE', '#FACC15'],
    ],
    butcherShirt: '#7E22CE',
    butcherApron: '#FDBA74',
  },
  {
    id: 'underground',
    skyTop: '#09090B',
    skyMid: '#18181B',
    skyLow: '#27272A',
    skyBottom: '#09090B',
    sunGlow: 'rgba(232, 121, 249, 0.55)',
    sidewalkA: '#27272A',
    sidewalkB: '#1F1F23',
    roadA: '#18181B',
    roadB: '#121215',
    tileLine: 'rgba(34, 211, 238, 0.28)',
    cobbleHighlight: 'rgba(217, 70, 239, 0.16)',
    curbA: '#D946EF',
    curbB: '#06B6D4',
    counterSide: '#18181B',
    counterFront: '#27272A',
    counterTop: '#3F3F46',
    counterTopVegan: '#064E3B',
    counterStroke: '#22D3EE',
    postColor: '#D946EF',
    awningPairs: [
      ['#D946EF', '#18181B'],
      ['#06B6D4', '#27272A'],
    ],
    butcherShirt: '#18181B',
    butcherApron: '#E879F9',
  },
  {
    id: 'subterranean',
    skyTop: '#0C0A09',
    skyMid: '#292524',
    skyLow: '#1C1917',
    skyBottom: '#0C0A09',
    sunGlow: 'rgba(45, 212, 191, 0.55)',
    sidewalkA: '#57534E',
    sidewalkB: '#44403C',
    roadA: '#292524',
    roadB: '#1C1917',
    tileLine: 'rgba(45, 212, 191, 0.28)',
    cobbleHighlight: 'rgba(167, 139, 250, 0.18)',
    curbA: '#2DD4BF',
    curbB: '#A855F7',
    counterSide: '#292524',
    counterFront: '#44403C',
    counterTop: '#57534E',
    counterTopVegan: '#0F766E',
    counterStroke: '#14B8A6',
    postColor: '#57534E',
    awningPairs: [
      ['#0F766E', '#99F6E4'],
      ['#6D28D9', '#DDD6FE'],
    ],
    butcherShirt: '#44403C',
    butcherApron: '#CCFBF1',
  },
  {
    id: 'paradise',
    skyTop: '#38BDF8',
    skyMid: '#BAE6FD',
    skyLow: '#FEF9C3',
    skyBottom: '#FDE68A',
    sunGlow: 'rgba(255, 255, 255, 0.96)',
    sidewalkA: '#FFFFFF',
    sidewalkB: '#F0F9FF',
    roadA: '#FEF9C3',
    roadB: '#FEF08A',
    tileLine: 'rgba(234, 179, 8, 0.32)',
    cobbleHighlight: 'rgba(255, 255, 255, 0.65)',
    curbA: '#FACC15',
    curbB: '#FFFFFF',
    counterSide: '#FDE047',
    counterFront: '#FFFFFF',
    counterTop: '#FEF9C3',
    counterTopVegan: '#DCFCE7',
    counterStroke: '#CA8A04',
    postColor: '#EAB308',
    awningPairs: [
      ['#FACC15', '#FFFFFF'],
      ['#38BDF8', '#FFFFFF'],
    ],
    butcherShirt: '#38BDF8',
    butcherApron: '#FFFFFF',
  },
  {
    id: 'hell',
    skyTop: '#1F0404',
    skyMid: '#7F1D1D',
    skyLow: '#450A0A',
    skyBottom: '#1C0505',
    sunGlow: 'rgba(249, 115, 22, 0.9)',
    sidewalkA: '#3B0A0A',
    sidewalkB: '#2A0707',
    roadA: '#1C1917',
    roadB: '#291515',
    tileLine: 'rgba(249, 115, 22, 0.5)',
    cobbleHighlight: 'rgba(239, 68, 68, 0.24)',
    curbA: '#F97316',
    curbB: '#DC2626',
    counterSide: '#1C1917',
    counterFront: '#450A0A',
    counterTop: '#7F1D1D',
    counterTopVegan: '#166534',
    counterStroke: '#F97316',
    postColor: '#991B1B',
    awningPairs: [
      ['#DC2626', '#F97316'],
      ['#1C1917', '#FACC15'],
    ],
    butcherShirt: '#991B1B',
    butcherApron: '#FDBA74',
  },
];

function getThemePalette(themeIndex: number): ThemePalette {
  const idx = Math.max(0, Math.min(THEME_PALETTES.length - 1, themeIndex));
  return THEME_PALETTES[idx];
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawPolygon(ctx: CanvasRenderingContext2D, pts: Array<{ sx: number; sy: number }>): void {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].sx, pts[0].sy);
  for (let i = 1; i < pts.length; i++) {
    ctx.lineTo(pts[i].sx, pts[i].sy);
  }
  ctx.closePath();
}

function drawMeatIcon(
  ctx: CanvasRenderingContext2D,
  kind: MeatKind,
  x: number,
  y: number,
  s: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (kind === 'ham') {
    // Bone sticking out
    ctx.fillStyle = '#FFF7EB';
    ctx.strokeStyle = '#4A2511';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-12, -3, 12, 6, 2);
    ctx.fill();
    ctx.stroke();
    // Ham body
    ctx.fillStyle = '#D9534F';
    ctx.beginPath();
    ctx.ellipse(2, 0, 11, 8.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Cut face
    ctx.fillStyle = '#F7A8A4';
    ctx.beginPath();
    ctx.ellipse(8, 0, 4.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(8, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'kielbasa') {
    ctx.strokeStyle = '#4A1E15';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#B83B2E';
    ctx.beginPath();
    ctx.arc(0, 2, 10, Math.PI * 1.1, Math.PI * 1.9);
    ctx.lineWidth = 8;
    ctx.strokeStyle = '#B83B2E';
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#4A1E15';
    ctx.beginPath();
    ctx.arc(0, 2, 13.5, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 2, 6.5, Math.PI * 1.12, Math.PI * 1.88);
    ctx.stroke();
  } else if (kind === 'sausages') {
    ctx.strokeStyle = '#4A1E15';
    ctx.lineWidth = 1.8;
    for (let i = -1; i <= 1; i++) {
      ctx.fillStyle = i === 0 ? '#D9483B' : '#C63D31';
      ctx.beginPath();
      ctx.roundRect(i * 6 - 3, -9, 5.5, 17, 2.8);
      ctx.fill();
      ctx.stroke();
    }
  } else if (kind === 'chicken') {
    ctx.strokeStyle = '#5B3214';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#D98236';
    ctx.beginPath();
    ctx.ellipse(0, 1, 10, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Drumsticks
    ctx.fillStyle = '#E69A4B';
    ctx.beginPath();
    ctx.ellipse(-6, -4, 4.5, 3.2, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(6, -4, 4.5, 3.2, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Highlight
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.ellipse(-2, -1, 4, 2, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Steak
    ctx.strokeStyle = '#4E1A18';
    ctx.lineWidth = 2;
    ctx.fillStyle = '#C93B3B';
    ctx.beginPath();
    ctx.moveTo(-10, -3);
    ctx.quadraticCurveTo(-2, -10, 9, -5);
    ctx.quadraticCurveTo(13, 3, 5, 8);
    ctx.quadraticCurveTo(-8, 9, -10, -3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Marbling
    ctx.strokeStyle = '#FFE8E6';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.lineTo(4, 2);
    ctx.moveTo(0, -4);
    ctx.lineTo(6, -1);
    ctx.stroke();
  }

  ctx.restore();
}

function drawVeganIcon(
  ctx: CanvasRenderingContext2D,
  kind: VeganKind,
  x: number,
  y: number,
  s: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (kind === 'watermelon') {
    ctx.fillStyle = '#16A34A';
    ctx.strokeStyle = '#0F4C24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 11.5, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#86EFAC';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 4.5, -7.5);
      ctx.quadraticCurveTo(i * 5.5 + 1, 0, i * 4.5, 7.5);
      ctx.stroke();
    }
  } else if (kind === 'banana') {
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#713F12';
    ctx.lineWidth = 1.8;
    for (let i = 0; i < 2; i++) {
      ctx.save();
      ctx.translate(i * 3 - 2, i * 2 - 1);
      ctx.beginPath();
      ctx.moveTo(-8, -5);
      ctx.quadraticCurveTo(0, 8, 9, -3);
      ctx.quadraticCurveTo(2, 11, -9, -1);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  } else if (kind === 'apple') {
    ctx.fillStyle = '#EF4444';
    ctx.strokeStyle = '#7F1D1D';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 1, 8.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Leaf
    ctx.fillStyle = '#22C55E';
    ctx.beginPath();
    ctx.ellipse(4, -8, 4.5, 2.3, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.arc(-3, -2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'carrot') {
    ctx.fillStyle = '#F97316';
    ctx.strokeStyle = '#7C2D12';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-5, -6);
    ctx.lineTo(5, -6);
    ctx.lineTo(0, 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Greens
    ctx.strokeStyle = '#16A34A';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.lineTo(-4, -12);
    ctx.moveTo(0, -6);
    ctx.lineTo(0, -13);
    ctx.moveTo(0, -6);
    ctx.lineTo(4, -12);
    ctx.stroke();
  } else if (kind === 'tomato') {
    ctx.fillStyle = '#DC2626';
    ctx.strokeStyle = '#7F1D1D';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 1, 9, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#15803D';
    ctx.beginPath();
    ctx.moveTo(-4, -5);
    ctx.lineTo(0, -8);
    ctx.lineTo(4, -5);
    ctx.lineTo(0, -3);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'cabbage') {
    ctx.fillStyle = '#4ADE80';
    ctx.strokeStyle = '#14532D';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#166534';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(-2, -1, 5, 0.2, Math.PI * 1.4);
    ctx.stroke();
  } else if (kind === 'broccoli') {
    ctx.fillStyle = '#84CC16';
    ctx.strokeStyle = '#365314';
    ctx.lineWidth = 1.8;
    ctx.fillRect(-3, 1, 6, 8);
    ctx.strokeRect(-3, 1, 6, 8);
    ctx.fillStyle = '#15803D';
    const puffs = [
      [-5, -2],
      [5, -2],
      [0, -6],
    ];
    for (const [px, py] of puffs) {
      ctx.beginPath();
      ctx.arc(px, py, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Beautiful Flower Bouquet
    ctx.fillStyle = '#FDE68A';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, -1);
    ctx.lineTo(6, -1);
    ctx.lineTo(0, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    const blooms: Array<[number, number, string]> = [
      [-5, -5, '#F472B6'],
      [5, -5, '#A78BFA'],
      [0, -9, '#FB7185'],
    ];
    for (const [bx, by, col] of blooms) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(bx, by, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawStreetAndBackground(
  ctx: CanvasRenderingContext2D,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend, themeIndex, elapsedSeconds } = world;
  const theme = getThemePalette(themeIndex);

  // Sky / backdrop gradient (visible near horizon in 3D chase mode)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
  skyGrad.addColorStop(0, theme.skyTop);
  skyGrad.addColorStop(0.28, theme.skyMid);
  skyGrad.addColorStop(0.55, theme.skyLow);
  skyGrad.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewW, viewH);

  // Twinkling stars in Christmas, Lunar, Halloween; Aurora Borealis in Chukotka; Underwater sunbeams
  if (topDownBlend < 0.85) {
    if (theme.id === 'christmas' || theme.id === 'lunar' || theme.id === 'halloween') {
      ctx.save();
      const starCount = theme.id === 'lunar' ? 32 : 18;
      for (let i = 0; i < starCount; i++) {
        const sx = ((i * 97 + 31) % 100) * 0.01 * viewW;
        const sy = ((i * 53 + 11) % 26) * 0.01 * viewH;
        const alpha = 0.4 + 0.5 * Math.abs(Math.sin(elapsedSeconds * 2.5 + i));
        ctx.fillStyle =
          theme.id === 'halloween'
            ? `rgba(253, 186, 116, ${alpha})`
            : `rgba(255, 255, 235, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, i % 2 === 0 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else if (theme.id === 'chukotka') {
      // Shimmering Aurora Borealis ribbons
      ctx.save();
      for (let r = 0; r < 2; r++) {
        const waveY = viewH * (0.09 + r * 0.05);
        const auroraGrad = ctx.createLinearGradient(0, waveY - 26, viewW, waveY + 26);
        auroraGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
        auroraGrad.addColorStop(0.35, r === 0 ? 'rgba(52, 211, 153, 0.45)' : 'rgba(167, 139, 250, 0.4)');
        auroraGrad.addColorStop(0.65, 'rgba(34, 211, 238, 0.45)');
        auroraGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.strokeStyle = auroraGrad;
        ctx.lineWidth = 18;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let px = 0; px <= viewW; px += 24) {
          const py = waveY + Math.sin(px * 0.018 + elapsedSeconds * 1.4 + r * 2) * 14;
          if (px === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    } else if (theme.id === 'underwater') {
      // Shimmering underwater caustic light shafts
      ctx.save();
      for (let r = 0; r < 4; r++) {
        const rx = viewW * (0.14 + r * 0.24) + Math.sin(elapsedSeconds * 0.9 + r) * 18;
        const rayGrad = ctx.createLinearGradient(rx, 0, rx + 35, viewH * 0.42);
        rayGrad.addColorStop(0, 'rgba(165, 243, 252, 0.28)');
        rayGrad.addColorStop(1, 'rgba(165, 243, 252, 0)');
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(rx - 14, 0);
        ctx.lineTo(rx + 18, 0);
        ctx.lineTo(rx + 65, viewH * 0.42);
        ctx.lineTo(rx - 30, viewH * 0.42);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  }

  // Draw street & sidewalks as horizontal strips from far to near
  const stripStartZ = hero.z - 280;
  const stripEndZ = hero.z + WORLD.SPAWN_AHEAD_Z;
  const stepZ = 56;
  const firstStep = Math.floor(stripStartZ / stepZ) * stepZ;

  for (let z = stripEndZ; z >= firstStep; z -= stepZ) {
    const zNext = z + stepZ;
    const pLeftFar = projectWorld(-245, zNext, 0, hero.z, viewW, viewH, topDownBlend);
    const pRightFar = projectWorld(245, zNext, 0, hero.z, viewW, viewH, topDownBlend);
    const pLeftNear = projectWorld(-245, z, 0, hero.z, viewW, viewH, topDownBlend);
    const pRightNear = projectWorld(245, z, 0, hero.z, viewW, viewH, topDownBlend);

    // Sidewalks
    const isAlt = Math.abs(Math.round(z / stepZ)) % 2 === 0;
    ctx.fillStyle = isAlt ? theme.sidewalkA : theme.sidewalkB;
    drawPolygon(ctx, [pLeftFar, pRightFar, pRightNear, pLeftNear]);
    ctx.fill();

    // Road bed
    const rLeftFar = projectWorld(-WORLD.ROAD_HALF_WIDTH, zNext, 0, hero.z, viewW, viewH, topDownBlend);
    const rRightFar = projectWorld(WORLD.ROAD_HALF_WIDTH, zNext, 0, hero.z, viewW, viewH, topDownBlend);
    const rLeftNear = projectWorld(-WORLD.ROAD_HALF_WIDTH, z, 0, hero.z, viewW, viewH, topDownBlend);
    const rRightNear = projectWorld(WORLD.ROAD_HALF_WIDTH, z, 0, hero.z, viewW, viewH, topDownBlend);

    ctx.fillStyle = isAlt ? theme.roadA : theme.roadB;
    drawPolygon(ctx, [rLeftFar, rRightFar, rRightNear, rLeftNear]);
    ctx.fill();

    // Horizontal stone/tile joints
    ctx.strokeStyle = theme.tileLine;
    ctx.lineWidth = Math.max(1, rLeftNear.scale * 1.3);
    ctx.beginPath();
    ctx.moveTo(rLeftNear.sx, rLeftNear.sy);
    ctx.lineTo(rRightNear.sx, rRightNear.sy);
    ctx.stroke();

    // Alternating tiles or theme-specific road lanes (supermarket glossy, underground neon, hell magma, paradise gold)
    if (
      theme.id === 'supermarket' ||
      theme.id === 'underground' ||
      theme.id === 'paradise' ||
      theme.id === 'hell'
    ) {
      const laneColor =
        theme.id === 'underground'
          ? 'rgba(34, 211, 238, 0.35)'
          : theme.id === 'paradise'
            ? 'rgba(250, 204, 21, 0.35)'
            : theme.id === 'hell'
              ? 'rgba(249, 115, 22, 0.45)'
              : 'rgba(16, 185, 129, 0.26)';
      const mL1 = projectWorld(-44, zNext, 0, hero.z, viewW, viewH, topDownBlend);
      const mR1 = projectWorld(-40, zNext, 0, hero.z, viewW, viewH, topDownBlend);
      const mR2 = projectWorld(-40, z, 0, hero.z, viewW, viewH, topDownBlend);
      const mL2 = projectWorld(-44, z, 0, hero.z, viewW, viewH, topDownBlend);
      ctx.fillStyle = laneColor;
      drawPolygon(ctx, [mL1, mR1, mR2, mL2]);
      ctx.fill();

      const nL1 = projectWorld(40, zNext, 0, hero.z, viewW, viewH, topDownBlend);
      const nR1 = projectWorld(44, zNext, 0, hero.z, viewW, viewH, topDownBlend);
      const nR2 = projectWorld(44, z, 0, hero.z, viewW, viewH, topDownBlend);
      const nL2 = projectWorld(40, z, 0, hero.z, viewW, viewH, topDownBlend);
      drawPolygon(ctx, [nL1, nR1, nR2, nL2]);
      ctx.fill();
    } else {
      const laneOffset = isAlt ? 0 : 32;
      for (let cx = -96 + laneOffset; cx <= 96; cx += 64) {
        const cA = projectWorld(cx - 14, z + 14, 0, hero.z, viewW, viewH, topDownBlend);
        const cB = projectWorld(cx + 14, z + 14, 0, hero.z, viewW, viewH, topDownBlend);
        const cC = projectWorld(cx + 14, z + 38, 0, hero.z, viewW, viewH, topDownBlend);
        const cD = projectWorld(cx - 14, z + 38, 0, hero.z, viewW, viewH, topDownBlend);
        ctx.fillStyle = theme.cobbleHighlight;
        drawPolygon(ctx, [cA, cB, cC, cD]);
        ctx.fill();
      }
    }

    // Raised curbs
    const curbW = 8;
    const cl1 = projectWorld(-WORLD.ROAD_HALF_WIDTH - curbW, zNext, 4, hero.z, viewW, viewH, topDownBlend);
    const cl2 = projectWorld(-WORLD.ROAD_HALF_WIDTH, zNext, 4, hero.z, viewW, viewH, topDownBlend);
    const cl3 = projectWorld(-WORLD.ROAD_HALF_WIDTH, z, 4, hero.z, viewW, viewH, topDownBlend);
    const cl4 = projectWorld(-WORLD.ROAD_HALF_WIDTH - curbW, z, 4, hero.z, viewW, viewH, topDownBlend);
    ctx.fillStyle = isAlt ? theme.curbA : theme.curbB;
    drawPolygon(ctx, [cl1, cl2, cl3, cl4]);
    ctx.fill();

    const cr1 = projectWorld(WORLD.ROAD_HALF_WIDTH, zNext, 4, hero.z, viewW, viewH, topDownBlend);
    const cr2 = projectWorld(WORLD.ROAD_HALF_WIDTH + curbW, zNext, 4, hero.z, viewW, viewH, topDownBlend);
    const cr3 = projectWorld(WORLD.ROAD_HALF_WIDTH + curbW, z, 4, hero.z, viewW, viewH, topDownBlend);
    const cr4 = projectWorld(WORLD.ROAD_HALF_WIDTH, z, 4, hero.z, viewW, viewH, topDownBlend);
    drawPolygon(ctx, [cr1, cr2, cr3, cr4]);
    ctx.fill();
  }

  // Regional Distant Skyline Silhouette in 3D chase view
  if (topDownBlend < 0.85) {
    const alpha = 1 - topDownBlend / 0.85;
    ctx.save();
    ctx.globalAlpha = alpha;
    const horizonPt = projectWorld(0, hero.z + 1350, 0, hero.z, viewW, viewH, topDownBlend);
    const hy = horizonPt.sy;

    const sunGrad = ctx.createRadialGradient(viewW * 0.5, hy - 22, 8, viewW * 0.5, hy - 22, 145);
    sunGrad.addColorStop(0, theme.sunGlow);
    sunGrad.addColorStop(1, 'rgba(255, 245, 200, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, viewW, hy + 50);

    if (theme.id === 'chinese') {
      // Curved Pagoda roofs
      ctx.fillStyle = '#450A0A';
      ctx.fillRect(0, hy - 70, viewW * 0.34, 88);
      ctx.fillRect(viewW * 0.66, hy - 75, viewW * 0.34, 93);
      ctx.fillStyle = '#991B1B';
      for (const cx of [viewW * 0.18, viewW * 0.82]) {
        for (let tier = 0; tier < 2; tier++) {
          const ty = hy - 70 - tier * 26;
          const tw = (1 - tier * 0.25) * viewW * 0.2;
          ctx.beginPath();
          ctx.moveTo(cx - tw, ty);
          ctx.quadraticCurveTo(cx, ty - 18, cx + tw, ty);
          ctx.lineTo(cx + tw * 0.72, ty + 10);
          ctx.lineTo(cx - tw * 0.72, ty + 10);
          ctx.closePath();
          ctx.fill();
        }
      }
      // Moon
      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 72, 26, 0, Math.PI * 2);
      ctx.fill();
    } else if (theme.id === 'oriental' || theme.id === 'arabian') {
      const domeCol = theme.id === 'oriental' ? '#0F766E' : '#1E40AF';
      const wallCol = theme.id === 'oriental' ? '#92400E' : '#B45309';
      ctx.fillStyle = wallCol;
      ctx.fillRect(0, hy - 68, viewW * 0.36, 86);
      ctx.fillRect(viewW * 0.64, hy - 68, viewW * 0.36, 86);
      // Onion domes & minarets
      ctx.fillStyle = domeCol;
      for (const dx of [viewW * 0.18, viewW * 0.82, viewW * 0.5]) {
        const dr = dx === viewW * 0.5 ? 24 : 30;
        const dy = dx === viewW * 0.5 ? hy - 72 : hy - 68;
        ctx.beginPath();
        ctx.arc(dx, dy, dr, Math.PI, 0);
        ctx.lineTo(dx, dy - dr * 1.45);
        ctx.closePath();
        ctx.fill();
      }
      // Slender minarets
      ctx.fillStyle = wallCol;
      ctx.fillRect(viewW * 0.4, hy - 122, 12, 130);
      ctx.fillRect(viewW * 0.58, hy - 122, 12, 130);
      if (theme.id === 'arabian') {
        ctx.fillStyle = '#FEF08A';
        ctx.beginPath();
        ctx.arc(viewW * 0.5, hy - 118, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (theme.id === 'japanese') {
      // Mt. Fuji silhouette
      ctx.fillStyle = '#312E81';
      ctx.beginPath();
      ctx.moveTo(viewW * 0.15, hy + 18);
      ctx.lineTo(viewW * 0.45, hy - 115);
      ctx.lineTo(viewW * 0.55, hy - 115);
      ctx.lineTo(viewW * 0.85, hy + 18);
      ctx.closePath();
      ctx.fill();
      // Snow cap
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(viewW * 0.39, hy - 86);
      ctx.lineTo(viewW * 0.45, hy - 115);
      ctx.lineTo(viewW * 0.55, hy - 115);
      ctx.lineTo(viewW * 0.61, hy - 86);
      ctx.lineTo(viewW * 0.54, hy - 78);
      ctx.lineTo(viewW * 0.46, hy - 85);
      ctx.closePath();
      ctx.fill();
      // Vermilion Torii gate
      ctx.fillStyle = '#DC2626';
      ctx.fillRect(viewW * 0.41, hy - 68, 7, 75);
      ctx.fillRect(viewW * 0.59 - 7, hy - 68, 7, 75);
      ctx.fillRect(viewW * 0.36, hy - 74, viewW * 0.28, 9);
      ctx.fillRect(viewW * 0.39, hy - 58, viewW * 0.22, 5);
    } else if (theme.id === 'latin') {
      // Colorful stepped adobe houses
      ctx.fillStyle = '#E11D48';
      ctx.fillRect(0, hy - 82, viewW * 0.35, 100);
      ctx.fillStyle = '#059669';
      ctx.fillRect(viewW * 0.65, hy - 90, viewW * 0.35, 108);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(viewW * 0.4, hy - 75, viewW * 0.2, 85);
      ctx.fillStyle = '#FDE047';
      ctx.fillRect(viewW * 0.46, hy - 105, viewW * 0.08, 30);
    } else if (theme.id === 'supermarket') {
      // Sleek Indoor Hypermarket ceiling rafters & glowing aisle signs
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(0, 0, viewW, hy - 40);
      ctx.fillStyle = '#0284C7';
      ctx.fillRect(viewW * 0.26, hy - 88, viewW * 0.48, 30);
      ctx.fillStyle = '#10B981';
      ctx.fillRect(viewW * 0.32, hy - 54, viewW * 0.36, 10);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = `900 ${Math.round(viewW * 0.042)}px Rubik, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(TRANSLATIONS[world.language].freshMarketSign, viewW * 0.5, hy - 68);
    } else if (theme.id === 'christmas') {
      // Snowy Alpine Chalets + Giant Lit Christmas Tree!
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, hy - 72, viewW * 0.35, 90);
      ctx.fillRect(viewW * 0.65, hy - 76, viewW * 0.35, 94);
      ctx.fillStyle = '#F8FAFC';
      ctx.beginPath();
      ctx.moveTo(0, hy - 72);
      ctx.lineTo(viewW * 0.2, hy - 118);
      ctx.lineTo(viewW * 0.37, hy - 72);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(viewW, hy - 76);
      ctx.lineTo(viewW * 0.8, hy - 122);
      ctx.lineTo(viewW * 0.63, hy - 76);
      ctx.closePath();
      ctx.fill();
      // Giant Evergreen Christmas Tree
      ctx.fillStyle = '#15803D';
      for (let tier = 0; tier < 3; tier++) {
        const topY = hy - 132 + tier * 28;
        const halfW = 18 + tier * 14;
        ctx.beginPath();
        ctx.moveTo(viewW * 0.5, topY);
        ctx.lineTo(viewW * 0.5 + halfW, topY + 38);
        ctx.lineTo(viewW * 0.5 - halfW, topY + 38);
        ctx.closePath();
        ctx.fill();
      }
      // Glowing Star on Tree
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 135, 7, 0, Math.PI * 2);
      ctx.fill();
    } else if (theme.id === 'african') {
      // Giant Savanna Sun + Flat-topped Acacia Trees + Clay Rondavel Huts
      ctx.fillStyle = '#FDE047';
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 74, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#92400E';
      ctx.fillRect(0, hy - 54, viewW * 0.28, 72);
      ctx.fillRect(viewW * 0.72, hy - 58, viewW * 0.28, 76);
      ctx.fillStyle = '#D97706';
      ctx.beginPath();
      ctx.moveTo(0, hy - 54);
      ctx.lineTo(viewW * 0.14, hy - 86);
      ctx.lineTo(viewW * 0.3, hy - 54);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(viewW, hy - 58);
      ctx.lineTo(viewW * 0.86, hy - 90);
      ctx.lineTo(viewW * 0.7, hy - 58);
      ctx.closePath();
      ctx.fill();
      // Iconic Acacia Silhouettes
      ctx.fillStyle = '#451A03';
      ctx.fillRect(viewW * 0.36, hy - 76, 6, 80);
      ctx.fillRect(viewW * 0.63, hy - 84, 6, 88);
      ctx.fillStyle = '#166534';
      ctx.beginPath();
      ctx.ellipse(viewW * 0.36 + 3, hy - 80, 32, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(viewW * 0.63 + 3, hy - 88, 36, 10, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (theme.id === 'chukotka') {
      // Snowy Chukotka Yaranga / Igloo domes & icy mountain ridge
      ctx.fillStyle = '#94A3B8';
      ctx.beginPath();
      ctx.moveTo(0, hy + 18);
      ctx.lineTo(viewW * 0.22, hy - 86);
      ctx.lineTo(viewW * 0.44, hy - 42);
      ctx.lineTo(viewW * 0.66, hy - 92);
      ctx.lineTo(viewW, hy - 40);
      ctx.lineTo(viewW, hy + 18);
      ctx.closePath();
      ctx.fill();
      // Snowy Yaranga tent & Igloo domes
      ctx.fillStyle = '#E0F2FE';
      ctx.beginPath();
      ctx.arc(viewW * 0.2, hy - 14, 38, Math.PI, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(viewW * 0.8, hy - 14, 42, Math.PI, 0);
      ctx.fill();
      ctx.fillStyle = '#B45309';
      ctx.beginPath();
      ctx.moveTo(viewW * 0.42, hy + 6);
      ctx.lineTo(viewW * 0.5, hy - 52);
      ctx.lineTo(viewW * 0.58, hy + 6);
      ctx.closePath();
      ctx.fill();
    } else if (theme.id === 'lunar') {
      // Blue-Green Earth rising over Moon craters & sleek white lunar biodomes
      ctx.fillStyle = '#1D4ED8';
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 88, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22C55E';
      ctx.beginPath();
      ctx.ellipse(viewW * 0.48, hy - 94, 14, 9, 0.3, 0, Math.PI * 2);
      ctx.ellipse(viewW * 0.54, hy - 80, 10, 7, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath();
      ctx.ellipse(viewW * 0.46, hy - 78, 12, 3.5, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Lunar glass domes
      ctx.fillStyle = 'rgba(56, 189, 248, 0.38)';
      ctx.strokeStyle = '#E2E8F0';
      ctx.lineWidth = 2;
      for (const dx of [viewW * 0.2, viewW * 0.8]) {
        ctx.beginPath();
        ctx.arc(dx, hy - 10, 36, Math.PI, 0);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    } else if (theme.id === 'mars') {
      // Red Martian canyon mesas, twin moons Phobos/Deimos, and orange biodomes
      ctx.fillStyle = '#FDBA74';
      ctx.beginPath();
      ctx.arc(viewW * 0.32, hy - 106, 12, 0, Math.PI * 2);
      ctx.arc(viewW * 0.68, hy - 94, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#9A3412';
      ctx.beginPath();
      ctx.moveTo(0, hy + 18);
      ctx.lineTo(0, hy - 74);
      ctx.lineTo(viewW * 0.26, hy - 74);
      ctx.lineTo(viewW * 0.38, hy + 18);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(viewW, hy + 18);
      ctx.lineTo(viewW, hy - 82);
      ctx.lineTo(viewW * 0.72, hy - 82);
      ctx.lineTo(viewW * 0.62, hy + 18);
      ctx.closePath();
      ctx.fill();
      // Martian Geodesic Dome
      ctx.fillStyle = 'rgba(254, 215, 170, 0.35)';
      ctx.strokeStyle = '#F97316';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 12, 34, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (theme.id === 'underwater') {
      // Sunken Atlantis Arch + Vibrant Coral Reefs
      ctx.fillStyle = '#0F766E';
      ctx.fillRect(viewW * 0.35, hy - 94, 12, 105);
      ctx.fillRect(viewW * 0.65 - 12, hy - 94, 12, 105);
      ctx.fillRect(viewW * 0.31, hy - 102, viewW * 0.38, 14);
      const corals: Array<[number, number, string]> = [
        [viewW * 0.14, 58, '#F472B6'],
        [viewW * 0.25, 42, '#FB923C'],
        [viewW * 0.76, 54, '#A855F7'],
        [viewW * 0.88, 62, '#FACC15'],
      ];
      for (const [cx, ch, col] of corals) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, hy + 10);
        ctx.lineTo(cx, hy - ch);
        ctx.moveTo(cx, hy - ch * 0.55);
        ctx.lineTo(cx - 14, hy - ch * 0.85);
        ctx.moveTo(cx, hy - ch * 0.4);
        ctx.lineTo(cx + 14, hy - ch * 0.75);
        ctx.stroke();
      }
    } else if (theme.id === 'halloween') {
      // Huge Orange Harvest Moon + Gothic Haunted Mansion + Jack-o'-lantern glow
      ctx.fillStyle = '#FB923C';
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 82, 36, 0, Math.PI * 2);
      ctx.fill();
      // Flying bats
      ctx.fillStyle = '#0F0720';
      for (const [bx, by] of [
        [viewW * 0.42, hy - 95],
        [viewW * 0.58, hy - 88],
        [viewW * 0.5, hy - 110],
      ]) {
        ctx.beginPath();
        ctx.moveTo(bx - 10, by);
        ctx.quadraticCurveTo(bx - 4, by - 6, bx, by);
        ctx.quadraticCurveTo(bx + 4, by - 6, bx + 10, by);
        ctx.stroke();
      }
      // Haunted Gothic Spires
      ctx.fillStyle = '#1E1B4B';
      ctx.fillRect(0, hy - 68, viewW * 0.32, 84);
      ctx.fillRect(viewW * 0.68, hy - 74, viewW * 0.32, 90);
      ctx.beginPath();
      ctx.moveTo(viewW * 0.14, hy - 68);
      ctx.lineTo(viewW * 0.22, hy - 128);
      ctx.lineTo(viewW * 0.3, hy - 68);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(viewW * 0.7, hy - 74);
      ctx.lineTo(viewW * 0.78, hy - 134);
      ctx.lineTo(viewW * 0.86, hy - 74);
      ctx.closePath();
      ctx.fill();
    } else if (theme.id === 'underground') {
      // Gritty Neon Cyber-Subway Tunnel Arch & glowing billboards
      ctx.fillStyle = '#18181B';
      ctx.fillRect(0, 0, viewW, hy - 44);
      ctx.strokeStyle = '#D946EF';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy + 16, viewW * 0.46, Math.PI, 0);
      ctx.stroke();
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy + 16, viewW * 0.36, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#09090B';
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 2;
      ctx.fillRect(viewW * 0.34, hy - 96, viewW * 0.32, 26);
      ctx.strokeRect(viewW * 0.34, hy - 96, viewW * 0.32, 26);
    } else if (theme.id === 'subterranean') {
      // Deep Cavern Roof + Hanging Stalactites + Giant Glowing Crystals
      ctx.fillStyle = '#1C1917';
      ctx.fillRect(0, 0, viewW, hy - 48);
      // Stalactites
      ctx.fillStyle = '#292524';
      for (let i = 0; i < 8; i++) {
        const sx = (i / 7) * viewW;
        const len = 28 + (i % 3) * 18;
        ctx.beginPath();
        ctx.moveTo(sx - 18, hy - 54);
        ctx.lineTo(sx, hy - 54 + len);
        ctx.lineTo(sx + 18, hy - 54);
        ctx.closePath();
        ctx.fill();
      }
      // Glowing Amethyst & Emerald Crystal Clusters
      const crystals: Array<[number, number, string]> = [
        [viewW * 0.16, 76, '#2DD4BF'],
        [viewW * 0.24, 52, '#A855F7'],
        [viewW * 0.78, 82, '#A855F7'],
        [viewW * 0.86, 56, '#2DD4BF'],
      ];
      for (const [cx, ch, col] of crystals) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(cx - 12, hy + 12);
        ctx.lineTo(cx, hy - ch);
        ctx.lineTo(cx + 12, hy + 12);
        ctx.closePath();
        ctx.fill();
      }
    } else if (theme.id === 'paradise') {
      // Radiant Golden Sun + Fluffy White Clouds + Pearly Gate Pillars
      ctx.fillStyle = '#FFFFFF';
      for (const [cx, cy, r] of [
        [viewW * 0.16, hy - 32, 34],
        [viewW * 0.28, hy - 22, 28],
        [viewW * 0.72, hy - 24, 28],
        [viewW * 0.84, hy - 34, 36],
      ]) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Golden Pearly Gates Arch
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(viewW * 0.5, hy - 68, 44, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(viewW * 0.38, hy - 68, 12, 76);
      ctx.fillRect(viewW * 0.62 - 12, hy - 68, 12, 76);
    } else if (theme.id === 'hell') {
      // Jagged Obsidian Peaks + Glowing Molten Lava Volcano
      ctx.fillStyle = '#450A0A';
      ctx.beginPath();
      ctx.moveTo(0, hy + 18);
      ctx.lineTo(viewW * 0.18, hy - 96);
      ctx.lineTo(viewW * 0.34, hy - 38);
      ctx.lineTo(viewW * 0.5, hy - 114);
      ctx.lineTo(viewW * 0.66, hy - 42);
      ctx.lineTo(viewW * 0.84, hy - 104);
      ctx.lineTo(viewW, hy + 18);
      ctx.closePath();
      ctx.fill();
      // Glowing Lava River cascading down central volcano
      ctx.fillStyle = '#F97316';
      ctx.beginPath();
      ctx.moveTo(viewW * 0.47, hy - 114);
      ctx.lineTo(viewW * 0.53, hy - 114);
      ctx.lineTo(viewW * 0.56, hy + 12);
      ctx.lineTo(viewW * 0.44, hy + 12);
      ctx.closePath();
      ctx.fill();
    } else {
      // European gable roofs & clock tower
      ctx.fillStyle = '#8B6852';
      ctx.beginPath();
      ctx.moveTo(0, hy + 18);
      ctx.lineTo(0, hy - 85);
      ctx.lineTo(viewW * 0.22, hy - 125);
      ctx.lineTo(viewW * 0.36, hy - 65);
      ctx.lineTo(viewW * 0.36, hy + 18);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(viewW, hy + 18);
      ctx.lineTo(viewW, hy - 90);
      ctx.lineTo(viewW * 0.78, hy - 130);
      ctx.lineTo(viewW * 0.64, hy - 65);
      ctx.lineTo(viewW * 0.64, hy + 18);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#9E7B63';
      ctx.fillRect(viewW * 0.41, hy - 95, viewW * 0.18, 105);
      ctx.fillStyle = '#B84A39';
      ctx.beginPath();
      ctx.moveTo(viewW * 0.39, hy - 95);
      ctx.lineTo(viewW * 0.5, hy - 135);
      ctx.lineTo(viewW * 0.61, hy - 95);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawStall(
  ctx: CanvasRenderingContext2D,
  stall: MeatStall,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend, themeIndex } = world;
  const theme = getThemePalette(themeIndex);
  const hw = stall.width * 0.5;
  const hl = stall.length * 0.5;
  const xMin = stall.x - hw;
  const xMax = stall.x + hw;
  const zMin = stall.z - hl;
  const zMax = stall.z + hl;

  // Counter base (ground to h=28)
  const b1 = projectWorld(xMin, zMax, 0, hero.z, viewW, viewH, topDownBlend);
  const b2 = projectWorld(xMax, zMax, 0, hero.z, viewW, viewH, topDownBlend);
  const b3 = projectWorld(xMax, zMin, 0, hero.z, viewW, viewH, topDownBlend);
  const b4 = projectWorld(xMin, zMin, 0, hero.z, viewW, viewH, topDownBlend);

  const t1 = projectWorld(xMin, zMax, 28, hero.z, viewW, viewH, topDownBlend);
  const t2 = projectWorld(xMax, zMax, 28, hero.z, viewW, viewH, topDownBlend);
  const t3 = projectWorld(xMax, zMin, 28, hero.z, viewW, viewH, topDownBlend);
  const t4 = projectWorld(xMin, zMin, 28, hero.z, viewW, viewH, topDownBlend);

  // Drop shadow on sidewalk
  ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
  drawPolygon(ctx, [b1, b2, b3, b4]);
  ctx.fill();

  // Inner street-facing side wall of counter (glass/ice/titanium/neon/lava accents!)
  ctx.fillStyle =
    theme.id === 'supermarket'
      ? '#BAE6FD'
      : theme.id === 'chukotka'
        ? '#7DD3FC'
        : theme.id === 'paradise'
          ? '#FEF08A'
          : theme.id === 'hell'
            ? '#EA580C'
            : theme.id === 'underground'
              ? '#06B6D4'
              : theme.counterSide;
  if (stall.side === 'left') {
    drawPolygon(ctx, [t2, t3, b3, b2]);
  } else {
    drawPolygon(ctx, [t1, t4, b4, b1]);
  }
  ctx.fill();

  // Front skirt of counter
  ctx.fillStyle = theme.counterFront;
  drawPolygon(ctx, [t4, t3, b3, b4]);
  ctx.fill();
  ctx.strokeStyle = theme.counterStroke;
  ctx.lineWidth = Math.max(1, t4.scale * 1.5);
  ctx.stroke();

  // Counter top plank (turns into lush green flower-bed soil during watermelon frenzy!)
  ctx.fillStyle = stall.isFlowerBed
    ? '#166534'
    : stall.state === 'vegan'
      ? theme.counterTopVegan
      : theme.counterTop;
  drawPolygon(ctx, [t1, t2, t3, t4]);
  ctx.fill();
  ctx.strokeStyle = theme.counterStroke;
  ctx.stroke();

  // Lush blooming flower-bed border blossoms when converted into a flower bed!
  if (stall.isFlowerBed) {
    const flowerPalette = ['#F472B6', '#FACC15', '#A78BFA', '#FB7185', '#FFFFFF'];
    for (let f = 0; f < 5; f++) {
      const fz = zMin + ((f + 0.5) / 5) * stall.length;
      const fx = stall.side === 'left' ? xMax - 10 : xMin + 10;
      const fp = projectWorld(fx, fz, 31, hero.z, viewW, viewH, topDownBlend);
      ctx.fillStyle = flowerPalette[f % flowerPalette.length];
      ctx.beginPath();
      ctx.arc(fp.sx, fp.sy, 4.5 * fp.scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(fp.sx, fp.sy, 1.8 * fp.scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Untransformed glowing target cue / Converted fresh green, pink flower, or golden 3x orange aura
  if (stall.state === 'meat') {
    const pulse = 0.55 + 0.35 * Math.sin(stall.pulseTimer);
    ctx.save();
    ctx.strokeStyle =
      world.watermelonFrenzyTimer > 0
        ? `rgba(244, 114, 182, ${Math.min(1, pulse + 0.15)})`
        : `rgba(250, 204, 21, ${pulse})`;
    ctx.lineWidth = Math.max(2, t4.scale * (world.watermelonFrenzyTimer > 0 ? 4.2 : 3.2));
    drawPolygon(ctx, [t1, t2, t3, t4]);
    ctx.stroke();
    ctx.restore();
  } else if (stall.state === 'vegan') {
    ctx.save();
    ctx.strokeStyle = stall.isOrangeMiracle
      ? 'rgba(251, 146, 60, 0.92)'
      : stall.isFlowerBed
        ? 'rgba(244, 114, 182, 0.95)'
        : 'rgba(74, 222, 128, 0.75)';
    ctx.lineWidth = Math.max(2, t4.scale * 3.2);
    drawPolygon(ctx, [t1, t2, t3, t4]);
    ctx.stroke();
    ctx.restore();
  }

  // Awning support posts
  const postHeight = 68;
  const postCorners = [
    [xMin + 5, zMax - 5],
    [xMax - 5, zMax - 5],
    [xMax - 5, zMin + 5],
    [xMin + 5, zMin + 5],
  ];
  ctx.strokeStyle = theme.postColor;
  ctx.lineWidth = Math.max(2, t4.scale * 4);
  for (const [px, pz] of postCorners) {
    const pBot = projectWorld(px, pz, 28, hero.z, viewW, viewH, topDownBlend);
    const pTop = projectWorld(px, pz, postHeight, hero.z, viewW, viewH, topDownBlend);
    ctx.beginPath();
    ctx.moveTo(pBot.sx, pBot.sy);
    ctx.lineTo(pTop.sx, pTop.sy);
    ctx.stroke();
  }

  // Draw counter items (sorted far -> near)
  const sortedItems = [...stall.items].sort((a, b) => b.offsetZ - a.offsetZ);
  for (const item of sortedItems) {
    drawStallItem(ctx, stall, item, world, viewW, viewH);
  }

  // Striped Awning Canopy (uses regional palette when untransformed!)
  const awningAlpha = topDownBlend > 0.4 ? 1 - (topDownBlend - 0.4) * 0.75 : 0.96;
  ctx.save();
  ctx.globalAlpha = awningAlpha;

  const stripes = 4;
  const innerX = stall.side === 'left' ? xMax + 8 : xMin - 8;
  const outerX = stall.side === 'left' ? xMin - 4 : xMax + 4;
  const innerH = 66;
  const outerH = theme.id === 'chinese' ? 88 : 82;
  const [themeAwningA, themeAwningB] = theme.awningPairs[stall.id % theme.awningPairs.length];
  const colorA = theme.id === 'european' ? stall.awningColorA : themeAwningA;
  const colorB = theme.id === 'european' ? stall.awningColorB : themeAwningB;

  for (let i = 0; i < stripes; i++) {
    const sz0 = zMin + (i / stripes) * stall.length;
    const sz1 = zMin + ((i + 1) / stripes) * stall.length;

    const a1 = projectWorld(outerX, sz1, outerH, hero.z, viewW, viewH, topDownBlend);
    const a2 = projectWorld(innerX, sz1, innerH, hero.z, viewW, viewH, topDownBlend);
    const a3 = projectWorld(innerX, sz0, innerH, hero.z, viewW, viewH, topDownBlend);
    const a4 = projectWorld(outerX, sz0, outerH, hero.z, viewW, viewH, topDownBlend);

    ctx.fillStyle =
      stall.isFlowerBed
        ? i % 2 === 0
          ? '#EC4899'
          : '#FDF2F8'
        : stall.state === 'vegan'
          ? i % 2 === 0
            ? '#16A34A'
            : '#F0FDF4'
          : i % 2 === 0
            ? colorA
            : colorB;

    drawPolygon(ctx, [a1, a2, a3, a4]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40, 20, 10, 0.35)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Regional Roof Details: Snow trim on Christmas, Noren drapes on Japanese, Gold trim on Chinese
  if (theme.id === 'christmas') {
    const s1 = projectWorld(outerX, zMax, outerH + 4, hero.z, viewW, viewH, topDownBlend);
    const s2 = projectWorld(innerX, zMax, innerH + 4, hero.z, viewW, viewH, topDownBlend);
    const s3 = projectWorld(innerX, zMin, innerH + 4, hero.z, viewW, viewH, topDownBlend);
    const s4 = projectWorld(outerX, zMin, outerH + 4, hero.z, viewW, viewH, topDownBlend);
    ctx.fillStyle = 'rgba(248, 250, 252, 0.86)';
    drawPolygon(ctx, [s1, s2, s3, s4]);
    ctx.fill();
  } else if (theme.id === 'japanese') {
    for (let i = 0; i < 3; i++) {
      const nz0 = zMin + (i / 3) * stall.length + 4;
      const nz1 = zMin + ((i + 1) / 3) * stall.length - 4;
      const n1 = projectWorld(innerX, nz1, innerH, hero.z, viewW, viewH, topDownBlend);
      const n2 = projectWorld(innerX, nz0, innerH, hero.z, viewW, viewH, topDownBlend);
      const n3 = projectWorld(innerX, nz0, innerH - 14, hero.z, viewW, viewH, topDownBlend);
      const n4 = projectWorld(innerX, nz1, innerH - 14, hero.z, viewW, viewH, topDownBlend);
      ctx.fillStyle = stall.state === 'vegan' ? '#16A34A' : colorA;
      drawPolygon(ctx, [n1, n2, n3, n4]);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawStallItem(
  ctx: CanvasRenderingContext2D,
  stall: MeatStall,
  item: StallItem,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;
  const itemY = item.hanging ? item.offsetY * (1 - topDownBlend * 0.5) : item.offsetY;
  const pt = projectWorld(
    stall.x + item.offsetX,
    stall.z + item.offsetZ,
    itemY,
    hero.z,
    viewW,
    viewH,
    topDownBlend
  );

  let popScale = 1;
  if (item.transformed && item.transformProgress < 1) {
    // Juicy elastic pop animation
    const t = item.transformProgress;
    popScale = 0.4 + Math.sin(t * Math.PI * 0.85) * 0.95;
  }

  const iconScale = pt.scale * 1.15 * popScale;
  if (item.transformed) {
    drawVeganIcon(ctx, item.veganKind, pt.sx, pt.sy, iconScale);
  } else {
    drawMeatIcon(ctx, item.meatKind, pt.sx, pt.sy, iconScale);
  }
}

function drawObstacle(
  ctx: CanvasRenderingContext2D,
  obs: StreetObstacle,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;
  const base = projectWorld(obs.x, obs.z, 0, hero.z, viewW, viewH, topDownBlend);
  const top = projectWorld(obs.x, obs.z, 26, hero.z, viewW, viewH, topDownBlend);
  const s = base.scale;

  ctx.save();
  // Ground shadow
  ctx.fillStyle = 'rgba(15, 10, 8, 0.32)';
  ctx.beginPath();
  ctx.ellipse(base.sx, base.sy + 2 * s, 21 * s, 11 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  if (obs.kind === 'barrel') {
    // Wooden barrel body
    ctx.fillStyle = '#8F5328';
    ctx.strokeStyle = '#3D200C';
    ctx.lineWidth = Math.max(1.5, 2 * s);
    drawRoundedRect(ctx, top.sx - 16 * s, top.sy - 6 * s, 32 * s, 28 * s, 7 * s);
    ctx.fill();
    ctx.stroke();

    // Metal hoops
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = Math.max(1.5, 2.5 * s);
    ctx.beginPath();
    ctx.moveTo(top.sx - 15 * s, top.sy + 4 * s);
    ctx.lineTo(top.sx + 15 * s, top.sy + 4 * s);
    ctx.moveTo(top.sx - 15 * s, top.sy + 15 * s);
    ctx.lineTo(top.sx + 15 * s, top.sy + 15 * s);
    ctx.stroke();

    // Top lid
    ctx.fillStyle = '#B87442';
    ctx.strokeStyle = '#3D200C';
    ctx.lineWidth = Math.max(1.2, 1.8 * s);
    ctx.beginPath();
    ctx.ellipse(top.sx, top.sy - 4 * s, 15 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Wooden crate
    ctx.fillStyle = '#A86E3B';
    ctx.strokeStyle = '#47280E';
    ctx.lineWidth = Math.max(1.5, 2 * s);
    drawRoundedRect(ctx, top.sx - 17 * s, top.sy - 8 * s, 34 * s, 30 * s, 4 * s);
    ctx.fill();
    ctx.stroke();

    // Diagonal brace
    ctx.beginPath();
    ctx.moveTo(top.sx - 15 * s, top.sy - 6 * s);
    ctx.lineTo(top.sx + 15 * s, top.sy + 20 * s);
    ctx.moveTo(top.sx + 15 * s, top.sy - 6 * s);
    ctx.lineTo(top.sx - 15 * s, top.sy + 20 * s);
    ctx.stroke();
  }
  ctx.restore();
}

function drawBanner(
  ctx: CanvasRenderingContext2D,
  banner: OverheadBanner,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend, elapsedSeconds, themeIndex } = world;
  if (topDownBlend > 0.8) return; // Hide high overhead banners in top-down view so playfield stays unobstructed

  const theme = getThemePalette(themeIndex);
  const pL = projectWorld(-158, banner.z, 118, hero.z, viewW, viewH, topDownBlend);
  const pR = projectWorld(158, banner.z, 118, hero.z, viewW, viewH, topDownBlend);

  ctx.save();
  ctx.globalAlpha = 1 - topDownBlend * 1.1;

  if (theme.id === 'supermarket') {
    // Sleek LED fluorescent light bar + aisle sign
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = Math.max(2, pL.scale * 4);
    ctx.beginPath();
    ctx.moveTo(pL.sx, pL.sy);
    ctx.lineTo(pR.sx, pR.sy);
    ctx.stroke();

    const midX = (pL.sx + pR.sx) * 0.5;
    const midY = (pL.sy + pR.sy) * 0.5;
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = '#BAE6FD';
    ctx.shadowBlur = 14;
    ctx.fillRect(midX - 58 * pL.scale, midY - 3 * pL.scale, 116 * pL.scale, 7 * pL.scale);
    ctx.restore();
    return;
  }

  // Hanging wire / evergreen garland for Christmas
  ctx.strokeStyle = theme.id === 'christmas' ? '#166534' : '#5C3A21';
  ctx.lineWidth = Math.max(theme.id === 'christmas' ? 3 : 1, pL.scale * (theme.id === 'christmas' ? 7 : 2));
  ctx.beginPath();
  ctx.moveTo(pL.sx, pL.sy);
  ctx.quadraticCurveTo((pL.sx + pR.sx) * 0.5, (pL.sy + pR.sy) * 0.5 + 16 * pL.scale, pR.sx, pR.sy);
  ctx.stroke();

  const count = 7;
  for (let i = 1; i < count; i++) {
    const t = i / count;
    const x = pL.sx + (pR.sx - pL.sx) * t;
    const sag = 4 * t * (1 - t) * 16 * pL.scale;
    const y = pL.sy + (pR.sy - pL.sy) * t + sag;
    const sway = Math.sin(elapsedSeconds * 4 + banner.swayOffset + i) * 3 * pL.scale;

    if (theme.id === 'chinese') {
      // Glowing red & gold Chinese lanterns
      ctx.fillStyle = '#DC2626';
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(1, 1.4 * pL.scale);
      ctx.beginPath();
      ctx.ellipse(x + sway * 0.5, y + 10 * pL.scale, 8 * pL.scale, 9 * pL.scale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#FACC15';
      ctx.beginPath();
      ctx.moveTo(x + sway * 0.5, y + 19 * pL.scale);
      ctx.lineTo(x + sway, y + 26 * pL.scale);
      ctx.stroke();
    } else if (theme.id === 'japanese') {
      // Cylindrical glowing white & red chochin paper lanterns
      ctx.fillStyle = i % 2 === 0 ? '#FFFBEB' : '#EF4444';
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = Math.max(1, 1.2 * pL.scale);
      drawRoundedRect(ctx, x - 5 * pL.scale, y + 2 * pL.scale, 10 * pL.scale, 15 * pL.scale, 4 * pL.scale);
      ctx.fill();
      ctx.stroke();
    } else if (theme.id === 'oriental' || theme.id === 'arabian') {
      // Ornate golden brass lanterns / scalloped silk tassels
      ctx.fillStyle = i % 2 === 0 ? '#FACC15' : theme.id === 'oriental' ? '#0D9488' : '#1E40AF';
      ctx.beginPath();
      ctx.moveTo(x, y + 2 * pL.scale);
      ctx.lineTo(x + 7 * pL.scale, y + 11 * pL.scale);
      ctx.lineTo(x + sway * 0.5, y + 20 * pL.scale);
      ctx.lineTo(x - 7 * pL.scale, y + 11 * pL.scale);
      ctx.closePath();
      ctx.fill();
    } else if (theme.id === 'latin') {
      // Bright Papel Picado rectangular fiesta flags
      const fiestaColors = ['#E11D48', '#FACC15', '#10B981', '#06B6D4', '#A855F7'];
      ctx.fillStyle = fiestaColors[i % fiestaColors.length];
      ctx.fillRect(x - 7 * pL.scale, y, 14 * pL.scale, 16 * pL.scale);
    } else if (theme.id === 'christmas') {
      // Twinkling Christmas fairy light bulbs along the pine garland
      const bulbColors = ['#FACC15', '#EF4444', '#38BDF8', '#4ADE80'];
      const twinkle = 0.6 + 0.4 * Math.sin(elapsedSeconds * 6 + i * 1.3);
      ctx.fillStyle = bulbColors[i % bulbColors.length];
      ctx.globalAlpha = (1 - topDownBlend * 1.1) * twinkle;
      ctx.beginPath();
      ctx.arc(x, y + 4 * pL.scale, 4.5 * pL.scale, 0, Math.PI * 2);
      ctx.fill();
    } else if (theme.id === 'african') {
      // Kente tribal diamond flags
      const afroColors = ['#FACC15', '#16A34A', '#DC2626', '#EA580C'];
      ctx.fillStyle = afroColors[i % afroColors.length];
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 7 * pL.scale, y + 10 * pL.scale);
      ctx.lineTo(x + sway * 0.4, y + 20 * pL.scale);
      ctx.lineTo(x - 7 * pL.scale, y + 10 * pL.scale);
      ctx.closePath();
      ctx.fill();
    } else if (theme.id === 'chukotka') {
      // Glistening Arctic icicles
      ctx.fillStyle = i % 2 === 0 ? '#E0F2FE' : '#7DD3FC';
      ctx.beginPath();
      ctx.moveTo(x - 4 * pL.scale, y);
      ctx.lineTo(x + 4 * pL.scale, y);
      ctx.lineTo(x, y + 19 * pL.scale);
      ctx.closePath();
      ctx.fill();
    } else if (theme.id === 'lunar' || theme.id === 'mars') {
      // Glowing orbital solar beacon nodes
      ctx.fillStyle = theme.id === 'lunar' ? '#38BDF8' : '#FB923C';
      ctx.fillRect(x - 8 * pL.scale, y + 2 * pL.scale, 16 * pL.scale, 6 * pL.scale);
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y + 12 * pL.scale, 3 * pL.scale, 0, Math.PI * 2);
      ctx.fill();
    } else if (theme.id === 'underwater') {
      // Bioluminescent jellyfish & ocean pearls
      ctx.fillStyle = i % 2 === 0 ? '#F472B6' : '#22D3EE';
      ctx.beginPath();
      ctx.arc(x + sway * 0.4, y + 8 * pL.scale, 6.5 * pL.scale, Math.PI, 0);
      ctx.fill();
      ctx.strokeStyle = '#A5F3FC';
      ctx.lineWidth = Math.max(1, pL.scale);
      ctx.beginPath();
      ctx.moveTo(x - 3 * pL.scale + sway * 0.4, y + 8 * pL.scale);
      ctx.lineTo(x - 4 * pL.scale + sway, y + 19 * pL.scale);
      ctx.moveTo(x + 3 * pL.scale + sway * 0.4, y + 8 * pL.scale);
      ctx.lineTo(x + 4 * pL.scale + sway, y + 19 * pL.scale);
      ctx.stroke();
    } else if (theme.id === 'halloween') {
      // Glowing Jack-o'-lantern pumpkins & cute ghosts
      if (i % 2 === 0) {
        ctx.fillStyle = '#F97316';
        ctx.beginPath();
        ctx.arc(x + sway * 0.4, y + 9 * pL.scale, 7 * pL.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FEF08A';
        ctx.fillRect(x - 3 * pL.scale + sway * 0.4, y + 7 * pL.scale, 2 * pL.scale, 2 * pL.scale);
        ctx.fillRect(x + 1 * pL.scale + sway * 0.4, y + 7 * pL.scale, 2 * pL.scale, 2 * pL.scale);
      } else {
        ctx.fillStyle = '#F8FAFC';
        ctx.beginPath();
        ctx.arc(x + sway * 0.4, y + 8 * pL.scale, 6 * pL.scale, Math.PI, 0);
        ctx.lineTo(x + 6 * pL.scale + sway * 0.4, y + 16 * pL.scale);
        ctx.lineTo(x - 6 * pL.scale + sway * 0.4, y + 16 * pL.scale);
        ctx.closePath();
        ctx.fill();
      }
    } else if (theme.id === 'underground') {
      // Flashing neon magenta/cyan club bars
      ctx.fillStyle = i % 2 === 0 ? '#D946EF' : '#22D3EE';
      ctx.fillRect(x - 8 * pL.scale, y + 2 * pL.scale, 16 * pL.scale, 8 * pL.scale);
    } else if (theme.id === 'subterranean') {
      // Glowing crystal cave lanterns
      ctx.fillStyle = i % 2 === 0 ? '#2DD4BF' : '#C084FC';
      ctx.beginPath();
      ctx.moveTo(x, y + 1 * pL.scale);
      ctx.lineTo(x + 5 * pL.scale, y + 9 * pL.scale);
      ctx.lineTo(x, y + 19 * pL.scale);
      ctx.lineTo(x - 5 * pL.scale, y + 9 * pL.scale);
      ctx.closePath();
      ctx.fill();
    } else if (theme.id === 'paradise') {
      // Floating golden halos
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = Math.max(1.5, 2.5 * pL.scale);
      ctx.beginPath();
      ctx.ellipse(x, y + 8 * pL.scale, 8 * pL.scale, 3.5 * pL.scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else if (theme.id === 'hell') {
      // Glowing molten fireballs
      ctx.fillStyle = i % 2 === 0 ? '#F97316' : '#FACC15';
      ctx.beginPath();
      ctx.arc(x, y + 9 * pL.scale, 6 * pL.scale, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Classic European pennants
      ctx.fillStyle = banner.colors[i % banner.colors.length];
      ctx.beginPath();
      ctx.moveTo(x - 7 * pL.scale, y);
      ctx.lineTo(x + 7 * pL.scale, y);
      ctx.lineTo(x + sway, y + 18 * pL.scale);
      ctx.closePath();
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawRoadPickup(
  ctx: CanvasRenderingContext2D,
  p: RoadPickup,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;
  if (p.state === 'splat') {
    if (
      p.kind === 'giant_strawberry' ||
      p.kind === 'giant_watermelon' ||
      p.kind === 'giant_orange'
    ) {
      return;
    }
    const pt = projectWorld(p.x, p.z, 1, hero.z, viewW, viewH, topDownBlend);
    const s = pt.scale;
    ctx.save();
    ctx.translate(pt.sx, pt.sy);
    if (p.kind === 'banana') {
      // Slippery yellow banana peel!
      ctx.fillStyle = '#FACC15';
      ctx.strokeStyle = '#713F12';
      ctx.lineWidth = Math.max(1.2, 1.8 * s);
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.ellipse(i * 6 * s, 2 * s, 7 * s, 3 * s, i * 0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else {
      // Slippery fruit/tomato splat puddle
      ctx.fillStyle =
        p.kind === 'tomato' || p.kind === 'apple'
          ? 'rgba(220, 38, 38, 0.85)'
          : p.kind === 'watermelon'
            ? 'rgba(239, 68, 68, 0.85)'
            : 'rgba(249, 115, 22, 0.85)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 15 * s, 8 * s, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-11 * s, -4 * s, 4 * s, 0, Math.PI * 2);
      ctx.arc(12 * s, 3 * s, 3.5 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  const isGiant =
    p.kind === 'giant_strawberry' ||
    p.kind === 'giant_watermelon' ||
    p.kind === 'giant_orange';

  const hover = (isGiant ? 18 : 12) + Math.sin(p.bobPhase) * 5;
  const groundPt = projectWorld(p.x, p.z, 0, hero.z, viewW, viewH, topDownBlend);
  const pt = projectWorld(p.x, p.z, hover, hero.z, viewW, viewH, topDownBlend);
  const s = groundPt.scale;

  ctx.save();
  if (
    p.kind === 'giant_strawberry' ||
    p.kind === 'giant_watermelon' ||
    p.kind === 'giant_orange'
  ) {
    const pulse = 1 + Math.sin(p.bobPhase * 1.4) * 0.1;
    if (p.kind === 'giant_strawberry') {
      ctx.strokeStyle = 'rgba(251, 113, 133, 0.95)';
      ctx.fillStyle = 'rgba(244, 63, 94, 0.25)';
    } else if (p.kind === 'giant_watermelon') {
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.95)';
      ctx.fillStyle = 'rgba(22, 163, 74, 0.25)';
    } else {
      ctx.strokeStyle = 'rgba(250, 204, 21, 0.98)';
      ctx.fillStyle = 'rgba(249, 115, 22, 0.26)';
    }
    ctx.lineWidth = Math.max(2.5, 4 * s);
    ctx.beginPath();
    ctx.ellipse(groundPt.sx, groundPt.sy, 32 * s * pulse, 17 * s * pulse, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (p.kind === 'giant_strawberry') {
      ctx.save();
      ctx.translate(pt.sx, pt.sy);
      ctx.scale(pt.scale * 2.5, pt.scale * 2.5);
      ctx.fillStyle = '#F43F5E';
      ctx.strokeStyle = '#881337';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-9, -4);
      ctx.quadraticCurveTo(0, -10, 9, -4);
      ctx.quadraticCurveTo(10, 6, 0, 12);
      ctx.quadraticCurveTo(-10, 6, -9, -4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FDE047';
      for (const [sx, sy] of [
        [-4, -1],
        [4, -1],
        [0, 2],
        [-3, 5],
        [3, 5],
      ]) {
        ctx.beginPath();
        ctx.arc(sx, sy, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#22C55E';
      ctx.strokeStyle = '#14532D';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-7, -5);
      ctx.lineTo(0, -10);
      ctx.lineTo(7, -5);
      ctx.lineTo(2, -3);
      ctx.lineTo(-2, -3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    } else if (p.kind === 'giant_watermelon') {
      drawVeganIcon(ctx, 'watermelon', pt.sx, pt.sy, pt.scale * 2.65);
    } else {
      // Giant Orange with Radiant Golden Halo!
      ctx.save();
      ctx.translate(pt.sx, pt.sy);
      ctx.scale(pt.scale * 2.45, pt.scale * 2.45);

      // Soft warm glow behind orange
      const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 16);
      glow.addColorStop(0, 'rgba(253, 224, 71, 0.65)');
      glow.addColorStop(1, 'rgba(249, 115, 22, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();

      // Juicy orange fruit body
      ctx.fillStyle = '#F97316';
      ctx.strokeStyle = '#9A3412';
      ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.arc(0, 1, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Glossy highlight & peel pores
      ctx.fillStyle = 'rgba(255, 237, 213, 0.55)';
      ctx.beginPath();
      ctx.ellipse(-3.5, -2.5, 3, 1.8, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#EA580C';
      for (const [dx, dy] of [
        [3, 1],
        [-2, 4],
        [4, 5],
        [0, 6.5],
      ]) {
        ctx.beginPath();
        ctx.arc(dx, dy, 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cute green leaf
      ctx.fillStyle = '#22C55E';
      ctx.strokeStyle = '#14532D';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.ellipse(3.2, -8.5, 4.2, 2, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Floating Golden Halo above the orange!
      const haloBob = Math.sin(p.bobPhase * 1.5) * 1.1;
      ctx.save();
      ctx.shadowColor = '#FDE047';
      ctx.shadowBlur = 8;
      ctx.strokeStyle = '#FEF08A';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(0, -14.5 + haloBob, 8.2, 2.8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    }
  } else {
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.85)';
    ctx.lineWidth = Math.max(1.5, 2.5 * s);
    ctx.fillStyle = 'rgba(22, 163, 74, 0.22)';
    ctx.beginPath();
    ctx.ellipse(groundPt.sx, groundPt.sy, 17 * s, 9 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    drawVeganIcon(ctx, p.kind, pt.sx, pt.sy, pt.scale * 1.35);
  }
  ctx.restore();
}

function drawHero(
  ctx: CanvasRenderingContext2D,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;
  const groundPt = projectWorld(hero.x, hero.z, 0, hero.z, viewW, viewH, topDownBlend);
  const pt = projectWorld(hero.x, hero.z, hero.jumpHeight, hero.z, viewW, viewH, topDownBlend);
  const s = groundPt.scale;

  // Ground shadow stays on road & shrinks slightly while jumping
  const shadowScale = Math.max(0.55, 1 - hero.jumpHeight * 0.01);
  ctx.save();
  ctx.fillStyle = 'rgba(15, 18, 10, 0.34)';
  ctx.beginPath();
  ctx.ellipse(groundPt.sx, groundPt.sy + 4 * s, 18 * s * shadowScale, 9 * s * shadowScale, 0, 0, Math.PI * 2);
  ctx.fill();

  // Speed boost or Orange Stampede wind aura behind hero
  if (hero.stampedeTimer > 0) {
    ctx.strokeStyle = 'rgba(251, 146, 60, 0.9)';
    ctx.lineWidth = 3.5 * s;
    ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(pt.sx + i * 9 * s, pt.sy + 4 * s);
      ctx.lineTo(pt.sx + i * 11 * s, pt.sy + 36 * s);
      ctx.stroke();
    }
  } else if (hero.boostTimer > 0) {
    ctx.strokeStyle = 'rgba(74, 222, 128, 0.75)';
    ctx.lineWidth = 3 * s;
    ctx.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(pt.sx + i * 11 * s, pt.sy + 6 * s);
      ctx.lineTo(pt.sx + i * 13 * s, pt.sy + 28 * s);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Blink when invulnerable after taking damage
  if (hero.invulnTimer > 0 && Math.floor(hero.invulnTimer * 14) % 2 === 0) {
    ctx.save();
    ctx.globalAlpha = 0.45;
    drawHeroBody(ctx, hero, pt.sx, pt.sy, pt.scale, topDownBlend);
    ctx.restore();
  } else {
    drawHeroBody(ctx, hero, pt.sx, pt.sy, pt.scale, topDownBlend);
  }
}

function drawHeroBody(
  ctx: CanvasRenderingContext2D,
  hero: GameWorld['hero'],
  sx: number,
  sy: number,
  s: number,
  topDownBlend: number
): void {
  ctx.save();
  ctx.translate(sx, sy);

  const isJumping = hero.jumpHeight > 4;
  const bob = isJumping ? 0 : Math.abs(Math.sin(hero.runCycle)) * 4 * s * (1 - topDownBlend * 0.6);
  const lean = Math.max(-0.22, Math.min(0.22, hero.vx * 0.0012));
  const legSwing = isJumping ? 6 * s : Math.sin(hero.runCycle) * 8 * s;

  ctx.rotate(lean);
  ctx.translate(0, -bob);

  // Skinny running legs
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#8A6A46';
  ctx.beginPath();
  ctx.moveTo(-5 * s, -12 * s);
  ctx.lineTo(-6 * s, -1 * s + legSwing * 0.5);
  ctx.moveTo(5 * s, -12 * s);
  ctx.lineTo(6 * s, -1 * s - legSwing * 0.5);
  ctx.stroke();

  // Shoes
  ctx.fillStyle = '#5C3A21';
  ctx.beginPath();
  ctx.ellipse(-6 * s, legSwing * 0.5, 4.5 * s, 3 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(6 * s, -legSwing * 0.5, 4.5 * s, 3 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ragged Green Vegan Tunic (skinny torso)
  ctx.fillStyle = '#4D9A3F';
  ctx.strokeStyle = '#1E4618';
  ctx.lineWidth = Math.max(1.5, 2 * s);
  ctx.beginPath();
  ctx.moveTo(-11 * s, -32 * s);
  ctx.lineTo(11 * s, -32 * s);
  ctx.lineTo(13 * s, -10 * s);
  ctx.lineTo(5 * s, -13 * s);
  ctx.lineTo(0, -9 * s);
  ctx.lineTo(-6 * s, -13 * s);
  ctx.lineTo(-13 * s, -10 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Backpack + Carrot peeking out!
  ctx.fillStyle = '#C9A875';
  ctx.strokeStyle = '#5E4725';
  ctx.lineWidth = Math.max(1.2, 1.8 * s);
  drawRoundedRect(ctx, -9 * s, -31 * s, 18 * s, 16 * s, 4 * s);
  ctx.fill();
  ctx.stroke();

  // Carrot peeking out of backpack
  ctx.fillStyle = '#F97316';
  ctx.beginPath();
  ctx.moveTo(4 * s, -31 * s);
  ctx.lineTo(9 * s, -37 * s);
  ctx.lineTo(11 * s, -30 * s);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#16A34A';
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.moveTo(9 * s, -36 * s);
  ctx.lineTo(12 * s, -41 * s);
  ctx.moveTo(9 * s, -36 * s);
  ctx.lineTo(7 * s, -41 * s);
  ctx.stroke();

  // Leaf badge on backpack
  ctx.fillStyle = '#86EFAC';
  ctx.beginPath();
  ctx.ellipse(-2 * s, -23 * s, 3.5 * s, 2 * s, -0.5, 0, Math.PI * 2);
  ctx.fill();

  // Right arm holding glowing magic wand
  const wandWave = hero.castTimer > 0 ? -0.9 : Math.sin(hero.runCycle * 0.7) * 0.25;
  ctx.save();
  ctx.translate(11 * s, -28 * s);
  ctx.rotate(wandWave);

  // Arm
  ctx.strokeStyle = '#F3C6A5';
  ctx.lineWidth = 4 * s;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(8 * s, -6 * s);
  ctx.stroke();

  // Gnarled wooden wand
  ctx.strokeStyle = '#6B3F1D';
  ctx.lineWidth = 3 * s;
  ctx.beginPath();
  ctx.moveTo(7 * s, -5 * s);
  ctx.lineTo(18 * s, -21 * s);
  ctx.stroke();

  // Glowing Emerald Wand Tip
  const glowR = (8 + Math.sin(hero.wandGlow) * 2.5) * s;
  const wandGlowGrad = ctx.createRadialGradient(18 * s, -21 * s, 1, 18 * s, -21 * s, glowR * 1.8);
  wandGlowGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
  wandGlowGrad.addColorStop(0.35, 'rgba(74, 222, 128, 0.85)');
  wandGlowGrad.addColorStop(1, 'rgba(34, 197, 94, 0)');
  ctx.fillStyle = wandGlowGrad;
  ctx.beginPath();
  ctx.arc(18 * s, -21 * s, glowR * 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Head + Messy Spiky Brown Hair + Green Headband
  ctx.fillStyle = '#F3C6A5';
  ctx.strokeStyle = '#5E3820';
  ctx.lineWidth = Math.max(1.2, 1.8 * s);
  ctx.beginPath();
  ctx.arc(0, -40 * s, 10.5 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Green headband
  ctx.fillStyle = '#22C55E';
  ctx.fillRect(-10.5 * s, -45 * s, 21 * s, 4 * s);

  // Spiky brown hair
  ctx.fillStyle = '#6B4226';
  ctx.strokeStyle = '#3B2110';
  ctx.lineWidth = Math.max(1.2, 1.6 * s);
  ctx.beginPath();
  ctx.moveTo(-11 * s, -43 * s);
  ctx.lineTo(-14 * s, -51 * s);
  ctx.lineTo(-7 * s, -48 * s);
  ctx.lineTo(-5 * s, -57 * s);
  ctx.lineTo(0, -50 * s);
  ctx.lineTo(5 * s, -58 * s);
  ctx.lineTo(8 * s, -49 * s);
  ctx.lineTo(14 * s, -51 * s);
  ctx.lineTo(11 * s, -43 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();
}

function drawButcher(
  ctx: CanvasRenderingContext2D,
  b: Butcher,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend, themeIndex } = world;
  const theme = getThemePalette(themeIndex);
  const pt = projectWorld(b.x, b.z, 0, hero.z, viewW, viewH, topDownBlend);
  const s = pt.scale * b.scale;

  ctx.save();
  ctx.translate(pt.sx, pt.sy);

  // Boss red menace ring
  if (b.isBoss) {
    ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
    ctx.lineWidth = Math.max(2, 3 * pt.scale);
    ctx.beginPath();
    ctx.ellipse(0, 4 * s, 27 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Ground shadow
  ctx.fillStyle = 'rgba(20, 12, 8, 0.36)';
  ctx.beginPath();
  ctx.ellipse(0, 4 * s, 24 * s, 12 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  const isSleeping = b.state === 'sleeping';
  const isFallen = b.fallTimer > 0;
  const isBumped = b.bumpTimer > 0 || isFallen;
  const waddle = isSleeping || isFallen ? 0 : Math.sin(b.runCycle) * 0.12;
  const bounce = isSleeping
    ? Math.sin(b.sleepPhase) * 1.5 * s
    : isFallen
      ? -6 * s
      : Math.abs(Math.sin(b.runCycle)) * 4.5 * s;

  ctx.translate(0, -bounce);
  if (isFallen) {
    // Tumbled sideways / flat on back after tripping or slipping!
    const flipDir = b.fallReason === 'slip' ? -1.35 : 1.35;
    ctx.rotate(flipDir + Math.sin(b.fallTimer * 10) * 0.12);
  } else {
    ctx.rotate(waddle + (isBumped ? Math.sin(b.bumpTimer * 40) * 0.18 : 0));
  }

  // Stout legs
  if (!isSleeping) {
    const legOff = isFallen ? 4 * s : Math.sin(b.runCycle) * 6 * s;
    ctx.fillStyle = '#3F352C';
    ctx.beginPath();
    ctx.ellipse(-9 * s, legOff * 0.5, 6 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(9 * s, -legOff * 0.5, 6 * s, 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Big round chubby torso & regional shirt
  ctx.fillStyle = b.isBoss ? '#991B1B' : theme.id === 'european' ? b.shirtColor : theme.butcherShirt;
  ctx.strokeStyle = '#2B1F18';
  ctx.lineWidth = Math.max(1.5, 2.2 * s);
  ctx.beginPath();
  ctx.ellipse(0, -21 * s, 22 * s, 19 * s, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // White / Regional Butcher Apron
  ctx.fillStyle = theme.butcherApron;
  ctx.strokeStyle = '#786E62';
  ctx.lineWidth = Math.max(1.2, 1.8 * s);
  ctx.beginPath();
  ctx.ellipse(0, -18 * s, 17 * s, 16 * s, 0, -0.3, Math.PI + 0.3);
  ctx.lineTo(-12 * s, -33 * s);
  ctx.lineTo(12 * s, -33 * s);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Funny smudges or Supermarket Name Tag on apron
  if (theme.id === 'supermarket') {
    ctx.fillStyle = '#0284C7';
    ctx.fillRect(3 * s, -28 * s, 8 * s, 4.5 * s);
  } else {
    ctx.fillStyle = '#C84B42';
    ctx.beginPath();
    ctx.arc(-6 * s, -16 * s, 3.2 * s, 0, Math.PI * 2);
    ctx.arc(5 * s, -22 * s, 2.2 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Giant Femur Bone Club (when awake/chasing!)
  if (!isSleeping) {
    ctx.save();
    ctx.translate(18 * s, -26 * s);
    ctx.rotate(b.clubAngle - 0.55);

    // Bone shaft
    ctx.fillStyle = '#FFFDF7';
    ctx.strokeStyle = '#4A3B2C';
    ctx.lineWidth = Math.max(1.5, 2 * s);
    drawRoundedRect(ctx, -3.5 * s, -28 * s, 7 * s, 28 * s, 3 * s);
    ctx.fill();
    ctx.stroke();

    // Big twin femur knobs on top!
    ctx.beginPath();
    ctx.arc(-4.5 * s, -28 * s, 5.5 * s, 0, Math.PI * 2);
    ctx.arc(4.5 * s, -28 * s, 5.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Head
  ctx.fillStyle = isSleeping ? '#F3BFA3' : '#F29A7E'; // Flushed angry face when chasing!
  ctx.strokeStyle = '#4D2B1B';
  ctx.lineWidth = Math.max(1.5, 2 * s);
  ctx.beginPath();
  ctx.arc(0, -40 * s, 11.5 * s, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Regional Headwear (or Golden Butcher Crown on 2x Boss!)
  if (b.isBoss) {
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#78350F';
    ctx.beginPath();
    ctx.moveTo(-11 * s, -48 * s);
    ctx.lineTo(-9 * s, -59 * s);
    ctx.lineTo(-3 * s, -53 * s);
    ctx.lineTo(0, -61 * s);
    ctx.lineTo(3 * s, -53 * s);
    ctx.lineTo(9 * s, -59 * s);
    ctx.lineTo(11 * s, -48 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (theme.id === 'chinese') {
    // Round silk mandarin cap with gold button
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(0, -46 * s, 11 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FACC15';
    ctx.beginPath();
    ctx.arc(0, -57 * s, 2.8 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme.id === 'oriental') {
    // Crimson Fez hat with gold tassel
    ctx.fillStyle = '#B91C1C';
    ctx.beginPath();
    ctx.moveTo(-8 * s, -48 * s);
    ctx.lineTo(-6 * s, -58 * s);
    ctx.lineTo(6 * s, -58 * s);
    ctx.lineTo(8 * s, -48 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(0, -58 * s);
    ctx.lineTo(7 * s, -52 * s);
    ctx.stroke();
  } else if (theme.id === 'arabian') {
    // White keffiyeh + black agal ring
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.arc(0, -45 * s, 12.5 * s, Math.PI, 0);
    ctx.lineTo(13 * s, -37 * s);
    ctx.lineTo(-13 * s, -37 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.6 * s;
    ctx.beginPath();
    ctx.moveTo(-11 * s, -48 * s);
    ctx.lineTo(11 * s, -48 * s);
    ctx.stroke();
  } else if (theme.id === 'japanese') {
    // White hachimaki headband with red rising sun dot
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(-11.5 * s, -47 * s, 23 * s, 4.5 * s);
    ctx.strokeRect(-11.5 * s, -47 * s, 23 * s, 4.5 * s);
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.arc(0, -44.8 * s, 2 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (theme.id === 'latin') {
    // Wide festive golden-straw Sombrero
    ctx.fillStyle = '#FACC15';
    ctx.strokeStyle = '#78350F';
    ctx.beginPath();
    ctx.ellipse(0, -47 * s, 21 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -48 * s, 9 * s, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  } else if (theme.id === 'supermarket') {
    // Blue modern supermarket visor cap
    ctx.fillStyle = '#0284C7';
    ctx.beginPath();
    ctx.arc(0, -46 * s, 11 * s, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#0369A1';
    ctx.fillRect(-12 * s, -47 * s, 24 * s, 3 * s);
  } else if (theme.id === 'christmas') {
    // Red Santa hat with white fluffy pom-pom & trim
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.moveTo(-11 * s, -47 * s);
    ctx.lineTo(0, -63 * s);
    ctx.lineTo(11 * s, -47 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, -12 * s, -49 * s, 24 * s, 5 * s, 2.5 * s);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -64 * s, 3.8 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (b.hairStyle === 'hat') {
    ctx.fillStyle = '#FFFFFF';
    drawRoundedRect(ctx, -10 * s, -55 * s, 20 * s, 10 * s, 4 * s);
    ctx.fill();
    ctx.stroke();
  } else if (b.hairStyle === 'side') {
    ctx.fillStyle = '#4B3222';
    ctx.beginPath();
    ctx.arc(-10 * s, -42 * s, 4 * s, 0, Math.PI * 2);
    ctx.arc(10 * s, -42 * s, 4 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Facial expressions
  if (isSleeping) {
    // Closed sleepy eyes
    ctx.strokeStyle = '#3B2114';
    ctx.lineWidth = 1.8 * s;
    ctx.beginPath();
    ctx.moveTo(-6 * s, -41 * s);
    ctx.lineTo(-2 * s, -41 * s);
    ctx.moveTo(2 * s, -41 * s);
    ctx.lineTo(6 * s, -41 * s);
    ctx.stroke();

    // Floating Zzz
    const zFloat = ((b.sleepPhase * 12) % 24) * s;
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2.5 * s;
    ctx.font = `900 ${Math.round(12 * s)}px Rubik, sans-serif`;
    ctx.strokeText('Z', 10 * s, -48 * s - zFloat * 0.5);
    ctx.fillText('Z', 10 * s, -48 * s - zFloat * 0.5);
  } else {
    // Angry furrowed eyebrows & scowl
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-4.5 * s, -41 * s, 3 * s, 0, Math.PI * 2);
    ctx.arc(4.5 * s, -41 * s, 3 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1E1B18';
    ctx.beginPath();
    ctx.arc(-4.5 * s, -40.5 * s, 1.4 * s, 0, Math.PI * 2);
    ctx.arc(4.5 * s, -40.5 * s, 1.4 * s, 0, Math.PI * 2);
    ctx.fill();

    // Angry brows
    ctx.strokeStyle = '#2B160C';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(-8 * s, -46 * s);
    ctx.lineTo(-2 * s, -43 * s);
    ctx.moveTo(8 * s, -46 * s);
    ctx.lineTo(2 * s, -43 * s);
    ctx.stroke();

    // Grumpy mustache / open yell mouth
    ctx.fillStyle = '#4A1812';
    ctx.beginPath();
    ctx.ellipse(0, -34 * s, 5 * s, 2.8 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    // Comic bump/dizzy stars if collided or fallen
    if (isBumped) {
      ctx.fillStyle = '#FACC15';
      const spin = (b.fallTimer > 0 ? b.fallTimer : b.bumpTimer) * 18;
      for (let k = 0; k < 3; k++) {
        const ax = Math.cos(spin + k * 2.1) * 14 * s;
        const ay = -56 * s + Math.sin(spin + k * 2.1) * 4 * s;
        ctx.beginPath();
        ctx.arc(ax, ay, 2.8 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.restore();
}

function drawAnimal(
  ctx: CanvasRenderingContext2D,
  animal: FreedAnimal,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;
  const bounce = Math.abs(Math.sin(animal.runCycle)) * 10;
  const groundPt = projectWorld(animal.x, animal.z, 0, hero.z, viewW, viewH, topDownBlend);
  const pt = projectWorld(animal.x, animal.z, bounce, hero.z, viewW, viewH, topDownBlend);
  const s = groundPt.scale;

  ctx.save();
  // Ground shadow
  ctx.fillStyle = 'rgba(20, 14, 10, 0.28)';
  ctx.beginPath();
  ctx.ellipse(groundPt.sx, groundPt.sy + 3 * s, 16 * s, 8 * s, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(pt.sx, pt.sy);
  const legSwing = Math.sin(animal.runCycle) * 5 * s;

  if (animal.kind === 'cow') {
    // Legs
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3.2 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-7 * s, -6 * s);
    ctx.lineTo(-8 * s, 3 * s + legSwing);
    ctx.moveTo(7 * s, -6 * s);
    ctx.lineTo(8 * s, 3 * s - legSwing);
    ctx.stroke();

    // White body + black cow spots
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = Math.max(1.4, 1.8 * s);
    ctx.beginPath();
    ctx.ellipse(0, -14 * s, 14 * s, 11 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.ellipse(-5 * s, -15 * s, 4.5 * s, 3.5 * s, 0.3, 0, Math.PI * 2);
    ctx.ellipse(5 * s, -12 * s, 4 * s, 3 * s, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Ears + curved horns
    ctx.fillStyle = '#F8FAFC';
    ctx.beginPath();
    ctx.arc(0, -24 * s, 7 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#FDE047';
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(-5 * s, -29 * s);
    ctx.quadraticCurveTo(-9 * s, -34 * s, -6 * s, -36 * s);
    ctx.moveTo(5 * s, -29 * s);
    ctx.quadraticCurveTo(9 * s, -34 * s, 6 * s, -36 * s);
    ctx.stroke();

    // Swishing tail
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(0, -10 * s);
    ctx.quadraticCurveTo(Math.sin(animal.runCycle) * 7 * s, -5 * s, Math.sin(animal.runCycle) * 10 * s, -1 * s);
    ctx.stroke();
  } else if (animal.kind === 'sheep') {
    // Little dark legs
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2.8 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6 * s, -5 * s);
    ctx.lineTo(-7 * s, 3 * s + legSwing);
    ctx.moveTo(6 * s, -5 * s);
    ctx.lineTo(7 * s, 3 * s - legSwing);
    ctx.stroke();

    // Fluffy cloud wool body
    ctx.fillStyle = '#F8FAFC';
    ctx.strokeStyle = '#64748B';
    ctx.lineWidth = Math.max(1.2, 1.6 * s);
    for (const [wx, wy, wr] of [
      [-6, -13, 7],
      [6, -13, 7],
      [0, -18, 8.5],
      [0, -11, 8.5],
    ]) {
      ctx.beginPath();
      ctx.arc(wx * s, wy * s, wr * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    // Cute dark face/ears peeking top
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.ellipse(-7 * s, -23 * s, 3.5 * s, 2 * s, -0.4, 0, Math.PI * 2);
    ctx.ellipse(7 * s, -23 * s, 3.5 * s, 2 * s, 0.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (animal.kind === 'chicken') {
    // Orange chicken feet
    ctx.strokeStyle = '#F97316';
    ctx.lineWidth = 2.2 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3.5 * s, -4 * s);
    ctx.lineTo(-4 * s, 3 * s + legSwing * 0.7);
    ctx.moveTo(3.5 * s, -4 * s);
    ctx.lineTo(4 * s, 3 * s - legSwing * 0.7);
    ctx.stroke();

    // Plump white body + flapping wings
    ctx.fillStyle = '#FFFBEB';
    ctx.strokeStyle = '#78350F';
    ctx.lineWidth = Math.max(1.2, 1.6 * s);
    ctx.beginPath();
    ctx.ellipse(0, -11 * s, 9 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    const flap = Math.sin(animal.runCycle * 1.4) * 3 * s;
    ctx.beginPath();
    ctx.ellipse(-9 * s, -12 * s - flap, 4 * s, 2.5 * s, -0.4, 0, Math.PI * 2);
    ctx.ellipse(9 * s, -12 * s - flap, 4 * s, 2.5 * s, 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Red comb on head
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(0, -21 * s, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();
  } else if (animal.kind === 'pig') {
    // Trotters
    ctx.strokeStyle = '#9D174D';
    ctx.lineWidth = 3 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6 * s, -5 * s);
    ctx.lineTo(-6.5 * s, 3 * s + legSwing);
    ctx.moveTo(6 * s, -5 * s);
    ctx.lineTo(6.5 * s, 3 * s - legSwing);
    ctx.stroke();

    // Chubby pink pig body
    ctx.fillStyle = '#F9A8D4';
    ctx.strokeStyle = '#831843';
    ctx.lineWidth = Math.max(1.3, 1.7 * s);
    ctx.beginPath();
    ctx.ellipse(0, -13 * s, 13 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pig ears
    ctx.beginPath();
    ctx.moveTo(-8 * s, -20 * s);
    ctx.lineTo(-10 * s, -27 * s);
    ctx.lineTo(-3 * s, -22 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8 * s, -20 * s);
    ctx.lineTo(10 * s, -27 * s);
    ctx.lineTo(3 * s, -22 * s);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Curly tail
    ctx.strokeStyle = '#DB2777';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.arc(0, -11 * s, 3.2 * s, 0, Math.PI * 1.5);
    ctx.stroke();
  } else {
    // Galloping Horse
    ctx.strokeStyle = '#5C3317';
    ctx.lineWidth = 3.4 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-7 * s, -8 * s);
    ctx.lineTo(-8 * s, 3 * s + legSwing * 1.15);
    ctx.moveTo(7 * s, -8 * s);
    ctx.lineTo(8 * s, 3 * s - legSwing * 1.15);
    ctx.stroke();

    // Chestnut horse body
    ctx.fillStyle = '#9A5226';
    ctx.strokeStyle = '#431407';
    ctx.lineWidth = Math.max(1.4, 1.8 * s);
    ctx.beginPath();
    ctx.ellipse(0, -17 * s, 12.5 * s, 11.5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Neck & head + ears
    ctx.beginPath();
    ctx.ellipse(0, -29 * s, 6.5 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Flowing dark mane & tail
    ctx.fillStyle = '#29150A';
    ctx.beginPath();
    ctx.ellipse(0, -31 * s, 2.5 * s, 8 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(Math.sin(animal.runCycle) * 4 * s, -10 * s, 3.5 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawMagicBeams(
  ctx: CanvasRenderingContext2D,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;
  const origin = projectWorld(hero.x + 16, hero.z + 8, 42, hero.z, viewW, viewH, topDownBlend);

  for (const beam of world.beams) {
    const t = beam.life / beam.maxLife;
    const target = projectWorld(beam.targetX, beam.targetZ, 34, hero.z, viewW, viewH, topDownBlend);

    ctx.save();
    ctx.globalAlpha = Math.min(1, t * 1.4);

    // Outer emerald glow
    ctx.strokeStyle = '#4ADE80';
    ctx.lineWidth = (14 + 6 * Math.sin(t * 20)) * origin.scale;
    ctx.lineCap = 'round';
    ctx.shadowColor = '#22C55E';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(origin.sx, origin.sy);
    ctx.quadraticCurveTo(
      (origin.sx + target.sx) * 0.5,
      Math.min(origin.sy, target.sy) - 35 * origin.scale,
      target.sx,
      target.sy
    );
    ctx.stroke();

    // Bright white-gold core
    ctx.strokeStyle = '#FEF9C3';
    ctx.lineWidth = 5 * origin.scale;
    ctx.stroke();
    ctx.restore();
  }
}

function drawParticlesAndTexts(
  ctx: CanvasRenderingContext2D,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  const { hero, topDownBlend } = world;

  for (const p of world.particles) {
    const pt = projectWorld(p.x, p.z, p.y, hero.z, viewW, viewH, topDownBlend);
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(pt.sx, pt.sy);
    ctx.rotate(p.rotation);

    if (p.shape === 'ring') {
      const r = (1 - alpha) * 48 * pt.scale + 10 * pt.scale;
      ctx.strokeStyle = p.color;
      ctx.lineWidth = 3.5 * pt.scale;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.shape === 'leaf') {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * pt.scale * 1.2, p.size * pt.scale * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = p.color;
      const sz = p.size * pt.scale;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(a) * sz * 1.4, Math.sin(a) * sz * 1.4);
        ctx.lineTo(Math.cos(a + Math.PI / 4) * sz * 0.5, Math.sin(a + Math.PI / 4) * sz * 0.5);
      }
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  // Floating score & combo popups
  for (const ft of world.floatingTexts) {
    const pt = projectWorld(ft.x, ft.z, ft.y, hero.z, viewW, viewH, topDownBlend);
    const alpha = Math.min(1, (ft.life / ft.maxLife) * 1.5);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.textAlign = 'center';
    const fontSize = Math.round(20 * pt.scale * ft.scale);
    ctx.font = `900 ${fontSize}px Rubik, sans-serif`;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = Math.max(3, 4 * pt.scale);
    ctx.strokeText(ft.text, pt.sx, pt.sy);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, pt.sx, pt.sy);

    if (ft.subText) {
      const subSize = Math.round(13 * pt.scale);
      ctx.font = `800 ${subSize}px Rubik, sans-serif`;
      ctx.strokeText(ft.subText, pt.sx, pt.sy - fontSize * 0.95);
      ctx.fillStyle = '#4ADE80';
      ctx.fillText(ft.subText, pt.sx, pt.sy - fontSize * 0.95);
    }
    ctx.restore();
  }
}

export function renderGameWorld(
  ctx: CanvasRenderingContext2D,
  world: GameWorld,
  viewW: number,
  viewH: number
): void {
  ctx.save();

  // Subtle camera shake on bonk
  if (world.screenShake > 0) {
    const sx = (Math.random() - 0.5) * world.screenShake;
    const sy = (Math.random() - 0.5) * world.screenShake;
    ctx.translate(sx, sy);
  }

  drawStreetAndBackground(ctx, world, viewW, viewH);

  // Flat slippery peels/splats sit directly on the cobblestones
  for (const p of world.pickups) {
    if (p.state === 'splat') {
      drawRoadPickup(ctx, p, world, viewW, viewH);
    }
  }

  // Depth-sort all dynamic world entities from farthest (highest z) to closest (lowest z)
  type DrawEntry = { z: number; draw: () => void };
  const drawList: DrawEntry[] = [];

  for (const stall of world.stalls) {
    drawList.push({
      z: stall.z,
      draw: () => drawStall(ctx, stall, world, viewW, viewH),
    });
  }

  for (const obs of world.obstacles) {
    drawList.push({
      z: obs.z,
      draw: () => drawObstacle(ctx, obs, world, viewW, viewH),
    });
  }

  for (const p of world.pickups) {
    if (p.state === 'fresh') {
      drawList.push({
        z: p.z,
        draw: () => drawRoadPickup(ctx, p, world, viewW, viewH),
      });
    }
  }

  for (const animal of world.animals) {
    drawList.push({
      z: animal.z,
      draw: () => drawAnimal(ctx, animal, world, viewW, viewH),
    });
  }

  for (const b of world.butchers) {
    drawList.push({
      z: b.z,
      draw: () => drawButcher(ctx, b, world, viewW, viewH),
    });
  }

  drawList.push({
    z: world.hero.z,
    draw: () => drawHero(ctx, world, viewW, viewH),
  });

  drawList.sort((a, b) => b.z - a.z);
  for (const entry of drawList) {
    entry.draw();
  }

  // Overhead banners & magic beams / particles on top
  for (const banner of world.banners) {
    drawBanner(ctx, banner, world, viewW, viewH);
  }

  drawMagicBeams(ctx, world, viewW, viewH);
  drawParticlesAndTexts(ctx, world, viewW, viewH);

  // Ambient regional & themed atmospheric particles
  const activeTheme = getThemePalette(world.themeIndex).id;
  if (
    activeTheme === 'christmas' ||
    activeTheme === 'japanese' ||
    activeTheme === 'chinese' ||
    activeTheme === 'chukotka' ||
    activeTheme === 'lunar' ||
    activeTheme === 'mars' ||
    activeTheme === 'underwater' ||
    activeTheme === 'halloween' ||
    activeTheme === 'underground' ||
    activeTheme === 'subterranean' ||
    activeTheme === 'paradise' ||
    activeTheme === 'hell'
  ) {
    ctx.save();
    const count = 24;
    for (let i = 0; i < count; i++) {
      const speedY = activeTheme === 'christmas' || activeTheme === 'chukotka' ? 52 : 34;
      const fx =
        ((i * 73 +
          world.elapsedSeconds * (activeTheme === 'japanese' || activeTheme === 'mars' ? 28 : 14) +
          Math.sin(world.elapsedSeconds * 1.5 + i) * 18) %
          viewW +
          viewW) %
        viewW;
      const fy = ((i * 61 + world.elapsedSeconds * speedY) % viewH + viewH) % viewH;
      if (activeTheme === 'christmas' || activeTheme === 'chukotka') {
        ctx.fillStyle =
          activeTheme === 'chukotka' ? 'rgba(224, 242, 254, 0.82)' : 'rgba(255, 255, 255, 0.78)';
        ctx.beginPath();
        ctx.arc(fx, fy, i % 3 === 0 ? 3.2 : 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'japanese') {
        ctx.fillStyle = 'rgba(249, 168, 212, 0.8)';
        ctx.beginPath();
        ctx.ellipse(fx, fy, 4, 2.2, world.elapsedSeconds * 2 + i, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'underwater') {
        ctx.strokeStyle = 'rgba(165, 243, 252, 0.72)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, i % 3 === 0 ? 4.2 : 2.6, 0, Math.PI * 2);
        ctx.stroke();
      } else if (activeTheme === 'lunar') {
        ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, 1.9, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'mars') {
        ctx.fillStyle = 'rgba(253, 186, 116, 0.45)';
        ctx.beginPath();
        ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'halloween') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.6)' : 'rgba(192, 132, 252, 0.55)';
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'underground') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(217, 70, 239, 0.55)' : 'rgba(34, 211, 238, 0.55)';
        ctx.fillRect(fx, fy, 3.5, 3.5);
      } else if (activeTheme === 'subterranean') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(45, 212, 191, 0.6)' : 'rgba(192, 132, 252, 0.6)';
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, 2.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'paradise') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(250, 204, 21, 0.65)' : 'rgba(255, 255, 255, 0.72)';
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (activeTheme === 'hell') {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(249, 115, 22, 0.75)' : 'rgba(250, 204, 21, 0.6)';
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
        ctx.beginPath();
        ctx.arc(fx, viewH - fy, 2.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Hurt red edge flash
  if (world.hero.hurtFlash > 0) {
    ctx.fillStyle = `rgba(239, 68, 68, ${world.hero.hurtFlash * 0.55})`;
    ctx.fillRect(0, 0, viewW, viewH);
  }

  ctx.restore();
}
