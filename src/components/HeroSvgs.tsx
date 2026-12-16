import React from 'react';
import { GearId, HeroId } from '../types';

interface HeroSvgProps {
  id: HeroId;
  className?: string;
  flip?: boolean;
  avatarMode?: boolean;
}

const HERO_LABELS: Record<HeroId, string> = {
  chicky: 'Chicky',
  bunny: 'Bunny',
  bear: 'Bear',
  kitty: 'Kitty',
  boss: 'King Dragon',
};

const AVATAR_FOCUS_CLASS: Record<HeroId, string> = {
  chicky: 'object-cover object-[50%_28%] scale-[1.22]',
  bunny: 'object-cover object-[50%_40%] scale-[1.32]',
  bear: 'object-cover object-[50%_18%] scale-[1.28]',
  kitty: 'object-cover object-[50%_22%] scale-[1.26]',
  boss: 'object-cover object-[50%_26%] scale-[1.28]',
};

export const HeroCharacterSvg: React.FC<HeroSvgProps> = ({
  id,
  className = 'w-28 h-28',
  flip = false,
  avatarMode = false,
}) => {
  const spriteSrc = `${import.meta.env.BASE_URL}assets/heroes/${id}.png`;
  const flipClass = flip ? '-scale-x-100' : '';

  if (avatarMode) {
    return (
      <img
        src={spriteSrc}
        alt={HERO_LABELS[id]}
        referrerPolicy="no-referrer"
        draggable={false}
        className={`${className} ${AVATAR_FOCUS_CLASS[id]} ${flipClass} select-none pointer-events-none`}
      />
    );
  }

  return (
    <img
      src={spriteSrc}
      alt={HERO_LABELS[id]}
      referrerPolicy="no-referrer"
      draggable={false}
      className={`${className} object-contain ${flipClass} select-none pointer-events-none`}
    />
  );
};

export const StarIcon: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = true,
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="arcadeStarGold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF7B2" />
        <stop offset="48%" stopColor="#FACC15" />
        <stop offset="100%" stopColor="#EA580C" />
      </linearGradient>
      <linearGradient id="arcadeStarEmpty" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>
    <path
      d="M16 2.5 L20.1 10.8 L29.3 12.1 L22.6 18.6 L24.2 27.8 L16 23.4 L7.8 27.8 L9.4 18.6 L2.7 12.1 L11.9 10.8 Z"
      fill={filled ? 'url(#arcadeStarGold)' : 'url(#arcadeStarEmpty)'}
      stroke={filled ? '#7C2D12' : '#475569'}
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {filled && (
      <path
        d="M16 5.6 L18.4 10.8 L15.8 14.2 L12.2 11.4 Z"
        fill="#FFFFFF"
        opacity="0.55"
      />
    )}
  </svg>
);

export const HeartBadgeIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 20.6 C12 20.6 3.5 14.8 3.5 8.8 C3.5 5.8 5.8 3.8 8.4 3.8 C10.2 3.8 11.4 4.8 12 6 C12.6 4.8 13.8 3.8 15.6 3.8 C18.2 3.8 20.5 5.8 20.5 8.8 C20.5 14.8 12 20.6 12 20.6 Z"
      fill="#FF637D"
      stroke="#5A3418"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <ellipse cx="8.2" cy="7.8" rx="1.6" ry="1.1" fill="#FFB5C3" transform="rotate(-25 8.2 7.8)" />
  </svg>
);

export const CardCornerEmblem: React.FC<{ type: 'star' | 'carrot' | 'paw' }> = ({ type }) => {
  if (type === 'carrot') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <path d="M16 4 L19 7" stroke="#4DB854" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M17 7 C14 10 8 16 5 19 C9 18 15 13 18 9 Z" fill="#FF8C2F" stroke="#5A3418" strokeWidth="1.6" />
      </svg>
    );
  }
  if (type === 'paw') {
    return (
      <svg viewBox="0 0 24 24" className="w-4 h-4" aria-hidden="true">
        <circle cx="8" cy="8.5" r="2.2" fill="#8C5830" />
        <circle cx="12" cy="6.8" r="2.2" fill="#8C5830" />
        <circle cx="16" cy="8.5" r="2.2" fill="#8C5830" />
        <ellipse cx="12" cy="14.2" rx="4.5" ry="3.5" fill="#8C5830" />
      </svg>
    );
  }
  return <StarIcon filled className="w-4 h-4" />;
};

export const PoofBurstSvg: React.FC<{
  label?: string;
  variant?: 'normal' | 'super' | 'clash';
}> = ({ label = 'POOF!', variant = 'normal' }) => {
  const fillBg =
    variant === 'clash' ? '#EBF9FF' : variant === 'super' ? '#FFF5B8' : '#FFFDF5';
  const strokeRing =
    variant === 'clash' ? '#38B2F5' : variant === 'super' ? '#FF7B29' : '#F2A444';
  const textFill =
    variant === 'clash' ? '#4AC6FF' : variant === 'super' ? '#FF6B35' : '#FFB82E';

  return (
    <div className="relative flex items-center justify-center anim-poof pointer-events-none">
      <svg
        viewBox="0 0 220 140"
        className={variant === 'super' ? 'w-56 h-36 drop-shadow-lg' : 'w-44 h-28 drop-shadow-md'}
      >
        {/* Comic speed lines & sparks */}
        <g strokeWidth="3" strokeLinecap="round">
          <line x1="16" y1="30" x2="38" y2="44" stroke="#FF708D" />
          <line x1="204" y1="28" x2="182" y2="44" stroke="#4BC0F5" />
          <line x1="18" y1="108" x2="40" y2="92" stroke="#FFD84D" />
          <line x1="202" y1="108" x2="180" y2="92" stroke="#7ED957" />
          {variant !== 'normal' && (
            <>
              <line x1="110" y1="6" x2="110" y2="24" stroke="#FFD84D" />
              <line x1="110" y1="116" x2="110" y2="134" stroke="#FF708D" />
            </>
          )}
        </g>
        {/* Cloud / Starburst shape */}
        {variant === 'clash' ? (
          <polygon
            points="110,16 130,44 166,30 154,64 190,76 152,92 162,122 126,104 110,128 94,104 58,122 68,92 30,76 66,64 54,30 90,44"
            fill={fillBg}
            stroke={strokeRing}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M54 52 C42 35 68 18 86 32 C98 16 128 18 136 36 C158 28 178 48 166 66 C182 78 164 106 144 98 C134 116 104 118 92 102 C72 116 46 100 54 80 C34 76 36 54 54 52 Z"
            fill={fillBg}
            stroke={strokeRing}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}
        {/* Confetti stars */}
        <path
          d="M36 20 L39 26 L45 27 L40 31 L41 37 L36 34 L31 37 L32 31 L27 27 L33 26 Z"
          fill="#FFD84D"
          stroke="#5A3418"
          strokeWidth="1.6"
        />
        <path
          d="M180 86 L182 91 L188 92 L184 95 L185 101 L180 98 L175 101 L176 95 L172 92 L178 91 Z"
          fill="#FF708D"
          stroke="#5A3418"
          strokeWidth="1.6"
        />
        <circle cx="174" cy="26" r="4.5" fill="#63C7FF" />
        <circle cx="44" cy="112" r="4" fill="#7ED957" />
        <text
          x="110"
          y="78"
          textAnchor="middle"
          fill={textFill}
          stroke="#5A3418"
          strokeWidth="5.5"
          paintOrder="stroke fill"
          fontSize={label.length > 7 ? '23' : '29'}
          fontWeight="900"
          letterSpacing="1"
        >
          {label}
        </text>
      </svg>
    </div>
  );
};

export const HeroWithGear: React.FC<{
  id: HeroId;
  gear?: GearId[];
  className?: string;
  flip?: boolean;
  avatarMode?: boolean;
  compact?: boolean;
}> = ({
  id,
  gear = [],
  className = 'w-28 h-28',
  flip = false,
  avatarMode = false,
  compact = false,
}) => {
  const hasCrown = gear.includes('crown') && id !== 'boss';
  const hasStarSpirit = gear.includes('shades');
  const hasWings = gear.includes('wings');
  const hasAura = gear.includes('aura');

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* 1. Super Saiyan Blazing Golden Ki Fire Aura (Dual additive-blended roaring VFX layers — 100% authentic anime fire!) */}
      {hasAura && !avatarMode && (
        <div
          className={`absolute pointer-events-none select-none z-0 ${
            compact
              ? '-inset-x-[34%] -bottom-[14%] -top-[28%]'
              : '-inset-x-[46%] -bottom-[18%] -top-[42%]'
          }`}
          aria-hidden="true"
        >
          {/* Primary Roaring Golden Super Saiyan Fire */}
          <img
            src={`${import.meta.env.BASE_URL}assets/fx/super_flame_aura.png`}
            alt=""
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain mix-blend-screen origin-bottom anim-ssj-blaze drop-shadow-[0_0_24px_rgba(250,204,21,0.9)]"
          />
          {/* Secondary Mirrored Flicker Layer for Living Roaring Flame Motion */}
          <img
            src={`${import.meta.env.BASE_URL}assets/fx/super_flame_aura.png`}
            alt=""
            referrerPolicy="no-referrer"
            draggable={false}
            className="absolute inset-0 w-full h-full object-contain mix-blend-screen origin-bottom opacity-60 anim-ssj-blaze-alt"
          />
        </div>
      )}

      {/* 2. Luminous Translucent Rainbow Energy Wings (behind center back — works cleanly on every 3D hero) */}
      {hasWings && !avatarMode && (
        <svg
          viewBox="0 0 260 170"
          className={`absolute ${
            compact
              ? '-inset-x-[24%] top-[14%] w-[148%] h-[72%]'
              : '-inset-x-[32%] top-[12%] w-[164%] h-[76%]'
          } z-0 pointer-events-none drop-shadow-[0_0_16px_rgba(232,121,249,0.75)]`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fxRainbowWingL" x1="1" y1="0.8" x2="0" y2="0.1">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.92" />
              <stop offset="35%" stopColor="#6EE7B7" stopOpacity="0.86" />
              <stop offset="68%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E879F9" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="fxRainbowWingR" x1="0" y1="0.8" x2="1" y2="0.1">
              <stop offset="0%" stopColor="#FDE047" stopOpacity="0.92" />
              <stop offset="35%" stopColor="#6EE7B7" stopOpacity="0.86" />
              <stop offset="68%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#E879F9" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          {/* Left Luminous Feathered Wing */}
          <g>
            <path
              d="M108 108 C76 82 38 36 10 20 C12 46 28 66 50 80 C26 70 14 78 16 94 C28 96 42 98 58 102 C34 102 24 114 34 126 C52 128 76 122 108 118 Z"
              fill="url(#fxRainbowWingL)"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
              opacity="0.92"
            />
            <path
              d="M102 106 C74 84 48 56 26 38 M96 110 C68 96 46 86 28 84 M96 114 C72 112 52 114 40 118"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
          {/* Right Luminous Feathered Wing */}
          <g>
            <path
              d="M152 108 C184 82 222 36 250 20 C248 46 232 66 210 80 C234 70 246 78 244 94 C232 96 218 98 202 102 C226 102 236 114 226 126 C208 128 184 122 152 118 Z"
              fill="url(#fxRainbowWingR)"
              stroke="#FFFFFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
              opacity="0.92"
            />
            <path
              d="M158 106 C186 84 212 56 234 38 M164 110 C192 96 214 86 232 84 M164 114 C188 112 208 114 220 118"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
        </svg>
      )}

      {/* Base 3D Nintendo-Style Hero Artwork (bathed in warm golden rim-glow when blazing aura is active!) */}
      <HeroCharacterSvg
        id={id}
        flip={flip}
        avatarMode={avatarMode}
        className={`relative z-10 w-full h-full ${
          hasAura && !avatarMode
            ? 'drop-shadow-[0_0_16px_rgba(250,204,21,0.8)] brightness-105'
            : ''
        }`}
      />

      {/* Foreground Foot Shockwave Rim & Sparks (so hero truly stands INSIDE the Super Saiyan blaze!) */}
      {hasAura && !avatarMode && (
        <svg
          viewBox="0 0 220 70"
          className={`absolute pointer-events-none z-20 mix-blend-screen ${
            compact
              ? '-inset-x-[22%] -bottom-[10%] h-[32%]'
              : '-inset-x-[32%] -bottom-[14%] h-[36%]'
          }`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fxFrontRim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
              <stop offset="22%" stopColor="#FDE047" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FFFBEB" stopOpacity="1" />
              <stop offset="78%" stopColor="#FDE047" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M18 32 Q110 74 202 32"
            fill="none"
            stroke="url(#fxFrontRim)"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.92"
          />
          <g className="anim-ember-rise">
            <circle cx="44" cy="40" r="3" fill="#FEF08A" />
            <circle cx="176" cy="36" r="3.2" fill="#FEF08A" />
            <circle cx="78" cy="52" r="2.2" fill="#FFFBEB" />
            <circle cx="146" cy="50" r="2.4" fill="#FFFBEB" />
          </g>
        </svg>
      )}

      {/* 3. Floating Holographic Golden Crown (hovers neatly ABOVE head — zero collision with comb/ears!) */}
      {hasCrown && !avatarMode && (
        <div
          className={`absolute left-1/2 -translate-x-1/2 z-20 pointer-events-none ${
            compact ? '-top-[14%] w-[42%]' : '-top-[21%] w-[46%]'
          }`}
        >
          <svg
            viewBox="0 0 90 66"
            className="w-full h-auto anim-gear-float drop-shadow-[0_0_12px_rgba(250,204,21,0.95)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fxHoloCrown" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF9C3" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#FACC15" stopOpacity="0.72" />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.32" />
              </linearGradient>
            </defs>
            {/* Glowing holographic base halo ring */}
            <ellipse
              cx="45"
              cy="55"
              rx="26"
              ry="6"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="2.4"
              opacity="0.88"
            />
            <ellipse
              cx="45"
              cy="55"
              rx="22"
              ry="4.2"
              fill="#FACC15"
              opacity="0.28"
            />
            {/* Translucent luminous crown */}
            <path
              d="M21 48 L14 21 L32 33 L45 12 L58 33 L76 21 L69 48 Z"
              fill="url(#fxHoloCrown)"
              stroke="#FEF9C3"
              strokeWidth="2.6"
              strokeLinejoin="round"
            />
            {/* Glowing pearl tips */}
            <circle cx="14" cy="20" r="3.4" fill="#FFFBEB" />
            <circle cx="45" cy="11" r="4.2" fill="#FFFBEB" />
            <circle cx="76" cy="20" r="3.4" fill="#FFFBEB" />
            {/* Tiny center gem sparkle */}
            <path
              d="M45 31 L48 37 L45 43 L42 37 Z"
              fill="#FFFBEB"
              opacity="0.92"
            />
          </svg>
        </div>
      )}

      {/* 4. Orbiting Wisdom Star Spirit (floats beside upper-right shoulder — never covers hero's eyes!) */}
      {hasStarSpirit && !avatarMode && (
        <div
          className={`absolute z-20 pointer-events-none ${
            compact
              ? '-top-[4%] -right-[10%] w-[36%] h-[36%]'
              : '-top-[4%] -right-[18%] w-[38%] h-[38%]'
          }`}
        >
          <svg
            viewBox="0 0 84 84"
            className="w-full h-full anim-spirit-bob drop-shadow-[0_0_12px_rgba(56,189,248,0.9)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="fxStarSpiritBody" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#D1FAE5" />
                <stop offset="50%" stopColor="#6EE7B7" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
            {/* Glowing cyan orbit ring */}
            <ellipse
              cx="42"
              cy="44"
              rx="35"
              ry="14"
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3.2"
              transform="rotate(-22 42 44)"
              opacity="0.92"
            />
            <ellipse
              cx="42"
              cy="44"
              rx="35"
              ry="14"
              fill="none"
              stroke="#E0F2FE"
              strokeWidth="1.2"
              transform="rotate(-22 42 44)"
            />
            {/* Cute smiling star companion */}
            <path
              d="M42 18 L48.5 31.2 L63 33.3 L52.5 43.5 L55 58 L42 51.1 L29 58 L31.5 43.5 L21 33.3 L35.5 31.2 Z"
              fill="url(#fxStarSpiritBody)"
              stroke="#ECFEFF"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="37.2" cy="39.5" r="2.2" fill="#0F172A" />
            <circle cx="46.8" cy="39.5" r="2.2" fill="#0F172A" />
            <path d="M39.5 44 Q42 46.5 44.5 44" fill="none" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
            {/* Twinkling stardust */}
            <path d="M16 20 L18 24 L22 26 L18 28 L16 32 L14 28 L10 26 L14 24 Z" fill="#FEF08A" />
            <circle cx="68" cy="22" r="2.6" fill="#BAE6FD" />
            <circle cx="65" cy="58" r="2" fill="#A7F3D0" />
          </svg>
        </div>
      )}
    </div>
  );
};
