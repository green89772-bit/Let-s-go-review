import React from 'react';

export const ChooseHeroBanner: React.FC = () => (
  <div className="relative flex flex-col items-center select-none mx-auto max-w-[600px] w-full pt-7 pb-3">
    {/* Little Crown + Stars on top */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex items-end gap-1.5">
      <svg viewBox="0 0 24 24" className="w-5 h-5 -mb-0.5">
        <path
          d="M12 2 L14.5 8.5 L21 9.5 L16 14 L17.5 20.5 L12 17 L6.5 20.5 L8 14 L3 9.5 L9.5 8.5 Z"
          fill="#FF8BA7"
          stroke="#5A3418"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <svg viewBox="0 0 64 42" className="w-12 h-8 drop-shadow-sm">
        <path
          d="M8 34 L4 12 L20 22 L32 6 L44 22 L60 12 L56 34 Z"
          fill="#FFD84D"
          stroke="#5A3418"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="11" r="3.5" fill="#FFE680" stroke="#5A3418" strokeWidth="2.2" />
        <circle cx="32" cy="6" r="4" fill="#FFE680" stroke="#5A3418" strokeWidth="2.2" />
        <circle cx="60" cy="11" r="3.5" fill="#FFE680" stroke="#5A3418" strokeWidth="2.2" />
        <path
          d="M32 30 C32 30 25.5 25.5 25.5 21.5 C25.5 19.5 27 18 29 18 C30.4 18 31.4 18.8 32 19.8 C32.6 18.8 33.6 18 35 18 C37 18 38.5 19.5 38.5 21.5 C38.5 25.5 32 30 32 30 Z"
          fill="#FF6B8B"
          stroke="#5A3418"
          strokeWidth="1.6"
        />
      </svg>
      <svg viewBox="0 0 24 24" className="w-5 h-5 -mb-0.5">
        <path
          d="M12 2 L14.5 8.5 L21 9.5 L16 14 L17.5 20.5 L12 17 L6.5 20.5 L8 14 L3 9.5 L9.5 8.5 Z"
          fill="#7AD8F5"
          stroke="#5A3418"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>

    {/* Decorative Green Leaves Left & Right behind plank */}
    <svg
      viewBox="0 0 70 80"
      className="w-12 h-14 sm:w-14 sm:h-16 absolute left-0 sm:left-3 top-5 z-0 pointer-events-none"
      aria-hidden="true"
    >
      <path d="M58 40 C30 14 8 10 8 24 C8 38 30 48 58 46 Z" fill="#6FD15B" stroke="#3E6E2E" strokeWidth="3" />
      <path d="M56 46 C26 42 6 52 12 64 C18 76 42 66 60 52 Z" fill="#52B848" stroke="#3E6E2E" strokeWidth="3" />
      <path d="M54 32 C38 8 28 2 24 12 C20 22 36 34 54 38 Z" fill="#8BE06C" stroke="#3E6E2E" strokeWidth="2.8" />
    </svg>
    <svg
      viewBox="0 0 70 80"
      className="w-12 h-14 sm:w-14 sm:h-16 absolute right-0 sm:right-3 top-5 z-0 pointer-events-none -scale-x-100"
      aria-hidden="true"
    >
      <path d="M58 40 C30 14 8 10 8 24 C8 38 30 48 58 46 Z" fill="#6FD15B" stroke="#3E6E2E" strokeWidth="3" />
      <path d="M56 46 C26 42 6 52 12 64 C18 76 42 66 60 52 Z" fill="#52B848" stroke="#3E6E2E" strokeWidth="3" />
      <path d="M54 32 C38 8 28 2 24 12 C20 22 36 34 54 38 Z" fill="#8BE06C" stroke="#3E6E2E" strokeWidth="2.8" />
    </svg>

    {/* Wooden Plank Board */}
    <div
      className="relative z-10 w-[90%] sm:w-[86%] rounded-2xl border-[4px] border-[#5A3418] px-5 py-2.5 sm:py-3 text-center"
      style={{
        background: 'linear-gradient(180deg, #D99552 0%, #C27B3B 55%, #A9642A 100%)',
        boxShadow: '0 6px 0 #5A3418, inset 0 3px 0 rgba(255, 232, 184, 0.45)',
      }}
    >
      {/* Subtle wood grain lines & corner bolts */}
      <div className="pointer-events-none absolute inset-x-4 top-2.5 h-[2px] rounded-full bg-[#8D4F1E]/30" />
      <div className="pointer-events-none absolute inset-x-8 bottom-2.5 h-[2px] rounded-full bg-[#8D4F1E]/25" />
      <span className="absolute left-3 top-2.5 w-2.5 h-2.5 rounded-full bg-[#F3C57E] border-2 border-[#5A3418]" />
      <span className="absolute right-3 top-2.5 w-2.5 h-2.5 rounded-full bg-[#F3C57E] border-2 border-[#5A3418]" />
      <span className="absolute left-3 bottom-2.5 w-2.5 h-2.5 rounded-full bg-[#F3C57E] border-2 border-[#5A3418]" />
      <span className="absolute right-3 bottom-2.5 w-2.5 h-2.5 rounded-full bg-[#F3C57E] border-2 border-[#5A3418]" />

      <h1 className="m-0 text-2xl sm:text-4xl font-extrabold tracking-wide text-[#FFF7CC] text-stroke-brown-lg leading-none">
        CHOOSE YOUR HERO!
      </h1>
      <div className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FFF7D6] border-2 border-[#5A3418] text-[11px] sm:text-xs font-black text-[#5A3418] shadow-xs">
        <span>📝</span>
        <span>115-1 IE2 Week 16 Quiz 全卷大作戰</span>
      </div>
    </div>

    {/* Colorful Bunting Flags under Wooden Plank */}
    <div className="relative z-0 flex justify-between w-[76%] -mt-1 px-2 pointer-events-none">
      <div className="flex gap-1">
        <svg viewBox="0 0 90 32" className="w-20 h-7">
          <polygon points="4,0 32,0 18,28" fill="#FF92AE" stroke="#5A3418" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="32,0 60,0 46,28" fill="#FFE066" stroke="#5A3418" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="60,0 86,0 73,26" fill="#7AD4FA" stroke="#5A3418" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="flex gap-1">
        <svg viewBox="0 0 90 32" className="w-20 h-7">
          <polygon points="4,0 30,0 17,26" fill="#7AD4FA" stroke="#5A3418" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="30,0 58,0 44,28" fill="#FFE066" stroke="#5A3418" strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="58,0 86,0 72,28" fill="#FF92AE" stroke="#5A3418" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  </div>
);

export const WoodenTimerPlaque: React.FC<{
  round: number;
  timeLeft: number;
  label?: string;
  bossMode?: boolean;
  practiceMode?: boolean;
}> = ({ round, timeLeft, label, bossMode = false, practiceMode = false }) => {
  const isUrgent = !practiceMode && timeLeft <= 10;
  return (
    <div className="relative flex flex-col items-center select-none shrink-0">
      <div
        className={`text-sm sm:text-base font-extrabold tracking-wider text-stroke-brown-sm leading-none mb-1 whitespace-nowrap ${
          bossMode ? 'text-[#FFD84D]' : 'text-[#FFF7CE]'
        }`}
      >
        {label || `ROUND ${round}`}
      </div>
      <div className="relative flex items-center justify-center">
        {/* Leaves poking left & right */}
        <svg viewBox="0 0 36 44" className="w-6 h-8 -mr-2.5 z-0" aria-hidden="true">
          <path d="M32 22 C16 6 2 8 6 20 C10 30 22 28 32 24 Z" fill="#72CF5B" stroke="#3F6E2E" strokeWidth="2.5" />
          <path d="M32 26 C14 26 2 34 10 40 C18 44 26 36 32 28 Z" fill="#52B548" stroke="#3F6E2E" strokeWidth="2.5" />
        </svg>
        {/* Lashed wooden barrel sign */}
        <div
          className="relative z-10 min-w-[92px] sm:min-w-[110px] px-4 py-1.5 rounded-2xl border-[3.5px] border-[#5A3418] text-center"
          style={{
            background: 'linear-gradient(180deg, #CF8B4A 0%, #B36D31 55%, #9B5822 100%)',
            boxShadow: '0 5px 0 #5A3418, inset 0 2px 0 rgba(255,232,184,0.4)',
          }}
        >
          {/* Vertical rope lashes */}
          <div className="pointer-events-none absolute left-2 top-0 bottom-0 w-2 bg-[#D9B07C] border-x border-[#5A3418]/70 opacity-85" />
          <div className="pointer-events-none absolute right-2 top-0 bottom-0 w-2 bg-[#D9B07C] border-x border-[#5A3418]/70 opacity-85" />
          <div
            className={`font-extrabold text-3xl sm:text-4xl leading-none tabular-nums text-stroke-brown ${
              practiceMode
                ? 'text-[#A6F78D]'
                : isUrgent
                ? 'text-[#FF8A75] animate-pulse'
                : 'text-[#FFE257]'
            }`}
          >
            {practiceMode ? '🌿' : timeLeft}
          </div>
        </div>
        <svg viewBox="0 0 36 44" className="w-6 h-8 -ml-2.5 z-0 -scale-x-100" aria-hidden="true">
          <path d="M32 22 C16 6 2 8 6 20 C10 30 22 28 32 24 Z" fill="#72CF5B" stroke="#3F6E2E" strokeWidth="2.5" />
          <path d="M32 26 C14 26 2 34 10 40 C18 44 26 36 32 28 Z" fill="#52B548" stroke="#3F6E2E" strokeWidth="2.5" />
        </svg>
      </div>
    </div>
  );
};

export const VineSpellBoard: React.FC<{
  title: string;
  progressText?: string;
  children: React.ReactNode;
  shake?: boolean;
}> = ({ title, progressText, children, shake = false }) => (
  <div className={`relative mx-auto w-full max-w-[960px] pt-5 ${shake ? 'anim-shake' : ''}`}>
    {/* Protruding Top Title Plaque */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
      <div
        className="px-5 sm:px-6 py-1.5 rounded-full border-[3.5px] border-[#7B4B24] whitespace-nowrap font-extrabold text-sm sm:text-base tracking-wide text-[#5A3418] flex items-center gap-2"
        style={{
          background: 'linear-gradient(180deg, #FFFDF7 0%, #FFEBC4 100%)',
          boxShadow: '0 4px 0 #7B4B24',
        }}
      >
        <span className="text-[#F5B027]">✦</span>
        <span>{title}</span>
        {progressText && (
          <span className="px-2.5 py-0.5 rounded-full bg-[#FFE082] border-2 border-[#8A5416] text-xs sm:text-sm font-black text-[#5A3418] tabular-nums leading-none">
            {progressText}
          </span>
        )}
        <span className="text-[#F5B027]">✦</span>
      </div>
    </div>

    {/* Outer Wooden Frame */}
    <div
      className="relative rounded-[26px] border-[4px] border-[#5A3418] p-2 sm:p-2.5"
      style={{
        background: 'linear-gradient(180deg, #D5985B 0%, #B8763C 100%)',
        boxShadow: '0 8px 0 #5A3418, 0 14px 26px rgba(60, 35, 15, 0.22)',
      }}
    >
      {/* Vine & Leaf Corners (Top-Left, Top-Right, Bottom-Left, Bottom-Right) */}
      <svg viewBox="0 0 80 80" className="w-12 h-12 sm:w-14 sm:h-14 absolute -top-3 -left-3 z-20 pointer-events-none" aria-hidden="true">
        <path d="M12 68 Q10 24 58 14" fill="none" stroke="#4D8C3A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="22" cy="30" rx="10" ry="6" transform="rotate(-35 22 30)" fill="#7AD45E" stroke="#3B6E2A" strokeWidth="2.2" />
        <ellipse cx="42" cy="18" rx="9" ry="5.5" transform="rotate(15 42 18)" fill="#63C24B" stroke="#3B6E2A" strokeWidth="2.2" />
        <ellipse cx="14" cy="52" rx="8" ry="5" transform="rotate(-70 14 52)" fill="#88DE6A" stroke="#3B6E2A" strokeWidth="2.2" />
      </svg>
      <svg viewBox="0 0 80 80" className="w-12 h-12 sm:w-14 sm:h-14 absolute -top-3 -right-3 z-20 pointer-events-none -scale-x-100" aria-hidden="true">
        <path d="M12 68 Q10 24 58 14" fill="none" stroke="#4D8C3A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="22" cy="30" rx="10" ry="6" transform="rotate(-35 22 30)" fill="#7AD45E" stroke="#3B6E2A" strokeWidth="2.2" />
        <ellipse cx="42" cy="18" rx="9" ry="5.5" transform="rotate(15 42 18)" fill="#63C24B" stroke="#3B6E2A" strokeWidth="2.2" />
        <ellipse cx="14" cy="52" rx="8" ry="5" transform="rotate(-70 14 52)" fill="#88DE6A" stroke="#3B6E2A" strokeWidth="2.2" />
      </svg>
      <svg viewBox="0 0 80 80" className="w-12 h-12 sm:w-14 sm:h-14 absolute -bottom-3 -left-3 z-20 pointer-events-none -scale-y-100" aria-hidden="true">
        <path d="M12 68 Q10 24 58 14" fill="none" stroke="#4D8C3A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="22" cy="30" rx="10" ry="6" transform="rotate(-35 22 30)" fill="#7AD45E" stroke="#3B6E2A" strokeWidth="2.2" />
        <ellipse cx="42" cy="18" rx="9" ry="5.5" transform="rotate(15 42 18)" fill="#63C24B" stroke="#3B6E2A" strokeWidth="2.2" />
      </svg>
      <svg viewBox="0 0 80 80" className="w-12 h-12 sm:w-14 sm:h-14 absolute -bottom-3 -right-3 z-20 pointer-events-none -scale-x-100 -scale-y-100" aria-hidden="true">
        <path d="M12 68 Q10 24 58 14" fill="none" stroke="#4D8C3A" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="22" cy="30" rx="10" ry="6" transform="rotate(-35 22 30)" fill="#7AD45E" stroke="#3B6E2A" strokeWidth="2.2" />
        <ellipse cx="42" cy="18" rx="9" ry="5.5" transform="rotate(15 42 18)" fill="#63C24B" stroke="#3B6E2A" strokeWidth="2.2" />
      </svg>

      {/* Inner Cream Parchment Surface */}
      <div
        className="relative z-10 rounded-[18px] border-[3px] border-[#8A572A] px-4 sm:px-6 pt-6 pb-5"
        style={{
          background: 'linear-gradient(180deg, #FFFDF7 0%, #FFF4DB 100%)',
          boxShadow: 'inset 0 3px 8px rgba(138, 87, 42, 0.12)',
        }}
      >
        {children}
      </div>
    </div>
  </div>
);
