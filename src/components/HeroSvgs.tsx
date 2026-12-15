import React from 'react';
import { GearId, HeroId } from '../types';

interface HeroSvgProps {
  id: HeroId;
  className?: string;
  flip?: boolean;
  avatarMode?: boolean;
}

export const HeroCharacterSvg: React.FC<HeroSvgProps> = ({
  id,
  className = 'w-28 h-28',
  flip = false,
  avatarMode = false,
}) => {
  const transformStyle = flip ? { transform: 'scaleX(-1)' } : undefined;
  const viewBox = avatarMode ? '12 12 116 112' : '0 0 140 140';

  if (id === 'chicky') {
    return (
      <svg viewBox={viewBox} className={className} style={transformStyle} aria-label="Chicky">
        {/* Sparkles */}
        {!avatarMode && (
          <g fill="#FFFDF0" opacity="0.95">
            <path d="M22 30 L24 24 L26 30 L32 32 L26 34 L24 40 L22 34 L16 32 Z" />
            <path d="M116 44 L118 39 L120 44 L125 46 L120 48 L118 53 L116 48 L111 46 Z" />
          </g>
        )}
        {/* Feet */}
        {!avatarMode && (
          <g stroke="#5A3418" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="#F69322">
            <path d="M56 116 L54 128 M54 128 L45 130 M54 128 L55 133 M54 128 L63 130" />
            <path d="M84 116 L86 128 M86 128 L77 130 M86 128 L87 133 M86 128 L95 130" />
          </g>
        )}
        {/* Headband tails */}
        <path
          d="M36 52 L16 46 L23 58 L14 64 L35 61 Z"
          fill="#FFFDF8"
          stroke="#5A3418"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Plump Chick Body */}
        <path
          d="M70 22 C74 14 82 18 79 26 C84 22 88 27 83 32 C102 36 111 54 110 74 C109 102 93 120 70 120 C46 120 31 103 31 74 C31 53 41 35 61 31 C60 24 66 17 70 22 Z"
          fill="#FFE252"
          stroke="#5A3418"
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {/* Belly highlight */}
        <ellipse cx="68" cy="88" rx="25" ry="20" fill="#FFF39E" opacity="0.6" />
        {/* Headband */}
        <path
          d="M34 56 Q70 43 106 54 L107 64 Q70 53 33 65 Z"
          fill="#FFFDF8"
          stroke="#5A3418"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Headband knot */}
        <circle cx="34" cy="59" r="5" fill="#FFFDF8" stroke="#5A3418" strokeWidth="2.8" />
        {/* Rosy cheeks */}
        <ellipse cx="48" cy="79" rx="6.5" ry="4" fill="#FFA4A4" opacity="0.7" />
        <ellipse cx="95" cy="79" rx="6.5" ry="4" fill="#FFA4A4" opacity="0.7" />
        {/* Fierce cute eyes */}
        <circle cx="57" cy="72" r="5.2" fill="#3B2314" />
        <circle cx="58.8" cy="70.2" r="1.8" fill="#FFFFFF" />
        <circle cx="85" cy="72" r="5.2" fill="#3B2314" />
        <circle cx="86.8" cy="70.2" r="1.8" fill="#FFFFFF" />
        {/* Determined brows */}
        <path d="M51 64 L64 68" stroke="#5A3418" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M91 64 L78 68" stroke="#5A3418" strokeWidth="3.2" strokeLinecap="round" />
        {/* Beak */}
        <path
          d="M64 76 Q71 70 78 76 Q71 84 64 76 Z"
          fill="#FF9829"
          stroke="#5A3418"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Left Red Boxing Glove */}
        <g>
          <path
            d="M46 90 C38 88 37 104 49 107 C60 110 69 103 68 95 C67 87 57 86 52 90 Z"
            fill="#E84B42"
            stroke="#5A3418"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="52" cy="94" rx="5" ry="3" fill="#FF8C85" opacity="0.65" />
          <rect x="38" y="92" width="8" height="14" rx="3" fill="#C9332B" stroke="#5A3418" strokeWidth="2.6" />
        </g>
        {/* Right Red Boxing Glove (punching out) */}
        <g>
          <path
            d="M104 82 C116 78 127 86 125 97 C123 107 111 108 102 103 C97 100 98 86 104 82 Z"
            fill="#E84B42"
            stroke="#5A3418"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="115" cy="88" rx="5.5" ry="3" fill="#FF8C85" opacity="0.65" />
          <rect x="97" y="88" width="8" height="14" rx="3" fill="#C9332B" stroke="#5A3418" strokeWidth="2.6" />
        </g>
      </svg>
    );
  }

  if (id === 'bunny') {
    return (
      <svg viewBox={viewBox} className={className} style={transformStyle} aria-label="Bunny">
        {/* Fluffy tail */}
        {!avatarMode && (
          <circle cx="104" cy="108" r="11" fill="#FFF8FB" stroke="#5A3418" strokeWidth="3.2" />
        )}
        {/* Feet */}
        {!avatarMode && (
          <g fill="#FFD4E3" stroke="#5A3418" strokeWidth="3.2">
            <ellipse cx="55" cy="123" rx="13" ry="7" />
            <ellipse cx="86" cy="123" rx="13" ry="7" />
          </g>
        )}
        {/* Long Bunny Ears */}
        <path
          d="M57 52 C42 26 42 10 54 13 C65 15 69 34 67 51 Z"
          fill="#FFD9E6"
          stroke="#5A3418"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path d="M56 46 C49 30 49 20 55 21 C61 23 63 35 61 46 Z" fill="#FFA9C6" />
        <path
          d="M80 51 C85 25 98 11 107 18 C115 24 103 45 91 56 Z"
          fill="#FFD9E6"
          stroke="#5A3418"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <path d="M84 48 C89 31 97 22 101 25 C105 28 97 42 89 50 Z" fill="#FFA9C6" />
        {/* Body */}
        <path
          d="M44 82 C38 106 46 122 71 122 C96 122 103 106 97 82 Z"
          fill="#FFD9E6"
          stroke="#5A3418"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <ellipse cx="71" cy="103" rx="17" ry="15" fill="#FFF4F8" />
        {/* Round Head */}
        <ellipse cx="70" cy="68" rx="31" ry="27" fill="#FFD9E6" stroke="#5A3418" strokeWidth="3.4" />
        {/* Cheeks */}
        <ellipse cx="49" cy="74" rx="6" ry="3.8" fill="#FF92B7" opacity="0.65" />
        <ellipse cx="91" cy="74" rx="6" ry="3.8" fill="#FF92B7" opacity="0.65" />
        {/* Eyes */}
        <circle cx="57" cy="66" r="5" fill="#3B2314" />
        <circle cx="58.6" cy="64.3" r="1.8" fill="#FFFFFF" />
        <circle cx="83" cy="66" r="5" fill="#3B2314" />
        <circle cx="84.6" cy="64.3" r="1.8" fill="#FFFFFF" />
        {/* Nose & Happy Mouth */}
        <ellipse cx="70" cy="72" rx="3.2" ry="2.2" fill="#E36E95" />
        <path
          d="M65 76 Q70 81 75 76"
          fill="none"
          stroke="#5A3418"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M67 78 Q70 84 73 78 Z" fill="#FF8AA8" stroke="#5A3418" strokeWidth="2" />
        {/* Giant Cute Carrot */}
        <g transform="rotate(-26 58 98)">
          {/* Carrot leaves */}
          <path d="M40 82 C32 72 36 65 44 75 C44 65 53 67 48 79 C55 72 58 80 46 84 Z" fill="#59C95B" stroke="#387B39" strokeWidth="2.4" strokeLinejoin="round" />
          {/* Carrot body */}
          <path
            d="M42 82 C54 78 79 90 83 102 C85 107 79 111 73 109 C56 105 38 94 42 82 Z"
            fill="#FF8C2F"
            stroke="#5A3418"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M54 88 L50 94 M65 93 L61 100 M74 98 L71 104" stroke="#D15D0B" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Paws hugging carrot */}
        <ellipse cx="52" cy="96" rx="8" ry="6.5" fill="#FFD9E6" stroke="#5A3418" strokeWidth="2.8" />
        <ellipse cx="83" cy="100" rx="8.5" ry="6.5" fill="#FFD9E6" stroke="#5A3418" strokeWidth="2.8" />
      </svg>
    );
  }

  if (id === 'bear') {
    return (
      <svg viewBox={viewBox} className={className} style={transformStyle} aria-label="Bear">
        {/* Bear Ears */}
        <circle cx="42" cy="40" r="14" fill="#C98A54" stroke="#5A3418" strokeWidth="3.4" />
        <circle cx="42" cy="40" r="7" fill="#EBB889" />
        <circle cx="98" cy="40" r="14" fill="#C98A54" stroke="#5A3418" strokeWidth="3.4" />
        <circle cx="98" cy="40" r="7" fill="#EBB889" />
        {/* Raised Arms */}
        <path
          d="M44 92 C28 88 18 76 23 65 C28 56 41 62 49 76 Z"
          fill="#C98A54"
          stroke="#5A3418"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <circle cx="30" cy="70" r="4.5" fill="#F0C69E" />
        <path
          d="M96 92 C112 88 122 76 117 65 C112 56 99 62 91 76 Z"
          fill="#C98A54"
          stroke="#5A3418"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        <circle cx="110" cy="70" r="4.5" fill="#F0C69E" />
        {/* Torso */}
        <path
          d="M43 84 C39 108 46 126 70 126 C94 126 101 108 97 84 Z"
          fill="#C98A54"
          stroke="#5A3418"
          strokeWidth="3.4"
        />
        <ellipse cx="70" cy="102" rx="16" ry="13" fill="#EBB889" />
        {/* Boxing Shorts */}
        {!avatarMode && (
          <g>
            <path
              d="M44 109 Q70 115 96 109 L94 126 Q70 130 46 126 Z"
              fill="#5EA8DF"
              stroke="#5A3418"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M46 114 Q70 119 94 114" fill="none" stroke="#FFFDF5" strokeWidth="3" />
          </g>
        )}
        {/* Head */}
        <ellipse cx="70" cy="64" rx="31" ry="27" fill="#C98A54" stroke="#5A3418" strokeWidth="3.4" />
        {/* Blue Boxing Headgear Helmet */}
        <path
          d="M38 66 C36 42 52 33 70 33 C88 33 104 42 102 66 C102 79 94 84 87 82 L89 65 C89 55 82 51 70 51 C58 51 51 55 51 65 L53 82 C46 84 38 79 38 66 Z"
          fill="#5DA7E0"
          stroke="#5A3418"
          strokeWidth="3.4"
          strokeLinejoin="round"
        />
        {/* Helmet Forehead Pad */}
        <rect x="55" y="39" width="30" height="11" rx="5" fill="#EAF6FF" stroke="#5A3418" strokeWidth="2.6" />
        {/* Snout */}
        <ellipse cx="70" cy="74" rx="14" ry="11" fill="#F2CAA2" stroke="#5A3418" strokeWidth="2.4" />
        <ellipse cx="70" cy="69" rx="5" ry="3.5" fill="#4B2B17" />
        {/* Happy Smile */}
        <path d="M64 76 Q70 83 76 76 Z" fill="#E86A76" stroke="#5A3418" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Eyes */}
        <circle cx="58" cy="61" r="4.2" fill="#3B2314" />
        <circle cx="59.4" cy="59.6" r="1.5" fill="#FFFFFF" />
        <circle cx="82" cy="61" r="4.2" fill="#3B2314" />
        <circle cx="83.4" cy="59.6" r="1.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (id === 'boss') {
    return (
      <svg viewBox={viewBox} className={className} style={transformStyle} aria-label="King Dragon Boss">
        {/* Fiery Tail with Flame Tip */}
        {!avatarMode && (
          <g>
            <path
              d="M95 106 Q125 102 128 82 Q122 92 110 92"
              fill="#9B5DE5"
              stroke="#5A3418"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path
              d="M126 84 C122 72 134 64 134 74 C139 70 140 82 130 86 Z"
              fill="#FF7B29"
              stroke="#5A3418"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="131" cy="79" r="3" fill="#FFE052" />
          </g>
        )}
        {/* Cute Dragon Wings */}
        <path
          d="M42 74 C16 54 12 76 22 90 C28 84 35 88 43 92 Z"
          fill="#FF8B5E"
          stroke="#5A3418"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <path
          d="M98 74 C124 54 128 76 118 90 C112 84 105 88 97 92 Z"
          fill="#FF8B5E"
          stroke="#5A3418"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Stompy Feet */}
        {!avatarMode && (
          <g>
            <ellipse cx="53" cy="123" rx="14" ry="8" fill="#8C4CD6" stroke="#5A3418" strokeWidth="3.2" />
            <ellipse cx="87" cy="123" rx="14" ry="8" fill="#8C4CD6" stroke="#5A3418" strokeWidth="3.2" />
            <circle cx="44" cy="125" r="2.6" fill="#FFF7D6" stroke="#5A3418" strokeWidth="1.6" />
            <circle cx="51" cy="127" r="2.6" fill="#FFF7D6" stroke="#5A3418" strokeWidth="1.6" />
            <circle cx="89" cy="127" r="2.6" fill="#FFF7D6" stroke="#5A3418" strokeWidth="1.6" />
            <circle cx="96" cy="125" r="2.6" fill="#FFF7D6" stroke="#5A3418" strokeWidth="1.6" />
          </g>
        )}
        {/* Chubby Purple Dragon Body */}
        <path
          d="M40 80 C34 108 45 125 70 125 C95 125 106 108 100 80 Z"
          fill="#9B5DE5"
          stroke="#5A3418"
          strokeWidth="3.4"
        />
        {/* Golden Ribbed Belly */}
        <ellipse cx="70" cy="103" rx="20" ry="17" fill="#FFE680" stroke="#5A3418" strokeWidth="2.4" />
        <path d="M54 98 Q70 103 86 98 M53 107 Q70 112 87 107" fill="none" stroke="#D99B26" strokeWidth="2.4" strokeLinecap="round" />
        {/* Dragon Horns */}
        <path d="M46 44 L36 22 L56 36 Z" fill="#FFE066" stroke="#5A3418" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M94 44 L104 22 L84 36 Z" fill="#FFE066" stroke="#5A3418" strokeWidth="3.2" strokeLinejoin="round" />
        {/* Dragon Head */}
        <ellipse cx="70" cy="64" rx="34" ry="28" fill="#A66CFF" stroke="#5A3418" strokeWidth="3.5" />
        {/* Golden Royal Boss Crown */}
        <path
          d="M52 38 L49 18 L61 27 L70 13 L79 27 L91 18 L88 38 Z"
          fill="#FFD84D"
          stroke="#5A3418"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <circle cx="70" cy="29" r="3.6" fill="#FF4D6D" stroke="#5A3418" strokeWidth="1.8" />
        {/* Fierce-Cute Glowing Eyes + Brows */}
        <ellipse cx="56" cy="62" rx="6.2" ry="6.8" fill="#FFF7CC" stroke="#5A3418" strokeWidth="2.4" />
        <circle cx="57" cy="63" r="3.4" fill="#3B2314" />
        <circle cx="58.2" cy="61.2" r="1.4" fill="#FFFFFF" />
        <ellipse cx="84" cy="62" rx="6.2" ry="6.8" fill="#FFF7CC" stroke="#5A3418" strokeWidth="2.4" />
        <circle cx="83" cy="63" r="3.4" fill="#3B2314" />
        <circle cx="84.2" cy="61.2" r="1.4" fill="#FFFFFF" />
        <path d="M48 53 L64 58 M92 53 L76 58" stroke="#5A3418" strokeWidth="3.5" strokeLinecap="round" />
        {/* Snout + Cute Little Fangs */}
        <ellipse cx="70" cy="76" rx="18" ry="11" fill="#C49BFF" stroke="#5A3418" strokeWidth="2.6" />
        <circle cx="64" cy="73" r="2" fill="#5A3418" />
        <circle cx="76" cy="73" r="2" fill="#5A3418" />
        <path d="M58 79 Q70 86 82 79" fill="none" stroke="#5A3418" strokeWidth="2.8" strokeLinecap="round" />
        <polygon points="61,80 64,86 67,81" fill="#FFFFFF" stroke="#5A3418" strokeWidth="1.8" strokeLinejoin="round" />
        <polygon points="73,81 76,86 79,80" fill="#FFFFFF" stroke="#5A3418" strokeWidth="1.8" strokeLinejoin="round" />
        {/* Claws */}
        <ellipse cx="44" cy="94" rx="8.5" ry="6.5" fill="#A66CFF" stroke="#5A3418" strokeWidth="2.8" />
        <ellipse cx="96" cy="94" rx="8.5" ry="6.5" fill="#A66CFF" stroke="#5A3418" strokeWidth="2.8" />
      </svg>
    );
  }

  // KITTY
  return (
    <svg viewBox={viewBox} className={className} style={transformStyle} aria-label="Kitty">
      {/* Green Hero Cape */}
      <path
        d="M42 88 L22 122 Q45 128 54 114 Z"
        fill="#69C495"
        stroke="#5A3418"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M98 88 L118 122 Q95 128 86 114 Z"
        fill="#69C495"
        stroke="#5A3418"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      {/* Tail */}
      {!avatarMode && (
        <path
          d="M96 112 Q118 106 116 90"
          fill="none"
          stroke="#E5B789"
          strokeWidth="8"
          strokeLinecap="round"
        />
      )}
      {/* White Kitty Body */}
      <path
        d="M45 86 C41 108 48 124 70 124 C92 124 99 108 95 86 Z"
        fill="#FFFDF9"
        stroke="#5A3418"
        strokeWidth="3.4"
      />
      {/* Cape Collar + Star Clasp */}
      <path
        d="M47 85 Q70 98 93 85 L88 94 Q70 105 52 94 Z"
        fill="#69C495"
        stroke="#5A3418"
        strokeWidth="2.8"
      />
      <path
        d="M70 88 L72.5 93.5 L78.5 94 L74 98 L75.5 104 L70 100.8 L64.5 104 L66 98 L61.5 94 L67.5 93.5 Z"
        fill="#FFE252"
        stroke="#5A3418"
        strokeWidth="2"
      />
      {/* Cat Ears */}
      <path d="M40 52 L42 24 L62 39 Z" fill="#B7AFA8" stroke="#5A3418" strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M44 47 L46 32 L56 41 Z" fill="#FFB2BD" />
      <path d="M100 52 L98 24 L78 39 Z" fill="#F2AE6B" stroke="#5A3418" strokeWidth="3.4" strokeLinejoin="round" />
      <path d="M96 47 L94 32 L84 41 Z" fill="#FFB2BD" />
      {/* Head */}
      <ellipse cx="70" cy="64" rx="32" ry="26" fill="#FFFDF9" stroke="#5A3418" strokeWidth="3.4" />
      {/* Calico Patches */}
      <path d="M41 53 C44 40 58 37 64 41 C59 51 50 56 41 55 Z" fill="#B7AFA8" />
      <path d="M99 53 C96 40 82 37 76 41 C81 51 90 56 99 55 Z" fill="#F2AE6B" />
      {/* Cheeks */}
      <ellipse cx="48" cy="70" rx="5.5" ry="3.5" fill="#FFA4B6" opacity="0.7" />
      <ellipse cx="92" cy="70" rx="5.5" ry="3.5" fill="#FFA4B6" opacity="0.7" />
      {/* Left Open Eye + Right Wink Eye */}
      <circle cx="57" cy="63" r="5" fill="#3B2314" />
      <circle cx="58.6" cy="61.2" r="1.8" fill="#FFFFFF" />
      <path d="M77 63 Q83 57 89 63" fill="none" stroke="#3B2314" strokeWidth="3.2" strokeLinecap="round" />
      {/* Cute Nose & Happy Mouth */}
      <path d="M67 68 L73 68 L70 71 Z" fill="#F07B93" />
      <path d="M64 73 Q70 81 76 73 Z" fill="#FF8AA0" stroke="#5A3418" strokeWidth="2.2" strokeLinejoin="round" />
      {/* Green Star-Paw Gloves */}
      <g>
        <circle cx="34" cy="83" r="14" fill="#8CD99B" stroke="#5A3418" strokeWidth="3" />
        <path
          d="M34 75 L36.5 80.5 L42 81 L37.8 84.8 L39 90.5 L34 87.5 L29 90.5 L30.2 84.8 L26 81 L31.5 80.5 Z"
          fill="#FFE464"
          stroke="#5A3418"
          strokeWidth="1.6"
        />
      </g>
      <g>
        <circle cx="106" cy="83" r="14" fill="#8CD99B" stroke="#5A3418" strokeWidth="3" />
        <path
          d="M106 75 L108.5 80.5 L114 81 L109.8 84.8 L111 90.5 L106 87.5 L101 90.5 L102.2 84.8 L98 81 L103.5 80.5 Z"
          fill="#FFE464"
          stroke="#5A3418"
          strokeWidth="1.6"
        />
      </g>
    </svg>
  );
};

export const StarIcon: React.FC<{ filled?: boolean; className?: string }> = ({
  filled = true,
  className = 'w-4 h-4',
}) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="M12 2.4 L14.9 8.3 L21.4 9.2 L16.7 13.8 L17.8 20.3 L12 17.2 L6.2 20.3 L7.3 13.8 L2.6 9.2 L9.1 8.3 Z"
      fill={filled ? '#FFD84D' : '#EDE2CE'}
      stroke="#6B421E"
      strokeWidth="2"
      strokeLinejoin="round"
    />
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
}> = ({ id, gear = [], className = 'w-28 h-28', flip = false, avatarMode = false }) => {
  const hasCrown = gear.includes('crown');
  const hasShades = gear.includes('shades');
  const hasWings = gear.includes('wings');
  const hasAura = gear.includes('aura');

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      {/* Legendary Golden Aura (behind hero) */}
      {hasAura && !avatarMode && (
        <svg
          viewBox="0 0 160 160"
          className="absolute -inset-3 w-[calc(100%+24px)] h-[calc(100%+24px)] pointer-events-none anim-aura-pulse"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="heroLegendAura" cx="50%" cy="50%" r="50%">
              <stop offset="45%" stopColor="#FFE066" stopOpacity="0.6" />
              <stop offset="80%" stopColor="#FF9F43" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#FF6B6B" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="80" cy="82" r="74" fill="url(#heroLegendAura)" />
          <path
            d="M80 8 L86 24 L102 18 L94 34 M144 58 L130 68 L142 82 M16 58 L30 68 L18 82"
            fill="none"
            stroke="#FFD84D"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {/* Rainbow Wings (behind hero) */}
      {hasWings && !avatarMode && (
        <svg
          viewBox="0 0 180 140"
          className="absolute -inset-x-5 inset-y-0 w-[calc(100%+40px)] h-full pointer-events-none"
          aria-hidden="true"
        >
          <g stroke="#5A3418" strokeWidth="3" strokeLinejoin="round">
            <path d="M56 76 C22 44 4 56 12 78 C20 74 28 78 36 86 C16 84 12 98 26 106 C38 104 48 96 58 92 Z" fill="#FF9EC4" />
            <path d="M52 79 C28 58 16 66 22 80 C30 78 40 82 50 88 Z" fill="#FFE675" />
            <path d="M124 76 C158 44 176 56 168 78 C160 74 152 78 144 86 C164 84 168 98 154 106 C142 104 132 96 122 92 Z" fill="#7ED8FF" />
            <path d="M128 79 C152 58 164 66 158 80 C150 78 140 82 130 88 Z" fill="#B8F28B" />
          </g>
        </svg>
      )}

      {/* Base Hero Artwork */}
      <HeroCharacterSvg
        id={id}
        flip={flip}
        avatarMode={avatarMode}
        className="relative z-10 w-full h-full"
      />

      {/* Cool Shades (over eyes) */}
      {hasShades && !avatarMode && (
        <svg
          viewBox="0 0 140 140"
          className="absolute inset-0 z-20 w-full h-full pointer-events-none"
          style={flip ? { transform: 'scaleX(-1)' } : undefined}
          aria-hidden="true"
        >
          <g
            transform={
              id === 'chicky'
                ? 'translate(0, 6)'
                : id === 'bear'
                ? 'translate(0, -4)'
                : 'translate(0, 0)'
            }
          >
            <rect x="44" y="57" width="23" height="15" rx="5" fill="#2A1E2E" stroke="#FFD84D" strokeWidth="2.8" />
            <rect x="74" y="57" width="23" height="15" rx="5" fill="#2A1E2E" stroke="#FFD84D" strokeWidth="2.8" />
            <line x1="67" y1="63" x2="74" y2="63" stroke="#FFD84D" strokeWidth="3.2" />
            <line x1="48" y1="61" x2="55" y2="68" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
            <line x1="78" y1="61" x2="85" y2="68" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
          </g>
        </svg>
      )}

      {/* Golden Crown (on top of head) */}
      {hasCrown && !avatarMode && (
        <svg
          viewBox="0 0 140 140"
          className="absolute inset-0 z-20 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <g
            transform={
              id === 'bunny'
                ? 'translate(0, 6)'
                : id === 'chicky'
                ? 'translate(0, -4)'
                : 'translate(0, 0)'
            }
          >
            <path
              d="M50 32 L46 12 L60 22 L70 7 L80 22 L94 12 L90 32 Z"
              fill="#FFD84D"
              stroke="#5A3418"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <circle cx="70" cy="23" r="3.4" fill="#FF5C8A" stroke="#5A3418" strokeWidth="1.6" />
            <circle cx="57" cy="24" r="2.4" fill="#52C4FF" stroke="#5A3418" strokeWidth="1.4" />
            <circle cx="83" cy="24" r="2.4" fill="#52C4FF" stroke="#5A3418" strokeWidth="1.4" />
          </g>
        </svg>
      )}
    </div>
  );
};

