import React from 'react';
import { SceneId } from '../types';

interface SceneBackdropProps {
  scene: SceneId;
}

export const SceneBackdrop: React.FC<SceneBackdropProps> = ({ scene }) => {
  if (scene === 'forest') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="forestSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9CE6CA" />
              <stop offset="60%" stopColor="#E4FAEE" />
              <stop offset="100%" stopColor="#D1F5DF" />
            </linearGradient>
            <linearGradient id="forestHill1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8FD97A" />
              <stop offset="100%" stopColor="#58AE52" />
            </linearGradient>
            <linearGradient id="forestHill2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#A6E689" />
              <stop offset="100%" stopColor="#6BBE5B" />
            </linearGradient>
          </defs>
          <rect width="1440" height="860" fill="url(#forestSky)" />
          {/* Soft Rainbow */}
          <g opacity="0.45" fill="none" strokeWidth="26">
            <path d="M260 580 A460 440 0 0 1 1180 580" stroke="#FFB7C5" />
            <path d="M286 580 A434 414 0 0 1 1154 580" stroke="#FFE494" />
            <path d="M312 580 A408 388 0 0 1 1128 580" stroke="#A6E8B8" />
            <path d="M338 580 A382 362 0 0 1 1102 580" stroke="#A3DEFF" />
          </g>
          {/* Smiling clouds */}
          <g className="anim-cloud">
            <g transform="translate(170,115)">
              <path d="M20 50 C4 50 4 28 22 25 C28 6 58 2 70 18 C86 10 108 24 102 42 C114 48 106 60 92 60 L20 60 Z" fill="#FFFFFF" stroke="#85C7B2" strokeWidth="3" />
              <circle cx="48" cy="40" r="3" fill="#5A3418" />
              <circle cx="68" cy="40" r="3" fill="#5A3418" />
              <path d="M54 44 Q58 48 62 44" fill="none" stroke="#5A3418" strokeWidth="2.2" strokeLinecap="round" />
            </g>
            <g transform="translate(1130,130)">
              <path d="M20 50 C4 50 4 28 22 25 C28 6 58 2 70 18 C86 10 108 24 102 42 C114 48 106 60 92 60 L20 60 Z" fill="#FFFFFF" stroke="#85C7B2" strokeWidth="3" />
              <circle cx="48" cy="40" r="3" fill="#5A3418" />
              <circle cx="68" cy="40" r="3" fill="#5A3418" />
              <path d="M54 44 Q58 48 62 44" fill="none" stroke="#5A3418" strokeWidth="2.2" strokeLinecap="round" />
            </g>
          </g>
          {/* Distant hills & pines */}
          <path d="M-40 530 Q320 400 720 520 T1480 510 L1480 860 L-40 860 Z" fill="url(#forestHill1)" stroke="#44893F" strokeWidth="3" />
          {/* Cute Pine Trees */}
          {[95, 220, 1210, 1345].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${idx % 2 === 0 ? 375 : 395})`}>
              <rect x="26" y="88" width="14" height="32" rx="4" fill="#9C6639" stroke="#5A3418" strokeWidth="2.5" />
              <polygon points="33,10 66,58 0,58" fill="#4BA85C" stroke="#2F6E3B" strokeWidth="2.5" />
              <polygon points="33,38 72,92 -6,92" fill="#3C944E" stroke="#2F6E3B" strokeWidth="2.5" />
            </g>
          ))}
          {/* Foreground rolling meadow */}
          <path d="M-40 595 Q720 495 1480 595 L1480 860 L-40 860 Z" fill="url(#forestHill2)" stroke="#4B9642" strokeWidth="3" />
          {/* Cute Mushrooms */}
          <g transform="translate(135,620)">
            <rect x="14" y="22" width="14" height="20" rx="5" fill="#FFF4DE" stroke="#5A3418" strokeWidth="2.4" />
            <path d="M4 25 C4 6 38 6 38 25 Z" fill="#F26B6B" stroke="#5A3418" strokeWidth="2.4" />
            <circle cx="15" cy="15" r="3" fill="#FFFDF5" />
            <circle cx="27" cy="17" r="2.5" fill="#FFFDF5" />
          </g>
          <g transform="translate(1260,640)">
            <rect x="14" y="22" width="14" height="20" rx="5" fill="#FFF4DE" stroke="#5A3418" strokeWidth="2.4" />
            <path d="M4 25 C4 6 38 6 38 25 Z" fill="#FFAE42" stroke="#5A3418" strokeWidth="2.4" />
            <circle cx="16" cy="16" r="3" fill="#FFFDF5" />
            <circle cx="26" cy="16" r="2.5" fill="#FFFDF5" />
          </g>
        </svg>
      </div>
    );
  }

  if (scene === 'ocean') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="oceanSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6FD4FF" />
              <stop offset="55%" stopColor="#CCF3FF" />
              <stop offset="100%" stopColor="#E6FAFF" />
            </linearGradient>
            <linearGradient id="oceanWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3BB9EE" />
              <stop offset="100%" stopColor="#2A9AD4" />
            </linearGradient>
            <linearGradient id="oceanSand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFE9A3" />
              <stop offset="100%" stopColor="#F5CF74" />
            </linearGradient>
          </defs>
          <rect width="1440" height="860" fill="url(#oceanSky)" />
          {/* Warm Sun */}
          <circle cx="1270" cy="135" r="56" fill="#FFE26A" stroke="#F0A52B" strokeWidth="4" />
          {/* Smiling clouds */}
          <g className="anim-cloud" transform="translate(210,115)">
            <path d="M20 50 C4 50 4 28 22 25 C28 6 58 2 70 18 C86 10 108 24 102 42 C114 48 106 60 92 60 L20 60 Z" fill="#FFFFFF" stroke="#85C7E8" strokeWidth="3" />
            <circle cx="48" cy="40" r="3" fill="#5A3418" />
            <circle cx="68" cy="40" r="3" fill="#5A3418" />
            <path d="M54 44 Q58 48 62 44" fill="none" stroke="#5A3418" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          {/* Ocean Waves */}
          <path d="M0 470 Q180 445 360 470 T720 470 T1080 470 T1440 470 L1440 620 L0 620 Z" fill="url(#oceanWater)" />
          <path d="M0 535 Q180 515 360 535 T720 535 T1080 535 T1440 535" fill="none" stroke="#9BE7FF" strokeWidth="6" strokeLinecap="round" opacity="0.65" />
          {/* Golden Beach */}
          <path d="M-40 570 Q720 505 1480 570 L1480 860 L-40 860 Z" fill="url(#oceanSand)" stroke="#D49D42" strokeWidth="3" />
          {/* Starfish */}
          <path d="M160 660 L168 676 L186 678 L173 690 L176 708 L160 699 L144 708 L147 690 L134 678 L152 676 Z" fill="#FF8678" stroke="#A6463B" strokeWidth="2.5" />
          <path d="M1275 680 L1281 692 L1295 694 L1285 703 L1287 716 L1275 710 L1263 716 L1265 703 L1255 694 L1269 692 Z" fill="#FFAF52" stroke="#9E5E16" strokeWidth="2.5" />
        </svg>
      </div>
    );
  }

  if (scene === 'space') {
    return (
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
          <defs>
            <linearGradient id="spaceSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#262052" />
              <stop offset="60%" stopColor="#463C85" />
              <stop offset="100%" stopColor="#6556A8" />
            </linearGradient>
            <linearGradient id="moonHill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#9484D6" />
              <stop offset="100%" stopColor="#6C5BB2" />
            </linearGradient>
          </defs>
          <rect width="1440" height="860" fill="url(#spaceSky)" />
          {/* Twinkling Stars */}
          {[
            [140, 120, 4], [280, 210, 3], [430, 90, 5], [640, 150, 3], [900, 110, 4],
            [1090, 180, 5], [1290, 100, 4], [1340, 260, 3], [190, 310, 3], [1180, 320, 4],
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF7BA" opacity={0.85} />
          ))}
          {/* Ringed Pastel Planet */}
          <g transform="translate(1160,160)">
            <ellipse cx="0" cy="4" rx="76" ry="20" fill="none" stroke="#FFE184" strokeWidth="9" transform="rotate(-15)" />
            <circle cx="0" cy="0" r="44" fill="#FFA4C4" stroke="#6B3D70" strokeWidth="3" />
            <path d="M-72 22 A76 20 -15 0 0 72 -14" fill="none" stroke="#FFE184" strokeWidth="9" />
          </g>
          {/* Pastel Rainbow Nebula */}
          <g opacity="0.28" fill="none" strokeWidth="24">
            <path d="M240 580 A480 440 0 0 1 1200 580" stroke="#FF99C8" />
            <path d="M268 580 A452 412 0 0 1 1172 580" stroke="#9BF6FF" />
            <path d="M296 580 A424 384 0 0 1 1144 580" stroke="#BDB2FF" />
          </g>
          {/* Moon Surface Hills */}
          <path d="M-40 565 Q720 490 1480 565 L1480 860 L-40 860 Z" fill="url(#moonHill)" stroke="#4C3E8C" strokeWidth="3.5" />
          <ellipse cx="220" cy="670" rx="55" ry="18" fill="#7D6BC2" opacity="0.65" />
          <ellipse cx="1180" cy="690" rx="68" ry="22" fill="#7D6BC2" opacity="0.65" />
        </svg>
      </div>
    );
  }

  // Default: Candy Meadow (faithfully mirrors Image 1 & Image 2!)
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
        <defs>
          <linearGradient id="candySky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9CE2FF" />
            <stop offset="48%" stopColor="#D7F4FF" />
            <stop offset="100%" stopColor="#EFFBFF" />
          </linearGradient>
          <linearGradient id="backHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#BCEF87" />
            <stop offset="100%" stopColor="#8FD468" />
          </linearGradient>
          <linearGradient id="frontHill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A6E677" />
            <stop offset="55%" stopColor="#82D05B" />
            <stop offset="100%" stopColor="#69BA48" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="1440" height="860" fill="url(#candySky)" />

        {/* Soft white horizon clouds */}
        <path
          d="M-30 430 Q60 350 180 410 Q320 355 460 420 Q600 390 740 430 Q900 375 1040 420 Q1200 355 1350 385 Q1430 370 1470 420 L1470 560 L-30 560 Z"
          fill="#FFFFFF"
          opacity="0.72"
        />

        {/* Giant Pastel Rainbow Arc */}
        <g opacity="0.62" fill="none" strokeWidth="28" strokeLinecap="round">
          <path d="M270 580 A450 420 0 0 1 1170 580" stroke="#FFB6C8" />
          <path d="M298 580 A422 392 0 0 1 1142 580" stroke="#FFD6A0" />
          <path d="M326 580 A394 364 0 0 1 1114 580" stroke="#FFF1A8" />
          <path d="M354 580 A366 336 0 0 1 1086 580" stroke="#B7F0B1" />
          <path d="M382 580 A338 308 0 0 1 1058 580" stroke="#A6E1FF" />
          <path d="M410 580 A310 280 0 0 1 1030 580" stroke="#D1C2FF" />
        </g>

        {/* Cute Smiling Fluffy Clouds */}
        <g className="anim-cloud">
          <g transform="translate(180,115)">
            <path d="M22 52 C4 52 4 30 22 27 C27 6 58 2 70 19 C88 11 110 24 104 43 C116 48 110 62 94 62 L22 62 Z" fill="#FFFFFF" stroke="#8AC5DF" strokeWidth="3" />
            <circle cx="50" cy="41" r="3" fill="#5A3418" />
            <circle cx="70" cy="41" r="3" fill="#5A3418" />
            <ellipse cx="42" cy="45" rx="4.2" ry="2.5" fill="#FFB2C6" />
            <ellipse cx="78" cy="45" rx="4.2" ry="2.5" fill="#FFB2C6" />
            <path d="M56 44 Q60 49 64 44" fill="none" stroke="#5A3418" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <g transform="translate(1110,125)">
            <path d="M22 52 C4 52 4 30 22 27 C27 6 58 2 70 19 C88 11 110 24 104 43 C116 48 110 62 94 62 L22 62 Z" fill="#FFFFFF" stroke="#8AC5DF" strokeWidth="3" />
            <circle cx="50" cy="41" r="3" fill="#5A3418" />
            <circle cx="70" cy="41" r="3" fill="#5A3418" />
            <ellipse cx="42" cy="45" rx="4.2" ry="2.5" fill="#FFB2C6" />
            <ellipse cx="78" cy="45" rx="4.2" ry="2.5" fill="#FFB2C6" />
            <path d="M56 44 Q60 49 64 44" fill="none" stroke="#5A3418" strokeWidth="2.2" strokeLinecap="round" />
          </g>
        </g>

        {/* Left & Right Candy Land Hills */}
        <path
          d="M-30 510 Q180 410 420 515 Q560 540 720 525 Q900 545 1060 495 Q1280 420 1470 505 L1470 860 L-30 860 Z"
          fill="url(#backHill)"
          stroke="#5A8F44"
          strokeWidth="3"
        />

        {/* Swirly Lollipops Left */}
        <g transform="translate(75,355)">
          <rect x="26" y="45" width="7" height="75" rx="3" fill="#FFF8EC" stroke="#7A5A42" strokeWidth="2.4" />
          <circle cx="30" cy="30" r="28" fill="#A9E5C9" stroke="#6E5442" strokeWidth="3" />
          <path d="M30 30 m-18 0 a18 18 0 1 1 36 0 a11 11 0 1 1 -22 0 a5 5 0 1 1 10 0" fill="none" stroke="#FFFDF8" strokeWidth="4.5" strokeLinecap="round" />
        </g>
        <g transform="translate(155,335)">
          <rect x="28" y="50" width="7" height="90" rx="3" fill="#FFF8EC" stroke="#7A5A42" strokeWidth="2.4" />
          <circle cx="32" cy="34" r="32" fill="#FFB7C7" stroke="#6E5442" strokeWidth="3" />
          <path d="M32 34 m-20 0 a20 20 0 1 1 40 0 a12 12 0 1 1 -24 0 a5 5 0 1 1 10 0" fill="none" stroke="#FFFDF8" strokeWidth="4.8" strokeLinecap="round" />
        </g>

        {/* Cute Candy Cottage on Right Hill */}
        <g transform="translate(1155,365)">
          <rect x="22" y="46" width="76" height="58" rx="8" fill="#FFF5DF" stroke="#6E4A30" strokeWidth="3" />
          <path d="M10 52 L60 12 L110 52 Z" fill="#FFA4B4" stroke="#6E4A30" strokeWidth="3.2" strokeLinejoin="round" />
          {/* Frosting scallop */}
          <path d="M16 51 Q27 60 38 51 Q49 60 60 51 Q71 60 82 51 Q93 60 104 51" fill="none" stroke="#FFFDF8" strokeWidth="6" strokeLinecap="round" />
          <rect x="49" y="70" width="22" height="34" rx="11" fill="#C48652" stroke="#6E4A30" strokeWidth="2.6" />
          <circle cx="35" cy="70" r="7" fill="#A6E4FF" stroke="#6E4A30" strokeWidth="2.4" />
          <circle cx="85" cy="70" r="7" fill="#A6E4FF" stroke="#6E4A30" strokeWidth="2.4" />
        </g>

        {/* Swirly Lollipop & Candy Cane Right */}
        <g transform="translate(1295,355)">
          <rect x="28" y="48" width="7" height="82" rx="3" fill="#FFF8EC" stroke="#7A5A42" strokeWidth="2.4" />
          <circle cx="32" cy="32" r="30" fill="#FFC0D3" stroke="#6E5442" strokeWidth="3" />
          <path d="M32 32 m-18 0 a18 18 0 1 1 36 0 a10 10 0 1 1 -20 0" fill="none" stroke="#FFFDF8" strokeWidth="4.5" strokeLinecap="round" />
        </g>
        <g transform="translate(1355,440)">
          <path d="M12 75 L12 24 C12 8 34 8 34 24" fill="none" stroke="#FFFDF8" strokeWidth="12" strokeLinecap="round" />
          <path d="M12 75 L12 24 C12 8 34 8 34 24" fill="none" stroke="#FF8FA3" strokeWidth="12" strokeDasharray="10 12" strokeLinecap="round" />
          <path d="M12 75 L12 24 C12 8 34 8 34 24" fill="none" stroke="#6E4A30" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Foreground Rolling Meadow */}
        <path
          d="M-30 580 Q720 495 1470 580 L1470 860 L-30 860 Z"
          fill="url(#frontHill)"
          stroke="#4E8E39"
          strokeWidth="3"
        />

        {/* Little White & Pink Daisies */}
        {[
          [110, 680, '#FFFDF5'],
          [220, 740, '#FFD4E3'],
          [340, 660, '#FFFDF5'],
          [1120, 665, '#FFFDF5'],
          [1250, 745, '#FFFDF5'],
          [1340, 685, '#FFD4E3'],
        ].map(([x, y, petal], i) => (
          <g key={i} transform={`translate(${x},${y})`}>
            <circle cx="0" cy="-7" r="5" fill={petal as string} />
            <circle cx="7" cy="0" r="5" fill={petal as string} />
            <circle cx="0" cy="7" r="5" fill={petal as string} />
            <circle cx="-7" cy="0" r="5" fill={petal as string} />
            <circle cx="0" cy="0" r="4.5" fill="#FFD147" />
          </g>
        ))}
      </svg>
    </div>
  );
};
