export type HeroId = 'chicky' | 'bunny' | 'bear' | 'kitty' | 'boss';

export interface HeroConfig {
  id: HeroId;
  name: string;
  pwr: number; // 1..5
  spd: number; // 1..5
  stars: number; // 1..5
  cardBg: string;
  cardInnerBg: string;
  cardBorder: string;
  ribbonBg: string;
  ribbonShadow: string;
  hudRingBg: string;
  hudRingBorder: string;
  hudBarBg: string;
  cornerIcon: 'star' | 'carrot' | 'paw';
  attackIcon: string;
  moves: [string, string, string]; // Tier 1, Tier 2, Tier 3 Ultimate
}

export interface WordItem {
  word: string;
  emoji: string;
  meaning?: string;
  syllables?: string[];
  examTemplate?: string;
  fullBlank?: boolean;
}

export type SceneId = 'meadow' | 'forest' | 'ocean' | 'space';

export interface SceneConfig {
  id: SceneId;
  name: string;
  emoji: string;
}

export type GameMode = 'partA' | 'partB' | 'partC' | 'partD' | 'boss';

export type GearId = 'crown' | 'shades' | 'wings' | 'aura';

export interface HeroGearConfig {
  id: GearId;
  name: string;
  emoji: string;
  unlockHint: string;
  skillShort: string;
  skillDesc: string;
  neonBorder: string;
  neonGlow: string;
  slotBg: string;
}

export const HERO_GEARS: HeroGearConfig[] = [
  {
    id: 'crown',
    name: '黃金皇冠',
    emoji: '👑',
    unlockHint: '贏得 1 場解鎖',
    skillShort: '⚔️ 攻擊+20%',
    skillDesc: '答對時連擊傷害 +20%',
    neonBorder: '#4ADE80',
    neonGlow: 'rgba(74, 222, 128, 0.55)',
    slotBg: 'radial-gradient(circle at 50% 45%, rgba(74, 222, 128, 0.24) 0%, rgba(7, 24, 48, 0.94) 76%)',
  },
  {
    id: 'shades',
    name: '酷炫墨鏡',
    emoji: '🕶️',
    unlockHint: '贏得 2 場解鎖',
    skillShort: '💡 提示+1',
    skillDesc: '每題多送 1 次提示與偷看',
    neonBorder: '#38BDF8',
    neonGlow: 'rgba(56, 189, 248, 0.58)',
    slotBg: 'radial-gradient(circle at 50% 45%, rgba(56, 189, 248, 0.25) 0%, rgba(7, 24, 48, 0.94) 76%)',
  },
  {
    id: 'wings',
    name: '彩虹翅膀',
    emoji: '🪽',
    unlockHint: '贏得 3 場解鎖',
    skillShort: '⏳ 敵減速',
    skillDesc: '限時模式對手集氣變慢 25%',
    neonBorder: '#E879F9',
    neonGlow: 'rgba(232, 121, 249, 0.55)',
    slotBg: 'radial-gradient(circle at 50% 45%, rgba(232, 121, 249, 0.24) 0%, rgba(20, 14, 52, 0.94) 76%)',
  },
  {
    id: 'aura',
    name: '傳說光環',
    emoji: '🔥',
    unlockHint: '打敗大魔王解鎖',
    skillShort: '🛡️ 護盾×1',
    skillDesc: '每場抵擋第 1 次失誤扣血',
    neonBorder: '#FB923C',
    neonGlow: 'rgba(251, 146, 60, 0.6)',
    slotBg: 'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.26) 0%, rgba(36, 14, 24, 0.94) 76%)',
  },
];

export interface StageMeta {
  id: GameMode;
  step: number;
  shortLabel: string;
  label: string;
  emoji: string;
  subtitle: string;
}

export const STAGE_LIST: StageMeta[] = [
  { id: 'partA', step: 1, shortLabel: 'Part A 拼字', label: '✏️ Part A 拼字', emoji: '✏️', subtitle: '考卷填空 (20%)' },
  { id: 'partB', step: 2, shortLabel: 'Part B 聽力', label: '🎧 Part B 聽力', emoji: '🎧', subtitle: 'Listen & Circle (20%)' },
  { id: 'partC', step: 3, shortLabel: 'Part C 問答', label: '💬 Part C 問答', emoji: '💬', subtitle: '看圖造句 (40%)' },
  { id: 'partD', step: 4, shortLabel: 'Part D 選擇', label: '📝 Part D 選擇', emoji: '📝', subtitle: '文法四選一 (20%)' },
  { id: 'boss', step: 5, shortLabel: '👑 全卷魔王', label: '👑 全卷總決戰', emoji: '👑', subtitle: 'A~D 19題模擬考' },
];

export interface HeroProgress {
  stageStars: Record<GameMode, number>;
  totalWins: number;
  bossWins: number;
  equippedGear: GearId[];
}

export const BOSS_MAX_HP = 180;

export const BOSS_HERO: HeroConfig = {
  id: 'boss',
  name: 'KING DRAGON',
  pwr: 5,
  spd: 4,
  stars: 5,
  cardBg: 'linear-gradient(180deg, #E8C5FF 0%, #B46CF2 100%)',
  cardInnerBg: 'radial-gradient(circle at 50% 42%, #F9ECFF 0%, #CFA2FF 100%)',
  cardBorder: '#6D2E9C',
  ribbonBg: 'linear-gradient(180deg, #FF7B54 0%, #D93B4E 100%)',
  ribbonShadow: '#871E2E',
  hudRingBg: 'linear-gradient(180deg, #D58CFF 0%, #7C3AED 100%)',
  hudRingBorder: '#4C1D95',
  hudBarBg: 'linear-gradient(180deg, #C084FC 0%, #7E22CE 100%)',
  cornerIcon: 'star',
  attackIcon: '🔥',
  moves: ['FIRE BREATH!', 'TAIL SMASH!', 'MEGA METEOR!'],
};

export const HEROES: HeroConfig[] = [
  {
    id: 'chicky',
    name: 'CHICKY',
    pwr: 3,
    spd: 5,
    stars: 5,
    cardBg: 'linear-gradient(180deg, #FFF7C2 0%, #FFE07A 100%)',
    cardInnerBg: 'radial-gradient(circle at 50% 42%, #FFFBE0 0%, #FFE382 100%)',
    cardBorder: '#D48A1A',
    ribbonBg: 'linear-gradient(180deg, #FFD452 0%, #F5A623 100%)',
    ribbonShadow: '#B56B0C',
    hudRingBg: 'linear-gradient(180deg, #FFE878 0%, #F4B32A 100%)',
    hudRingBorder: '#A96312',
    hudBarBg: 'linear-gradient(180deg, #FFDF73 0%, #EBA631 100%)',
    cornerIcon: 'star',
    attackIcon: '🥊',
    moves: ['QUICK JAB!', 'DOUBLE PUNCH!', 'GOLDEN UPPERCUT!'],
  },
  {
    id: 'bunny',
    name: 'BUNNY',
    pwr: 4,
    spd: 4,
    stars: 5,
    cardBg: 'linear-gradient(180deg, #FFE4EE 0%, #FFB8D2 100%)',
    cardInnerBg: 'radial-gradient(circle at 50% 42%, #FFF5F8 0%, #FFCEDF 100%)',
    cardBorder: '#C75C85',
    ribbonBg: 'linear-gradient(180deg, #FFA2C4 0%, #EA709E 100%)',
    ribbonShadow: '#A63E68',
    hudRingBg: 'linear-gradient(180deg, #FFC3D9 0%, #EC7EA8 100%)',
    hudRingBorder: '#A63E68',
    hudBarBg: 'linear-gradient(180deg, #FFB8D2 0%, #E779A2 100%)',
    cornerIcon: 'carrot',
    attackIcon: '🥕',
    moves: ['CARROT TOSS!', 'BUNNY KICK!', 'MEGA CARROT BEAM!'],
  },
  {
    id: 'bear',
    name: 'BEAR',
    pwr: 5,
    spd: 3,
    stars: 5,
    cardBg: 'linear-gradient(180deg, #F6DFC2 0%, #DEB07D 100%)',
    cardInnerBg: 'radial-gradient(circle at 50% 42%, #FCF0E0 0%, #E8C094 100%)',
    cardBorder: '#8D582C',
    ribbonBg: 'linear-gradient(180deg, #D99B62 0%, #B3703B 100%)',
    ribbonShadow: '#74421C',
    hudRingBg: 'linear-gradient(180deg, #E8BA88 0%, #BC7D45 100%)',
    hudRingBorder: '#74421C',
    hudBarBg: 'linear-gradient(180deg, #E3B07E 0%, #BA7A43 100%)',
    cornerIcon: 'paw',
    attackIcon: '🐾',
    moves: ['PAW SLAM!', 'BEAR CRUSH!', 'THUNDER ROAR!'],
  },
  {
    id: 'kitty',
    name: 'KITTY',
    pwr: 3,
    spd: 5,
    stars: 5,
    cardBg: 'linear-gradient(180deg, #DAF7EE 0%, #9DE0CB 100%)',
    cardInnerBg: 'radial-gradient(circle at 50% 42%, #F3FCF9 0%, #BFECE0 100%)',
    cardBorder: '#4C9A82',
    ribbonBg: 'linear-gradient(180deg, #FFA998 0%, #EE7C6B 100%)',
    ribbonShadow: '#AD483B',
    hudRingBg: 'linear-gradient(180deg, #A9EBD7 0%, #58B89A 100%)',
    hudRingBorder: '#347A64',
    hudBarBg: 'linear-gradient(180deg, #A3E5D0 0%, #57B496 100%)',
    cornerIcon: 'star',
    attackIcon: '⭐',
    moves: ['STAR CLAW!', 'COMET DASH!', 'SUPER STAR BEAM!'],
  },
];

export const SCENES: SceneConfig[] = [
  { id: 'meadow', name: '電競主場 Cyber', emoji: '⚡' },
  { id: 'forest', name: '翡翠競技 Emerald', emoji: '💚' },
  { id: 'ocean', name: '深海巨蛋 Aqua', emoji: '🌊' },
  { id: 'space', name: '星際鬥技 Galaxy', emoji: '🪐' },
];

export const DEFAULT_WORDS: WordItem[] = [
  {
    word: 'a veterinarian',
    emoji: '🐶🩺',
    meaning: '獸醫',
    syllables: ['vet', 'er', 'in', 'ar', 'ian'],
    examTemplate: 'v_t_r_n_r__n',
  },
  {
    word: 'a mechanic',
    emoji: '🔧🚗',
    meaning: '修車技師',
    syllables: ['me', 'chan', 'ic'],
    examTemplate: 'm_ch_n_c',
  },
  {
    word: 'a salesclerk',
    emoji: '🛍️🏪',
    meaning: '店員',
    syllables: ['sales', 'clerk'],
    examTemplate: 's_l_scl_rk',
  },
  {
    word: 'a factory worker',
    emoji: '⛑️🏭',
    meaning: '工廠工人',
    syllables: ['fac', 'to', 'ry', 'work', 'er'],
    examTemplate: 'f_ct_ry w_rk_r',
  },
  {
    word: 'a photographer',
    emoji: '📷✨',
    meaning: '攝影師',
    syllables: ['pho', 'tog', 'ra', 'pher'],
    examTemplate: 'ph_t_gr_ph_r',
  },
  {
    word: 'a baker',
    emoji: '🧁👨‍🍳',
    meaning: '麵包師傅（全格默寫）',
    syllables: ['ba', 'ker'],
    examTemplate: '_ _____',
    fullBlank: true,
  },
];
