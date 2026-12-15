import { WordItem } from '../types';

export interface ListenCircleOption {
  label: 'A' | 'B';
  text: string;
}

export interface ListenCircleItem {
  id: string;
  number: number;
  gender: 'he' | 'she';
  personEmoji: string;
  jobEmoji: string;
  jobTitleZh: string;
  actualJobEn: string;
  spokenQuestion: string;
  options: [ListenCircleOption, ListenCircleOption];
  correctIndex: 0 | 1;
  spokenAnswer: string;
  hintZh: string;
}

export interface QaQuestionItem {
  id: string;
  number: number;
  question: string;
  gender: 'he' | 'she';
  personEmoji: string;
  jobEmoji: string;
  jobTitleZh: string;
  answerTokens: string[];
  distractorTokens: string[];
  fullAnswer: string;
  tipZh: string;
}

export interface MultipleChoiceItem {
  id: string;
  number: number;
  emoji: string;
  speakerA: string;
  speakerBPrefix: string;
  speakerBSuffix: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  spokenFull: string;
  spokenPrompt: string;
  hintZh: string;
}

export type BattleQuestion =
  | { kind: 'partA'; partLabel: string; item: WordItem }
  | { kind: 'partB'; partLabel: string; item: ListenCircleItem }
  | { kind: 'partC'; partLabel: string; item: QaQuestionItem }
  | { kind: 'partD'; partLabel: string; item: MultipleChoiceItem };

export const QUIZ_TITLE = '115-1 IE2 Week 16 Quiz';

/**
 * Part A: Spelling (20%) — exact blanks matching the Week 16 quiz sheet:
 * 1. a v _ t _ r _ n _ r _ _ n
 * 2. a m _ c h _ n _ c
 * 3. a s _ l _ s c l _ r k
 * 4. a f _ c t _ r y  w _ r k _ r
 * 5. a ph _ t _ gr _ ph _ r
 * 6. ________________ (a baker)
 */
export const WEEK16_PART_A_WORDS: WordItem[] = [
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

/**
 * Part B: Listen and circle. (20%)
 * Matches the 4 questions on the Week 16 quiz sheet (he / he / she / he).
 */
export const WEEK16_PART_B_LISTEN: ListenCircleItem[] = [
  {
    id: 'b1',
    number: 1,
    gender: 'he',
    personEmoji: '👨‍🔧',
    jobEmoji: '🔧🚗',
    jobTitleZh: '修車技師',
    actualJobEn: 'a mechanic',
    spokenQuestion: 'Is he a mechanic?',
    options: [
      { label: 'A', text: 'Yes, he is.' },
      { label: 'B', text: "No, he isn't." },
    ],
    correctIndex: 0,
    spokenAnswer: 'Yes, he is. He is a mechanic.',
    hintZh: '圖中是一位男修車技師 (a mechanic)，跟題目問的一致喔！',
  },
  {
    id: 'b2',
    number: 2,
    gender: 'he',
    personEmoji: '👨‍🍳',
    jobEmoji: '🧁🥖',
    jobTitleZh: '麵包師傅',
    actualJobEn: 'a baker',
    spokenQuestion: 'Is he a photographer?',
    options: [
      { label: 'A', text: 'Yes, he is.' },
      { label: 'B', text: "No, he isn't." },
    ],
    correctIndex: 1,
    spokenAnswer: "No, he isn't. He is a baker.",
    hintZh: '圖中是麵包師傅 (a baker)，但音檔問的是 photographer (攝影師) 喔！',
  },
  {
    id: 'b3',
    number: 3,
    gender: 'she',
    personEmoji: '👩‍⚕️',
    jobEmoji: '🐶🩺',
    jobTitleZh: '獸醫',
    actualJobEn: 'a veterinarian',
    spokenQuestion: 'Is she a veterinarian?',
    options: [
      { label: 'A', text: 'Yes, she is.' },
      { label: 'B', text: "No, she isn't." },
    ],
    correctIndex: 0,
    spokenAnswer: 'Yes, she is. She is a veterinarian.',
    hintZh: '圖中是一位女獸醫 (a veterinarian)，跟題目問的一樣喔！',
  },
  {
    id: 'b4',
    number: 4,
    gender: 'he',
    personEmoji: '👷‍♂️',
    jobEmoji: '⛑️🏭',
    jobTitleZh: '工廠工人',
    actualJobEn: 'a factory worker',
    spokenQuestion: 'Is he a salesclerk?',
    options: [
      { label: 'A', text: 'Yes, he is.' },
      { label: 'B', text: "No, he isn't." },
    ],
    correctIndex: 1,
    spokenAnswer: "No, he isn't. He is a factory worker.",
    hintZh: '圖中是工廠工人 (a factory worker)，但音檔問的是 salesclerk (店員) 喔！',
  },
];

/**
 * Part C: Answer the questions (40%)
 * 1. What's his job?
 * 2. What's her job?
 * 3. What's his job?
 * 4. What's her job?
 */
export const WEEK16_PART_C_QA: QaQuestionItem[] = [
  {
    id: 'c1',
    number: 1,
    question: "What's his job?",
    gender: 'he',
    personEmoji: '👷‍♂️',
    jobEmoji: '⛑️🏭',
    jobTitleZh: '工廠工人',
    answerTokens: ["He's", 'a', 'factory', 'worker.'],
    distractorTokens: ["She's", 'an'],
    fullAnswer: "He's a factory worker.",
    tipZh: "問句是 his（男生的），所以要用 He's 開頭，後面加上 a factory worker.！",
  },
  {
    id: 'c2',
    number: 2,
    question: "What's her job?",
    gender: 'she',
    personEmoji: '👩‍💼',
    jobEmoji: '🛍️🏪',
    jobTitleZh: '店員',
    answerTokens: ["She's", 'a', 'salesclerk.'],
    distractorTokens: ["He's", 'an'],
    fullAnswer: "She's a salesclerk.",
    tipZh: "問句是 her（女生的），所以要用 She's 開頭，salesclerk 前面用 a！",
  },
  {
    id: 'c3',
    number: 3,
    question: "What's his job?",
    gender: 'he',
    personEmoji: '👨‍🚀',
    jobEmoji: '🚀🪐',
    jobTitleZh: '太空人',
    answerTokens: ["He's", 'an', 'astronaut.'],
    distractorTokens: ["She's", 'a'],
    fullAnswer: "He's an astronaut.",
    tipZh: "問句是 his（男生的）用 He's，astronaut 是母音 a 開頭，要配 an 喔！",
  },
  {
    id: 'c4',
    number: 4,
    question: "What's her job?",
    gender: 'she',
    personEmoji: '👩',
    jobEmoji: '📷✨',
    jobTitleZh: '攝影師',
    answerTokens: ["She's", 'a', 'photographer.'],
    distractorTokens: ["He's", 'an'],
    fullAnswer: "She's a photographer.",
    tipZh: "問句是 her（女生的）用 She's，photographer 是子音開頭配 a！",
  },
];

/**
 * Part D (labeled "Part C: Multiple choice (20%)" on the original quiz sheet)
 * All 5 questions verbatim from 115-1 IE2 Week16 Quiz.
 */
export const WEEK16_PART_D_MC: MultipleChoiceItem[] = [
  {
    id: 'd1',
    number: 1,
    emoji: '👨‍🚀🚀',
    speakerA: 'What does your father do?',
    speakerBPrefix: "He's ",
    speakerBSuffix: ' astronaut.',
    options: ['a', 'an', 'some', 'any'],
    correctIndex: 1,
    spokenFull: "What does your father do? He's an astronaut.",
    spokenPrompt: "What does your father do? He's ... astronaut.",
    hintZh: 'astronaut（太空人）是母音 a 開頭的單數職業，前面要用 an 喔！',
  },
  {
    id: 'd2',
    number: 2,
    emoji: '👨‍🍳🧁',
    speakerA: 'What does a baker do?',
    speakerBPrefix: 'A baker ',
    speakerBSuffix: ' bread and cakes.',
    options: ['fixes', 'grows', 'bakes', 'helps'],
    correctIndex: 2,
    spokenFull: 'What does a baker do? A baker bakes bread and cakes.',
    spokenPrompt: 'What does a baker do? A baker ... bread and cakes.',
    hintZh: 'baker 是麵包師傅，烘烤麵包與蛋糕的動詞是 bakes！',
  },
  {
    id: 'd3',
    number: 3,
    emoji: '✂️👧',
    speakerA: 'Does Amy have any scissors?',
    speakerBPrefix: 'No, she ',
    speakerBSuffix: '.',
    options: ["isn't", "don't", "hasn't", "doesn't"],
    correctIndex: 3,
    spokenFull: "Does Amy have any scissors? No, she doesn't.",
    spokenPrompt: 'Does Amy have any scissors? No, she ...',
    hintZh: "問句是用 Does 開頭，否定簡答也要對應使用 doesn't！",
  },
  {
    id: 'd4',
    number: 4,
    emoji: '👩‍💼🛍️',
    speakerA: 'What does his sister do?',
    speakerBPrefix: "She's ",
    speakerBSuffix: ' salesclerk.',
    options: ['a', 'an', 'some', 'any'],
    correctIndex: 0,
    spokenFull: "What does his sister do? She's a salesclerk.",
    spokenPrompt: "What does his sister do? She's ... salesclerk.",
    hintZh: 'salesclerk（店員）是子音 s 開頭的單數職業，前面要用 a！',
  },
  {
    id: 'd5',
    number: 5,
    emoji: '👨‍🔧🚗',
    speakerA: 'What does a mechanic do?',
    speakerBPrefix: 'A mechanic ',
    speakerBSuffix: ' cars.',
    options: ['bakes', 'fixes', 'grows', 'helps'],
    correctIndex: 1,
    spokenFull: 'What does a mechanic do? A mechanic fixes cars.',
    spokenPrompt: 'What does a mechanic do? A mechanic ... cars.',
    hintZh: 'mechanic 是修車技師，修理車子的動詞是 fixes！',
  },
];
