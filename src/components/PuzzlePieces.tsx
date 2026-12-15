import React from 'react';
import { Lock } from 'lucide-react';

export interface PuzzleColorTheme {
  top: string;
  bottom: string;
  stroke: string;
  shadow: string;
  textColor: string;
}

export const PUZZLE_THEMES: PuzzleColorTheme[] = [
  {
    top: '#FFE97F',
    bottom: '#FFC436',
    stroke: '#A36514',
    shadow: '#C47D12',
    textColor: '#5A3418',
  }, // Sunny Yellow (like "pho" / "tog")
  {
    top: '#FFA6C2',
    bottom: '#F26B96',
    stroke: '#9E345A',
    shadow: '#BD426E',
    textColor: '#5A2438',
  }, // Bubblegum Pink (like "ra")
  {
    top: '#CFA7FF',
    bottom: '#A46EF0',
    stroke: '#5E349E',
    shadow: '#7643BF',
    textColor: '#3B1E66',
  }, // Lavender Purple (like "pher")
  {
    top: '#8AD9FF',
    bottom: '#4BAEF2',
    stroke: '#21679E',
    shadow: '#2C7DC0',
    textColor: '#1B4366',
  }, // Sky Blue (like "ter")
  {
    top: '#FFBE78',
    bottom: '#F58536',
    stroke: '#9E4612',
    shadow: '#BF5A18',
    textColor: '#5A290C',
  }, // Tangerine Orange (like "man")
  {
    top: '#A4E884',
    bottom: '#62C94C',
    stroke: '#2F7523',
    shadow: '#3E942E',
    textColor: '#214F1A',
  }, // Fresh Mint Green
];

/** Locked silver-blue article tile ("a" 🔒) matching mockup */
export const LockedArticleTile: React.FC<{ text: string }> = ({ text }) => (
  <div className="relative inline-flex items-center justify-center shrink-0 select-none">
    <div
      className="w-14 h-15 sm:w-16 sm:h-16 rounded-2xl border-[3px] border-[#667996] flex items-center justify-center font-black text-3xl sm:text-4xl text-[#3E4E66] lowercase leading-none"
      style={{
        background: 'linear-gradient(180deg, #E8F0FA 0%, #C5D3E6 100%)',
        boxShadow: '0 4px 0 #7E92B0, inset 0 2px 0 rgba(255,255,255,0.85)',
      }}
      title="Locked article"
    >
      {text}
    </div>
    <span
      className="absolute -top-2 -right-2 w-6 h-6 rounded-full border-2 border-[#6B4414] flex items-center justify-center shadow-sm"
      style={{ background: 'linear-gradient(180deg, #FFE478 0%, #E8A325 100%)' }}
      aria-hidden="true"
    >
      <Lock className="w-3.5 h-3.5 text-[#5A3418] stroke-[2.8]" />
    </span>
  </div>
);

/**
 * Cute interlocking jigsaw puzzle piece for both placed slots and tappable syllable bank!
 * Sized generously so lowercase English syllables are large and crystal-clear for Grade 2 kids.
 */
export const JigsawPuzzlePiece: React.FC<{
  text: string;
  theme: PuzzleColorTheme;
  hasLeftNotch?: boolean;
  hasRightTab?: boolean;
  disabled?: boolean;
  rescueGlow?: boolean;
  onClick?: () => void;
  className?: string;
}> = ({
  text,
  theme,
  hasLeftNotch = false,
  hasRightTab = true,
  disabled = false,
  rescueGlow = false,
  onClick,
  className = '',
}) => {
  const uid = React.useId().replace(/:/g, '');
  const gradId = `pz_${uid}`;
  // Generous width & height so 30-32px English letters breathe clearly
  const bodyW = Math.max(94, text.length * 22 + 44);
  const totalW = bodyW + (hasRightTab ? 18 : 4);
  const h = 66;

  // Path goes clockwise starting top-left corner (16,4)
  const rightSide = hasRightTab
    ? `L ${bodyW - 12} 4 Q ${bodyW} 4 ${bodyW} 16 L ${bodyW} 23 C ${bodyW + 16} 20 ${bodyW + 16} 46 ${bodyW} 43 L ${bodyW} 50 Q ${bodyW} 62 ${bodyW - 12} 62`
    : `L ${bodyW - 12} 4 Q ${bodyW} 4 ${bodyW} 16 L ${bodyW} 50 Q ${bodyW} 62 ${bodyW - 12} 62`;

  const leftSide = hasLeftNotch
    ? `L 16 62 Q 4 62 4 50 L 4 43 C 17 45 17 21 4 23 L 4 16 Q 4 4 16 4`
    : `L 16 62 Q 4 62 4 50 L 4 16 Q 4 4 16 4`;

  const d = `M 16 4 ${rightSide} ${leftSide} Z`;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`relative inline-flex items-center justify-center transition-transform select-none ${
        disabled
          ? 'opacity-30 scale-95 cursor-default'
          : 'hover:scale-105 active:translate-y-0.5 cursor-pointer'
      } ${rescueGlow && !disabled ? 'anim-rescue-glow' : ''} ${className}`}
      style={{ width: `${totalW}px`, height: `${h}px` }}
    >
      <svg
        viewBox={`0 0 ${totalW} ${h + 6}`}
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={theme.top} />
            <stop offset="100%" stopColor={theme.bottom} />
          </linearGradient>
        </defs>
        {rescueGlow && !disabled && (
          <path d={d} fill="none" stroke="#FFE047" strokeWidth="9" strokeLinejoin="round" opacity="0.92" />
        )}
        {/* 3D bottom lip shadow */}
        {!disabled && <path d={d} transform="translate(0, 4.5)" fill={theme.shadow} />}
        {/* Main glossy jigsaw body */}
        <path d={d} fill={`url(#${gradId})`} stroke={rescueGlow ? '#D97706' : theme.stroke} strokeWidth="3.4" strokeLinejoin="round" />
        {/* Soft top glossy shine */}
        <line
          x1="18"
          y1="11"
          x2={bodyW - 16}
          y2="11"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.5"
        />
      </svg>
      <span
        className="absolute inset-y-0 flex items-center justify-center font-black text-[26px] sm:text-[32px] tracking-tight lowercase leading-none pointer-events-none"
        style={{
          left: hasLeftNotch ? '13px' : '4px',
          right: hasRightTab ? '18px' : '4px',
          color: theme.textColor,
          paddingBottom: '3px',
        }}
      >
        {text}
      </span>
    </button>
  );
};

/** Dashed empty puzzle outline slot matching mockup */
export const DashedPuzzleSlot: React.FC<{
  syllableLen: number;
  hasLeftNotch?: boolean;
  hasRightTab?: boolean;
  isNext?: boolean;
}> = ({ syllableLen, hasLeftNotch = true, hasRightTab = true, isNext = false }) => {
  const bodyW = Math.max(94, syllableLen * 22 + 44);
  const totalW = bodyW + (hasRightTab ? 18 : 4);
  const h = 66;

  const rightSide = hasRightTab
    ? `L ${bodyW - 12} 4 Q ${bodyW} 4 ${bodyW} 16 L ${bodyW} 23 C ${bodyW + 16} 20 ${bodyW + 16} 46 ${bodyW} 43 L ${bodyW} 50 Q ${bodyW} 62 ${bodyW - 12} 62`
    : `L ${bodyW - 12} 4 Q ${bodyW} 4 ${bodyW} 16 L ${bodyW} 50 Q ${bodyW} 62 ${bodyW - 12} 62`;

  const leftSide = hasLeftNotch
    ? `L 16 62 Q 4 62 4 50 L 4 43 C 17 45 17 21 4 23 L 4 16 Q 4 4 16 4`
    : `L 16 62 Q 4 62 4 50 L 4 16 Q 4 4 16 4`;

  const d = `M 16 4 ${rightSide} ${leftSide} Z`;

  return (
    <div
      className="relative inline-flex items-center justify-center select-none"
      style={{ width: `${totalW}px`, height: `${h}px` }}
    >
      <svg viewBox={`0 0 ${totalW} ${h + 4}`} className="w-full h-full overflow-visible" aria-hidden="true">
        <path
          d={d}
          fill={isNext ? '#FFF8DF' : '#FAF0DC'}
          stroke={isNext ? '#E69524' : '#CCA87C'}
          strokeWidth={isNext ? '3.2' : '2.6'}
          strokeDasharray="7 5"
          strokeLinejoin="round"
        />
      </svg>
      {/* Subtle letter dashes inside empty puzzle outline (just like mockup!) */}
      <div
        className="absolute inset-y-0 flex items-center justify-center gap-2 pt-5 pointer-events-none"
        style={{ left: hasLeftNotch ? '14px' : '6px', right: hasRightTab ? '20px' : '6px' }}
      >
        {Array.from({ length: Math.min(4, Math.max(2, syllableLen)) }).map((_, i) => (
          <span
            key={i}
            className="w-4 h-[3.5px] rounded-full"
            style={{ background: isNext ? '#E0A148' : '#CFAF86' }}
          />
        ))}
      </div>
    </div>
  );
};
