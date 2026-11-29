interface VeganBadgeIconProps {
  level: number; // 1..7
  size?: number;
  className?: string;
}

const BADGE_PALETTES = [
  { bg: '#15803D', rim: '#86EFAC', accent: '#DCFCE7' }, // 1: Rookie (Sprout)
  { bg: '#0F766E', rim: '#5EEAD4', accent: '#FEF08A' }, // 2: Activist (Wand Star)
  { bg: '#B45309', rim: '#FDE047', accent: '#FFFBEB' }, // 3: Champion (Trophy Crown)
  { bg: '#0369A1', rim: '#38BDF8', accent: '#6EE7B7' }, // 4: Hurricane (Whirlwind)
  { bg: '#BE123C', rim: '#FB7185', accent: '#FDE047' }, // 5: Meteor (Comet Star)
  { bg: '#6D28D9', rim: '#C4B5FD', accent: '#86EFAC' }, // 6: Giant (Oak Crest)
  { bg: '#1E1B4B', rim: '#FACC15', accent: '#4ADE80' }, // 7: Absolute (Cosmic Lotus)
];

export function VeganBadgeIcon({ level, size = 36, className = '' }: VeganBadgeIconProps) {
  const clamped = Math.max(1, Math.min(7, level));
  const pal = BADGE_PALETTES[clamped - 1];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Shield / Medallion */}
      <circle cx="24" cy="24" r="21" fill={pal.bg} stroke={pal.rim} strokeWidth="3" />
      <circle cx="24" cy="24" r="16.5" stroke={pal.accent} strokeOpacity="0.45" strokeWidth="1.2" />

      {clamped === 1 && (
        /* Sprout Leaf */
        <g>
          <path d="M24 35V22" stroke="#DCFCE7" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M24 25C17 25 14 19 16 14C21 14 24 19 24 25Z" fill="#86EFAC" />
          <path d="M24 22C31 22 34 16 32 11C27 11 24 16 24 22Z" fill="#4ADE80" />
        </g>
      )}

      {clamped === 2 && (
        /* Magic Wand & Sparkle */
        <g>
          <path d="M14 34L30 18" stroke="#FEF08A" strokeWidth="3.2" strokeLinecap="round" />
          <path
            d="M31 11L32.8 15.2L37 17L32.8 18.8L31 23L29.2 18.8L25 17L29.2 15.2L31 11Z"
            fill="#5EEAD4"
          />
          <circle cx="18" cy="17" r="2" fill="#FEF08A" />
        </g>
      )}

      {clamped === 3 && (
        /* Champion Crown */
        <g>
          <path
            d="M12 31L14 18L20 24L24 14L28 24L34 18L36 31H12Z"
            fill="#FDE047"
            stroke="#FFFBEB"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="13" y="32" width="22" height="3.5" rx="1.5" fill="#FFFBEB" />
        </g>
      )}

      {clamped === 4 && (
        /* Hurricane Swirl */
        <g>
          <path
            d="M15 18C18 13 30 13 33 18C35 22 28 25 22 25C16 25 15 30 21 33C26 35 32 32 33 28"
            stroke="#6EE7B7"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="24" cy="24" r="3.5" fill="#FEF08A" />
        </g>
      )}

      {clamped === 5 && (
        /* Blazing Meteor Star */
        <g>
          <path d="M12 34L22 24M16 36L25 27" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d="M29 12L31.4 18.2L38 19L33 23.4L34.5 30L29 26.4L23.5 30L25 23.4L20 19L26.6 18.2L29 12Z"
            fill="#FDE047"
          />
        </g>
      )}

      {clamped === 6 && (
        /* Giant Twin Leaves & Diamond */
        <g>
          <path d="M24 11L32 23L24 37L16 23L24 11Z" fill="#86EFAC" stroke="#ECFDF5" strokeWidth="1.5" />
          <path d="M24 16L28 23L24 31L20 23L24 16Z" fill="#22C55E" />
        </g>
      )}

      {clamped === 7 && (
        /* Cosmic Absolute Lotus */
        <g>
          <path d="M24 11C28 17 28 25 24 32C20 25 20 17 24 11Z" fill="#4ADE80" />
          <path d="M13 21C18 20 22 24 23 32C17 31 13 27 13 21Z" fill="#FACC15" />
          <path d="M35 21C30 20 26 24 25 32C31 31 35 27 35 21Z" fill="#FACC15" />
          <circle cx="24" cy="35" r="2.3" fill="#FFF" />
        </g>
      )}
    </svg>
  );
}
