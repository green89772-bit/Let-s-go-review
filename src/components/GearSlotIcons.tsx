import React from 'react';
import { GearId } from '../types';

/** Glossy cartoon-arcade vector icons for the 4 flanking neon equipment slots */
export const GearSlotSvg: React.FC<{ id: GearId; className?: string }> = ({
  id,
  className = 'w-11 h-11',
}) => {
  switch (id) {
    case 'crown':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gearCrownGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <path
            d="M10 46 L6 20 L21 31 L32 13 L43 31 L58 20 L54 46 Z"
            fill="url(#gearCrownGrad)"
            stroke="#451A03"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <rect
            x="10"
            y="45"
            width="44"
            height="8"
            rx="3.5"
            fill="#F59E0B"
            stroke="#451A03"
            strokeWidth="3"
          />
          <circle cx="32" cy="36" r="4.5" fill="#38BDF8" stroke="#082F49" strokeWidth="2" />
          <circle cx="19" cy="39" r="3" fill="#F43F5E" />
          <circle cx="45" cy="39" r="3" fill="#F43F5E" />
          <circle cx="32" cy="12" r="3.5" fill="#FEF9C3" stroke="#451A03" strokeWidth="2" />
          <circle cx="7" cy="19" r="3" fill="#FEF9C3" stroke="#451A03" strokeWidth="2" />
          <circle cx="57" cy="19" r="3" fill="#FEF9C3" stroke="#451A03" strokeWidth="2" />
        </svg>
      );

    case 'shades':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gearLensGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="45%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <path
            d="M6 25 Q6 21 11 21 L26 21 Q29 21 30 25 L34 25 Q35 21 38 21 L53 21 Q58 21 58 25 L56 38 Q54 45 45 45 Q36 45 34 36 L30 36 Q28 45 19 45 Q10 45 8 38 Z"
            fill="url(#gearLensGrad)"
            stroke="#BAE6FD"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Cool diagonal lens glints */}
          <path d="M13 26 L20 26 L14 39 L10 39 Z" fill="#FFFFFF" opacity="0.55" />
          <path d="M40 26 L47 26 L41 39 L37 39 Z" fill="#FFFFFF" opacity="0.55" />
          {/* Spark star */}
          <path d="M52 14 L54 18 L58 20 L54 22 L52 26 L50 22 L46 20 L50 18 Z" fill="#FDE047" />
        </svg>
      );

    case 'wings':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gearWingL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="38%" stopColor="#FDE047" />
              <stop offset="72%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Left Wing */}
          <path
            d="M30 42 C24 30 14 14 6 16 C4 26 10 32 15 35 C9 34 7 39 12 43 C15 46 21 47 28 48 Z"
            fill="url(#gearWingL)"
            stroke="#1E1B4B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Right Wing */}
          <path
            d="M34 42 C40 30 50 14 58 16 C60 26 54 32 49 35 C55 34 57 39 52 43 C49 46 43 47 36 48 Z"
            fill="url(#gearWingL)"
            stroke="#1E1B4B"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="43" r="4.5" fill="#FEF08A" stroke="#1E1B4B" strokeWidth="2.4" />
        </svg>
      );

    case 'aura':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <defs>
            <linearGradient id="gearFlameOuter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="45%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EF4444" />
            </linearGradient>
            <linearGradient id="gearFlameInner" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#FDE047" />
            </linearGradient>
          </defs>
          <path
            d="M33 7 C38 18 51 24 51 38 C51 49 43 56 32 56 C21 56 13 49 13 38 C13 28 19 23 23 18 C23 24 26 26 27 26 C26 17 29 12 33 7 Z"
            fill="url(#gearFlameOuter)"
            stroke="#450A0A"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path
            d="M32 27 C36 33 41 37 41 44 C41 50 37 53 32 53 C27 53 23 50 23 44 C23 39 27 35 32 27 Z"
            fill="url(#gearFlameInner)"
          />
        </svg>
      );
  }
};
