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
            <linearGradient id="gearStarSpirit" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A7F3D0" />
              <stop offset="55%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Glowing Cyan Orbit Ring */}
          <ellipse
            cx="32"
            cy="34"
            rx="26"
            ry="11"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="3.2"
            transform="rotate(-20 32 34)"
            opacity="0.9"
          />
          <ellipse
            cx="32"
            cy="34"
            rx="26"
            ry="11"
            fill="none"
            stroke="#E0F2FE"
            strokeWidth="1.2"
            transform="rotate(-20 32 34)"
          />
          {/* Cute Smiling Star Spirit */}
          <path
            d="M32 12 L37.8 23.6 L50.6 25.4 L41.3 34.4 L43.5 47.2 L32 41.1 L20.5 47.2 L22.7 34.4 L13.4 25.4 L26.2 23.6 Z"
            fill="url(#gearStarSpirit)"
            stroke="#E0F2FE"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Cute Spirit Face */}
          <circle cx="27.5" cy="31" r="2.2" fill="#0F172A" />
          <circle cx="36.5" cy="31" r="2.2" fill="#0F172A" />
          <path d="M29.5 35 Q32 37.5 34.5 35" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
          {/* Tiny Sparkles */}
          <circle cx="12" cy="18" r="2.4" fill="#FEF08A" />
          <circle cx="53" cy="17" r="2" fill="#7DD3FC" />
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
        <img
          src={`${import.meta.env.BASE_URL}assets/fx/super_flame_aura.png`}
          alt="超級烈焰"
          referrerPolicy="no-referrer"
          draggable={false}
          className={`${className} object-contain scale-125 mix-blend-screen select-none pointer-events-none`}
        />
      );
  }
};
