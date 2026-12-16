import React from 'react';
import { SceneId } from '../types';

const ARENA_THEMES: Record<
  SceneId,
  {
    bgTop: string;
    bgMid: string;
    bgBottom: string;
    beam: string;
    accent: string;
    ring: string;
    grid: string;
  }
> = {
  meadow: {
    bgTop: '#040C1C',
    bgMid: '#0A1E42',
    bgBottom: '#050F24',
    beam: '#38BDF8',
    accent: '#0EA5E9',
    ring: '#7DD3FC',
    grid: 'rgba(56, 189, 248, 0.12)',
  },
  forest: {
    bgTop: '#041414',
    bgMid: '#0A2E2B',
    bgBottom: '#041214',
    beam: '#34D399',
    accent: '#10B981',
    ring: '#6EE7B7',
    grid: 'rgba(52, 211, 153, 0.12)',
  },
  ocean: {
    bgTop: '#051026',
    bgMid: '#0D2A5C',
    bgBottom: '#061530',
    beam: '#22D3EE',
    accent: '#06B6D4',
    ring: '#67E8F9',
    grid: 'rgba(34, 211, 238, 0.13)',
  },
  space: {
    bgTop: '#0C061F',
    bgMid: '#21104A',
    bgBottom: '#0B061C',
    beam: '#C084FC',
    accent: '#A855F7',
    ring: '#E9D5FF',
    grid: 'rgba(192, 132, 252, 0.13)',
  },
};

export const SceneBackdrop: React.FC<{ scene: SceneId }> = ({ scene }) => {
  const t = ARENA_THEMES[scene] || ARENA_THEMES.meadow;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full block"
      >
        <defs>
          <radialGradient id="arenaBg" cx="68%" cy="38%" r="72%">
            <stop offset="0%" stopColor={t.bgMid} />
            <stop offset="55%" stopColor={t.bgTop} />
            <stop offset="100%" stopColor={t.bgBottom} />
          </radialGradient>
          <linearGradient id="spotBeamL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.beam} stopOpacity="0.28" />
            <stop offset="100%" stopColor={t.beam} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="spotBeamR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={t.ring} stopOpacity="0.32" />
            <stop offset="100%" stopColor={t.beam} stopOpacity="0" />
          </linearGradient>
          <radialGradient id="floorGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={t.accent} stopOpacity="0.35" />
            <stop offset="65%" stopColor={t.accent} stopOpacity="0.08" />
            <stop offset="100%" stopColor={t.accent} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Deep Navy / Stadium Base */}
        <rect width="1440" height="900" fill="url(#arenaBg)" />

        {/* Overhead Stadium Spotlight Beams */}
        <polygon points="820,0 1180,0 1320,860 720,860" fill="url(#spotBeamR)" />
        <polygon points="180,0 440,0 600,820 80,820" fill="url(#spotBeamL)" opacity="0.55" />

        {/* Subtle Glowing Horizon Energy Lines */}
        <path
          d="M0 620 Q 720 560 1440 620"
          fill="none"
          stroke={t.beam}
          strokeWidth="2.5"
          opacity="0.32"
        />
        <path
          d="M0 680 Q 720 625 1440 680"
          fill="none"
          stroke={t.ring}
          strokeWidth="1.5"
          opacity="0.2"
        />
        <path
          d="M0 755 Q 720 710 1440 755"
          fill="none"
          stroke={t.beam}
          strokeWidth="1.5"
          opacity="0.16"
        />

        {/* Perspective Arena Floor Grid Lines */}
        <g stroke={t.grid} strokeWidth="1.2">
          <line x1="720" y1="590" x2="80" y2="900" />
          <line x1="720" y1="590" x2="360" y2="900" />
          <line x1="720" y1="590" x2="720" y2="900" />
          <line x1="720" y1="590" x2="1080" y2="900" />
          <line x1="720" y1="590" x2="1360" y2="900" />
        </g>

        {/* Ambient Floor Glow */}
        <ellipse cx="1010" cy="650" rx="340" ry="120" fill="url(#floorGlow)" />
        <ellipse cx="360" cy="700" rx="280" ry="90" fill="url(#floorGlow)" opacity="0.5" />

        {/* Subtle Floating Energy Sparks */}
        <g fill={t.ring} opacity="0.55">
          <circle cx="150" cy="180" r="2.2" />
          <circle cx="310" cy="110" r="1.8" />
          <circle cx="640" cy="145" r="2" />
          <circle cx="880" cy="190" r="2.5" />
          <circle cx="1180" cy="130" r="2" />
          <circle cx="1310" cy="260" r="2.4" />
          <circle cx="960" cy="490" r="1.8" />
          <circle cx="1220" cy="520" r="2.2" />
          <circle cx="230" cy="540" r="2" />
        </g>
      </svg>
    </div>
  );
};
