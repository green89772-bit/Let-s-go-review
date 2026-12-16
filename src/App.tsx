import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Eye,
  Lightbulb,
  Lock,
  RotateCcw,
  Settings,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BOSS_HERO,
  DEFAULT_WORDS,
  GameMode,
  GearId,
  HERO_GEARS,
  HEROES,
  HeroConfig,
  HeroProgress,
  SCENES,
  STAGE_LIST,
  WordItem,
} from './types';
import {
  BattleQuestion,
  WEEK16_PART_B_LISTEN,
  WEEK16_PART_C_QA,
  WEEK16_PART_D_MC,
} from './data/week16Quiz';
import {
  HeroCharacterSvg,
  HeroWithGear,
  PoofBurstSvg,
  StarIcon,
} from './components/HeroSvgs';
import { SceneBackdrop } from './components/SceneBackdrop';
import { GearSlotSvg } from './components/GearSlotIcons';
import { LockedArticleTile, PUZZLE_THEMES } from './components/PuzzlePieces';
import { ParsedFillWord, parseFillInWord } from './utils/syllables';
import {
  playBotWarning,
  playClashParry,
  playClick,
  playHint,
  playLetterPop,
  playPoofHit,
  playSuperHit,
  playVictory,
  playWrongBoing,
  setMuted,
  speakWord,
} from './utils/sound';

const ARENA_CHOICE_STYLES = [
  {
    bg: 'linear-gradient(180deg, rgba(245, 184, 46, 0.2) 0%, rgba(180, 83, 9, 0.32) 100%)',
    border: '#FBBF24',
    badgeBg: '#FBBF24',
    badgeText: '#1E1B18',
  },
  {
    bg: 'linear-gradient(180deg, rgba(56, 189, 248, 0.2) 0%, rgba(2, 132, 199, 0.34) 100%)',
    border: '#38BDF8',
    badgeBg: '#38BDF8',
    badgeText: '#082F49',
  },
  {
    bg: 'linear-gradient(180deg, rgba(244, 114, 182, 0.2) 0%, rgba(190, 24, 93, 0.34) 100%)',
    border: '#F472B6',
    badgeBg: '#F472B6',
    badgeText: '#4C0519',
  },
  {
    bg: 'linear-gradient(180deg, rgba(168, 85, 247, 0.22) 0%, rgba(107, 33, 168, 0.36) 100%)',
    border: '#C084FC',
    badgeBg: '#C084FC',
    badgeText: '#2E1065',
  },
];

const HERO_PORTRAIT_GLOW: Record<string, string> = {
  chicky: 'radial-gradient(circle at 50% 45%, rgba(253, 224, 71, 0.38) 0%, rgba(15, 39, 77, 0.92) 76%)',
  bunny: 'radial-gradient(circle at 50% 45%, rgba(244, 114, 182, 0.36) 0%, rgba(15, 39, 77, 0.92) 76%)',
  bear: 'radial-gradient(circle at 50% 45%, rgba(251, 146, 60, 0.36) 0%, rgba(15, 39, 77, 0.92) 76%)',
  kitty: 'radial-gradient(circle at 50% 45%, rgba(52, 211, 153, 0.36) 0%, rgba(15, 39, 77, 0.92) 76%)',
  boss: 'radial-gradient(circle at 50% 45%, rgba(192, 132, 252, 0.45) 0%, rgba(30, 14, 66, 0.94) 76%)',
};

const STAGE_DISPLAY_TITLE: Record<GameMode, string> = {
  partA: 'SPELLING',
  partB: 'LISTENING',
  partC: 'Q & A',
  partD: 'QUIZ',
  boss: 'BOSS',
};

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

const PROGRESS_STORAGE_KEY = 'g2_week16_progress_v1';
const LEGACY_PROGRESS_KEY = 'g2_hero_progress_v1';
const WORDS_STORAGE_KEY = 'g2_week16_words_v1';

const DEFAULT_PROGRESS: HeroProgress = {
  stageStars: { partA: 0, partB: 0, partC: 0, partD: 0, boss: 0 },
  totalWins: 0,
  bossWins: 0,
  equippedGear: [],
};

/** Sleek Metallic Crest Icon for Top Header */
const ArenaCrestIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="crestMetal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="50%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#334155" />
      </linearGradient>
    </defs>
    <path
      d="M8 14 L22 22 L14 36 L6 24 Z M56 14 L42 22 L50 36 L58 24 Z"
      fill="url(#crestMetal)"
      stroke="#38BDF8"
      strokeWidth="1.8"
    />
    <path
      d="M32 6 L50 15 L47 40 L32 58 L17 40 L14 15 Z"
      fill="#0F274D"
      stroke="url(#crestMetal)"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 14 L42 20 L40 36 L32 48 L24 36 L22 20 Z"
      fill="#1E40AF"
      opacity="0.65"
    />
    <path
      d="M32 18 L35 28 L44 30 L35 33 L32 43 L29 33 L20 30 L29 28 Z"
      fill="#7DD3FC"
    />
  </svg>
);

/** Large Metallic Winged Battle Shield behind Spotlight Hero */
const HeroSpotlightShield: React.FC<{ isBoss?: boolean }> = ({ isBoss = false }) => (
  <svg
    viewBox="0 0 320 260"
    className="w-64 h-52 sm:w-80 sm:h-64 pointer-events-none select-none"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="shieldRim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="48%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="shieldCore" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={isBoss ? '#3B0764' : '#1E3A5F'} />
        <stop offset="100%" stopColor={isBoss ? '#17062B' : '#091A36'} />
      </linearGradient>
      <linearGradient id="wingMetal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#E2E8F0" />
        <stop offset="100%" stopColor="#64748B" />
      </linearGradient>
    </defs>
    {/* Left & Right Metallic Wings */}
    <path
      d="M84 106 L14 66 L34 114 L22 134 L68 144 L44 166 L94 172 Z"
      fill="url(#wingMetal)"
      stroke="#0F172A"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M236 106 L306 66 L286 114 L298 134 L252 144 L276 166 L226 172 Z"
      fill="url(#wingMetal)"
      stroke="#0F172A"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    {/* Main Shield Crest */}
    <path
      d="M160 16 L246 52 L234 176 L160 242 L86 176 L74 52 Z"
      fill="url(#shieldCore)"
      stroke="url(#shieldRim)"
      strokeWidth="9"
      strokeLinejoin="round"
    />
    <path
      d="M160 32 L230 62 L220 168 L160 224 L100 168 L90 62 Z"
      fill="none"
      stroke={isBoss ? '#C084FC' : '#38BDF8'}
      strokeWidth="2.5"
      opacity="0.55"
    />
  </svg>
);

function loadHeroProgress(): HeroProgress {
  if (typeof window === 'undefined') return { ...DEFAULT_PROGRESS };
  try {
    const raw =
      window.localStorage.getItem(PROGRESS_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_PROGRESS_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw);
    return {
      stageStars: {
        partA: Number(parsed?.stageStars?.partA || 0),
        partB: Number(parsed?.stageStars?.partB || 0),
        partC: Number(parsed?.stageStars?.partC || 0),
        partD: Number(parsed?.stageStars?.partD || 0),
        boss: Number(parsed?.stageStars?.boss || 0),
      },
      totalWins: Number(parsed?.totalWins || 0),
      bossWins: Number(parsed?.bossWins || 0),
      equippedGear: Array.isArray(parsed?.equippedGear) ? parsed.equippedGear : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

function getUnlockedGears(p: HeroProgress): GearId[] {
  const list: GearId[] = [];
  if (p.totalWins >= 1) list.push('crown');
  if (p.totalWins >= 2) list.push('shades');
  if (p.totalWins >= 3) list.push('wings');
  if (p.bossWins >= 1) list.push('aura');
  return list;
}

function enrichWord(item: WordItem): WordItem {
  const clean = item.word.trim().toLowerCase().replace(/-/g, '');
  const matched = DEFAULT_WORDS.find((d) => d.word.toLowerCase() === clean);
  return {
    word: item.word.trim(),
    emoji: (item.emoji || matched?.emoji || '⭐').trim(),
    meaning: item.meaning !== undefined ? item.meaning : matched?.meaning,
    syllables: item.syllables || (item.word.includes('-') ? undefined : matched?.syllables),
    examTemplate: item.examTemplate ?? matched?.examTemplate,
    fullBlank: item.fullBlank ?? matched?.fullBlank,
  };
}

function loadInitialWords(): WordItem[] {
  if (typeof window === 'undefined') return [...DEFAULT_WORDS];
  const params = new URLSearchParams(window.location.search);
  const encoded = params.get('w');
  if (encoded) {
    try {
      const json = decodeURIComponent(escape(atob(encoded)));
      const parsed = JSON.parse(json);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed
          .slice(0, 15)
          .filter((x) => x && typeof x.word === 'string' && x.word.trim())
          .map((x) => enrichWord(x));
      }
    } catch {
      try {
        const parsed = JSON.parse(decodeURIComponent(atob(encoded)));
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(0, 15).map((x: WordItem) => enrichWord(x));
        }
      } catch {
        // Fallback
      }
    }
  }
  const saved = window.localStorage.getItem(WORDS_STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.slice(0, 15).map((x: WordItem) => enrichWord(x));
      }
    } catch {
      // Fallback
    }
  }
  return [...DEFAULT_WORDS];
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildDeckForMode(mode: GameMode, wordList: WordItem[]): BattleQuestion[] {
  const activeWords = wordList.length > 0 ? wordList : DEFAULT_WORDS;
  const partA: BattleQuestion[] = activeWords.map((item) => ({
    kind: 'partA',
    partLabel: 'SPELLING',
    item,
  }));
  const partB: BattleQuestion[] = WEEK16_PART_B_LISTEN.map((item) => ({
    kind: 'partB',
    partLabel: 'LISTENING',
    item,
  }));
  const partC: BattleQuestion[] = WEEK16_PART_C_QA.map((item) => ({
    kind: 'partC',
    partLabel: 'Q & A',
    item,
  }));
  const partD: BattleQuestion[] = WEEK16_PART_D_MC.map((item) => ({
    kind: 'partD',
    partLabel: 'QUIZ',
    item,
  }));

  if (mode === 'partA') return partA;
  if (mode === 'partB') return partB;
  if (mode === 'partC') return partC;
  if (mode === 'partD') return partD;
  return [...partA, ...partB, ...partC, ...partD];
}

interface LetterTile {
  id: number;
  ch: string;
  used: boolean;
  themeIdx: number;
}

interface WordTokenTile {
  id: number;
  text: string;
  used: boolean;
  themeIdx: number;
}

type FighterAnim = 'idle' | 'dash' | 'hit' | 'clash';

export default function App() {
  const [screen, setScreen] = useState<'lobby' | 'battle'>('lobby');
  const [selectedHero, setSelectedHero] = useState<HeroConfig>(HEROES[0]);
  const [botHero, setBotHero] = useState<HeroConfig>(HEROES[1]);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [gameMode, setGameMode] = useState<GameMode>('partA');
  const [practiceMode, setPracticeMode] = useState(true);
  const [words, setWords] = useState<WordItem[]>(() => loadInitialWords());
  const [muted, setMutedState] = useState(false);

  // Settings modal
  const [editorOpen, setEditorOpen] = useState(false);

  // Persistent Stars & Wearable Gear Progress
  const [progress, setProgress] = useState<HeroProgress>(() => loadHeroProgress());
  const [earnedStars, setEarnedStars] = useState(3);
  const [newlyUnlockedGear, setNewlyUnlockedGear] = useState<GearId[]>([]);
  const [gearToast, setGearToast] = useState<string | null>(null);

  // Battle state
  const [round, setRound] = useState(1);
  const [p1Hp, setP1Hp] = useState(100);
  const [auraShieldLeft, setAuraShieldLeft] = useState(0);
  const [botHp, setBotHp] = useState(150);
  const [botMaxHp, setBotMaxHp] = useState(150);
  const [p1Combo, setP1Combo] = useState(0);
  const [botCharge, setBotCharge] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [battleOver, setBattleOver] = useState<'win' | 'lose' | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalRoundQuestions, setTotalRoundQuestions] = useState(DEFAULT_WORDS.length);
  const [peeksUsed, setPeeksUsed] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [roundMistakes, setRoundMistakes] = useState(0);
  const [reviewItems, setReviewItems] = useState<string[]>([]);

  // Active Question State
  const [currentQuestion, setCurrentQuestion] = useState<BattleQuestion>(() => ({
    kind: 'partA',
    partLabel: 'SPELLING',
    item: DEFAULT_WORDS[0],
  }));

  // Part A: Spelling fill-in state
  const [fillData, setFillData] = useState<ParsedFillWord>(() => parseFillInWord(DEFAULT_WORDS[0]));
  const [fillTyped, setFillTyped] = useState<
    { ch: string; tileId: number | null; themeIdx: number }[]
  >([]);
  const [fillLetterPool, setFillLetterPool] = useState<LetterTile[]>([]);

  // Part B: Listen & Circle state
  const [listenTranscriptOpen, setListenTranscriptOpen] = useState(false);
  const [selectedListenChoice, setSelectedListenChoice] = useState<number | null>(null);

  // Part C: Q&A Sentence Builder state
  const [qaPlaced, setQaPlaced] = useState<
    { text: string; tileId: number; themeIdx: number }[]
  >([]);
  const [qaTokenPool, setQaTokenPool] = useState<WordTokenTile[]>([]);

  // Part D: Multiple Choice state
  const [selectedMcChoice, setSelectedMcChoice] = useState<number | null>(null);

  // Shared scaffolding & gentle feedback state
  const [wordHintsLeft, setWordHintsLeft] = useState(2);
  const [wordPeeksLeft, setWordPeeksLeft] = useState(1);
  const [activeHintTileId, setActiveHintTileId] = useState<number | null>(null);
  const [slotMissCount, setSlotMissCount] = useState(0);
  const [wrongTileId, setWrongTileId] = useState<number | null>(null);
  const [peekVisible, setPeekVisible] = useState(false);
  const [feedbackTip, setFeedbackTip] = useState<string | null>(null);

  // Combat FX state
  const [p1Anim, setP1Anim] = useState<FighterAnim>('idle');
  const [botAnim, setBotAnim] = useState<FighterAnim>('idle');
  const [stageShake, setStageShake] = useState<'none' | 'light' | 'heavy'>('none');
  const [poofFx, setPoofFx] = useState<{
    label: string;
    variant: 'normal' | 'super' | 'clash';
  } | null>(null);
  const [projectile, setProjectile] = useState<{
    dir: 'right' | 'left';
    icon: string;
    superSize?: boolean;
  } | null>(null);
  const [moveCallout, setMoveCallout] = useState<{
    text: string;
    tone: 'gold' | 'blue' | 'pink';
  } | null>(null);
  const [damagePopup, setDamagePopup] = useState<{ side: 'p1' | 'bot'; text: string } | null>(null);
  const [boardShake, setBoardShake] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Word Editor Modal state
  const [wordDraft, setWordDraft] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const [copiedBanner, setCopiedBanner] = useState(false);

  const deckRef = useRef<BattleQuestion[]>([]);
  const botWarnedRef = useRef(false);
  const botChargeRef = useRef(0);
  const peekTimerRef = useRef<number | null>(null);
  const wrongTileTimerRef = useRef<number | null>(null);
  const gearToastTimerRef = useRef<number | null>(null);
  const peeksUsedRef = useRef(0);
  const hintsUsedRef = useRef(0);
  const roundMistakesRef = useRef(0);
  const currentScene = SCENES[sceneIdx];

  const isBossStage = gameMode === 'boss';
  const bossEnraged = isBossStage && botHp > 0 && botHp <= Math.floor(botMaxHp / 2);
  const unlockedGears = useMemo(() => getUnlockedGears(progress), [progress]);
  const activeGear = useMemo(
    () => progress.equippedGear.filter((g) => unlockedGears.includes(g)),
    [progress.equippedGear, unlockedGears]
  );
  const hasCrownBuff = activeGear.includes('crown');
  const hasShadesBuff = activeGear.includes('shades');
  const hasWingsBuff = activeGear.includes('wings');
  const hasAuraBuff = activeGear.includes('aura');

  // Persist progress changes
  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  useEffect(() => {
    botChargeRef.current = botCharge;
  }, [botCharge]);

  useEffect(() => {
    peeksUsedRef.current = peeksUsed;
  }, [peeksUsed]);

  useEffect(() => {
    hintsUsedRef.current = hintsUsed;
  }, [hintsUsed]);

  useEffect(() => {
    roundMistakesRef.current = roundMistakes;
  }, [roundMistakes]);

  useEffect(() => {
    return () => {
      if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
      if (wrongTileTimerRef.current) window.clearTimeout(wrongTileTimerRef.current);
      if (gearToastTimerRef.current) window.clearTimeout(gearToastTimerRef.current);
    };
  }, []);

  const showGearToast = useCallback((msg: string) => {
    setGearToast(msg);
    if (gearToastTimerRef.current) window.clearTimeout(gearToastTimerRef.current);
    gearToastTimerRef.current = window.setTimeout(() => {
      setGearToast(null);
      gearToastTimerRef.current = null;
    }, 2600);
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
  };

  const toggleGear = (gearId: GearId) => {
    const cfg = HERO_GEARS.find((g) => g.id === gearId);
    if (!unlockedGears.includes(gearId)) {
      playHint();
      if (cfg) {
        showGearToast(`🔒 ${cfg.name}：${cfg.unlockHint}（${cfg.skillDesc}）`);
      }
      return;
    }
    playClick();
    const currentlyWorn = progress.equippedGear.includes(gearId);
    if (cfg) {
      showGearToast(
        currentlyWorn
          ? `已卸下 ${cfg.emoji} ${cfg.name}`
          : `✅ 已裝備 ${cfg.emoji} ${cfg.name} · ${cfg.skillDesc}`
      );
    }
    setProgress((prev) => {
      const exists = prev.equippedGear.includes(gearId);
      return {
        ...prev,
        equippedGear: exists
          ? prev.equippedGear.filter((g) => g !== gearId)
          : [...prev.equippedGear, gearId],
      };
    });
  };

  const clearPeekAndWiggle = useCallback(() => {
    if (peekTimerRef.current) {
      window.clearTimeout(peekTimerRef.current);
      peekTimerRef.current = null;
    }
    if (wrongTileTimerRef.current) {
      window.clearTimeout(wrongTileTimerRef.current);
      wrongTileTimerRef.current = null;
    }
    setPeekVisible(false);
    setWrongTileId(null);
    setSlotMissCount(0);
    setActiveHintTileId(null);
    setFeedbackTip(null);
    setListenTranscriptOpen(false);
    setSelectedListenChoice(null);
    setSelectedMcChoice(null);
  }, []);

  const markForReview = useCallback((label: string) => {
    const clean = label.trim();
    if (!clean) return;
    setReviewItems((prev) => (prev.includes(clean) ? prev : [...prev, clean]));
  }, []);

  const getReviewLabel = useCallback((q: BattleQuestion): string => {
    if (q.kind === 'partA') return q.item.word;
    if (q.kind === 'partB') return `Part B #${q.item.number} (${q.item.spokenQuestion})`;
    if (q.kind === 'partC') return `Part C #${q.item.number} (${q.item.fullAnswer})`;
    return `Part D #${q.item.number} (${q.item.options[q.item.correctIndex]})`;
  }, []);

  const setupQuestion = useCallback(
    (q: BattleQuestion) => {
      clearPeekAndWiggle();
      setCurrentQuestion(q);
      setWordHintsLeft(hasShadesBuff ? 3 : 2);
      setWordPeeksLeft(hasShadesBuff ? 2 : 1);

      if (q.kind === 'partA') {
        const parsedFill = parseFillInWord(q.item);
        setFillData(parsedFill);
        const shuffled = shuffleArray(parsedFill.missingLetters);
        setFillLetterPool(
          shuffled.map((ch, idx) => ({
            id: idx,
            ch,
            used: false,
            themeIdx: idx % PUZZLE_THEMES.length,
          }))
        );
        setFillTyped([]);
        speakWord(parsedFill.cleanWord);
      } else if (q.kind === 'partB') {
        speakWord(q.item.spokenQuestion);
      } else if (q.kind === 'partC') {
        const allTokens = shuffleArray([
          ...q.item.answerTokens,
          ...q.item.distractorTokens,
        ]);
        setQaTokenPool(
          allTokens.map((text, idx) => ({
            id: idx,
            text,
            used: false,
            themeIdx: idx % PUZZLE_THEMES.length,
          }))
        );
        setQaPlaced([]);
        speakWord(q.item.question);
      } else {
        speakWord(q.item.speakerA);
      }
    },
    [clearPeekAndWiggle, hasShadesBuff]
  );

  const loadDeckHead = useCallback(() => {
    if (deckRef.current.length === 0) return;
    setupQuestion(deckRef.current[0]);
  }, [setupQuestion]);

  const startBattle = useCallback(
    (nextRound = 1, overrideMode?: GameMode, overrideWords?: WordItem[]) => {
      playClick();
      const activeMode = overrideMode || gameMode;
      const activeWords = overrideWords && overrideWords.length > 0 ? overrideWords : words;
      if (overrideMode && overrideMode !== gameMode) {
        setGameMode(overrideMode);
      }
      const deck = buildDeckForMode(activeMode, activeWords);
      deckRef.current = deck;
      const count = deck.length;
      const bossActive = activeMode === 'boss';
      const scaledMaxHp = bossActive ? count * 20 : count * 25;
      const scaledTime = bossActive
        ? Math.max(240, count * 18)
        : Math.max(90, count * 22);

      if (bossActive) {
        setBotHero(BOSS_HERO);
      } else {
        const others = HEROES.filter((h) => h.id !== selectedHero.id);
        const chosenBot = others[Math.floor(Math.random() * others.length)];
        setBotHero(chosenBot);
      }

      setBotMaxHp(scaledMaxHp);
      setBotHp(scaledMaxHp);
      setTimeLeft(scaledTime);
      setTotalRoundQuestions(count);
      setRound(nextRound);
      setP1Hp(100);
      setAuraShieldLeft(hasAuraBuff ? 1 : 0);
      setP1Combo(0);
      setBotCharge(0);
      botChargeRef.current = 0;
      botWarnedRef.current = false;
      setBattleOver(null);
      setCorrectCount(0);
      setPeeksUsed(0);
      peeksUsedRef.current = 0;
      setHintsUsed(0);
      hintsUsedRef.current = 0;
      setRoundMistakes(0);
      roundMistakesRef.current = 0;
      setReviewItems([]);
      setNewlyUnlockedGear([]);
      setPoofFx(null);
      setProjectile(null);
      setMoveCallout(null);
      setDamagePopup(null);
      setStageShake('none');
      setIsAnimating(false);
      setScreen('battle');
      if (deck.length > 0) {
        setupQuestion(deck[0]);
      }
    },
    [selectedHero, words, gameMode, setupQuestion, hasAuraBuff]
  );

  const recordVictoryRewards = useCallback((mode: GameMode) => {
    const peeks = peeksUsedRef.current;
    const hints = hintsUsedRef.current;
    const mistakes = roundMistakesRef.current;
    const totalHelps = peeks + hints;
    const stars = totalHelps === 0 && mistakes <= 2 ? 3 : totalHelps <= 4 && mistakes <= 7 ? 2 : 1;
    setEarnedStars(stars);

    setProgress((prev) => {
      const prevUnlocked = new Set(getUnlockedGears(prev));
      const nextProgress: HeroProgress = {
        stageStars: {
          ...prev.stageStars,
          [mode]: Math.max(prev.stageStars[mode] || 0, stars),
        },
        totalWins: prev.totalWins + 1,
        bossWins: prev.bossWins + (mode === 'boss' ? 1 : 0),
        equippedGear: [...prev.equippedGear],
      };
      const nextUnlocked = getUnlockedGears(nextProgress);
      const fresh = nextUnlocked.filter((g) => !prevUnlocked.has(g));
      if (fresh.length > 0) {
        setNewlyUnlockedGear(fresh);
        nextProgress.equippedGear = Array.from(new Set([...nextProgress.equippedGear, ...fresh]));
      }
      return nextProgress;
    });
  }, []);

  // Countdown Timer (Challenge mode only)
  useEffect(() => {
    if (screen !== 'battle' || battleOver || editorOpen || practiceMode) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen, battleOver, editorOpen, practiceMode]);

  // Evaluate timeout
  useEffect(() => {
    if (screen === 'battle' && !practiceMode && timeLeft === 0 && !battleOver) {
      const p1Ratio = p1Hp / 100;
      const botRatio = botHp / Math.max(1, botMaxHp);
      const won = !isBossStage && p1Ratio >= botRatio;
      setBattleOver(won ? 'win' : 'lose');
      if (won) {
        recordVictoryRewards(gameMode);
        playVictory();
      }
    }
  }, [
    screen,
    practiceMode,
    timeLeft,
    battleOver,
    p1Hp,
    botHp,
    botMaxHp,
    isBossStage,
    gameMode,
    recordVictoryRewards,
  ]);

  // Bot live strike (Challenge Mode ONLY)
  const triggerBotLiveStrike = useCallback(() => {
    if (battleOver || practiceMode) return;
    setBotCharge(0);
    botChargeRef.current = 0;
    botWarnedRef.current = false;

    if (auraShieldLeft > 0) {
      playClashParry();
      setAuraShieldLeft(0);
      setP1Anim('clash');
      setBotAnim('clash');
      setStageShake('light');
      setPoofFx({ label: 'SHIELD!', variant: 'clash' });
      setMoveCallout({
        text: '🔥 超級烈焰護盾抵擋攻擊！',
        tone: 'blue',
      });
      setDamagePopup({ side: 'p1', text: '🛡️ BLOCKED!' });
      window.setTimeout(() => {
        setBotAnim('idle');
        setP1Anim('idle');
        setStageShake('none');
        setPoofFx(null);
        setMoveCallout(null);
        setDamagePopup(null);
      }, 620);
      return;
    }

    playWrongBoing();
    const dmg = isBossStage ? (bossEnraged ? 10 : 8) : 6 + Math.floor(botHero.pwr / 2);

    setBotAnim('dash');
    setP1Anim('hit');
    setStageShake(isBossStage ? 'heavy' : 'light');
    setProjectile({ dir: 'left', icon: botHero.attackIcon, superSize: isBossStage });
    setPoofFx({ label: isBossStage ? 'ROAR!' : 'POW!', variant: isBossStage ? 'super' : 'normal' });
    setMoveCallout({
      text: `${botHero.name}: ${bossEnraged ? botHero.moves[2] : botHero.moves[0]}`,
      tone: 'pink',
    });
    setDamagePopup({ side: 'p1', text: `-${dmg} HP` });

    setP1Hp((prev) => {
      const next = Math.max(0, prev - dmg);
      if (next <= 0) {
        window.setTimeout(() => setBattleOver('lose'), 420);
      }
      return next;
    });

    window.setTimeout(() => {
      setBotAnim('idle');
      setP1Anim('idle');
      setStageShake('none');
      setProjectile(null);
      setPoofFx(null);
      setMoveCallout(null);
      setDamagePopup(null);
    }, 620);
  }, [battleOver, practiceMode, auraShieldLeft, botHero, isBossStage, bossEnraged]);

  useEffect(() => {
    if (screen !== 'battle' || battleOver || editorOpen || practiceMode) return;
    const tickMs = 150;
    const baseStep =
      currentQuestion.kind === 'partA' || currentQuestion.kind === 'partC'
        ? bossEnraged
          ? 1.15
          : 0.95
        : 1.45;
    const stepPerTick = hasWingsBuff ? baseStep * 0.75 : baseStep;
    const id = window.setInterval(() => {
      if (isAnimating) return;
      setBotCharge((prev) => {
        const next = prev + stepPerTick;
        if (next >= 76 && !botWarnedRef.current) {
          botWarnedRef.current = true;
          playBotWarning();
        }
        if (next >= 100) {
          window.setTimeout(() => triggerBotLiveStrike(), 0);
          return 0;
        }
        return next;
      });
    }, tickMs);
    return () => window.clearInterval(id);
  }, [
    screen,
    battleOver,
    editorOpen,
    practiceMode,
    currentQuestion.kind,
    bossEnraged,
    hasWingsBuff,
    isAnimating,
    triggerBotLiveStrike,
  ]);

  // Correct Answer -> Attack & Combo
  const handleCorrectAnswer = useCallback(
    (bypassAnimLock = false, delayMs?: number) => {
      if ((!bypassAnimLock && isAnimating) || battleOver) return;
      setIsAnimating(true);

      const remainingDeck = deckRef.current.slice(1);
      deckRef.current = remainingDeck;
      const questionsRemaining = remainingDeck.length;

      const isClash = !practiceMode && botChargeRef.current >= 76;
      const nextCombo = p1Combo + 1;
      const tier = Math.min(3, nextCombo);
      const isSuper = nextCombo >= 3;
      const isFinalQuestion = questionsRemaining === 0;

      let totalDmg: number;
      let nextBotHp: number;
      if (isFinalQuestion) {
        totalDmg = Math.max(1, botHp);
        nextBotHp = 0;
      } else {
        const avgChunk = Math.round(botHp / (questionsRemaining + 1));
        const comboBonus = nextCombo === 2 ? 2 : isSuper ? 4 : 0;
        const clashBonus = isClash ? 4 : 0;
        const rawDmg = avgChunk + comboBonus + clashBonus;
        const boostedDmg = hasCrownBuff ? Math.round(rawDmg * 1.2) : rawDmg;
        const minHpToKeep = questionsRemaining * (isBossStage ? 10 : 12);
        const maxAllowedDmg = Math.max(8, botHp - minHpToKeep);
        totalDmg = Math.min(maxAllowedDmg, Math.max(8, boostedDmg));
        nextBotHp = Math.max(minHpToKeep, botHp - totalDmg);
      }

      setCorrectCount((c) => c + 1);
      setP1Combo(nextCombo);

      if (isClash) {
        playClashParry();
        setBotCharge(0);
        botChargeRef.current = 0;
        botWarnedRef.current = false;
        setP1Anim('clash');
        setBotAnim('clash');
        setStageShake('heavy');
        setPoofFx({ label: isFinalQuestion ? 'K.O. CLASH!' : 'CLASH!', variant: 'clash' });
        setMoveCallout({
          text: `🛡️ PARRY! ${selectedHero.moves[tier - 1]}`,
          tone: 'blue',
        });
      } else if (isSuper || isFinalQuestion) {
        playSuperHit();
        setBotCharge((prev) => Math.max(0, prev - 45));
        botWarnedRef.current = false;
        setP1Anim('dash');
        setBotAnim('hit');
        setStageShake('heavy');
        setProjectile({ dir: 'right', icon: selectedHero.attackIcon, superSize: true });
        setPoofFx({ label: isFinalQuestion ? 'FINAL K.O.!' : 'SUPER!', variant: 'super' });
        setMoveCallout({
          text: `🔥 ${selectedHero.moves[2]}`,
          tone: 'gold',
        });
      } else {
        playPoofHit();
        setBotCharge((prev) => Math.max(0, prev - 28));
        if (botChargeRef.current - 28 < 76) botWarnedRef.current = false;
        setP1Anim('dash');
        setBotAnim('hit');
        setStageShake(nextCombo >= 2 ? 'light' : 'none');
        setProjectile({ dir: 'right', icon: selectedHero.attackIcon });
        setPoofFx({ label: nextCombo === 2 ? 'BOOM!' : 'HIT!', variant: 'normal' });
        setMoveCallout({
          text: selectedHero.moves[tier - 1],
          tone: 'gold',
        });
      }

      setDamagePopup({
        side: 'bot',
        text: `-${totalDmg} HP${isFinalQuestion ? ' K.O.!' : isSuper ? '!' : ''}`,
      });
      setBotHp(nextBotHp);

      const waitTime = delayMs ?? (isSuper || isClash || isFinalQuestion ? 820 : 700);
      window.setTimeout(() => {
        setP1Anim('idle');
        setBotAnim('idle');
        setStageShake('none');
        setProjectile(null);
        setPoofFx(null);
        setMoveCallout(null);
        setDamagePopup(null);
        setIsAnimating(false);
        if (isFinalQuestion || nextBotHp <= 0) {
          recordVictoryRewards(gameMode);
          setBattleOver('win');
          playVictory();
        } else {
          loadDeckHead();
        }
      }, waitTime);
    },
    [
      isAnimating,
      battleOver,
      practiceMode,
      p1Combo,
      selectedHero,
      botHp,
      isBossStage,
      hasCrownBuff,
      gameMode,
      loadDeckHead,
      recordVictoryRewards,
    ]
  );

  // Wrong tile tap (Part A & Part C)
  const handleWrongTileTap = useCallback(
    (tileId: number, tipMessage?: string) => {
      playWrongBoing();
      const nextMiss = slotMissCount + 1;
      setSlotMissCount(nextMiss);
      setRoundMistakes((m) => m + 1);
      setWrongTileId(tileId);
      if (tipMessage) {
        setFeedbackTip(tipMessage);
      }
      if (nextMiss >= 2) {
        if (currentQuestion.kind === 'partA') {
          speakWord(fillData.cleanWord);
        } else if (currentQuestion.kind === 'partC') {
          speakWord(currentQuestion.item.question);
        }
        markForReview(getReviewLabel(currentQuestion));
      }
      if (wrongTileTimerRef.current) window.clearTimeout(wrongTileTimerRef.current);
      wrongTileTimerRef.current = window.setTimeout(() => setWrongTileId(null), 360);

      if (!practiceMode) {
        setP1Combo(0);
        if (auraShieldLeft > 0) {
          setAuraShieldLeft(0);
          playClashParry();
          setDamagePopup({ side: 'p1', text: '🛡️ 護盾擋傷!' });
          window.setTimeout(() => setDamagePopup(null), 600);
        } else {
          setP1Hp((prev) => Math.max(10, prev - 5));
          setDamagePopup({ side: 'p1', text: '-5 HP' });
          window.setTimeout(() => setDamagePopup(null), 500);
        }
      }
    },
    [
      practiceMode,
      auraShieldLeft,
      slotMissCount,
      currentQuestion,
      fillData.cleanWord,
      markForReview,
      getReviewLabel,
    ]
  );

  // Wrong choice (Part B & Part D)
  const handleWrongChoice = useCallback(
    (tipMessage: string, replayAudioText: string) => {
      if (isAnimating || battleOver) return;
      setIsAnimating(true);
      setRoundMistakes((m) => m + 1);
      setP1Combo(0);
      setBoardShake(true);
      setFeedbackTip(tipMessage);
      markForReview(getReviewLabel(currentQuestion));

      if (!practiceMode) {
        if (auraShieldLeft > 0) {
          playClashParry();
          setAuraShieldLeft(0);
          setP1Anim('clash');
          setPoofFx({ label: 'SHIELD!', variant: 'clash' });
          setDamagePopup({ side: 'p1', text: '🛡️ 護盾擋傷!' });
          window.setTimeout(() => {
            setBoardShake(false);
            setP1Anim('idle');
            setPoofFx(null);
            setDamagePopup(null);
            setIsAnimating(false);
            speakWord(replayAudioText);
          }, 620);
          return;
        }
        playWrongBoing();
        const dmg = 10;
        const nextP1Hp = Math.max(0, p1Hp - dmg);
        setBotAnim('dash');
        setP1Anim('hit');
        setStageShake('light');
        setProjectile({ dir: 'left', icon: botHero.attackIcon });
        setPoofFx({ label: 'OOPS!', variant: 'normal' });
        setDamagePopup({ side: 'p1', text: `-${dmg} HP` });
        setP1Hp(nextP1Hp);

        window.setTimeout(() => {
          setBoardShake(false);
          setBotAnim('idle');
          setP1Anim('idle');
          setStageShake('none');
          setProjectile(null);
          setPoofFx(null);
          setDamagePopup(null);
          setIsAnimating(false);
          if (nextP1Hp <= 0) {
            setBattleOver('lose');
          } else {
            speakWord(replayAudioText);
          }
        }, 620);
      } else {
        playWrongBoing();
        setPoofFx({ label: 'TRY AGAIN!', variant: 'normal' });
        window.setTimeout(() => {
          setBoardShake(false);
          setPoofFx(null);
          setIsAnimating(false);
          speakWord(replayAudioText);
        }, 520);
      }
    },
    [
      isAnimating,
      battleOver,
      practiceMode,
      auraShieldLeft,
      p1Hp,
      botHero.attackIcon,
      currentQuestion,
      markForReview,
      getReviewLabel,
    ]
  );

  // 2.5s Peek Memory Flashcard
  const triggerPeek = useCallback(() => {
    if (isAnimating || battleOver || peekVisible || wordPeeksLeft <= 0) return;
    playHint();
    if (currentQuestion.kind === 'partA') {
      speakWord(fillData.cleanWord);
    } else if (currentQuestion.kind === 'partC') {
      speakWord(currentQuestion.item.fullAnswer);
    }
    setWordPeeksLeft((n) => Math.max(0, n - 1));
    setPeeksUsed((c) => c + 1);
    markForReview(getReviewLabel(currentQuestion));
    setPeekVisible(true);
    if (peekTimerRef.current) window.clearTimeout(peekTimerRef.current);
    peekTimerRef.current = window.setTimeout(() => {
      setPeekVisible(false);
      peekTimerRef.current = null;
    }, 2500);
  }, [
    isAnimating,
    battleOver,
    peekVisible,
    wordPeeksLeft,
    currentQuestion,
    fillData.cleanWord,
    markForReview,
    getReviewLabel,
  ]);

  // Part A letter tap
  const pickFillLetter = useCallback(
    (tile: LetterTile) => {
      if (isAnimating || battleOver || peekVisible || tile.used) return;
      const nextIdx = fillTyped.length;
      if (nextIdx >= fillData.missingLetters.length) return;
      const expected = fillData.missingLetters[nextIdx].toLowerCase();

      if (tile.ch.toLowerCase() !== expected) {
        handleWrongTileTap(tile.id);
        return;
      }

      playLetterPop(nextIdx * 2);
      setSlotMissCount(0);
      setActiveHintTileId(null);
      setFeedbackTip(null);
      setFillLetterPool((prev) => prev.map((t) => (t.id === tile.id ? { ...t, used: true } : t)));
      setFillTyped((prev) => [...prev, { ch: tile.ch, tileId: tile.id, themeIdx: tile.themeIdx }]);

      if (nextIdx + 1 === fillData.missingLetters.length) {
        setIsAnimating(true);
        speakWord(fillData.cleanWord);
        window.setTimeout(() => handleCorrectAnswer(true), 280);
      }
    },
    [
      isAnimating,
      battleOver,
      peekVisible,
      fillTyped.length,
      fillData.missingLetters,
      fillData.cleanWord,
      handleWrongTileTap,
      handleCorrectAnswer,
    ]
  );

  // Part B choice tap
  const pickListenCircle = useCallback(
    (choiceIdx: 0 | 1) => {
      if (isAnimating || battleOver || currentQuestion.kind !== 'partB') return;
      const q = currentQuestion.item;
      if (choiceIdx === q.correctIndex) {
        setSelectedListenChoice(choiceIdx);
        setFeedbackTip(`✅ ${q.spokenAnswer}`);
        speakWord(q.spokenAnswer);
        handleCorrectAnswer(false, 1050);
      } else {
        handleWrongChoice(`💡 ${q.hintZh}`, q.spokenQuestion);
      }
    },
    [isAnimating, battleOver, currentQuestion, handleCorrectAnswer, handleWrongChoice]
  );

  // Part C word-tile tap
  const pickQaToken = useCallback(
    (tile: WordTokenTile) => {
      if (isAnimating || battleOver || peekVisible || tile.used || currentQuestion.kind !== 'partC') {
        return;
      }
      const q = currentQuestion.item;
      const nextIdx = qaPlaced.length;
      if (nextIdx >= q.answerTokens.length) return;
      const expected = q.answerTokens[nextIdx];

      if (tile.text !== expected) {
        let tip = `💡 ${q.tipZh}`;
        if (nextIdx === 0 && (tile.text === "He's" || tile.text === "She's")) {
          tip =
            q.gender === 'he'
              ? "💡 題目問 his（男生的），要用 He's 開頭喔！"
              : "💡 題目問 her（女生的），要用 She's 開頭喔！";
        } else if (nextIdx === 1 && (tile.text === 'a' || tile.text === 'an')) {
          tip =
            expected === 'an'
              ? '💡 astronaut 是母音 a 開頭，要配 an 喔！'
              : '💡 這個職業是子音開頭，要配 a 喔！';
        }
        handleWrongTileTap(tile.id, tip);
        return;
      }

      playLetterPop(nextIdx * 2 + 1);
      setSlotMissCount(0);
      setActiveHintTileId(null);
      setFeedbackTip(null);
      setQaTokenPool((prev) => prev.map((t) => (t.id === tile.id ? { ...t, used: true } : t)));
      setQaPlaced((prev) => [...prev, { text: tile.text, tileId: tile.id, themeIdx: tile.themeIdx }]);

      if (nextIdx + 1 === q.answerTokens.length) {
        setIsAnimating(true);
        speakWord(q.fullAnswer);
        window.setTimeout(() => handleCorrectAnswer(true, 950), 320);
      }
    },
    [
      isAnimating,
      battleOver,
      peekVisible,
      currentQuestion,
      qaPlaced.length,
      handleWrongTileTap,
      handleCorrectAnswer,
    ]
  );

  // Part D choice tap
  const pickMultipleChoice = useCallback(
    (choiceIdx: number) => {
      if (isAnimating || battleOver || currentQuestion.kind !== 'partD') return;
      const q = currentQuestion.item;
      if (choiceIdx === q.correctIndex) {
        setSelectedMcChoice(choiceIdx);
        setFeedbackTip(`✅ 答對了！${q.hintZh}`);
        speakWord(q.spokenFull);
        handleCorrectAnswer(false, 1100);
      } else {
        handleWrongChoice(`💡 ${q.hintZh}`, q.speakerA);
      }
    },
    [isAnimating, battleOver, currentQuestion, handleCorrectAnswer, handleWrongChoice]
  );

  // Hint Light (Part A & Part C)
  const handleAutoNextHint = useCallback(() => {
    if (isAnimating || battleOver || peekVisible || wordHintsLeft <= 0 || activeHintTileId !== null) {
      return;
    }
    let matchId: number | null = null;
    if (currentQuestion.kind === 'partA') {
      const target = fillData.missingLetters[fillTyped.length]?.toLowerCase();
      matchId = fillLetterPool.find((t) => !t.used && t.ch.toLowerCase() === target)?.id ?? null;
    } else if (currentQuestion.kind === 'partC') {
      const target = currentQuestion.item.answerTokens[qaPlaced.length];
      matchId = qaTokenPool.find((t) => !t.used && t.text === target)?.id ?? null;
    }
    if (matchId === null) return;
    playHint();
    if (currentQuestion.kind === 'partA') {
      speakWord(fillData.cleanWord);
    } else if (currentQuestion.kind === 'partC') {
      speakWord(currentQuestion.item.question);
    }
    setActiveHintTileId(matchId);
    setWordHintsLeft((n) => Math.max(0, n - 1));
    setHintsUsed((c) => c + 1);
    markForReview(getReviewLabel(currentQuestion));
  }, [
    isAnimating,
    battleOver,
    peekVisible,
    wordHintsLeft,
    activeHintTileId,
    currentQuestion,
    fillData.missingLetters,
    fillData.cleanWord,
    fillTyped.length,
    fillLetterPool,
    qaPlaced.length,
    qaTokenPool,
    markForReview,
    getReviewLabel,
  ]);

  // Keyboard support for Part A
  useEffect(() => {
    if (screen !== 'battle' || editorOpen || battleOver || isAnimating || peekVisible) {
      return;
    }
    if (currentQuestion.kind !== 'partA') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (!/^[a-zA-Z]$/.test(e.key)) return;
      const ch = e.key.toLowerCase();
      const expected = fillData.missingLetters[fillTyped.length]?.toLowerCase();
      const avail =
        fillLetterPool.find((t) => !t.used && t.ch === ch) ||
        (ch !== expected ? fillLetterPool.find((t) => !t.used) : undefined);
      if (avail) {
        if (ch === expected && avail.ch === ch) pickFillLetter(avail);
        else handleWrongTileTap(avail.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    screen,
    editorOpen,
    battleOver,
    isAnimating,
    peekVisible,
    currentQuestion.kind,
    fillData.missingLetters,
    fillTyped.length,
    fillLetterPool,
    pickFillLetter,
    handleWrongTileTap,
  ]);

  const switchMode = (nextMode: GameMode) => {
    playClick();
    if (screen === 'battle') {
      startBattle(1, nextMode);
    } else {
      setGameMode(nextMode);
    }
  };

  const openEditor = () => {
    playClick();
    setWordDraft(
      words
        .map((w) =>
          w.meaning ? `${w.word} | ${w.emoji || '⭐'} | ${w.meaning}` : `${w.word} | ${w.emoji || '⭐'}`
        )
        .join('\n')
    );
    setShareUrl('');
    setCopiedBanner(false);
    setEditorOpen(true);
  };

  const parseDraftWords = (raw: string): WordItem[] => {
    return raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 15)
      .map((line) => {
        const [wPart, ePart, mPart] = line.split('|');
        const wordStr = (wPart || '').trim();
        const emojiStr = (ePart || '').trim();
        const meaningStr = mPart !== undefined ? mPart.trim() : undefined;
        return enrichWord({
          word: wordStr,
          emoji: emojiStr || '⭐',
          meaning: meaningStr,
        });
      })
      .filter((item) => item.word.length > 0);
  };

  const saveWords = (closeAfter = true): WordItem[] => {
    const parsed = parseDraftWords(wordDraft);
    if (parsed.length === 0) return words;
    setWords(parsed);
    window.localStorage.setItem(WORDS_STORAGE_KEY, JSON.stringify(parsed));
    if (closeAfter) setEditorOpen(false);
    if (screen === 'battle' && (gameMode === 'partA' || gameMode === 'boss')) {
      startBattle(round, gameMode, parsed);
    }
    return parsed;
  };

  const copyShareLink = () => {
    const saved = saveWords(false);
    const json = JSON.stringify(saved);
    const b64 = btoa(unescape(encodeURIComponent(json)));
    const url = `${window.location.origin}${window.location.pathname}?w=${encodeURIComponent(b64)}`;
    setShareUrl(url);
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopiedBanner(true);
    playClick();
    window.setTimeout(() => setCopiedBanner(false), 2400);
  };

  const resetDefaultWords = () => {
    playClick();
    setWordDraft(
      DEFAULT_WORDS.map((w) => `${w.word} | ${w.emoji} | ${w.meaning || ''}`).join('\n')
    );
  };

  const draftCount = useMemo(() => parseDraftWords(wordDraft).length, [wordDraft]);
  const botWarning = !practiceMode && botCharge >= 76 && !battleOver;

  const nextStageAfterCurrent: GameMode | null =
    gameMode === 'partA'
      ? 'partB'
      : gameMode === 'partB'
      ? 'partC'
      : gameMode === 'partC'
      ? 'partD'
      : gameMode === 'partD'
      ? 'boss'
      : null;

  const nextStageMeta = nextStageAfterCurrent
    ? STAGE_LIST.find((s) => s.id === nextStageAfterCurrent)
    : null;

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden text-[#F0F7FF]">
      <SceneBackdrop scene={currentScene.id} />

      <div className="relative z-10 w-full max-w-[1140px] mx-auto px-4 sm:px-8 py-4 sm:py-6 flex-1 flex flex-col">
        {/* ================= STYLE 1: SLEEK NEON ARENA HEADER ================= */}
        {screen === 'lobby' ? (
          <header className="flex items-center justify-between gap-3 mb-5 sm:mb-7">
            <div className="flex items-center gap-3 min-w-0">
              <ArenaCrestIcon className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 drop-shadow-[0_0_12px_rgba(56,189,248,0.45)]" />
              <div className="min-w-0">
                <h1 className="m-0 font-arcade text-2xl sm:text-4xl tracking-wider party-title-cyan truncate leading-tight">
                  SELECT HERO <span className="text-[#FDE047]">·</span> WEEK 16 QUIZ
                </h1>
                <div className="mt-1 h-[2px] w-full max-w-[380px] bg-gradient-to-r from-[#38BDF8] via-[#38BDF8]/50 to-transparent rounded-full" />
              </div>
            </div>

            {/* 2 Clean Glowing Cyan Arcade Icon Buttons (Sound + Settings) */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? '開啟聲音' : '靜音'}
                title={muted ? '開啟聲音' : '靜音'}
                className="w-11 h-11 rounded-xl bg-[#0B1F42]/85 border border-[#38BDF8]/65 text-[#BAE6FD] shadow-[0_0_14px_rgba(56,189,248,0.22)] flex items-center justify-center hover:bg-[#133266] hover:border-[#7DD3FC] hover:text-white transition-all cursor-pointer"
              >
                {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <button
                type="button"
                onClick={openEditor}
                aria-label="設定與競技場主題"
                title="競技場主題・Part A 單字庫與分享"
                className="w-11 h-11 rounded-xl bg-[#0B1F42]/85 border border-[#38BDF8]/65 text-[#BAE6FD] shadow-[0_0_14px_rgba(56,189,248,0.22)] flex items-center justify-center hover:bg-[#133266] hover:border-[#7DD3FC] hover:text-white transition-all cursor-pointer"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </header>
        ) : (
          <header className="flex items-center justify-between gap-2 mb-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => {
                  playClick();
                  clearPeekAndWiggle();
                  setScreen('lobby');
                }}
                aria-label="返回選角"
                title="回選角畫面"
                className="w-10 h-10 rounded-xl bg-[#0B1F42]/85 border border-[#38BDF8]/65 text-[#BAE6FD] shadow-[0_0_12px_rgba(56,189,248,0.2)] flex items-center justify-center hover:bg-[#133266] hover:text-white transition-all cursor-pointer shrink-0"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="px-3.5 py-1.5 rounded-xl bg-[#0B1F42]/85 border border-[#38BDF8]/45 flex items-center gap-2 text-sm sm:text-base font-bold text-[#E0F2FE] truncate">
                <span className="font-arcade tracking-wider truncate">
                  {isBossStage ? `👑 BOSS · ${currentQuestion.partLabel}` : currentQuestion.partLabel}
                </span>
                {!battleOver && (
                  <span className="px-2 py-0.5 rounded-md bg-[#38BDF8]/20 border border-[#38BDF8]/50 text-[#7DD3FC] text-xs font-black tabular-nums shrink-0 font-arcade">
                    {Math.min(correctCount + 1, totalRoundQuestions)} / {totalRoundQuestions}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div
                role="radiogroup"
                aria-label="遊戲模式切換"
                className="h-10 p-1 rounded-xl bg-[#07152E]/95 border border-[#38BDF8]/45 flex items-center gap-1 shadow-inner"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={practiceMode}
                  onClick={() => {
                    if (practiceMode) return;
                    playClick();
                    setPracticeMode(true);
                    setBotCharge(0);
                    botChargeRef.current = 0;
                  }}
                  className={`h-full px-2.5 sm:px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    practiceMode
                      ? 'bg-gradient-to-b from-[#10B981] to-[#059669] text-white shadow-[0_0_12px_rgba(16,185,129,0.5)]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span>🌿</span>
                  <span className="hidden sm:inline">輕鬆練習</span>
                  <span className="sm:hidden">練習</span>
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={!practiceMode}
                  onClick={() => {
                    if (!practiceMode) return;
                    playClick();
                    setPracticeMode(false);
                    setBotCharge(0);
                    botChargeRef.current = 0;
                  }}
                  className={`h-full px-2.5 sm:px-3 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                    !practiceMode
                      ? 'bg-gradient-to-b from-[#F97316] to-[#EA580C] text-white shadow-[0_0_12px_rgba(249,115,22,0.55)]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <span>🔥</span>
                  <span className="hidden sm:inline">限時挑戰</span>
                  <span className="sm:hidden">限時</span>
                </button>
              </div>

              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? '開啟聲音' : '靜音'}
                className="w-10 h-10 rounded-xl bg-[#0B1F42]/85 border border-[#38BDF8]/60 text-[#BAE6FD] flex items-center justify-center hover:bg-[#133266] cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          </header>
        )}

        {/* ================= LAYOUT A: LEFT ROSTER + RIGHT FLANKING GEAR SPOTLIGHT + FULL-WIDTH BOTTOM STAGE TRACK ================= */}
        {screen === 'lobby' && (
          <main className="flex-1 flex flex-col justify-between gap-5 sm:gap-6 my-auto pb-2">
            {/* UPPER ROW: 2x2 HERO ROSTER (LEFT) + SPOTLIGHT HERO WITH 4 FLANKING NEON GEAR SLOTS (RIGHT) */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-5 sm:gap-7 items-center">
              {/* TOP-LEFT: CLEAN GLOWING BLUE-FRAMED 2x2 HERO ROSTER */}
              <section className="arena-panel rounded-[26px] p-4 sm:p-5 relative">
                <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
                  {HEROES.map((hero) => {
                    const isSelected = hero.id === selectedHero.id;
                    return (
                      <button
                        key={hero.id}
                        type="button"
                        onClick={() => {
                          setSelectedHero(hero);
                          playClick();
                          speakWord(hero.name);
                        }}
                        className={`group relative rounded-2xl p-2.5 pt-3.5 flex flex-col items-center justify-center overflow-hidden transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'arena-p1-selected scale-[1.02] border-2 border-[#FF5A4F]'
                            : 'border border-[#38BDF8]/40 hover:border-[#7DD3FC] hover:scale-[1.02]'
                        }`}
                        style={{
                          background: HERO_PORTRAIT_GLOW[hero.id] || HERO_PORTRAIT_GLOW.chicky,
                        }}
                      >
                        {isSelected && (
                          <div className="absolute top-0 left-0 z-20 px-2.5 py-0.5 rounded-br-xl bg-gradient-to-r from-[#EF4444] to-[#F97316] font-arcade text-xs font-bold text-white tracking-wider shadow-md">
                            P1
                          </div>
                        )}

                        <div className={`mt-2 mb-0.5 ${isSelected ? 'scale-105' : 'group-hover:scale-105'} transition-transform`}>
                          <HeroWithGear
                            id={hero.id}
                            gear={isSelected ? activeGear : []}
                            compact
                            className="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-[0_8px_14px_rgba(2,6,23,0.72)]"
                          />
                        </div>

                        <div className="mt-0.5 font-arcade text-base sm:text-lg tracking-wider text-white party-label-stroke">
                          {hero.name}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* TOP-RIGHT: SPOTLIGHT HERO FLANKED BY 4 GLOWING NEON EQUIPMENT SLOTS */}
              <section className="flex flex-col items-center justify-center text-center relative">
                <div className="w-full grid grid-cols-1 sm:grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-4">
                  {/* LEFT FLANKING GEAR COLUMN (Crown + Shades) */}
                  <div className="flex sm:flex-col items-center justify-center gap-3 sm:gap-4 order-2 sm:order-1">
                    {HERO_GEARS.slice(0, 2).map((g) => {
                      const isUnlocked = unlockedGears.includes(g.id);
                      const isWorn = activeGear.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => toggleGear(g.id)}
                          title={`${g.name}：${isUnlocked ? g.skillDesc : g.unlockHint}`}
                          className="group flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                        >
                          <div
                            className={`relative w-[74px] h-[74px] sm:w-[84px] sm:h-[84px] rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ${
                              isWorn
                                ? 'scale-105'
                                : isUnlocked
                                ? 'opacity-85 hover:opacity-100 hover:scale-105'
                                : 'opacity-65 hover:opacity-85'
                            }`}
                            style={{
                              background: isUnlocked
                                ? g.slotBg
                                : 'rgba(7, 21, 46, 0.88)',
                              borderColor: isWorn
                                ? g.neonBorder
                                : isUnlocked
                                ? `${g.neonBorder}88`
                                : 'rgba(148, 163, 184, 0.3)',
                              boxShadow: isWorn
                                ? `0 0 20px ${g.neonGlow}, inset 0 0 12px ${g.neonGlow}`
                                : isUnlocked
                                ? `0 0 10px ${g.neonGlow.replace('0.5', '0.2')}`
                                : 'none',
                            }}
                          >
                            <div className={!isUnlocked ? 'grayscale opacity-45' : ''}>
                              <GearSlotSvg id={g.id} className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]" />
                            </div>
                            {!isUnlocked ? (
                              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0F274D] border border-[#64748B] flex items-center justify-center shadow">
                                <Lock className="w-3 h-3 text-[#94A3B8]" />
                              </span>
                            ) : isWorn ? (
                              <span
                                className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full text-[10px] font-black text-[#061530] shadow"
                                style={{ background: g.neonBorder }}
                              >
                                ON
                              </span>
                            ) : null}
                          </div>
                          <div className={`text-xs font-bold leading-tight ${isWorn ? 'text-white' : 'text-[#CBD5E1]'}`}>
                            {g.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* CENTER HERO SPOTLIGHT + WINGED SHIELD + NAMEPLATE + BATTLE CTA */}
                  <div className="flex flex-col items-center justify-center order-1 sm:order-2">
                    <div className="relative flex flex-col items-center justify-center mb-1">
                      <div className="relative flex items-center justify-center">
                        <HeroSpotlightShield isBoss={isBossStage} />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="anim-idle">
                            <HeroWithGear
                              id={selectedHero.id}
                              gear={activeGear}
                              className="w-44 h-44 sm:w-52 sm:h-52 drop-shadow-[0_16px_26px_rgba(0,0,0,0.72)]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Glowing Concentric Cyber Pedestal */}
                      <div className="relative -mt-6 w-48 sm:w-56 h-7 flex items-center justify-center pointer-events-none">
                        <div className="w-full h-full rounded-full border-2 border-[#38BDF8]/80 bg-[#0EA5E9]/20 shadow-[0_0_24px_rgba(56,189,248,0.65)]" />
                        <div className="absolute w-32 sm:w-40 h-3.5 rounded-full border border-[#BAE6FD]/80 bg-[#38BDF8]/25" />
                      </div>
                    </div>

                    {/* Skewed Glowing Nameplate */}
                    <div className="w-full max-w-[270px] -mt-1">
                      <div
                        className="mx-auto px-6 py-1.5 rounded-xl border-2 border-[#38BDF8]/80 bg-gradient-to-b from-[#0F2C59]/95 to-[#07152E]/95 shadow-[0_0_20px_rgba(56,189,248,0.3)]"
                        style={{ transform: 'skewX(-10deg)' }}
                      >
                        <div
                          className="font-arcade text-3xl sm:text-4xl tracking-wider party-title-cyan leading-none py-0.5"
                          style={{ transform: 'skewX(10deg)' }}
                        >
                          {selectedHero.name}
                        </div>
                      </div>

                      {/* Transient Gear Toast (only appears when clicking a gear slot) */}
                      {gearToast && (
                        <div className="mt-2 flex justify-center">
                          <span className="px-3 py-0.5 rounded-full bg-[#0F274D] border border-[#38BDF8]/65 text-[11px] font-bold text-[#FEF08A] anim-slot-pop">
                            {gearToast}
                          </span>
                        </div>
                      )}

                      {/* Clean Two-Option Mode Selector + Primary Glossy Gold BATTLE Button */}
                      <div className="mt-3.5 flex flex-col items-center gap-3">
                        <div
                          role="radiogroup"
                          aria-label="選擇對戰模式"
                          className="w-full max-w-[260px] p-1 rounded-2xl bg-[#07152E]/95 border border-[#38BDF8]/45 grid grid-cols-2 gap-1.5 shadow-[inset_0_2px_8px_rgba(0,0,0,0.45)]"
                        >
                          <button
                            type="button"
                            role="radio"
                            aria-checked={practiceMode}
                            onClick={() => {
                              if (practiceMode) return;
                              playClick();
                              setPracticeMode(true);
                            }}
                            className={`py-2 px-2 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 ${
                              practiceMode
                                ? 'bg-gradient-to-b from-[#10B981] to-[#059669] border-[#6EE7B7] text-white shadow-[0_0_16px_rgba(16,185,129,0.5)]'
                                : 'bg-transparent border-transparent text-[#94A3B8] hover:text-white hover:bg-white/5'
                            }`}
                          >
                            🌿 輕鬆練習
                          </button>

                          <button
                            type="button"
                            role="radio"
                            aria-checked={!practiceMode}
                            onClick={() => {
                              if (!practiceMode) return;
                              playClick();
                              setPracticeMode(false);
                            }}
                            className={`py-2 px-2 rounded-xl border text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer flex items-center justify-center gap-1 ${
                              !practiceMode
                                ? 'bg-gradient-to-b from-[#F97316] to-[#EA580C] border-[#FDBA74] text-white shadow-[0_0_16px_rgba(249,115,22,0.55)]'
                                : 'bg-transparent border-transparent text-[#94A3B8] hover:text-white hover:bg-white/5'
                            }`}
                          >
                            🔥 限時挑戰
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => startBattle(1)}
                          className={`w-full max-w-[260px] py-3 px-7 rounded-2xl border-[3px] font-arcade text-3xl sm:text-4xl tracking-wider transition-all duration-200 hover:scale-105 active:translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 ${
                            isBossStage
                              ? 'border-[#2E1065] party-boss-btn-text shadow-[0_0_28px_rgba(168,85,247,0.65),0_6px_0_#3B0764]'
                              : 'border-[#451A03] party-btn-text shadow-[0_0_28px_rgba(251,191,36,0.65),0_6px_0_#92400E]'
                          }`}
                          style={{
                            transform: 'skewX(-6deg)',
                            background: isBossStage
                              ? 'linear-gradient(180deg, #D8B4FE 0%, #9333EA 52%, #6B21A8 100%)'
                              : 'linear-gradient(180deg, #FEF08A 0%, #FACC15 48%, #F59E0B 100%)',
                          }}
                        >
                          <span style={{ transform: 'skewX(6deg)' }}>
                            {isBossStage ? '👑 FIGHT BOSS' : 'BATTLE ▶'}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT FLANKING GEAR COLUMN (Wings + Aura) */}
                  <div className="flex sm:flex-col items-center justify-center gap-3 sm:gap-4 order-3">
                    {HERO_GEARS.slice(2, 4).map((g) => {
                      const isUnlocked = unlockedGears.includes(g.id);
                      const isWorn = activeGear.includes(g.id);
                      return (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => toggleGear(g.id)}
                          title={`${g.name}：${isUnlocked ? g.skillDesc : g.unlockHint}`}
                          className="group flex flex-col items-center gap-1.5 cursor-pointer focus:outline-none"
                        >
                          <div
                            className={`relative w-[74px] h-[74px] sm:w-[84px] sm:h-[84px] rounded-2xl border-2 flex items-center justify-center transition-all duration-200 ${
                              isWorn
                                ? 'scale-105'
                                : isUnlocked
                                ? 'opacity-85 hover:opacity-100 hover:scale-105'
                                : 'opacity-65 hover:opacity-85'
                            }`}
                            style={{
                              background: isUnlocked
                                ? g.slotBg
                                : 'rgba(7, 21, 46, 0.88)',
                              borderColor: isWorn
                                ? g.neonBorder
                                : isUnlocked
                                ? `${g.neonBorder}88`
                                : 'rgba(148, 163, 184, 0.3)',
                              boxShadow: isWorn
                                ? `0 0 20px ${g.neonGlow}, inset 0 0 12px ${g.neonGlow}`
                                : isUnlocked
                                ? `0 0 10px ${g.neonGlow.replace('0.5', '0.2')}`
                                : 'none',
                            }}
                          >
                            <div className={!isUnlocked ? 'grayscale opacity-45' : ''}>
                              <GearSlotSvg id={g.id} className="w-11 h-11 sm:w-12 sm:h-12 drop-shadow-[0_3px_6px_rgba(0,0,0,0.5)]" />
                            </div>
                            {!isUnlocked ? (
                              <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#0F274D] border border-[#64748B] flex items-center justify-center shadow">
                                <Lock className="w-3 h-3 text-[#94A3B8]" />
                              </span>
                            ) : isWorn ? (
                              <span
                                className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full text-[10px] font-black text-[#061530] shadow"
                                style={{ background: g.neonBorder }}
                              >
                                ON
                              </span>
                            ) : null}
                          </div>
                          <div className={`text-xs font-bold leading-tight ${isWorn ? 'text-white' : 'text-[#CBD5E1]'}`}>
                            {g.name}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>
            </div>

            {/* BOTTOM FULL-WIDTH 5-STAGE CONNECTED NEON PROGRESS TRACK (VERSION 2: GIANT ARCHED STARS + EXTRA-LARGE ENGLISH ARCADE TITLES) */}
            <section className="w-full pt-5">
              <div className="relative">
                {/* Glowing Horizontal Neon Connector Beam across all 5 nodes */}
                <div
                  className="hidden sm:block absolute left-[8%] right-[8%] top-[56%] -translate-y-1/2 h-1.5 rounded-full bg-gradient-to-r from-[#38BDF8] via-[#22D3EE] to-[#C084FC] shadow-[0_0_18px_rgba(56,189,248,0.85)] pointer-events-none"
                  aria-hidden="true"
                />

                <div className="relative z-10 grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
                  {STAGE_LIST.map((st) => {
                    const isSelected = gameMode === st.id;
                    const isBoss = st.id === 'boss';
                    const isWideWord = st.id === 'partB';
                    const stars = progress.stageStars[st.id] || 0;
                    const stageTitle = STAGE_DISPLAY_TITLE[st.id];
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => switchMode(st.id)}
                        className={`group relative pt-6 pb-3.5 px-2 rounded-2xl border-2 flex flex-col items-center justify-end transition-all duration-200 cursor-pointer ${
                          isBoss ? 'col-span-2 sm:col-span-1' : ''
                        } ${
                          isSelected
                            ? isBoss
                              ? 'bg-gradient-to-b from-[#6D28D9]/95 to-[#2E1065]/95 border-[#E9D5FF] text-white shadow-[0_0_28px_rgba(192,132,252,0.82)] -translate-y-1 scale-[1.03]'
                              : 'bg-gradient-to-b from-[#0284C7]/95 to-[#082F49]/95 border-[#BAE6FD] text-white shadow-[0_0_28px_rgba(56,189,248,0.82)] -translate-y-1 scale-[1.03]'
                            : isBoss
                            ? 'bg-[#170A33]/92 border-[#A855F7]/65 text-[#F3E8FF] hover:border-[#D8B4FE] hover:-translate-y-0.5'
                            : 'bg-[#071A38]/92 border-[#38BDF8]/60 text-[#E0F2FE] hover:border-[#7DD3FC] hover:-translate-y-0.5'
                        }`}
                      >
                        {/* Giant Arched 3 Golden Stars Perched Across the Upper Edge */}
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 flex items-end justify-center gap-0.5 pointer-events-none">
                          {[0, 1, 2].map((i) => {
                            const isCenter = i === 1;
                            const earned = i < stars;
                            return (
                              <StarIcon
                                key={i}
                                filled={earned}
                                className={`${
                                  isCenter
                                    ? 'w-10 h-10 sm:w-11 sm:h-11 -translate-y-1.5 z-10'
                                    : 'w-8 h-8 sm:w-9 sm:h-9'
                                } transition-transform duration-200 ${
                                  earned
                                    ? 'drop-shadow-[0_0_12px_rgba(250,204,21,0.9)]'
                                    : 'opacity-45 drop-shadow-[0_2px_4px_rgba(0,0,0,0.65)]'
                                }`}
                              />
                            );
                          })}
                        </div>

                        {/* Extra-Large Bold Arcade English Title */}
                        <span
                          className={`mt-2 font-arcade tracking-wider leading-none whitespace-nowrap party-label-stroke flex items-center justify-center gap-1 ${
                            isWideWord
                              ? 'text-2xl sm:text-[19px] md:text-[23px] lg:text-[26px]'
                              : 'text-2xl sm:text-[22px] md:text-[26px] lg:text-[31px]'
                          } ${isSelected ? 'text-[#FFFBEB]' : 'text-white'}`}
                        >
                          {isBoss && (
                            <span className="text-xl sm:text-2xl leading-none -mt-0.5" aria-hidden="true">
                              👑
                            </span>
                          )}
                          <span>{stageTitle}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>
          </main>
        )}

        {/* ================= STYLE 1: ARCADE BATTLE ARENA SCREEN ================= */}
        {screen === 'battle' && (
          <main
            className={`flex-1 flex flex-col justify-between gap-3 ${
              stageShake === 'heavy'
                ? 'anim-stage-heavy'
                : stageShake === 'light'
                ? 'anim-stage-light'
                : ''
            }`}
          >
            {/* SLEEK NEON FIGHTING HUD */}
            <section className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
              {/* LEFT: PLAYER 1 HUD */}
              <div className="arena-panel rounded-2xl px-2.5 sm:px-3.5 py-2 flex items-center gap-2.5">
                <div
                  className="w-11 h-11 sm:w-13 sm:h-13 rounded-full border-2 border-[#38BDF8] flex items-center justify-center overflow-hidden shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                  style={{ background: HERO_PORTRAIT_GLOW[selectedHero.id] }}
                >
                  <HeroCharacterSvg id={selectedHero.id} avatarMode className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="font-arcade font-bold text-sm sm:text-base tracking-wider text-white truncate">
                      {selectedHero.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {auraShieldLeft > 0 && !practiceMode && (
                        <span className="px-1.5 py-0.5 rounded-md bg-[#FB923C]/25 border border-[#FB923C]/80 text-[#FED7AA] text-[10px] font-bold">
                          🛡️ 護盾
                        </span>
                      )}
                      {p1Combo > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-[#F59E0B]/25 border border-[#FBBF24]/70 text-[#FDE047] font-arcade text-[11px] font-bold tabular-nums">
                          {p1Combo >= 3 ? `🔥 ×${p1Combo} MAX` : `⚡ ×${p1Combo}`}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="h-3.5 rounded-full bg-[#07152E] border border-[#38BDF8]/35 overflow-hidden relative">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(0, p1Hp)}%`,
                        background:
                          p1Hp > 35
                            ? 'linear-gradient(90deg, #38BDF8 0%, #34D399 100%)'
                            : 'linear-gradient(90deg, #F97316 0%, #EF4444 100%)',
                      }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center font-arcade text-[10px] font-bold text-white drop-shadow tabular-nums">
                      {p1Hp} / 100
                    </span>
                  </div>
                </div>
              </div>

              {/* CENTER: NEON VS / COUNTDOWN PLAQUE */}
              <div className="flex flex-col items-center justify-center px-1">
                <div
                  className={`px-3.5 py-1.5 rounded-xl border-2 font-arcade font-bold text-base sm:text-lg tracking-wider tabular-nums ${
                    !practiceMode && timeLeft <= 10
                      ? 'bg-[#7F1D1D]/85 border-[#F87171] text-[#FECACA] animate-pulse shadow-[0_0_16px_rgba(248,113,113,0.6)]'
                      : isBossStage
                      ? 'bg-[#3B0764]/85 border-[#C084FC] text-[#E9D5FF] shadow-[0_0_16px_rgba(192,132,252,0.5)]'
                      : 'bg-[#0B1F42]/90 border-[#38BDF8]/75 text-[#7DD3FC] shadow-[0_0_16px_rgba(56,189,248,0.4)]'
                  }`}
                >
                  {practiceMode ? 'VS' : `⏱ ${timeLeft}`}
                </div>
              </div>

              {/* RIGHT: OPPONENT / BOSS HUD */}
              <div className="arena-panel rounded-2xl px-2.5 sm:px-3.5 py-2 flex items-center gap-2.5 flex-row-reverse">
                <div
                  className={`w-11 h-11 sm:w-13 sm:h-13 rounded-full border-2 flex items-center justify-center overflow-hidden shrink-0 ${
                    isBossStage
                      ? 'border-[#C084FC] shadow-[0_0_14px_rgba(192,132,252,0.65)]'
                      : 'border-[#F472B6] shadow-[0_0_12px_rgba(244,114,182,0.45)]'
                  }`}
                  style={{ background: HERO_PORTRAIT_GLOW[botHero.id] || HERO_PORTRAIT_GLOW.bunny }}
                >
                  <HeroCharacterSvg id={botHero.id} avatarMode flip className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>
                <div className="flex-1 min-w-0 text-right">
                  <div className="flex items-center justify-between gap-1 mb-1 flex-row-reverse">
                    <span className="font-arcade font-bold text-sm sm:text-base tracking-wider text-white truncate">
                      {isBossStage ? '👑 ' : ''}
                      {botHero.name}
                    </span>
                    {botWarning && (
                      <span className="px-2 py-0.5 rounded-md bg-[#E11D48]/30 border border-[#FB7185] text-[#FDA4AF] text-[10px] font-black animate-pulse shrink-0">
                        ⚡ INCOMING!
                      </span>
                    )}
                  </div>
                  <div className="h-3.5 rounded-full bg-[#07152E] border border-[#38BDF8]/35 overflow-hidden relative flex justify-end">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${Math.max(0, (botHp / Math.max(1, botMaxHp)) * 100)}%`,
                        background: isBossStage
                          ? bossEnraged
                            ? 'linear-gradient(90deg, #FB7185 0%, #E11D48 100%)'
                            : 'linear-gradient(90deg, #E879F9 0%, #9333EA 100%)'
                          : 'linear-gradient(90deg, #FB7185 0%, #F43F5E 100%)',
                      }}
                    />
                    <span className="absolute inset-0 flex items-center justify-center font-arcade text-[10px] font-bold text-white drop-shadow tabular-nums">
                      {botHp} / {botMaxHp}
                    </span>
                  </div>
                  {!practiceMode && (
                    <div className="mt-1 h-1.5 rounded-full bg-[#07152E] overflow-hidden flex justify-end">
                      <div
                        className="h-full rounded-full transition-all duration-150"
                        style={{
                          width: `${Math.min(100, botCharge)}%`,
                          background: botWarning ? '#FB7185' : '#F472B6',
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* COMPACT NEON ARENA FACE-OFF STAGE */}
            <section className="relative flex items-end justify-around min-h-[125px] sm:min-h-[155px] px-4 sm:px-14">
              {moveCallout && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none anim-move-banner">
                  <div
                    className="px-4 py-1 rounded-full border border-white/60 font-arcade font-bold text-xs sm:text-sm tracking-wider text-white whitespace-nowrap shadow-[0_0_16px_rgba(56,189,248,0.5)]"
                    style={{
                      background:
                        moveCallout.tone === 'blue'
                          ? 'linear-gradient(90deg, #0EA5E9 0%, #6366F1 100%)'
                          : moveCallout.tone === 'pink'
                          ? 'linear-gradient(90deg, #F43F5E 0%, #F97316 100%)'
                          : 'linear-gradient(90deg, #F59E0B 0%, #EAB308 100%)',
                    }}
                  >
                    {moveCallout.text}
                  </div>
                </div>
              )}

              {/* LEFT HERO ON CYBER RING */}
              <div className="relative flex flex-col items-center">
                {damagePopup?.side === 'p1' && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 font-arcade font-bold text-lg sm:text-xl text-[#FB7185] anim-dmg whitespace-nowrap">
                    {damagePopup.text}
                  </div>
                )}
                <div
                  className={
                    p1Anim === 'dash'
                      ? 'anim-dash-right'
                      : p1Anim === 'clash'
                      ? 'anim-clash-right'
                      : p1Anim === 'hit'
                      ? 'anim-hit-left'
                      : 'anim-idle'
                  }
                >
                  <HeroWithGear
                    id={selectedHero.id}
                    gear={activeGear}
                    className="w-26 h-26 sm:w-34 sm:h-34 drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]"
                  />
                </div>
                <div className="w-24 sm:w-32 h-3.5 rounded-full border border-[#38BDF8]/70 bg-[#0EA5E9]/25 shadow-[0_0_14px_rgba(56,189,248,0.55)] -mt-2" />
              </div>

              {/* CENTER COMBAT FX */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none flex items-center justify-center">
                {projectile && (
                  <div
                    className={`absolute ${
                      projectile.dir === 'right' ? 'anim-fly-right' : 'anim-fly-left'
                    } ${projectile.superSize ? 'text-5xl sm:text-6xl' : 'text-3xl sm:text-4xl'} drop-shadow-[0_0_12px_rgba(255,255,255,0.6)]`}
                  >
                    {projectile.icon}
                  </div>
                )}
                {poofFx && <PoofBurstSvg label={poofFx.label} variant={poofFx.variant} />}
              </div>

              {/* RIGHT OPPONENT / BOSS ON CYBER RING */}
              <div className="relative flex flex-col items-center">
                {damagePopup?.side === 'bot' && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 font-arcade font-bold text-lg sm:text-xl text-[#FDE047] anim-dmg whitespace-nowrap">
                    {damagePopup.text}
                  </div>
                )}
                <div
                  className={
                    botAnim === 'dash'
                      ? 'anim-dash-left'
                      : botAnim === 'clash'
                      ? 'anim-clash-left'
                      : botAnim === 'hit'
                      ? 'anim-hit-right'
                      : 'anim-idle-delay'
                  }
                >
                  <HeroCharacterSvg
                    id={botHero.id}
                    flip
                    className={
                      isBossStage
                        ? `w-30 h-30 sm:w-40 sm:h-40 ${
                            bossEnraged
                              ? 'drop-shadow-[0_0_20px_rgba(244,63,94,0.8)]'
                              : 'drop-shadow-[0_0_18px_rgba(192,132,252,0.6)]'
                          }`
                        : 'w-26 h-26 sm:w-34 sm:h-34 drop-shadow-[0_10px_14px_rgba(0,0,0,0.65)]'
                    }
                  />
                </div>
                <div
                  className={`w-24 sm:w-32 h-3.5 rounded-full border -mt-2 ${
                    isBossStage
                      ? 'border-[#C084FC]/80 bg-[#9333EA]/30 shadow-[0_0_16px_rgba(192,132,252,0.65)]'
                      : 'border-[#F472B6]/70 bg-[#EC4899]/25 shadow-[0_0_14px_rgba(244,114,182,0.5)]'
                  }`}
                />
              </div>
            </section>

            {/* ================= STYLE 1: GLOWING COMMAND DECK (QUIZ PANEL) ================= */}
            <section
              className={`arena-panel w-full rounded-[26px] px-5 sm:px-8 py-5 sm:py-6 mb-1 ${
                boardShake ? 'anim-shake' : ''
              }`}
            >
              {/* 2.5s PEEK MEMORY FLASHCARD OVERLAY */}
              {peekVisible &&
                !battleOver &&
                (currentQuestion.kind === 'partA' || currentQuestion.kind === 'partC') && (
                  <div className="mb-4 px-4 py-2.5 rounded-2xl border border-[#FBBF24]/80 bg-[#F59E0B]/20 flex flex-wrap items-center justify-center gap-3 anim-slot-pop shadow-[0_0_18px_rgba(251,191,36,0.28)]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FBBF24] text-[#1E1B18] text-xs font-black">
                      👀 記住它！2.5 秒後收起
                    </span>
                    <span className="font-black text-2xl sm:text-3xl text-[#FEF08A] tracking-wide">
                      {currentQuestion.kind === 'partA'
                        ? fillData.cleanWord.toLowerCase()
                        : currentQuestion.item.fullAnswer}
                    </span>
                  </div>
                )}

              {battleOver ? (
                /* VICTORY / RETRY CARD */
                <div className="flex flex-col items-center text-center py-3 gap-3.5">
                  {battleOver === 'win' && (
                    <div className="flex items-center justify-center gap-2 anim-slot-pop">
                      {[0, 1, 2].map((i) => (
                        <StarIcon
                          key={i}
                          filled={i < earnedStars}
                          className={`w-11 h-11 sm:w-12 sm:h-12 ${
                            i < earnedStars
                              ? 'drop-shadow-[0_0_10px_rgba(250,204,21,0.7)]'
                              : 'opacity-25'
                          }`}
                        />
                      ))}
                    </div>
                  )}

                  <h2 className="m-0 font-arcade text-2xl sm:text-3xl font-bold tracking-wide text-white arena-glow-text">
                    {battleOver === 'win'
                      ? isBossStage
                        ? `🏆 ${selectedHero.name} 稱霸 WEEK 16 全卷大魔王！`
                        : earnedStars === 3
                        ? `🌟 PERFECT CLEAR! 滿星通關！`
                        : `🎉 STAGE CLEAR! 過關成功！`
                      : `💪 TRY AGAIN! 再戰一場！`}
                  </h2>

                  {newlyUnlockedGear.length > 0 && (
                    <div className="px-4 py-2 rounded-xl border border-[#FBBF24]/80 bg-[#F59E0B]/20 font-bold text-sm text-[#FEF08A] anim-combo-pop">
                      🎁 解鎖新裝備：
                      {newlyUnlockedGear
                        .map((gid) => {
                          const cfg = HERO_GEARS.find((g) => g.id === gid);
                          return cfg ? `${cfg.emoji} ${cfg.name}` : gid;
                        })
                        .join('、')}
                    </div>
                  )}

                  <p className="text-sm font-bold text-[#BAE6FD] m-0">
                    完成 <span className="text-[#FDE047]">{correctCount} / {totalRoundQuestions}</span> 題 ·
                    偷看 {peeksUsed} 次 · 提示 {hintsUsed} 次 · 失誤 {roundMistakes} 次
                  </p>

                  {reviewItems.length > 0 && (
                    <div className="px-4 py-1.5 rounded-xl bg-[#0F274D] border border-[#38BDF8]/35 text-xs sm:text-sm font-bold text-[#E0F2FE] max-w-full">
                      📝 建議複習：{reviewItems.join('、')}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
                    {battleOver === 'win' && nextStageMeta && (
                      <button
                        type="button"
                        onClick={() => startBattle(1, nextStageMeta.id)}
                        className={`px-6 py-2.5 rounded-xl border-2 font-bold text-base text-white cursor-pointer transition-transform hover:scale-105 ${
                          nextStageMeta.id === 'boss'
                            ? 'bg-gradient-to-b from-[#C084FC] to-[#7C3AED] border-[#E9D5FF] shadow-[0_0_18px_rgba(168,85,247,0.5)]'
                            : 'bg-gradient-to-b from-[#34D399] to-[#059669] border-[#A7F3D0] shadow-[0_0_18px_rgba(52,211,153,0.45)]'
                        }`}
                      >
                        下一關：{nextStageMeta.shortLabel} ▶
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => startBattle(battleOver === 'win' ? round + 1 : round)}
                      className="px-6 py-2.5 rounded-xl border-2 border-[#FEF08A] bg-gradient-to-b from-[#FEF08A] to-[#F59E0B] font-bold text-base text-[#3B1F06] cursor-pointer transition-transform hover:scale-105 shadow-[0_0_18px_rgba(251,191,36,0.45)]"
                    >
                      再玩一次 ▶
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        playClick();
                        setScreen('lobby');
                      }}
                      className="px-5 py-2.5 rounded-xl border border-[#38BDF8]/55 bg-[#0F274D] font-bold text-base text-[#E0F2FE] cursor-pointer hover:bg-[#173A70]"
                    >
                      回選角畫面
                    </button>
                  </div>
                </div>
              ) : currentQuestion.kind === 'partA' ? (
                /* ================= PART A: SPELLING ================= */
                <div className="flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-13 h-13 rounded-2xl bg-[#0F274D] border border-[#38BDF8]/45 flex items-center justify-center text-3xl select-none shadow-inner">
                        {currentQuestion.item.emoji || '⭐'}
                      </div>
                      <button
                        type="button"
                        onClick={() => speakWord(fillData.cleanWord)}
                        aria-label="再聽一次發音"
                        className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border border-[#BAE6FD] text-white flex items-center justify-center shadow-[0_0_14px_rgba(56,189,248,0.5)] hover:scale-105 active:translate-y-0.5 transition-transform cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-5 h-5 stroke-[2.5]" />
                      </button>
                      {currentQuestion.item.meaning && (
                        <span className="font-bold text-lg sm:text-xl text-white">
                          {currentQuestion.item.meaning}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={triggerPeek}
                        disabled={wordPeeksLeft <= 0 || peekVisible}
                        className="h-9 px-3 rounded-xl bg-[#F59E0B]/20 border border-[#FBBF24]/65 text-[#FEF08A] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-[#F59E0B]/35 disabled:opacity-35 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>偷看 {wordPeeksLeft}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleAutoNextHint}
                        disabled={wordHintsLeft <= 0 || activeHintTileId !== null || peekVisible}
                        className="h-9 px-3 rounded-xl bg-[#0EA5E9]/20 border border-[#38BDF8]/65 text-[#BAE6FD] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-[#0EA5E9]/35 disabled:opacity-35 cursor-pointer"
                      >
                        <Lightbulb className="w-4 h-4" />
                        <span className="tabular-nums">
                          {activeHintTileId !== null ? '已提示' : `提示 ${wordHintsLeft}`}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Exact Exam Blank Slots */}
                  <div className="flex flex-wrap items-center justify-center gap-2 py-2">
                    {fillData.prefix && <LockedArticleTile text={fillData.prefix} />}
                    {fillData.groups.map((grp, gIdx) => (
                      <div
                        key={gIdx}
                        className="flex flex-wrap items-center justify-center gap-1.5 mr-2.5 last:mr-0"
                      >
                        {grp.map((slot, cIdx) => {
                          if (!slot.blank) {
                            return (
                              <div
                                key={cIdx}
                                className="w-9 h-12 sm:w-11 sm:h-14 rounded-2xl border-2 border-[#FDE68A] bg-gradient-to-b from-[#FFFBEB] to-[#FDE68A] font-bold text-2xl sm:text-3xl text-[#3B1F06] lowercase leading-none flex items-center justify-center select-none shadow-[0_4px_0_#B45309]"
                              >
                                {slot.ch}
                              </div>
                            );
                          }
                          const ent = fillTyped[slot.blankOrder];
                          const isNext = slot.blankOrder === fillTyped.length;
                          const theme = ent
                            ? PUZZLE_THEMES[ent.themeIdx % PUZZLE_THEMES.length]
                            : null;
                          return ent && theme ? (
                            <div
                              key={cIdx}
                              className="w-10 h-12 sm:w-12 sm:h-14 rounded-2xl border-2 font-black text-2xl sm:text-3xl lowercase leading-none flex items-center justify-center anim-slot-pop select-none shadow-md"
                              style={{
                                background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                                borderColor: theme.stroke,
                                color: theme.textColor,
                              }}
                            >
                              {ent.ch}
                            </div>
                          ) : (
                            <div
                              key={cIdx}
                              className={`w-10 h-12 sm:w-12 sm:h-14 rounded-2xl border-2 border-dashed flex items-end justify-center pb-2.5 transition-all ${
                                isNext
                                  ? 'border-[#38BDF8] bg-[#0EA5E9]/20 shadow-[0_0_14px_rgba(56,189,248,0.45)]'
                                  : 'border-[#38BDF8]/35 bg-[#071630]'
                              }`}
                            >
                              <span
                                className={`w-5 h-1 rounded-full ${
                                  isNext ? 'bg-[#7DD3FC]' : 'bg-[#38BDF8]/40'
                                }`}
                              />
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>

                  {/* Luminous Letter Bank */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3 border-t border-[#38BDF8]/25">
                    {fillLetterPool.map((tile) => {
                      const theme = PUZZLE_THEMES[tile.themeIdx % PUZZLE_THEMES.length];
                      const isRescue = activeHintTileId === tile.id;
                      const isWiggle = wrongTileId === tile.id;
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          disabled={tile.used || isAnimating || peekVisible}
                          onClick={() => pickFillLetter(tile)}
                          className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl border-2 font-black text-2xl sm:text-3xl lowercase leading-none flex items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-20 disabled:scale-95 cursor-pointer select-none ${
                            isRescue && !tile.used ? 'anim-rescue-glow ring-4 ring-[#FDE047]' : ''
                          } ${isWiggle ? 'anim-tile-wiggle' : ''}`}
                          style={{
                            background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                            borderColor: isRescue ? '#FEF08A' : theme.stroke,
                            color: theme.textColor,
                            boxShadow: tile.used || peekVisible ? 'none' : `0 4px 0 ${theme.shadow}`,
                          }}
                        >
                          {tile.ch}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : currentQuestion.kind === 'partB' ? (
                /* ================= PART B: LISTEN AND CIRCLE ================= */
                <div className="flex flex-col items-center gap-4">
                  <div className="w-full flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-[#0F274D] border border-[#38BDF8]/40">
                      <span className="text-4xl select-none">{currentQuestion.item.personEmoji}</span>
                      <span className="text-3xl select-none">{currentQuestion.item.jobEmoji}</span>
                      <div className="leading-tight">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-md text-[11px] font-bold ${
                            currentQuestion.item.gender === 'he'
                              ? 'bg-[#0EA5E9]/25 text-[#7DD3FC] border border-[#38BDF8]/45'
                              : 'bg-[#EC4899]/25 text-[#FBCFE8] border border-[#F472B6]/45'
                          }`}
                        >
                          {currentQuestion.item.gender === 'he' ? '👨 He (男)' : '👩 She (女)'}
                        </span>
                        <div className="text-base sm:text-lg font-bold text-white mt-0.5">
                          {currentQuestion.item.jobTitleZh}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => speakWord(currentQuestion.item.spokenQuestion)}
                        className="h-11 px-5 rounded-xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border border-[#BAE6FD] text-white font-bold text-sm sm:text-base flex items-center gap-2 shadow-[0_0_16px_rgba(56,189,248,0.45)] hover:scale-105 cursor-pointer"
                      >
                        <Volume2 className="w-5 h-5 stroke-[2.5]" />
                        <span>再聽一次題目</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playHint();
                          setListenTranscriptOpen((v) => !v);
                        }}
                        className="h-10 px-3.5 rounded-xl bg-[#F59E0B]/20 border border-[#FBBF24]/60 text-[#FEF08A] font-bold text-xs sm:text-sm flex items-center gap-1.5 hover:bg-[#F59E0B]/30 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{listenTranscriptOpen ? '隱藏文字' : '看題目字'}</span>
                      </button>
                    </div>
                  </div>

                  {listenTranscriptOpen && (
                    <div className="px-4 py-1.5 rounded-xl bg-[#F59E0B]/20 border border-[#FBBF24]/60 font-bold text-sm sm:text-base text-[#FEF08A] anim-slot-pop">
                      🎧 「{currentQuestion.item.spokenQuestion}」
                    </div>
                  )}

                  {feedbackTip && (
                    <div
                      className={`px-4 py-1.5 rounded-xl border text-xs sm:text-sm font-bold anim-slot-pop ${
                        feedbackTip.startsWith('✅')
                          ? 'bg-[#065F46]/65 border-[#34D399] text-[#A7F3D0]'
                          : 'bg-[#881337]/65 border-[#FB7185] text-[#FECDD3]'
                      }`}
                    >
                      {feedbackTip}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-[680px]">
                    {currentQuestion.item.options.map((opt, idx) => {
                      const choiceIdx = idx as 0 | 1;
                      const st = ARENA_CHOICE_STYLES[idx % ARENA_CHOICE_STYLES.length];
                      const isPickedCorrect = selectedListenChoice === choiceIdx;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          disabled={isAnimating}
                          onClick={() => pickListenCircle(choiceIdx)}
                          className={`py-4 px-5 rounded-2xl border-2 font-bold text-xl sm:text-2xl text-white flex items-center justify-center gap-3 transition-all hover:-translate-y-0.5 cursor-pointer ${
                            isPickedCorrect
                              ? 'ring-3 ring-[#34D399] shadow-[0_0_20px_rgba(52,211,153,0.5)]'
                              : 'hover:shadow-[0_0_18px_rgba(56,189,248,0.3)]'
                          }`}
                          style={{
                            background: isPickedCorrect
                              ? 'linear-gradient(180deg, rgba(16, 185, 129, 0.45) 0%, rgba(5, 150, 105, 0.6) 100%)'
                              : st.bg,
                            borderColor: isPickedCorrect ? '#34D399' : st.border,
                          }}
                        >
                          <span
                            className="w-8 h-8 rounded-lg font-arcade font-bold text-base flex items-center justify-center shrink-0"
                            style={{
                              background: isPickedCorrect ? '#34D399' : st.badgeBg,
                              color: isPickedCorrect ? '#052E16' : st.badgeText,
                            }}
                          >
                            {opt.label}
                          </span>
                          <span>{opt.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : currentQuestion.kind === 'partC' ? (
                /* ================= PART C: ANSWER THE QUESTIONS ================= */
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#0F274D] border border-[#38BDF8]/40">
                        <span className="text-3xl select-none">{currentQuestion.item.personEmoji}</span>
                        <span className="text-2xl select-none">{currentQuestion.item.jobEmoji}</span>
                        <span className="text-sm font-bold text-[#E0F2FE]">
                          {currentQuestion.item.jobTitleZh}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 font-bold text-lg sm:text-2xl text-white">
                        <span>
                          {currentQuestion.item.number}. {currentQuestion.item.question}
                        </span>
                        <button
                          type="button"
                          onClick={() => speakWord(currentQuestion.item.question)}
                          title="朗讀問句"
                          className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border border-[#BAE6FD] text-white flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.45)] hover:scale-105 cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-4 h-4 stroke-[2.5]" />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={triggerPeek}
                        disabled={wordPeeksLeft <= 0 || peekVisible}
                        className="h-9 px-3 rounded-xl bg-[#F59E0B]/20 border border-[#FBBF24]/65 text-[#FEF08A] font-bold text-xs sm:text-sm flex items-center gap-1.5 disabled:opacity-35 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>偷看 {wordPeeksLeft}</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleAutoNextHint}
                        disabled={wordHintsLeft <= 0 || activeHintTileId !== null || peekVisible}
                        className="h-9 px-3 rounded-xl bg-[#0EA5E9]/20 border border-[#38BDF8]/65 text-[#BAE6FD] font-bold text-xs sm:text-sm flex items-center gap-1.5 disabled:opacity-35 cursor-pointer"
                      >
                        <Lightbulb className="w-4 h-4" />
                        <span className="tabular-nums">
                          {activeHintTileId !== null ? '已提示' : `提示 ${wordHintsLeft}`}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* Glowing Sentence Answer Line */}
                  <div className="flex flex-wrap items-center justify-center gap-2 py-2.5 px-3 rounded-2xl bg-[#071630] border border-[#38BDF8]/30">
                    {currentQuestion.item.answerTokens.map((_, idx) => {
                      const placed = qaPlaced[idx];
                      const isNext = idx === qaPlaced.length;
                      const theme = placed
                        ? PUZZLE_THEMES[placed.themeIdx % PUZZLE_THEMES.length]
                        : null;
                      return placed && theme ? (
                        <div
                          key={idx}
                          className="px-4 py-2 rounded-2xl border-2 font-black text-xl sm:text-2xl leading-none anim-slot-pop select-none shadow-md"
                          style={{
                            background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                            borderColor: theme.stroke,
                            color: theme.textColor,
                          }}
                        >
                          {placed.text}
                        </div>
                      ) : (
                        <div
                          key={idx}
                          className={`min-w-[84px] sm:min-w-[100px] h-11 rounded-2xl border-2 border-dashed flex items-end justify-center pb-2 px-3 ${
                            isNext
                              ? 'border-[#38BDF8] bg-[#0EA5E9]/20 shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                              : 'border-[#38BDF8]/30 bg-[#0B1F42]/70'
                          }`}
                        >
                          <span
                            className={`w-10 h-1 rounded-full ${
                              isNext ? 'bg-[#7DD3FC]' : 'bg-[#38BDF8]/35'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {feedbackTip && (
                    <div className="text-center">
                      <span className="inline-block px-4 py-1.5 rounded-xl bg-[#881337]/65 border border-[#FB7185] text-xs sm:text-sm font-bold text-[#FECDD3] anim-slot-pop">
                        {feedbackTip}
                      </span>
                    </div>
                  )}

                  {/* Word Tile Bank */}
                  <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 border-t border-[#38BDF8]/25">
                    {qaTokenPool.map((tile) => {
                      const theme = PUZZLE_THEMES[tile.themeIdx % PUZZLE_THEMES.length];
                      const isRescue = activeHintTileId === tile.id;
                      const isWiggle = wrongTileId === tile.id;
                      return (
                        <button
                          key={tile.id}
                          type="button"
                          disabled={tile.used || isAnimating || peekVisible}
                          onClick={() => pickQaToken(tile)}
                          className={`px-4 sm:px-5 h-12 rounded-2xl border-2 font-black text-lg sm:text-xl leading-none flex items-center justify-center transition-all hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-20 disabled:scale-95 cursor-pointer select-none ${
                            isRescue && !tile.used ? 'anim-rescue-glow ring-4 ring-[#FDE047]' : ''
                          } ${isWiggle ? 'anim-tile-wiggle' : ''}`}
                          style={{
                            background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                            borderColor: isRescue ? '#FEF08A' : theme.stroke,
                            color: theme.textColor,
                            boxShadow: tile.used || peekVisible ? 'none' : `0 4px 0 ${theme.shadow}`,
                          }}
                        >
                          {tile.text}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* ================= PART D: MULTIPLE CHOICE ================= */
                <div className="flex flex-col items-center gap-4">
                  <div className="w-full max-w-[740px] rounded-2xl bg-[#0B1F42]/90 border border-[#38BDF8]/40 px-4 py-3.5 flex flex-col sm:flex-row items-center gap-3.5">
                    <div className="w-14 h-14 rounded-2xl bg-[#07152E] border border-[#38BDF8]/35 flex items-center justify-center text-3xl shrink-0 select-none">
                      {currentQuestion.item.emoji}
                    </div>

                    <div className="flex-1 text-left space-y-1.5 w-full">
                      <div className="flex items-baseline gap-2 flex-wrap text-base sm:text-lg font-bold text-[#E0F2FE]">
                        <span className="px-2 py-0.5 rounded-md bg-[#FBBF24] text-[#1E1B18] font-arcade text-xs font-bold">
                          A
                        </span>
                        <span>{currentQuestion.item.speakerA}</span>
                      </div>
                      <div className="flex items-center gap-2 flex-wrap text-base sm:text-lg font-bold text-white">
                        <span className="px-2 py-0.5 rounded-md bg-[#38BDF8] text-[#082F49] font-arcade text-xs font-bold">
                          B
                        </span>
                        <span>
                          {currentQuestion.item.speakerBPrefix}
                          <span
                            className={`inline-block mx-1 px-3 py-0.5 rounded-lg border-2 font-black transition-all ${
                              selectedMcChoice !== null
                                ? 'bg-[#065F46]/70 border-[#34D399] text-[#A7F3D0]'
                                : 'bg-[#07152E] border-dashed border-[#38BDF8] text-[#7DD3FC]'
                            }`}
                          >
                            {selectedMcChoice !== null
                              ? currentQuestion.item.options[selectedMcChoice]
                              : '______'}
                          </span>
                          {currentQuestion.item.speakerBSuffix}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => speakWord(currentQuestion.item.spokenPrompt)}
                      title="朗讀對話"
                      className="w-11 h-11 rounded-xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] border border-[#BAE6FD] text-white flex items-center justify-center shadow-[0_0_14px_rgba(56,189,248,0.45)] hover:scale-105 cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-5 h-5 stroke-[2.5]" />
                    </button>
                  </div>

                  {feedbackTip && (
                    <div
                      className={`px-4 py-1.5 rounded-xl border text-xs sm:text-sm font-bold anim-slot-pop ${
                        feedbackTip.startsWith('✅')
                          ? 'bg-[#065F46]/65 border-[#34D399] text-[#A7F3D0]'
                          : 'bg-[#881337]/65 border-[#FB7185] text-[#FECDD3]'
                      }`}
                    >
                      {feedbackTip}
                    </div>
                  )}

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-[740px]">
                    {currentQuestion.item.options.map((optText, idx) => {
                      const st = ARENA_CHOICE_STYLES[idx % ARENA_CHOICE_STYLES.length];
                      const isPickedCorrect = selectedMcChoice === idx;
                      return (
                        <button
                          key={OPTION_LETTERS[idx]}
                          type="button"
                          disabled={isAnimating}
                          onClick={() => pickMultipleChoice(idx)}
                          className={`py-3.5 px-4 rounded-2xl border-2 font-bold text-lg sm:text-xl text-white flex items-center justify-center gap-2.5 transition-all hover:-translate-y-0.5 cursor-pointer ${
                            isPickedCorrect
                              ? 'ring-3 ring-[#34D399] shadow-[0_0_18px_rgba(52,211,153,0.5)]'
                              : 'hover:shadow-[0_0_16px_rgba(56,189,248,0.3)]'
                          }`}
                          style={{
                            background: isPickedCorrect
                              ? 'linear-gradient(180deg, rgba(16, 185, 129, 0.45) 0%, rgba(5, 150, 105, 0.6) 100%)'
                              : st.bg,
                            borderColor: isPickedCorrect ? '#34D399' : st.border,
                          }}
                        >
                          <span
                            className="w-7 h-7 rounded-lg font-arcade font-bold text-sm flex items-center justify-center shrink-0"
                            style={{
                              background: isPickedCorrect ? '#34D399' : st.badgeBg,
                              color: isPickedCorrect ? '#052E16' : st.badgeText,
                            }}
                          >
                            {OPTION_LETTERS[idx]}
                          </span>
                          <span>{optText}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          </main>
        )}
      </div>

      {/* ================= SETTINGS MODAL (ARENA THEME + PART A WORD BANK) ================= */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#020617]/70 backdrop-blur-[3px] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditorOpen(false);
          }}
        >
          <div className="arena-panel w-full max-w-[540px] max-h-[90vh] overflow-y-auto rounded-[26px] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FBBF24]" />
                <h2 className="m-0 font-arcade text-xl font-bold text-white">
                  遊戲設定 · 競技場與單字庫
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="w-9 h-9 rounded-xl bg-[#0F274D] border border-[#38BDF8]/45 text-[#BAE6FD] flex items-center justify-center hover:bg-[#173A70] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Arena Theme Picker (merged from former Backpack modal) */}
            <div className="mb-5 pb-4 border-b border-[#38BDF8]/25">
              <div className="text-sm font-bold text-[#7DD3FC] mb-2">⚡ 切換競技場背景</div>
              <div className="grid grid-cols-2 gap-2">
                {SCENES.map((sc, idx) => {
                  const active = idx === sceneIdx;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => {
                        playClick();
                        setSceneIdx(idx);
                      }}
                      className={`px-3 py-2 rounded-xl border font-bold text-sm flex items-center gap-2 cursor-pointer transition-all ${
                        active
                          ? 'bg-[#0EA5E9]/30 border-[#38BDF8] text-white shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                          : 'bg-[#0F274D] border-[#38BDF8]/30 text-[#BAE6FD] hover:border-[#7DD3FC]'
                      }`}
                    >
                      <span className="text-lg">{sc.emoji}</span>
                      <span>{sc.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mb-2">
              <span className="text-sm font-bold text-[#7DD3FC]">
                ✏️ Part A 單字庫設定 ({draftCount} / 15)
              </span>
            </div>

            <p className="text-sm text-[#BAE6FD] mt-0 mb-3 leading-relaxed">
              預設已載入 <strong className="text-white">115-1 IE2 Week 16 Quiz</strong> 全部考題。格式：
              <code className="px-1.5 py-0.5 rounded bg-[#0F274D] text-[#7DD3FC] border border-[#38BDF8]/35">
                英文單字 | Emoji | 中文
              </code>
            </p>

            <textarea
              value={wordDraft}
              onChange={(e) => setWordDraft(e.target.value)}
              rows={7}
              className="w-full rounded-2xl border border-[#38BDF8]/50 bg-[#07152E] p-3 text-base font-bold text-white focus:outline-none focus:border-[#7DD3FC]"
              placeholder="a veterinarian | 🐶🩺 | 獸醫"
            />

            <div className="mt-4 p-3.5 rounded-2xl bg-[#0B1F42]/80 border border-[#38BDF8]/30 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={copyShareLink}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-b from-[#38BDF8] to-[#0284C7] font-bold text-xs sm:text-sm text-white flex items-center gap-1.5 cursor-pointer hover:opacity-95"
                >
                  <Copy className="w-4 h-4" />
                  <span>{copiedBanner ? '已複製分享網址！' : '產生並複製分享網址'}</span>
                </button>

                <button
                  type="button"
                  onClick={resetDefaultWords}
                  className="px-3 py-2 rounded-xl border border-[#38BDF8]/40 bg-[#0F274D] font-bold text-xs sm:text-sm text-[#BAE6FD] flex items-center gap-1 cursor-pointer hover:bg-[#173A70]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>恢復 Week 16 預設 6 字</span>
                </button>
              </div>

              {shareUrl && (
                <input
                  readOnly
                  value={shareUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full rounded-xl border border-[#38BDF8]/40 bg-[#07152E] px-3 py-2 text-xs font-mono text-[#7DD3FC]"
                />
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-5 py-2 rounded-xl border border-[#38BDF8]/45 bg-[#0F274D] font-bold text-sm text-[#BAE6FD] cursor-pointer hover:bg-[#173A70]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => saveWords(true)}
                className="px-6 py-2 rounded-xl border border-[#A7F3D0] bg-gradient-to-b from-[#34D399] to-[#059669] font-bold text-sm text-white cursor-pointer hover:opacity-95 shadow-[0_0_14px_rgba(52,211,153,0.4)]"
              >
                儲存單字
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
