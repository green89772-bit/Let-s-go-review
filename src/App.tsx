import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Copy,
  Eye,
  Lightbulb,
  Lock,
  Plus,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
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
  CardCornerEmblem,
  HeartBadgeIcon,
  HeroCharacterSvg,
  HeroWithGear,
  PoofBurstSvg,
  StarIcon,
} from './components/HeroSvgs';
import { SceneBackdrop } from './components/SceneBackdrop';
import {
  ChooseHeroBanner,
  VineSpellBoard,
  WoodenTimerPlaque,
} from './components/WoodenFrames';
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

const CHOICE_STYLES = [
  { bg: 'linear-gradient(180deg, #FFE878 0%, #F7BC31 100%)', shadow: '#C48112' },
  { bg: 'linear-gradient(180deg, #FF9DBD 0%, #F06292 100%)', shadow: '#B53864' },
  { bg: 'linear-gradient(180deg, #87D8FF 0%, #42A8F2 100%)', shadow: '#1E70B8' },
  { bg: 'linear-gradient(180deg, #9BF08B 0%, #4DC258 100%)', shadow: '#267A2E' },
];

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
  const partA: BattleQuestion[] = activeWords.map((item, idx) => ({
    kind: 'partA',
    partLabel: `Part A 拼字 · 第 ${idx + 1} 題`,
    item,
  }));
  const partB: BattleQuestion[] = WEEK16_PART_B_LISTEN.map((item) => ({
    kind: 'partB',
    partLabel: `Part B 聽力 · 第 ${item.number} 題`,
    item,
  }));
  const partC: BattleQuestion[] = WEEK16_PART_C_QA.map((item) => ({
    kind: 'partC',
    partLabel: `Part C 問答 · 第 ${item.number} 題`,
    item,
  }));
  const partD: BattleQuestion[] = WEEK16_PART_D_MC.map((item) => ({
    kind: 'partD',
    partLabel: `Part D 選擇 · 第 ${item.number} 題`,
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

  // Persistent Stars & Wearable Gear Progress
  const [progress, setProgress] = useState<HeroProgress>(() => loadHeroProgress());
  const [earnedStars, setEarnedStars] = useState(3);
  const [newlyUnlockedGear, setNewlyUnlockedGear] = useState<GearId[]>([]);

  // Battle state
  const [round, setRound] = useState(1);
  const [p1Hp, setP1Hp] = useState(100);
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

  // Active Question State (supports Part A, B, C, D seamlessly)
  const [currentQuestion, setCurrentQuestion] = useState<BattleQuestion>(() => ({
    kind: 'partA',
    partLabel: 'Part A 拼字 · 第 1 題',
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

  // Word Editor Modal state (for Part A Spelling)
  const [editorOpen, setEditorOpen] = useState(false);
  const [wordDraft, setWordDraft] = useState('');
  const [shareUrl, setShareUrl] = useState('');
  const [copiedBanner, setCopiedBanner] = useState(false);

  const deckRef = useRef<BattleQuestion[]>([]);
  const botWarnedRef = useRef(false);
  const botChargeRef = useRef(0);
  const peekTimerRef = useRef<number | null>(null);
  const wrongTileTimerRef = useRef<number | null>(null);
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
    };
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMutedState(next);
    setMuted(next);
  };

  const toggleGear = (gearId: GearId) => {
    if (!unlockedGears.includes(gearId)) return;
    playClick();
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
      setWordHintsLeft(2);
      setWordPeeksLeft(1);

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
    [clearPeekAndWiggle]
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
    [selectedHero, words, gameMode, setupQuestion]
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

  // Countdown Timer (paused in gentle Practice Mode!)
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

  // Evaluate timeout (Challenge mode only)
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

  // Live Real-Time Bot Attack Loop (Challenge Mode ONLY)
  const triggerBotLiveStrike = useCallback(() => {
    if (battleOver || practiceMode) return;
    playWrongBoing();
    const dmg = isBossStage ? (bossEnraged ? 10 : 8) : 6 + Math.floor(botHero.pwr / 2);
    setBotCharge(0);
    botChargeRef.current = 0;
    botWarnedRef.current = false;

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
  }, [battleOver, practiceMode, botHero, isBossStage, bossEnraged]);

  useEffect(() => {
    if (screen !== 'battle' || battleOver || editorOpen || practiceMode) return;
    const tickMs = 150;
    const stepPerTick =
      currentQuestion.kind === 'partA' || currentQuestion.kind === 'partC'
        ? bossEnraged
          ? 1.15
          : 0.95
        : 1.45;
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
    isAnimating,
    triggerBotLiveStrike,
  ]);

  // Correct Answer -> Escalating Moves / Clash Parry / Guaranteed full-deck K.O.!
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
        const minHpToKeep = questionsRemaining * (isBossStage ? 10 : 12);
        const maxAllowedDmg = Math.max(8, botHp - minHpToKeep);
        totalDmg = Math.min(maxAllowedDmg, Math.max(8, avgChunk + comboBonus + clashBonus));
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
          text: `🛡️ PARRY COUNTER! ${selectedHero.moves[tier - 1]}`,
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
        setPoofFx({ label: isFinalQuestion ? 'FINAL K.O.!' : 'SUPER POOF!', variant: 'super' });
        setMoveCallout({
          text: `🔥 ${selectedHero.name}: ${selectedHero.moves[2]}`,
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
        setPoofFx({ label: nextCombo === 2 ? 'BOOM!' : 'POOF!', variant: 'normal' });
        setMoveCallout({
          text: `${selectedHero.name}: ${selectedHero.moves[tier - 1]}`,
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
      gameMode,
      loadDeckHead,
      recordVictoryRewards,
    ]
  );

  // Gentle wrong-tap feedback for instant-lock tile modes (Part A & Part C)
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
        setP1Hp((prev) => Math.max(10, prev - 5));
        setDamagePopup({ side: 'p1', text: '-5 HP' });
        window.setTimeout(() => setDamagePopup(null), 500);
      }
    },
    [
      practiceMode,
      slotMissCount,
      currentQuestion,
      fillData.cleanWord,
      markForReview,
      getReviewLabel,
    ]
  );

  // Wrong choice handler for Part B (Listen & Circle) & Part D (Multiple Choice)
  const handleWrongChoice = useCallback(
    (tipMessage: string, replayAudioText: string) => {
      if (isAnimating || battleOver) return;
      setIsAnimating(true);
      playWrongBoing();
      setRoundMistakes((m) => m + 1);
      setP1Combo(0);
      setBoardShake(true);
      setFeedbackTip(tipMessage);
      markForReview(getReviewLabel(currentQuestion));

      if (!practiceMode) {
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
      p1Hp,
      botHero.attackIcon,
      currentQuestion,
      markForReview,
      getReviewLabel,
    ]
  );

  // 2.5s Peek Memory Flashcard for Part A & Part C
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

  // Part A: Instant-Lock Fill-in-the-Blank letter tap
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

  // Part B: Listen & Circle choice tap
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
        handleWrongChoice(`💡 小提示：${q.hintZh}`, q.spokenQuestion);
      }
    },
    [isAnimating, battleOver, currentQuestion, handleCorrectAnswer, handleWrongChoice]
  );

  // Part C: Q&A Sentence Builder word-tile tap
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
              ? "💡 題目問 What's his job?（男生的），所以要用 He's 喔！"
              : "💡 題目問 What's her job?（女生的），所以要用 She's 喔！";
        } else if (nextIdx === 1 && (tile.text === 'a' || tile.text === 'an')) {
          tip =
            expected === 'an'
              ? '💡 astronaut 是母音 a 開頭，前面要配 an 喔！'
              : '💡 這個職業是子音開頭，前面要配 a 喔！';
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

  // Part D: Multiple Choice A/B/C/D tap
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
        handleWrongChoice(`💡 小提示：${q.hintZh}`, q.speakerA);
      }
    },
    [isAnimating, battleOver, currentQuestion, handleCorrectAnswer, handleWrongChoice]
  );

  // Thinking-first Hint Light (Part A & Part C)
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

  // Keyboard support for Part A Spelling
  useEffect(() => {
    if (screen !== 'battle' || editorOpen || battleOver || isAnimating || peekVisible) return;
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

  const cycleScene = () => {
    playClick();
    setSceneIdx((prev) => (prev + 1) % SCENES.length);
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

  const boardTitle = battleOver
    ? battleOver === 'win'
      ? isBossStage
        ? '👑 Week 16 全卷通關！ 👑'
        : '🏆 闖關成功！'
      : 'TIME UP · GREAT TRY!'
    : isBossStage
    ? `👑 ${currentQuestion.partLabel}`
    : currentQuestion.partLabel;

  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      <SceneBackdrop scene={currentScene.id} />

      <div className="relative z-10 w-full max-w-[1140px] mx-auto px-3 sm:px-6 py-3 sm:py-4 flex-1 flex flex-col">
        {/* Top Utility Row */}
        <header className="flex items-center justify-between gap-2 mb-1 sm:mb-2 flex-wrap">
          <div className="flex items-center gap-2">
            {screen === 'battle' ? (
              <button
                type="button"
                onClick={() => {
                  playClick();
                  clearPeekAndWiggle();
                  setScreen('lobby');
                }}
                aria-label="Back to hero selection"
                title="回首頁選角"
                className="w-11 h-11 rounded-full border-[3px] border-[#5A3418] flex items-center justify-center text-white transition-transform hover:scale-105 active:translate-y-0.5 cursor-pointer"
                style={{
                  background: 'linear-gradient(180deg, #9EE5FF 0%, #55BBE8 100%)',
                  boxShadow: '0 4px 0 #3C7C9E',
                }}
              >
                <ArrowLeft className="w-5 h-5 stroke-[3]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={cycleScene}
                title="切換場景"
                className="h-11 px-3.5 rounded-full border-[3px] border-[#5A3418] flex items-center gap-1.5 font-bold text-sm text-[#4A2E1B] transition-transform hover:scale-105 active:translate-y-0.5 cursor-pointer whitespace-nowrap"
                style={{
                  background: 'linear-gradient(180deg, #B5EEFF 0%, #7CD2F5 100%)',
                  boxShadow: '0 4px 0 #3E82A3',
                }}
              >
                <span className="text-base">{currentScene.emoji}</span>
                <span className="hidden sm:inline">{currentScene.name}</span>
              </button>
            )}

            {screen === 'battle' && (
              <button
                type="button"
                onClick={cycleScene}
                className="h-10 px-3 rounded-full border-[3px] border-[#5A3418] flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#4A2E1B] transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
                style={{
                  background: 'linear-gradient(180deg, #FFFDF7 0%, #FFECC4 100%)',
                  boxShadow: '0 3px 0 #5A3418',
                }}
              >
                <span>{currentScene.emoji}</span>
                <span className="hidden md:inline">{currentScene.name}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              className="w-10 h-10 rounded-full border-[3px] border-[#5A3418] flex items-center justify-center text-[#5A3418] transition-transform hover:scale-105 cursor-pointer"
              style={{
                background: 'linear-gradient(180deg, #FFFDF7 0%, #FFE9BA 100%)',
                boxShadow: '0 3px 0 #5A3418',
              }}
            >
              {muted ? <VolumeX className="w-4 h-4 stroke-[2.8]" /> : <Volume2 className="w-4 h-4 stroke-[2.8]" />}
            </button>

            {/* Gentle Practice vs Timed Challenge quick toggle */}
            <button
              type="button"
              onClick={() => {
                playClick();
                setPracticeMode((prev) => !prev);
                setBotCharge(0);
                botChargeRef.current = 0;
              }}
              title="切換練習模式與限時挑戰模式"
              className="h-10 px-3 rounded-full border-[3px] border-[#5A3418] font-extrabold text-xs sm:text-sm flex items-center gap-1 transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
              style={
                practiceMode
                  ? {
                      background: 'linear-gradient(180deg, #C8F7B5 0%, #7ED957 100%)',
                      color: '#234D18',
                      boxShadow: '0 3px 0 #3C7A26',
                    }
                  : {
                      background: 'linear-gradient(180deg, #FFD194 0%, #FF8B5E 100%)',
                      color: '#5A1E0C',
                      boxShadow: '0 3px 0 #9E3A1A',
                    }
              }
            >
              <span>{practiceMode ? '🌿 輕鬆練習' : '🔥 限時挑戰'}</span>
            </button>
          </div>

          {screen === 'battle' && (
            <div className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-[#FFFDF7]/90 border-[3px] border-[#5A3418] shadow-[0_3px_0_#5A3418]">
              {STAGE_LIST.map((st) => {
                const active = gameMode === st.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => switchMode(st.id)}
                    className={`px-2.5 py-1 rounded-full text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? st.id === 'boss'
                          ? 'bg-gradient-to-b from-[#D58CFF] to-[#9333EA] text-white border-2 border-[#4C1D95]'
                          : 'bg-[#FFD84D] text-[#4A2E1B] border-2 border-[#5A3418]'
                        : 'text-[#6E4B2E] hover:bg-[#FFF0CC]'
                    }`}
                  >
                    {st.emoji} {st.shortLabel}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={openEditor}
            title="編輯 Part A 單字庫"
            className="relative h-11 pl-2 pr-2.5 rounded-full border-[3px] border-[#8A5416] flex items-center gap-2 transition-transform hover:scale-105 active:translate-y-0.5 cursor-pointer whitespace-nowrap"
            style={{
              background: 'linear-gradient(180deg, #FFFDF7 0%, #FFEAB3 100%)',
              boxShadow: '0 4px 0 #8A5416',
            }}
          >
            <span
              className="w-8 h-8 rounded-full border-[2.5px] border-[#7A440C] flex items-center justify-center text-base font-black text-[#7A440C]"
              style={{ background: 'linear-gradient(180deg, #FFE86E 0%, #F5B027 100%)' }}
            >
              📝
            </span>
            <span className="font-extrabold text-sm text-[#5A3418] tabular-nums">
              Part A ({words.length})
            </span>
            <span
              className="w-6 h-6 rounded-full border-2 border-[#8A5416] flex items-center justify-center text-[#5A3418]"
              style={{ background: 'linear-gradient(180deg, #FFE47A 0%, #F4AE2C 100%)' }}
            >
              <Plus className="w-3.5 h-3.5 stroke-[3.2]" />
            </span>
          </button>
        </header>

        {/* ================= LOBBY SCREEN ================= */}
        {screen === 'lobby' && (
          <main className="flex-1 flex flex-col items-center justify-between py-1">
            <ChooseHeroBanner />

            {/* 5-Stage Complete Week 16 Quiz Path with Earned Stars */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-2.5 w-full max-w-[1000px] mb-3 px-1">
              {STAGE_LIST.map((st) => {
                const isSelected = gameMode === st.id;
                const stars = progress.stageStars[st.id] || 0;
                const isBoss = st.id === 'boss';
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => switchMode(st.id)}
                    className={`px-2.5 py-2 rounded-2xl border-[3px] flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                      isSelected
                        ? isBoss
                          ? 'scale-[1.03] text-white border-[#4C1D95]'
                          : 'scale-[1.03] text-[#4A2E1B] border-[#5A3418]'
                        : isBoss
                        ? 'bg-[#FAF0FF]/95 text-[#6D28D9] border-[#7C3AED]/70 hover:bg-[#F3E0FF]'
                        : 'bg-[#FFFDF7]/92 text-[#6E4B2E] border-[#5A3418]/75 hover:bg-[#FFF6DE]'
                    } ${isBoss ? 'col-span-2 sm:col-span-1' : ''}`}
                    style={
                      isSelected
                        ? isBoss
                          ? {
                              background: 'linear-gradient(180deg, #D58CFF 0%, #9333EA 100%)',
                              boxShadow: '0 4px 0 #4C1D95, 0 0 16px rgba(168,85,247,0.45)',
                            }
                          : {
                              background: 'linear-gradient(180deg, #FFE878 0%, #FFC238 100%)',
                              boxShadow: '0 4px 0 #5A3418',
                            }
                        : { boxShadow: '0 3px 0 rgba(90,52,24,0.28)' }
                    }
                  >
                    <span
                      className={`font-extrabold text-sm sm:text-[15px] whitespace-nowrap ${
                        isSelected && isBoss ? 'text-stroke-brown-sm' : ''
                      }`}
                    >
                      {st.label}
                    </span>
                    <span
                      className={`text-[11px] font-bold ${
                        isSelected && isBoss ? 'text-[#F3E8FF]' : 'opacity-80'
                      }`}
                    >
                      {st.subtitle}
                    </span>
                    <span className="flex items-center gap-0.5 mt-0.5">
                      {[0, 1, 2].map((idx) => (
                        <StarIcon key={idx} filled={idx < stars} className="w-3.5 h-3.5" />
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Hero Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 w-full max-w-[960px] px-1 my-auto py-1">
              {HEROES.map((hero) => {
                const isSelected = hero.id === selectedHero.id;
                return (
                  <div key={hero.id} className="relative pt-5 pb-6 flex flex-col">
                    {isSelected && (
                      <div
                        className="absolute top-0 left-1/2 -translate-x-1/2 z-20 px-4 py-0.5 rounded-t-xl border-[3px] border-b-0 border-[#A6651A] font-extrabold text-xs tracking-wide text-white text-stroke-brown-sm whitespace-nowrap"
                        style={{
                          background: 'linear-gradient(90deg, #FFD366 0%, #FFA3A8 100%)',
                        }}
                      >
                        PLAYER 1
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedHero(hero);
                        playClick();
                        speakWord(hero.name);
                      }}
                      className={`relative w-full text-left rounded-[22px] p-2 transition-all duration-200 cursor-pointer flex-1 flex flex-col ${
                        isSelected
                          ? 'hero-selected-glow -translate-y-1.5 scale-[1.03]'
                          : 'hero-card-shadow hover:-translate-y-1'
                      }`}
                      style={{
                        background: hero.cardBg,
                        border: `4px solid ${isSelected ? '#E89B1E' : hero.cardBorder}`,
                      }}
                    >
                      <div
                        className="relative rounded-[14px] border-[2.5px] p-2 flex flex-col items-center justify-center overflow-visible"
                        style={{
                          background: hero.cardInnerBg,
                          borderColor: `${hero.cardBorder}88`,
                        }}
                      >
                        <div className="absolute top-1.5 left-1.5 opacity-90">
                          <CardCornerEmblem type={hero.cornerIcon} />
                        </div>
                        <div className="absolute top-1.5 right-1.5 opacity-90">
                          <CardCornerEmblem type={hero.cornerIcon} />
                        </div>
                        <div className={`my-1 ${isSelected ? 'anim-idle' : ''}`}>
                          <HeroWithGear
                            id={hero.id}
                            gear={isSelected ? activeGear : []}
                            className="w-26 h-26 sm:w-30 sm:h-30 drop-shadow-sm"
                          />
                        </div>
                      </div>

                      <div className="relative -mt-3.5 mx-1 z-10 flex items-center justify-center">
                        <div
                          className="w-full py-1 px-3 rounded-xl border-[2.5px] border-[#5A3418] text-center font-extrabold text-lg sm:text-xl tracking-wide text-white text-stroke-brown-sm"
                          style={{
                            background: hero.ribbonBg,
                            boxShadow: `0 3px 0 ${hero.ribbonShadow}`,
                          }}
                        >
                          {hero.name}
                        </div>
                      </div>

                      <div className="mt-2 px-1.5 pb-1 flex items-center justify-between gap-1">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1">
                            <span className="text-[11px] font-extrabold text-[#5A3418] w-11">POWER</span>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <StarIcon key={i} filled={i < hero.pwr} className="w-3.5 h-3.5" />
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="text-[11px] font-extrabold text-[#5A3418] w-11">SPEED</span>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <StarIcon key={i} filled={i < hero.spd} className="w-3.5 h-3.5" />
                              ))}
                            </div>
                          </div>
                        </div>
                        <HeartBadgeIcon className="w-6 h-6 shrink-0" />
                      </div>
                    </button>

                    {isSelected && (
                      <div
                        className="absolute bottom-0.5 left-1/2 -translate-x-1/2 z-20 px-4 py-0.5 rounded-b-xl border-[3px] border-t-0 border-[#5E6AA8] font-extrabold text-xs tracking-wide text-white text-stroke-brown-sm whitespace-nowrap"
                        style={{
                          background: 'linear-gradient(90deg, #74C6FF 0%, #B794F4 100%)',
                        }}
                      >
                        PLAYER 1
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Wearable Hero Gear Wardrobe Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 px-3 py-2 rounded-2xl bg-[#FFFDF7]/85 border-[3px] border-[#8A5416]/75 shadow-sm mb-2">
              <span className="text-xs sm:text-sm font-black text-[#5A3418] mr-1">
                🎒 英雄裝備（勝場 {progress.totalWins}）:
              </span>
              {HERO_GEARS.map((g) => {
                const isUnlocked = unlockedGears.includes(g.id);
                const isWorn = activeGear.includes(g.id);
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => toggleGear(g.id)}
                    disabled={!isUnlocked}
                    title={isUnlocked ? `點擊穿戴／脫下 ${g.name}` : g.unlockHint}
                    className={`px-2.5 py-1 rounded-xl border-2 text-xs font-extrabold flex items-center gap-1 transition-all ${
                      isUnlocked
                        ? isWorn
                          ? 'bg-[#FFE878] border-[#8A5416] text-[#4A2E1B] shadow-[0_2px_0_#8A5416] cursor-pointer scale-105'
                          : 'bg-white border-[#C99A60] text-[#6E4B2E] hover:bg-[#FFF6DE] cursor-pointer'
                        : 'bg-[#EFE8DC]/75 border-[#C4B49A] text-[#9A8A72] cursor-not-allowed'
                    }`}
                  >
                    <span>{g.emoji}</span>
                    <span>{g.name}</span>
                    {!isUnlocked && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] opacity-85">
                        <Lock className="w-3 h-3" />
                        {g.unlockHint.replace('解鎖', '')}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Primary BATTLE / FIGHT BOSS CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 mt-1 pb-2">
              <button
                type="button"
                onClick={() => startBattle(1)}
                className={`relative group px-9 sm:px-12 py-3 sm:py-3.5 rounded-[22px] border-[4px] font-extrabold text-2xl sm:text-3xl tracking-wider text-[#FFFBE6] text-stroke-brown flex items-center gap-3 transition-transform hover:scale-105 active:translate-y-1 cursor-pointer ${
                  isBossStage ? 'border-[#4C1D95]' : 'border-[#8F4E0A]'
                }`}
                style={
                  isBossStage
                    ? {
                        background: 'linear-gradient(180deg, #E2A3FF 0%, #9D4EDD 52%, #7B2CBF 100%)',
                        boxShadow:
                          '0 7px 0 #4C1D95, 0 12px 26px rgba(123, 44, 191, 0.45), inset 0 3px 0 rgba(255, 255, 255, 0.55)',
                      }
                    : {
                        background: 'linear-gradient(180deg, #FFF08C 0%, #FFC833 52%, #F59E12 100%)',
                        boxShadow:
                          '0 7px 0 #A85B08, 0 12px 24px rgba(168, 91, 8, 0.35), inset 0 3px 0 rgba(255, 255, 255, 0.7)',
                      }
                }
              >
                <span>{isBossStage ? '👑 開始全卷魔王戰!' : 'BATTLE!'}</span>
                <span className="inline-flex items-center justify-center text-[#FFFBE6] drop-shadow">▶</span>
              </button>
              <span className="font-extrabold text-base sm:text-lg tracking-wide text-white text-stroke-brown-sm">
                {practiceMode ? '🌿 輕鬆練習 · 全部答完就獲勝!' : '🔥 限時挑戰 · TAP TO FIGHT!'}
              </span>
            </div>
          </main>
        )}

        {/* ================= BATTLE ARENA SCREEN ================= */}
        {screen === 'battle' && (
          <main
            className={`flex-1 flex flex-col justify-between gap-2 sm:gap-3 ${
              stageShake === 'heavy'
                ? 'anim-stage-heavy'
                : stageShake === 'light'
                ? 'anim-stage-light'
                : ''
            }`}
          >
            {/* TOP BATTLE HUD */}
            <section className="grid grid-cols-[1fr_auto_1fr] items-start gap-2 sm:gap-4 pt-1">
              {/* LEFT: PLAYER 1 HUD */}
              <div className="flex items-center gap-2 sm:gap-3">
                <div
                  className="relative z-10 w-16 h-16 sm:w-22 sm:h-22 rounded-full border-[4px] shrink-0 flex items-center justify-center overflow-hidden shadow-md"
                  style={{
                    background: selectedHero.hudRingBg,
                    borderColor: selectedHero.hudRingBorder,
                  }}
                >
                  <div className="w-[86%] h-[86%] rounded-full bg-[#FFF7D6] border-2 border-[#5A3418]/40 flex items-center justify-center overflow-hidden">
                    <HeroCharacterSvg id={selectedHero.id} avatarMode className="w-14 h-14 sm:w-20 sm:h-20" />
                  </div>
                </div>

                <div className="flex-1 min-w-0 -ml-3 sm:-ml-4 pl-3 sm:pl-4">
                  <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mb-1">
                    <span className="font-extrabold text-base sm:text-xl text-white text-stroke-brown-sm tracking-wide truncate">
                      {selectedHero.name}
                    </span>
                    <div className="hidden sm:flex items-center gap-0.5">
                      {Array.from({ length: selectedHero.stars }).map((_, i) => (
                        <StarIcon key={i} filled className="w-4 h-4" />
                      ))}
                    </div>
                  </div>
                  <div
                    className="rounded-full p-1 border-[3px] border-[#8A5016]"
                    style={{
                      background: selectedHero.hudBarBg,
                      boxShadow: '0 3px 0 rgba(90,52,24,0.35)',
                    }}
                  >
                    <div className="h-4 sm:h-5 rounded-full bg-[#6A3B1E]/65 overflow-hidden relative">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-[#FFF099]/90 transition-all duration-700 ease-out"
                        style={{ width: `${Math.max(0, p1Hp)}%` }}
                      />
                      <div
                        className="relative h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${Math.max(0, p1Hp)}%`,
                          background:
                            p1Hp > 35
                              ? 'linear-gradient(180deg, #9BF06B 0%, #4DC248 100%)'
                              : 'linear-gradient(180deg, #FF9E75 0%, #EB4D3D 100%)',
                        }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-white drop-shadow tabular-nums">
                        {p1Hp} / 100
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1 pl-1">
                    <HeartBadgeIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <div className="flex-1 max-w-[140px] h-2.5 sm:h-3 rounded-full bg-[#7A4A24]/60 border-2 border-[#6B3E1D] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${Math.min(100, (p1Combo / 3) * 100)}%`,
                          background:
                            p1Combo >= 3
                              ? 'linear-gradient(90deg, #FFE052 0%, #FF7849 100%)'
                              : 'linear-gradient(90deg, #98ED6B 0%, #FFE052 100%)',
                        }}
                      />
                    </div>
                    {p1Combo > 0 && (
                      <span className="text-xs font-black text-[#FFE866] text-stroke-brown-sm tabular-nums whitespace-nowrap">
                        {p1Combo >= 3 ? `🔥 ×${p1Combo} MAX` : `⚡ ×${p1Combo}`}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* CENTER: ROUND / BOSS STAGE + WOODEN TIMER + VS */}
              <div className="flex flex-col items-center">
                <WoodenTimerPlaque
                  round={round}
                  timeLeft={timeLeft}
                  label={isBossStage ? '👑 WEEK 16 BOSS' : 'WEEK 16 QUIZ'}
                  bossMode={isBossStage}
                  practiceMode={practiceMode}
                />
                <div className="mt-1.5 select-none leading-none flex items-center font-black text-3xl sm:text-4xl tracking-tight">
                  <span
                    className="inline-block -rotate-6 text-[#FF6B8B]"
                    style={{
                      WebkitTextStroke: '3px #FFFFFF',
                      paintOrder: 'stroke fill',
                      filter: 'drop-shadow(0 3px 0 #5A3418)',
                    }}
                  >
                    V
                  </span>
                  <span
                    className="inline-block rotate-6 -ml-1 text-[#45C7F2]"
                    style={{
                      WebkitTextStroke: '3px #FFFFFF',
                      paintOrder: 'stroke fill',
                      filter: 'drop-shadow(0 3px 0 #5A3418)',
                    }}
                  >
                    S
                  </span>
                </div>
              </div>

              {/* RIGHT: BOT / BOSS OPPONENT HUD */}
              <div className="flex items-center gap-2 sm:gap-3 flex-row-reverse">
                <div
                  className="relative z-10 w-16 h-16 sm:w-22 sm:h-22 rounded-full border-[4px] shrink-0 flex items-center justify-center overflow-hidden shadow-md"
                  style={{
                    background: botHero.hudRingBg,
                    borderColor: botHero.hudRingBorder,
                  }}
                >
                  <div className="w-[86%] h-[86%] rounded-full bg-[#FFF5F9] border-2 border-[#5A3418]/40 flex items-center justify-center overflow-hidden">
                    <HeroCharacterSvg id={botHero.id} avatarMode flip className="w-14 h-14 sm:w-20 sm:h-20" />
                  </div>
                </div>

                <div className="flex-1 min-w-0 -mr-3 sm:-mr-4 pr-3 sm:pr-4 text-right">
                  <div className="flex items-center justify-end gap-1.5 sm:gap-2 flex-wrap mb-1">
                    {isBossStage ? (
                      <span className="px-2 py-0.5 rounded-full bg-gradient-to-b from-[#FFE066] to-[#F59E0B] border-2 border-[#5A3418] text-[10px] sm:text-xs font-black text-[#5A3418]">
                        👑 BOSS
                      </span>
                    ) : (
                      <div className="hidden sm:flex items-center gap-0.5">
                        {Array.from({ length: botHero.stars }).map((_, i) => (
                          <StarIcon key={i} filled className="w-4 h-4" />
                        ))}
                      </div>
                    )}
                    <span className="font-extrabold text-base sm:text-xl text-white text-stroke-brown-sm tracking-wide truncate">
                      {botHero.name}
                    </span>
                  </div>
                  <div
                    className="rounded-full p-1 border-[3px]"
                    style={{
                      background: botHero.hudBarBg,
                      borderColor: isBossStage ? '#4C1D95' : '#964264',
                      boxShadow: '0 3px 0 rgba(90,52,24,0.35)',
                    }}
                  >
                    <div className="h-4 sm:h-5 rounded-full bg-[#6A3B1E]/65 overflow-hidden relative flex justify-end">
                      <div
                        className="absolute inset-y-0 right-0 rounded-full bg-[#FFF099]/90 transition-all duration-700 ease-out"
                        style={{ width: `${Math.max(0, (botHp / Math.max(1, botMaxHp)) * 100)}%` }}
                      />
                      <div
                        className="relative h-full rounded-full transition-all duration-200"
                        style={{
                          width: `${Math.max(0, (botHp / Math.max(1, botMaxHp)) * 100)}%`,
                          background: isBossStage
                            ? bossEnraged
                              ? 'linear-gradient(180deg, #FF7B54 0%, #D9264E 100%)'
                              : 'linear-gradient(180deg, #D58CFF 0%, #9333EA 100%)'
                            : botHp > 35
                            ? 'linear-gradient(180deg, #9BF06B 0%, #4DC248 100%)'
                            : 'linear-gradient(180deg, #FF9E75 0%, #EB4D3D 100%)',
                        }}
                      />
                      <span className="absolute inset-0 flex items-center justify-center text-[11px] font-extrabold text-white drop-shadow tabular-nums">
                        {botHp} / {botMaxHp}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-1.5 mt-1 pr-1">
                    {practiceMode ? (
                      <span className="text-[11px] font-black text-[#D4FFBA] text-stroke-brown-sm whitespace-nowrap">
                        🌿 安心練習中
                      </span>
                    ) : (
                      <>
                        {botWarning && (
                          <span className="text-xs font-black text-[#FF859D] text-stroke-brown-sm animate-pulse whitespace-nowrap">
                            ⚡ INCOMING!
                          </span>
                        )}
                        <div className="flex-1 max-w-[140px] h-2.5 sm:h-3 rounded-full bg-[#7A4A24]/60 border-2 border-[#6B3E1D] overflow-hidden flex justify-end">
                          <div
                            className="h-full rounded-full transition-all duration-150"
                            style={{
                              width: `${Math.min(100, botCharge)}%`,
                              background: botWarning
                                ? 'linear-gradient(90deg, #FF5E5B 0%, #FFD447 100%)'
                                : 'linear-gradient(90deg, #FF9AB8 0%, #FF6B8B 100%)',
                            }}
                          />
                        </div>
                      </>
                    )}
                    <HeartBadgeIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  </div>
                </div>
              </div>
            </section>

            {/* CENTER FACE-OFF STAGE */}
            <section className="relative flex items-end justify-around min-h-[145px] sm:min-h-[185px] px-2 sm:px-12 pb-1">
              {moveCallout && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 pointer-events-none anim-move-banner">
                  <div
                    className="px-4 py-1 rounded-full border-[3px] border-[#5A3418] font-black text-xs sm:text-base text-white text-stroke-brown-sm whitespace-nowrap shadow-md"
                    style={{
                      background:
                        moveCallout.tone === 'blue'
                          ? 'linear-gradient(90deg, #4CC4FF 0%, #7C8CFF 100%)'
                          : moveCallout.tone === 'pink'
                          ? 'linear-gradient(90deg, #FF7A99 0%, #FF9B6B 100%)'
                          : 'linear-gradient(90deg, #FFD34D 0%, #FF8A3D 100%)',
                    }}
                  >
                    {moveCallout.text}
                  </div>
                </div>
              )}

              {/* LEFT HERO WITH WEARABLE GEAR */}
              <div className="relative flex flex-col items-center">
                {p1Combo >= 2 && !battleOver && (
                  <div
                    key={p1Combo}
                    className="absolute -left-2 sm:-left-10 top-2 z-20 px-2.5 py-0.5 rounded-xl border-[2.5px] border-[#5A3418] bg-gradient-to-b from-[#FFE866] to-[#FF9D2E] font-black text-xs sm:text-sm text-white text-stroke-brown-sm anim-combo-pop whitespace-nowrap"
                  >
                    {p1Combo} COMBO!
                  </div>
                )}
                {damagePopup?.side === 'p1' && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 font-black text-xl sm:text-2xl text-[#FF5E5B] text-stroke-brown-sm anim-dmg whitespace-nowrap">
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
                    className="w-30 h-30 sm:w-40 sm:h-40 drop-shadow-[0_10px_8px_rgba(60,35,15,0.22)]"
                  />
                </div>
                <div className="w-24 sm:w-32 h-4 rounded-full bg-[#3E6B29]/28 -mt-3 blur-[1px]" />
              </div>

              {/* CENTER FX */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none flex items-center justify-center">
                {projectile && (
                  <div
                    className={`absolute ${
                      projectile.dir === 'right' ? 'anim-fly-right' : 'anim-fly-left'
                    } ${projectile.superSize ? 'text-6xl sm:text-7xl' : 'text-4xl sm:text-5xl'} drop-shadow-md`}
                  >
                    {projectile.icon}
                  </div>
                )}
                {poofFx && <PoofBurstSvg label={poofFx.label} variant={poofFx.variant} />}
              </div>

              {/* RIGHT OPPONENT / BOSS */}
              <div className="relative flex flex-col items-center">
                {bossEnraged && !botWarning && !battleOver && (
                  <div className="absolute -top-3 right-0 sm:-right-4 z-20 px-2.5 py-0.5 rounded-full border-[2.5px] border-[#5A3418] bg-gradient-to-b from-[#FF8B3D] to-[#E11D48] font-black text-xs text-white text-stroke-brown-sm animate-pulse whitespace-nowrap">
                    🔥 BOSS RAGE!
                  </div>
                )}
                {botWarning && (
                  <div className="absolute -top-2 right-0 sm:-right-4 z-20 px-2.5 py-0.5 rounded-full border-[2.5px] border-[#5A3418] bg-gradient-to-b from-[#FF8AA2] to-[#FF526B] font-black text-xs text-white text-stroke-brown-sm animate-bounce whitespace-nowrap">
                    ⚡ 格擋時機!
                  </div>
                )}
                {damagePopup?.side === 'bot' && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-30 font-black text-xl sm:text-2xl text-[#FFE047] text-stroke-brown-sm anim-dmg whitespace-nowrap">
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
                        ? `w-36 h-36 sm:w-48 sm:h-48 ${
                            bossEnraged
                              ? 'drop-shadow-[0_0_18px_rgba(255,90,60,0.85)]'
                              : 'drop-shadow-[0_12px_12px_rgba(76,29,149,0.35)]'
                          }`
                        : 'w-30 h-30 sm:w-40 sm:h-40 drop-shadow-[0_10px_8px_rgba(60,35,15,0.22)]'
                    }
                  />
                </div>
                <div
                  className={`${
                    isBossStage ? 'w-32 sm:w-40' : 'w-24 sm:w-32'
                  } h-4 rounded-full bg-[#3E6B29]/28 -mt-3 blur-[1px]`}
                />
              </div>
            </section>

            {/* BOTTOM WOODEN VINE-WRAPPED BOARD */}
            <section className="pb-2">
              <VineSpellBoard
                title={boardTitle}
                progressText={
                  !battleOver
                    ? `第 ${Math.min(correctCount + 1, totalRoundQuestions)} / ${totalRoundQuestions} 題`
                    : undefined
                }
                shake={boardShake}
              >
                {/* 2.5s PEEK MEMORY FLASHCARD OVERLAY (Part A & Part C) */}
                {peekVisible &&
                  !battleOver &&
                  (currentQuestion.kind === 'partA' || currentQuestion.kind === 'partC') && (
                    <div className="mb-3 px-4 py-2.5 rounded-2xl border-[3px] border-[#E09B1F] bg-gradient-to-b from-[#FFFBE0] to-[#FFEBA3] flex flex-wrap items-center justify-center gap-3 shadow-md anim-slot-pop">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E09B1F] text-white text-xs font-black">
                        👀 用心記住！字卡收起後才能作答 (2.5秒)
                      </span>
                      <span className="font-black text-2xl sm:text-3xl text-[#4A2E1B] tracking-wide">
                        {currentQuestion.kind === 'partA'
                          ? fillData.cleanWord.toLowerCase()
                          : currentQuestion.item.fullAnswer}
                      </span>
                    </div>
                  )}

                {battleOver ? (
                  /* VICTORY HONOR CERTIFICATE / RETRY CARD */
                  <div className="flex flex-col items-center text-center py-2 gap-3">
                    {battleOver === 'win' && (
                      <div className="flex items-center justify-center gap-2 anim-slot-pop">
                        {[0, 1, 2].map((i) => (
                          <StarIcon
                            key={i}
                            filled={i < earnedStars}
                            className={`w-11 h-11 sm:w-13 sm:h-13 ${
                              i < earnedStars
                                ? 'drop-shadow-[0_4px_6px_rgba(245,158,11,0.5)]'
                                : 'opacity-45'
                            }`}
                          />
                        ))}
                      </div>
                    )}

                    <div className="text-2xl sm:text-4xl font-extrabold text-[#5A3418]">
                      {battleOver === 'win'
                        ? isBossStage
                          ? `🏆 ${selectedHero.name} 稱霸 Week 16 全卷大魔王！`
                          : earnedStars === 3
                          ? `🌟 太神啦！${selectedHero.name} 滿星通關！`
                          : `🎉 ${selectedHero.name} 過關成功！`
                        : `💪 再試一次，${selectedHero.name}！`}
                    </div>

                    {newlyUnlockedGear.length > 0 && (
                      <div className="px-4 py-2 rounded-2xl border-[3px] border-[#D97706] bg-gradient-to-r from-[#FFF3B0] via-[#FFE066] to-[#FFF3B0] font-black text-sm sm:text-base text-[#5A3418] shadow-sm anim-combo-pop">
                        🎁 解鎖並穿戴新裝備：
                        {newlyUnlockedGear
                          .map((gid) => {
                            const cfg = HERO_GEARS.find((g) => g.id === gid);
                            return cfg ? `${cfg.emoji} ${cfg.name}` : gid;
                          })
                          .join('、')}
                        ！
                      </div>
                    )}

                    <p className="text-sm sm:text-base font-bold text-[#7A5433] m-0">
                      已完成題數：
                      <span className="text-[#D97706] tabular-nums">
                        {correctCount} / {totalRoundQuestions}
                      </span>
                      {' · '}
                      偷看：<span className="text-[#26689E] tabular-nums">{peeksUsed} 次</span>
                      {' · '}
                      提示燈：<span className="text-[#7C3AED] tabular-nums">{hintsUsed} 次</span>
                      {' · '}
                      失誤：<span className="text-[#D94862] tabular-nums">{roundMistakes} 次</span>
                      {' · '}
                      累計勝場：<span className="text-[#2F9E44] tabular-nums">{progress.totalWins}</span>
                    </p>

                    {reviewItems.length > 0 && (
                      <div className="px-4 py-1.5 rounded-2xl border-2 border-[#E0A96D] bg-[#FFF8E6] text-xs sm:text-sm font-extrabold text-[#6E4420] max-w-full">
                        📝 考前加強複習：{reviewItems.join('、')}
                      </div>
                    )}

                    {battleOver === 'win' && earnedStars < 3 && (
                      <p className="text-xs font-extrabold text-[#9A5D1F] m-0">
                        💡 小秘訣：不偷看、不用提示燈、失誤 2 次以內就能拿到 ⭐⭐⭐ 滿星喔！
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-center gap-3 mt-1">
                      {battleOver === 'win' && nextStageMeta && (
                        <button
                          type="button"
                          onClick={() => startBattle(1, nextStageMeta.id)}
                          className={`px-6 py-2.5 rounded-2xl border-[3.5px] font-extrabold text-lg text-white text-stroke-brown-sm cursor-pointer transition-transform hover:scale-105 ${
                            nextStageMeta.id === 'boss' ? 'border-[#4C1D95]' : 'border-[#2C7029]'
                          }`}
                          style={
                            nextStageMeta.id === 'boss'
                              ? {
                                  background: 'linear-gradient(180deg, #D58CFF 0%, #9333EA 100%)',
                                  boxShadow: '0 5px 0 #4C1D95',
                                }
                              : {
                                  background: 'linear-gradient(180deg, #8CE86B 0%, #48BA42 100%)',
                                  boxShadow: '0 5px 0 #2C7029',
                                }
                          }
                        >
                          下一關：{nextStageMeta.label} ▶
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => startBattle(battleOver === 'win' ? round + 1 : round)}
                        className="px-6 py-2.5 rounded-2xl border-[3.5px] border-[#8F4E0A] font-extrabold text-lg text-[#FFFBE6] text-stroke-brown-sm cursor-pointer transition-transform hover:scale-105"
                        style={{
                          background: 'linear-gradient(180deg, #FFF08C 0%, #FFC233 100%)',
                          boxShadow: '0 5px 0 #A85B08',
                        }}
                      >
                        {battleOver === 'win' ? '再玩一次衝 ⭐⭐⭐ ▶' : 'PLAY AGAIN ▶'}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          playClick();
                          setScreen('lobby');
                        }}
                        className="px-5 py-2.5 rounded-2xl border-[3px] border-[#5A3418] bg-[#FFFDF7] font-extrabold text-base text-[#5A3418] cursor-pointer hover:bg-[#FFF0CC] shadow-[0_4px_0_#5A3418]"
                      >
                        回首頁選關卡
                      </button>
                    </div>
                  </div>
                ) : currentQuestion.kind === 'partA' ? (
                  /* ================= PART A: SPELLING (EXACT EXAM BLANKS!) ================= */
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4">
                      {/* Clue + Peek Cluster */}
                      <div className="flex items-center gap-2 shrink-0 flex-wrap justify-center">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-[3px] border-[#42A8F2] bg-[#EFF9FF] flex items-center justify-center text-3xl sm:text-4xl shadow-inner select-none">
                          {currentQuestion.item.emoji || '⭐'}
                        </div>
                        <button
                          type="button"
                          onClick={() => speakWord(fillData.cleanWord)}
                          aria-label="Play word pronunciation"
                          title="再聽一次發音"
                          className="w-12 h-12 rounded-full border-[3px] border-[#26689E] text-white flex items-center justify-center transition-transform hover:scale-105 active:translate-y-0.5 cursor-pointer shrink-0"
                          style={{
                            background: 'linear-gradient(180deg, #7CD6FF 0%, #319BE8 100%)',
                            boxShadow: '0 4px 0 #26689E, inset 0 2px 0 rgba(255,255,255,0.55)',
                          }}
                        >
                          <Volume2 className="w-6 h-6 stroke-[2.8]" />
                        </button>
                        {currentQuestion.item.meaning && (
                          <span className="font-extrabold text-lg sm:text-xl text-[#4A2E1B] whitespace-nowrap">
                            {currentQuestion.item.meaning}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={triggerPeek}
                          disabled={wordPeeksLeft <= 0 || peekVisible}
                          title="每題限偷看 1 次（2.5 秒記憶卡，顯示時鎖住字母）"
                          className="h-10 px-3 rounded-full border-[2.5px] border-[#9C651C] text-[#5A3418] font-extrabold text-xs sm:text-sm flex items-center gap-1 transition-transform hover:scale-105 active:translate-y-0.5 disabled:opacity-45 disabled:grayscale disabled:cursor-not-allowed cursor-pointer shrink-0"
                          style={{
                            background: 'linear-gradient(180deg, #FFF2A6 0%, #FFD257 100%)',
                            boxShadow: wordPeeksLeft > 0 ? '0 3px 0 #9C651C' : 'none',
                          }}
                        >
                          <Eye className="w-4 h-4 stroke-[2.6]" />
                          <span>偷看 {wordPeeksLeft}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleAutoNextHint}
                          disabled={wordHintsLeft <= 0 || activeHintTileId !== null || peekVisible}
                          aria-label="Highlight next blank"
                          title="每題限用 2 次：點亮下一個正確字母"
                          className="h-10 px-3 rounded-full border-[2.5px] border-[#26689E] text-[#1E5685] font-extrabold text-xs sm:text-sm flex items-center gap-1 transition-transform hover:scale-105 active:translate-y-0.5 disabled:opacity-45 disabled:grayscale disabled:cursor-not-allowed cursor-pointer shrink-0"
                          style={{
                            background: 'linear-gradient(180deg, #E0F4FF 0%, #B8E4FF 100%)',
                            boxShadow: wordHintsLeft > 0 ? '0 3px 0 #26689E' : 'none',
                          }}
                        >
                          <Lightbulb className="w-4 h-4 stroke-[2.6]" />
                          <span className="tabular-nums">
                            {activeHintTileId !== null ? '亮燈中' : `${wordHintsLeft}`}
                          </span>
                        </button>
                      </div>

                      {/* Exact Exam Blank Slots */}
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        {fillData.prefix && <LockedArticleTile text={fillData.prefix} />}
                        {fillData.groups.map((grp, gIdx) => (
                          <div
                            key={gIdx}
                            className="flex flex-wrap items-center justify-center gap-1.5 mr-2 last:mr-0"
                          >
                            {grp.map((slot, cIdx) => {
                              if (!slot.blank) {
                                return (
                                  <div
                                    key={cIdx}
                                    className="w-9 h-12 sm:w-11 sm:h-14 rounded-xl border-[2.5px] border-[#C9B393] bg-[#F7EEDB] font-black text-2xl sm:text-3xl text-[#5A3E24] lowercase leading-none flex items-center justify-center select-none"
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
                                  className="w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-[3px] font-black text-2xl sm:text-3xl lowercase leading-none flex items-center justify-center anim-slot-pop select-none"
                                  style={{
                                    background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                                    borderColor: theme.stroke,
                                    color: theme.textColor,
                                    boxShadow: `0 4px 0 ${theme.shadow}`,
                                  }}
                                >
                                  {ent.ch}
                                </div>
                              ) : (
                                <div
                                  key={cIdx}
                                  className={`w-10 h-12 sm:w-12 sm:h-14 rounded-xl border-[3px] border-dashed flex items-end justify-center pb-2 ${
                                    isNext
                                      ? 'border-[#2589E8] bg-[#EBF7FF] ring-3 ring-[#93D5FF]'
                                      : 'border-[#CCA87C] bg-[#FFF8EB]'
                                  }`}
                                >
                                  <span
                                    className={`w-5 h-1 rounded-full ${
                                      isNext ? 'bg-[#2589E8]' : 'bg-[#CFAF86]'
                                    }`}
                                  />
                                </div>
                              );
                            })}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Missing Letters Bank */}
                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 border-t-2 border-[#EED9B4]/80">
                      <div className="text-xs sm:text-sm font-black text-[#1E6091] leading-tight text-center pr-1 shrink-0">
                        {peekVisible ? (
                          <>
                            <div>👀 先記住拼法</div>
                            <div>馬上解鎖開拼！</div>
                          </>
                        ) : (
                          <>
                            <div>依序填入缺漏字母</div>
                            <div>（也可直接打字喔！）</div>
                          </>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-2.5">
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
                              className={`w-13 h-13 sm:w-15 sm:h-15 rounded-2xl border-[3px] font-black text-3xl sm:text-[34px] lowercase leading-none flex items-center justify-center transition-transform hover:scale-108 active:translate-y-0.5 disabled:opacity-25 disabled:scale-95 cursor-pointer select-none ${
                                isRescue && !tile.used
                                  ? 'anim-rescue-glow ring-4 ring-[#FFE047]'
                                  : ''
                              } ${isWiggle ? 'anim-tile-wiggle' : ''}`}
                              style={{
                                background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                                borderColor: isRescue ? '#D97706' : theme.stroke,
                                color: theme.textColor,
                                boxShadow:
                                  tile.used || peekVisible
                                    ? 'none'
                                    : `0 4px 0 ${theme.shadow}, inset 0 2px 0 rgba(255,255,255,0.55)`,
                              }}
                            >
                              {tile.ch}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : currentQuestion.kind === 'partB' ? (
                  /* ================= PART B: LISTEN AND CIRCLE (20%) ================= */
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
                      {/* Illustrated Person + Job Scene Card */}
                      <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border-[3px] border-[#C99A60] bg-[#FFF8E6] shadow-inner">
                        <div className="flex flex-col items-center">
                          <span className="text-4xl sm:text-5xl leading-none select-none">
                            {currentQuestion.item.personEmoji}
                          </span>
                          <span
                            className={`mt-1 px-2 py-0.5 rounded-full text-[11px] font-black border ${
                              currentQuestion.item.gender === 'he'
                                ? 'bg-[#DFF2FF] text-[#1E5E99] border-[#6AB7F5]'
                                : 'bg-[#FFE5F0] text-[#A83264] border-[#F48FB1]'
                            }`}
                          >
                            {currentQuestion.item.gender === 'he' ? '👨 He (男)' : '👩 She (女)'}
                          </span>
                        </div>
                        <div className="text-3xl sm:text-4xl select-none">
                          {currentQuestion.item.jobEmoji}
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-extrabold text-[#9A6A3A]">圖中人物職業</div>
                          <div className="text-lg sm:text-xl font-black text-[#4A2E1B]">
                            {currentQuestion.item.jobTitleZh}
                          </div>
                        </div>
                      </div>

                      {/* Audio Controls */}
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => speakWord(currentQuestion.item.spokenQuestion)}
                          className="h-13 px-5 rounded-full border-[3px] border-[#26689E] font-extrabold text-base text-white flex items-center gap-2 transition-transform hover:scale-105 active:translate-y-0.5 cursor-pointer"
                          style={{
                            background: 'linear-gradient(180deg, #74D2FF 0%, #339BE8 100%)',
                            boxShadow: '0 4px 0 #26689E',
                          }}
                        >
                          <Volume2 className="w-5 h-5 stroke-[2.8]" />
                          <span>🔊 聽題目 Listen</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            playHint();
                            setListenTranscriptOpen((v) => !v);
                          }}
                          className="h-11 px-3.5 rounded-full border-[2.5px] border-[#9C651C] text-[#5A3418] font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
                          style={{
                            background: 'linear-gradient(180deg, #FFF2A6 0%, #FFD257 100%)',
                            boxShadow: '0 3px 0 #9C651C',
                          }}
                        >
                          <Eye className="w-4 h-4 stroke-[2.6]" />
                          <span>{listenTranscriptOpen ? '隱藏題目字' : '看題目文字'}</span>
                        </button>
                      </div>
                    </div>

                    {listenTranscriptOpen && (
                      <div className="px-4 py-1.5 rounded-xl bg-[#FFF3CD] border-2 border-[#E0A96D] font-extrabold text-base sm:text-lg text-[#5A3418] anim-slot-pop">
                        🎧 題目音檔：「{currentQuestion.item.spokenQuestion}」
                      </div>
                    )}

                    {feedbackTip && (
                      <div
                        className={`px-4 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold anim-slot-pop ${
                          feedbackTip.startsWith('✅')
                            ? 'bg-[#E6F9E8] border-[#4CAF50] text-[#1E6B27]'
                            : 'bg-[#FFF0F3] border-[#F06292] text-[#A82048]'
                        }`}
                      >
                        {feedbackTip}
                      </div>
                    )}

                    {/* A / B Listen & Circle Buttons */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full max-w-[720px]">
                      {currentQuestion.item.options.map((opt, idx) => {
                        const choiceIdx = idx as 0 | 1;
                        const st = CHOICE_STYLES[idx % CHOICE_STYLES.length];
                        const isPickedCorrect = selectedListenChoice === choiceIdx;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            disabled={isAnimating}
                            onClick={() => pickListenCircle(choiceIdx)}
                            className={`py-4 px-5 rounded-2xl border-[3.5px] border-[#5A3418] font-black text-xl sm:text-2xl text-white text-stroke-brown-sm flex items-center justify-center gap-3 transition-transform hover:scale-[1.03] active:translate-y-0.5 cursor-pointer ${
                              isPickedCorrect ? 'ring-4 ring-[#6EE7B7] scale-[1.03]' : ''
                            }`}
                            style={{
                              background: isPickedCorrect
                                ? 'linear-gradient(180deg, #8CE86B 0%, #48BA42 100%)'
                                : st.bg,
                              boxShadow: `0 5px 0 ${isPickedCorrect ? '#2C7029' : st.shadow}, inset 0 2px 0 rgba(255,255,255,0.45)`,
                            }}
                          >
                            <span className="w-9 h-9 rounded-full bg-white/95 border-2 border-[#5A3418] text-[#5A3418] text-lg font-black flex items-center justify-center shrink-0 shadow-xs [text-shadow:none] [-webkit-text-stroke:0]">
                              {opt.label}
                            </span>
                            <span>{opt.text}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : currentQuestion.kind === 'partC' ? (
                  /* ================= PART C: ANSWER THE QUESTIONS (40%) ================= */
                  <div className="flex flex-col gap-3.5">
                    <div className="flex flex-col lg:flex-row items-center justify-center gap-3 sm:gap-4">
                      {/* Picture + Question Prompt + Helper Controls */}
                      <div className="flex items-center gap-2.5 flex-wrap justify-center">
                        <div className="flex items-center gap-2 px-3 py-2 rounded-2xl border-[3px] border-[#C99A60] bg-[#FFF8E6] shadow-inner">
                          <span className="text-3xl sm:text-4xl select-none">
                            {currentQuestion.item.personEmoji}
                          </span>
                          <span className="text-2xl sm:text-3xl select-none">
                            {currentQuestion.item.jobEmoji}
                          </span>
                          <div className="leading-tight">
                            <span
                              className={`inline-block px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                                currentQuestion.item.gender === 'he'
                                  ? 'bg-[#DFF2FF] text-[#1E5E99]'
                                  : 'bg-[#FFE5F0] text-[#A83264]'
                              }`}
                            >
                              {currentQuestion.item.gender === 'he' ? 'his / He' : 'her / She'}
                            </span>
                            <div className="text-sm sm:text-base font-black text-[#4A2E1B]">
                              {currentQuestion.item.jobTitleZh}
                            </div>
                          </div>
                        </div>

                        <div className="px-4 py-2 rounded-2xl border-[3px] border-[#5A3418] bg-white font-black text-lg sm:text-2xl text-[#4A2E1B] shadow-xs flex items-center gap-2">
                          <span>
                            {currentQuestion.item.number}. {currentQuestion.item.question}
                          </span>
                          <button
                            type="button"
                            onClick={() => speakWord(currentQuestion.item.question)}
                            title="朗讀問句"
                            className="w-9 h-9 rounded-full border-2 border-[#26689E] text-white flex items-center justify-center cursor-pointer hover:scale-105 shrink-0"
                            style={{
                              background: 'linear-gradient(180deg, #7CD6FF 0%, #319BE8 100%)',
                              boxShadow: '0 3px 0 #26689E',
                            }}
                          >
                            <Volume2 className="w-4 h-4 stroke-[2.8]" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={triggerPeek}
                          disabled={wordPeeksLeft <= 0 || peekVisible}
                          className="h-10 px-3 rounded-full border-[2.5px] border-[#9C651C] text-[#5A3418] font-extrabold text-xs sm:text-sm flex items-center gap-1 cursor-pointer disabled:opacity-45 disabled:grayscale"
                          style={{
                            background: 'linear-gradient(180deg, #FFF2A6 0%, #FFD257 100%)',
                            boxShadow: wordPeeksLeft > 0 ? '0 3px 0 #9C651C' : 'none',
                          }}
                        >
                          <Eye className="w-4 h-4 stroke-[2.6]" />
                          <span>偷看 {wordPeeksLeft}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleAutoNextHint}
                          disabled={wordHintsLeft <= 0 || activeHintTileId !== null || peekVisible}
                          className="h-10 px-3 rounded-full border-[2.5px] border-[#26689E] text-[#1E5685] font-extrabold text-xs sm:text-sm flex items-center gap-1 cursor-pointer disabled:opacity-45 disabled:grayscale"
                          style={{
                            background: 'linear-gradient(180deg, #E0F4FF 0%, #B8E4FF 100%)',
                            boxShadow: wordHintsLeft > 0 ? '0 3px 0 #26689E' : 'none',
                          }}
                        >
                          <Lightbulb className="w-4 h-4 stroke-[2.6]" />
                          <span className="tabular-nums">
                            {activeHintTileId !== null ? '亮燈中' : `${wordHintsLeft}`}
                          </span>
                        </button>
                      </div>
                    </div>

                    {/* Sentence Answer Line (matching the exam blank line!) */}
                    <div className="flex flex-wrap items-center justify-center gap-2 py-2 px-3 rounded-2xl bg-[#FFF9EC] border-2 border-[#E3C896]">
                      {currentQuestion.item.answerTokens.map((_, idx) => {
                        const placed = qaPlaced[idx];
                        const isNext = idx === qaPlaced.length;
                        const theme = placed
                          ? PUZZLE_THEMES[placed.themeIdx % PUZZLE_THEMES.length]
                          : null;
                        return placed && theme ? (
                          <div
                            key={idx}
                            className="px-4 py-2 rounded-2xl border-[3px] font-black text-xl sm:text-2xl leading-none anim-slot-pop select-none"
                            style={{
                              background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                              borderColor: theme.stroke,
                              color: theme.textColor,
                              boxShadow: `0 4px 0 ${theme.shadow}`,
                            }}
                          >
                            {placed.text}
                          </div>
                        ) : (
                          <div
                            key={idx}
                            className={`min-w-[82px] sm:min-w-[104px] h-12 rounded-2xl border-[3px] border-dashed flex items-end justify-center pb-2.5 px-3 ${
                              isNext
                                ? 'border-[#2589E8] bg-[#EBF7FF] ring-3 ring-[#93D5FF]'
                                : 'border-[#CCA87C] bg-white/80'
                            }`}
                          >
                            <span
                              className={`w-12 h-1 rounded-full ${
                                isNext ? 'bg-[#2589E8]' : 'bg-[#CFAF86]'
                              }`}
                            />
                          </div>
                        );
                      })}
                    </div>

                    {feedbackTip && (
                      <div className="text-center">
                        <span className="inline-block px-4 py-1.5 rounded-xl bg-[#FFF0F3] border-2 border-[#F06292] text-xs sm:text-sm font-extrabold text-[#A82048] anim-slot-pop">
                          {feedbackTip}
                        </span>
                      </div>
                    )}

                    {/* Word Tile Bank */}
                    <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2 border-t-2 border-[#EED9B4]/80">
                      <div className="text-xs sm:text-sm font-black text-[#6B4423] leading-tight text-center pr-1 shrink-0">
                        <div>依序點選單字卡</div>
                        <div>組出完整答句！</div>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-2.5">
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
                              className={`px-4 sm:px-5 h-12 sm:h-13 rounded-2xl border-[3px] font-black text-xl sm:text-2xl leading-none flex items-center justify-center transition-transform hover:scale-105 active:translate-y-0.5 disabled:opacity-25 disabled:scale-95 cursor-pointer select-none ${
                                isRescue && !tile.used
                                  ? 'anim-rescue-glow ring-4 ring-[#FFE047]'
                                  : ''
                              } ${isWiggle ? 'anim-tile-wiggle' : ''}`}
                              style={{
                                background: `linear-gradient(180deg, ${theme.top} 0%, ${theme.bottom} 100%)`,
                                borderColor: isRescue ? '#D97706' : theme.stroke,
                                color: theme.textColor,
                                boxShadow:
                                  tile.used || peekVisible
                                    ? 'none'
                                    : `0 4px 0 ${theme.shadow}, inset 0 2px 0 rgba(255,255,255,0.55)`,
                              }}
                            >
                              {tile.text}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ================= PART D: MULTIPLE CHOICE (20% — VERBATIM!) ================= */
                  <div className="flex flex-col items-center gap-3.5">
                    {/* Comic Dialogue Card */}
                    <div className="w-full max-w-[760px] rounded-2xl border-[3px] border-[#C99A60] bg-[#FFF9EB] px-4 py-3 shadow-inner flex flex-col sm:flex-row items-center gap-3">
                      <div className="w-15 h-15 rounded-2xl border-[3px] border-[#D9A760] bg-white flex items-center justify-center text-3xl sm:text-4xl shrink-0 select-none">
                        {currentQuestion.item.emoji}
                      </div>

                      <div className="flex-1 text-left space-y-1.5 w-full">
                        <div className="flex items-baseline gap-2 flex-wrap text-base sm:text-xl font-extrabold text-[#4A2E1B]">
                          <span className="px-2 py-0.5 rounded-lg bg-[#FFE082] border-2 border-[#B3781E] text-xs sm:text-sm font-black text-[#5A3418]">
                            A
                          </span>
                          <span>{currentQuestion.item.speakerA}</span>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap text-base sm:text-xl font-extrabold text-[#4A2E1B]">
                          <span className="px-2 py-0.5 rounded-lg bg-[#BDE7FF] border-2 border-[#26689E] text-xs sm:text-sm font-black text-[#1E5280]">
                            B
                          </span>
                          <span>
                            {currentQuestion.item.speakerBPrefix}
                            <span
                              className={`inline-block mx-1 px-3 py-0.5 rounded-xl border-[2.5px] font-black transition-all ${
                                selectedMcChoice !== null
                                  ? 'bg-[#D8F8D8] border-[#2C7029] text-[#1E6B27]'
                                  : 'bg-white border-dashed border-[#2589E8] text-[#2589E8]'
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
                        className="w-12 h-12 rounded-full border-[3px] border-[#26689E] text-white flex items-center justify-center transition-transform hover:scale-105 active:translate-y-0.5 cursor-pointer shrink-0"
                        style={{
                          background: 'linear-gradient(180deg, #7CD6FF 0%, #319BE8 100%)',
                          boxShadow: '0 4px 0 #26689E',
                        }}
                      >
                        <Volume2 className="w-6 h-6 stroke-[2.8]" />
                      </button>
                    </div>

                    {feedbackTip && (
                      <div
                        className={`px-4 py-1.5 rounded-xl border-2 text-xs sm:text-sm font-extrabold anim-slot-pop ${
                          feedbackTip.startsWith('✅')
                            ? 'bg-[#E6F9E8] border-[#4CAF50] text-[#1E6B27]'
                            : 'bg-[#FFF0F3] border-[#F06292] text-[#A82048]'
                        }`}
                      >
                        {feedbackTip}
                      </div>
                    )}

                    {/* 4-Choice Grid (A / B / C / D) */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-[760px]">
                      {currentQuestion.item.options.map((optText, idx) => {
                        const st = CHOICE_STYLES[idx % CHOICE_STYLES.length];
                        const isPickedCorrect = selectedMcChoice === idx;
                        return (
                          <button
                            key={OPTION_LETTERS[idx]}
                            type="button"
                            disabled={isAnimating}
                            onClick={() => pickMultipleChoice(idx)}
                            className={`py-3.5 px-4 rounded-2xl border-[3.5px] border-[#5A3418] font-black text-xl sm:text-2xl text-white text-stroke-brown-sm flex items-center justify-center gap-2.5 transition-transform hover:scale-[1.04] active:translate-y-0.5 cursor-pointer ${
                              isPickedCorrect ? 'ring-4 ring-[#6EE7B7] scale-[1.04]' : ''
                            }`}
                            style={{
                              background: isPickedCorrect
                                ? 'linear-gradient(180deg, #8CE86B 0%, #48BA42 100%)'
                                : st.bg,
                              boxShadow: `0 5px 0 ${isPickedCorrect ? '#2C7029' : st.shadow}, inset 0 2px 0 rgba(255,255,255,0.45)`,
                            }}
                          >
                            <span className="w-8 h-8 rounded-full bg-white/95 border-2 border-[#5A3418] text-[#5A3418] text-base font-black flex items-center justify-center shrink-0 [text-shadow:none] [-webkit-text-stroke:0]">
                              {OPTION_LETTERS[idx]}
                            </span>
                            <span>{optText}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </VineSpellBoard>
            </section>
          </main>
        )}
      </div>

      {/* ================= CUSTOM WORD BANK & SHARE MODAL (PART A) ================= */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#2E1B0E]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditorOpen(false);
          }}
        >
          <div
            className="w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-[28px] border-[4px] border-[#5A3418] p-5 sm:p-6"
            style={{
              background: 'linear-gradient(180deg, #FFFDF7 0%, #FFF3D6 100%)',
              boxShadow: '0 10px 0 #5A3418, 0 20px 40px rgba(0,0,0,0.28)',
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#E89B1E]" />
                <h2 className="m-0 text-xl sm:text-2xl font-extrabold text-[#5A3418]">
                  Part A 單字庫設定 (1–15 字)
                </h2>
              </div>
              <span className="font-extrabold text-sm text-[#9A5D1F] tabular-nums">
                {draftCount} / 15
              </span>
            </div>

            <p className="text-sm font-semibold text-[#7A5433] mt-0 mb-3 leading-relaxed">
              預設已內建 <strong>115-1 IE2 Week 16 Quiz</strong> 全部題目！格式：
              <code className="px-1.5 py-0.5 rounded bg-[#FFE8B3] text-[#5A3418]">
                英文單字 | Emoji | 中文
              </code>
              ，可自由增減 Part A 拼字題。
            </p>

            <textarea
              value={wordDraft}
              onChange={(e) => setWordDraft(e.target.value)}
              rows={7}
              className="w-full rounded-2xl border-[3px] border-[#8A572A] bg-white p-3 text-base font-bold text-[#4A2E1B] focus:outline-none focus:ring-4 focus:ring-[#FFD84D]/60"
              placeholder="a veterinarian | 🐶🩺 | 獸醫"
            />

            <div className="mt-4 p-3.5 rounded-2xl bg-[#FFF7E2] border-2 border-[#D9AE73] space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={copyShareLink}
                  className="px-3.5 py-2 rounded-xl border-[2.5px] border-[#26689E] font-extrabold text-xs sm:text-sm text-white flex items-center gap-1.5 cursor-pointer transition-transform hover:scale-105"
                  style={{
                    background: 'linear-gradient(180deg, #74D2FF 0%, #339BE8 100%)',
                    boxShadow: '0 3px 0 #26689E',
                  }}
                >
                  <Copy className="w-4 h-4" />
                  <span>{copiedBanner ? '已複製分享網址！' : '產生並複製分享網址'}</span>
                </button>

                <button
                  type="button"
                  onClick={resetDefaultWords}
                  className="px-3 py-2 rounded-xl border-[2.5px] border-[#8A572A] bg-white font-bold text-xs sm:text-sm text-[#7A5433] flex items-center gap-1 cursor-pointer hover:bg-[#FFF0CC]"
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
                  className="w-full rounded-xl border-2 border-[#C99A60] bg-white px-3 py-2 text-xs font-mono text-[#5A3418]"
                />
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 mt-5">
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="px-5 py-2.5 rounded-2xl border-[3px] border-[#5A3418] bg-white font-extrabold text-sm text-[#5A3418] cursor-pointer hover:bg-[#FFF0CC] shadow-[0_3px_0_#5A3418]"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => saveWords(true)}
                className="px-6 py-2.5 rounded-2xl border-[3px] border-[#2C7029] font-extrabold text-sm text-white text-stroke-brown-sm cursor-pointer transition-transform hover:scale-105"
                style={{
                  background: 'linear-gradient(180deg, #8CE86B 0%, #48BA42 100%)',
                  boxShadow: '0 4px 0 #2C7029',
                }}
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
