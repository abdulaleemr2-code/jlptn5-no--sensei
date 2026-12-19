import { N5_KANJI_LIST } from '../data/kanjiList';
import { N5_VOCAB_LIST } from '../data/vocabList';
import { N5_GRAMMAR_LIST } from '../data/grammarList';
import { N5_DOKKAI_LIST } from '../data/dokkaiList';
import { N5_LISTENING_LIST } from '../data/listeningList';
import { TestQuestion, TestCategory, JLPTQuizPayload } from '../types';
import { buildInlineFurigana } from './curriculumBuilder';

// Helper: Shuffle an array in-place
function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// 1. GENERATE KANJI QUESTIONS
export function generateKanjiQuestions(count: number = 5): TestQuestion[] {
  const shuffled = shuffleArray(N5_KANJI_LIST);
  const selected = shuffled.slice(0, count);

  return selected.map((kanji, idx) => {
    // Alternate question types: Meaning (0) or Reading (1) or Compound (2)
    const qType = idx % 3;

    if (qType === 0) {
      // Meaning question
      const otherMeanings = shuffleArray(
        N5_KANJI_LIST.filter((k) => k.kanji_id !== kanji.kanji_id).map((k) => k.english_meaning)
      ).slice(0, 3);

      const options = shuffleArray([kanji.english_meaning, ...otherMeanings]);
      const correctIndex = options.indexOf(kanji.english_meaning);

      return {
        id: `q_k_${kanji.kanji_id}_${idx}`,
        category: 'kanji',
        categoryLabel: '漢字 Kanji Meaning',
        questionText: `【 ${kanji.character} 】 の 意味（いみ）は 何ですか？`,
        subPrompt: 'What is the English meaning of this JLPT N5 Kanji character?',
        audioText: kanji.character,
        options,
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${kanji.character}」 means "${kanji.english_meaning}". Onyomi: ${kanji.onyomi.join(', ') || '—'} | Kunyomi: ${kanji.kunyomi.join(', ') || '—'}. Radical: ${kanji.radical}. Mnemonic: ${kanji.mnemonic}`,
        relatedItemId: kanji.kanji_id,
      };
    } else if (qType === 1 && (kanji.kunyomi[0] || kanji.onyomi[0])) {
      // Reading question
      const reading = kanji.kunyomi[0] || kanji.onyomi[0];
      const otherReadings = shuffleArray(
        N5_KANJI_LIST.filter((k) => k.kanji_id !== kanji.kanji_id)
          .map((k) => k.kunyomi[0] || k.onyomi[0])
          .filter(Boolean)
      ).slice(0, 3);

      const options = shuffleArray([reading, ...otherReadings]);
      const correctIndex = options.indexOf(reading);

      return {
        id: `q_k_${kanji.kanji_id}_${idx}`,
        category: 'kanji',
        categoryLabel: '漢字 Kanji Reading',
        questionText: `【 ${kanji.character} 】 の 正しい 読み方は どれですか？`,
        subPrompt: 'Which is a correct standard reading for this Kanji?',
        audioText: kanji.character,
        options,
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${kanji.character}」 is read as "${reading}". Onyomi: ${kanji.onyomi.join(', ') || '—'} | Kunyomi: ${kanji.kunyomi.join(', ') || '—'}. Meaning: ${kanji.english_meaning}.`,
        relatedItemId: kanji.kanji_id,
      };
    } else {
      // Compound question
      const comp = kanji.compounds[0] || {
        word: kanji.character,
        reading: kanji.kunyomi[0] || kanji.onyomi[0] || '',
        meaning: kanji.english_meaning,
      };

      const otherCompMeanings = shuffleArray(
        N5_KANJI_LIST.flatMap((k) => k.compounds)
          .map((c) => c.meaning)
          .filter((m) => m !== comp.meaning)
      ).slice(0, 3);

      const options = shuffleArray([comp.meaning, ...otherCompMeanings]);
      const correctIndex = options.indexOf(comp.meaning);

      return {
        id: `q_k_${kanji.kanji_id}_${idx}`,
        category: 'kanji',
        categoryLabel: '漢字 Compound Word',
        questionText: `熟語 【 ${comp.word} 】 (${comp.reading}) の 意味は どれですか？`,
        subPrompt: `What is the meaning of the compound word 「${comp.word}」?`,
        audioText: comp.word,
        options,
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${comp.word}」 (${comp.reading}) translates to "${comp.meaning}". It utilizes the N5 kanji 「${kanji.character}」 (${kanji.english_meaning}).`,
        relatedItemId: kanji.kanji_id,
      };
    }
  });
}

// 2. GENERATE VOCAB QUESTIONS
export function generateVocabQuestions(count: number = 7): TestQuestion[] {
  const shuffled = shuffleArray(N5_VOCAB_LIST);
  const selected = shuffled.slice(0, count);

  return selected.map((vocab, idx) => {
    const qType = idx % 3;

    if (qType === 0) {
      // Reading in Hiragana
      const otherReadings = shuffleArray(
        N5_VOCAB_LIST.filter((v) => v.vocab_id !== vocab.vocab_id).map((v) => v.reading)
      ).slice(0, 3);

      const options = shuffleArray([vocab.reading, ...otherReadings]);
      const correctIndex = options.indexOf(vocab.reading);

      return {
        id: `q_v_${vocab.vocab_id}_${idx}`,
        category: 'vocab',
        categoryLabel: '語彙 Vocab Reading',
        questionText: `【 ${vocab.word} 】 の 正しい 読み方は どれですか？`,
        subPrompt: 'How is this vocabulary word written in Hiragana?',
        audioText: vocab.word,
        options,
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${vocab.word}」 is pronounced 「${vocab.reading}」. Meaning: "${vocab.english_definition}". Part of speech: ${vocab.part_of_speech}. Pitch accent: ${vocab.pitch_accent}.`,
        relatedItemId: vocab.vocab_id,
      };
    } else if (qType === 1) {
      // English definition
      const otherDefs = shuffleArray(
        N5_VOCAB_LIST.filter((v) => v.vocab_id !== vocab.vocab_id).map((v) => v.english_definition)
      ).slice(0, 3);

      const options = shuffleArray([vocab.english_definition, ...otherDefs]);
      const correctIndex = options.indexOf(vocab.english_definition);

      return {
        id: `q_v_${vocab.vocab_id}_${idx}`,
        category: 'vocab',
        categoryLabel: '語彙 Vocab Meaning',
        questionText: `単語 【 ${vocab.word} 】（${vocab.reading}）の 意味は どれですか？`,
        subPrompt: `What is the English definition of 「${vocab.word}」?`,
        audioText: vocab.word,
        options,
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${vocab.word}」 means "${vocab.english_definition}". Example sentence: "${vocab.example_sentence.japanese}" (${vocab.example_sentence.english})`,
        relatedItemId: vocab.vocab_id,
      };
    } else {
      // Contextual Sentence Fill-in
      const sentence = vocab.example_sentence.japanese;
      let promptSentence = sentence;
      if (sentence.includes(vocab.word)) {
        promptSentence = sentence.replace(vocab.word, '【　？　】');
      } else if (sentence.includes(vocab.reading)) {
        promptSentence = sentence.replace(vocab.reading, '【　？　】');
      } else {
        promptSentence = `私は 今日、${vocab.word} を 使います。`.replace(vocab.word, '【　？　】');
      }

      const otherWords = shuffleArray(
        N5_VOCAB_LIST.filter(
          (v) => v.vocab_id !== vocab.vocab_id && v.part_of_speech === vocab.part_of_speech
        ).map((v) => v.word)
      ).slice(0, 3);

      // If not enough of same part of speech, grab from any
      const distractors = otherWords.length === 3 ? otherWords : shuffleArray(
        N5_VOCAB_LIST.filter((v) => v.vocab_id !== vocab.vocab_id).map((v) => v.word)
      ).slice(0, 3);

      const options = shuffleArray([vocab.word, ...distractors]);
      const correctIndex = options.indexOf(vocab.word);

      return {
        id: `q_v_${vocab.vocab_id}_${idx}`,
        category: 'vocab',
        categoryLabel: '語彙 Contextual Usage',
        questionText: `文の 【　？　】 に 入る 最も 適切な 言葉は どれですか？`,
        questionFurigana: `文(ぶん)の 【　？　】 に 入(はい)る 最(もっと)も 適(てき)切(せつ)な 言(こと)葉(ば)は どれですか？`,
        subPrompt: promptSentence,
        subPromptFurigana: vocab.example_sentence.furigana.includes(vocab.word)
          ? vocab.example_sentence.furigana.replace(vocab.word, '【　？　】')
          : promptSentence,
        audioText: vocab.example_sentence.japanese,
        options,
        optionsFurigana: options.map((w) => {
          const found = N5_VOCAB_LIST.find((v) => v.word === w);
          return found ? buildInlineFurigana(found.word, found.reading) : w;
        }),
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${vocab.word}」 fits the context: "${vocab.example_sentence.japanese}" (${vocab.example_sentence.english}). Reading: 【${vocab.reading}】.`,
        relatedItemId: vocab.vocab_id,
      };
    }
  });
}

// 3. GENERATE GRAMMAR QUESTIONS
export function generateGrammarQuestions(count: number = 8): TestQuestion[] {
  const shuffled = shuffleArray(N5_GRAMMAR_LIST);
  const selected = shuffled.slice(0, count);

  return selected.map((grammar, idx) => {
    const qType = idx % 2;

    if (qType === 0 && grammar.example_sentences && grammar.example_sentences.length > 0) {
      // Sentence completion with particles or verb forms
      const ex = grammar.example_sentences[0];
      const patternCore = grammar.pattern.replace(/[〜\s]/g, '');

      // Identify whether this is a particle or inflection pattern
      const particles = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'も', 'より', 'から', 'まで'];
      const isParticle = particles.includes(patternCore);

      let targetInSentence = '';
      let blankSentence = ex.japanese;

      if (patternCore && ex.japanese.includes(patternCore)) {
        targetInSentence = patternCore;
        blankSentence = ex.japanese.replace(patternCore, '[ ? ]');
      } else {
        // Find existing particle in sentence to blank
        const foundParticle = particles.find((p) => ex.japanese.includes(p));
        if (foundParticle) {
          targetInSentence = foundParticle;
          blankSentence = ex.japanese.replace(foundParticle, '[ ? ]');
        } else {
          targetInSentence = patternCore || 'に';
          blankSentence = ex.japanese.replace(/。/, ' [ ? ]。');
        }
      }

      // Generate distractors strictly of the exact same category
      let distractors: string[] = [];
      if (isParticle || particles.includes(targetInSentence)) {
        distractors = shuffleArray(particles.filter((p) => p !== targetInSentence)).slice(0, 3);
      } else {
        distractors = shuffleArray(
          N5_GRAMMAR_LIST.filter((g) => g.grammar_id !== grammar.grammar_id).map((g) =>
            g.pattern.replace(/[〜\s]/g, '')
          ).filter((p) => p !== targetInSentence)
        ).slice(0, 3);
      }

      const options = shuffleArray([targetInSentence, ...distractors]);
      const correctIndex = options.indexOf(targetInSentence);

      return {
        id: `q_g_${grammar.grammar_id}_${idx}`,
        category: 'grammar',
        categoryLabel: '文法 Sentence Structure',
        questionText: `文の [ ? ] に 入る 最も 適切な 文法は どれですか？`,
        questionFurigana: `文(ぶん)の [ ? ] に 入(はい)る 最(もっと)も 適(てき)切(せつ)な 文(ぶん)法(ぽう)は どれですか？`,
        subPrompt: blankSentence,
        subPromptFurigana: ex.furigana && targetInSentence
          ? ex.furigana.replace(targetInSentence, '[ ? ]')
          : ex.furigana || blankSentence,
        audioText: ex.japanese,
        options,
        optionsFurigana: options.map((o) => o),
        correctOptionIndex: correctIndex,
        explanation: `Correct: The full sentence is "${ex.japanese}" (${ex.english}). Pattern: ${grammar.pattern} ("${grammar.meaning}"). Formation: ${grammar.formation_rule}. Pitfall warning: ${grammar.common_pitfalls}`,
        relatedItemId: grammar.grammar_id,
      };
    } else {
      // Pattern meaning and usage rule
      const otherMeanings = shuffleArray(
        N5_GRAMMAR_LIST.filter((g) => g.grammar_id !== grammar.grammar_id).map((g) => g.meaning)
      ).slice(0, 3);

      const options = shuffleArray([grammar.meaning, ...otherMeanings]);
      const correctIndex = options.indexOf(grammar.meaning);

      return {
        id: `q_g_${grammar.grammar_id}_${idx}`,
        category: 'grammar',
        categoryLabel: '文法 Grammar Meaning',
        questionText: `文法パターン 【 ${grammar.pattern} 】 は どのような 意味ですか？`,
        subPrompt: `What is the function and meaning of the pattern 「${grammar.pattern}」?`,
        options,
        correctOptionIndex: correctIndex,
        explanation: `Correct: 「${grammar.pattern}」 expresses "${grammar.meaning}". Formation Rule: ${grammar.formation_rule}. Formality: ${grammar.formality_level}. Pitfall notice: ${grammar.common_pitfalls}`,
        relatedItemId: grammar.grammar_id,
      };
    }
  });
}

// 4. GENERATE DOKKAI QUESTIONS
export function generateDokkaiQuestions(count: number = 5): TestQuestion[] {
  const result: TestQuestion[] = [];
  const shuffledPassages = shuffleArray(N5_DOKKAI_LIST);

  for (const passage of shuffledPassages) {
    if (result.length >= count) break;

    for (const q of passage.questions) {
      if (result.length >= count) break;

      result.push({
        id: `q_d_${passage.exercise_id}_${q.question_id}`,
        category: 'dokkai',
        categoryLabel: `読解 Reading (${passage.title})`,
        passageTitle: passage.title_japanese || passage.title,
        passageTitleFurigana: passage.title_furigana || passage.title_japanese || passage.title,
        passageText: passage.passage_text,
        furiganaPassage: passage.furigana_text,
        questionText: q.question_text,
        questionFurigana: q.question_furigana || q.question_text,
        subPrompt: 'Read the passage carefully and choose the best answer:',
        audioText: passage.passage_text,
        options: [...q.options],
        optionsFurigana: q.options_furigana ? [...q.options_furigana] : [...q.options],
        correctOptionIndex: q.correct_option_index,
        explanation: q.explanation,
        relatedItemId: passage.exercise_id,
      });
    }
  }

  return result;
}

// 5. GENERATE LISTENING QUESTIONS
export function generateListeningQuestions(count: number = 5): TestQuestion[] {
  const shuffled = shuffleArray(N5_LISTENING_LIST);
  const selected = shuffled.slice(0, count);

  return selected.map((ex, idx) => {
    const correctOpt = ex.options.find((o) => o.is_correct);
    const correctIdx = correctOpt ? ex.options.indexOf(correctOpt) : 0;

    return {
      id: `q_l_${ex.exercise_id}_${idx}`,
      category: 'listening',
      categoryLabel: `聴解 Listening (${ex.category.replace('_', ' ')})`,
      questionText: ex.question_prompt.japanese,
      questionFurigana: ex.question_prompt.furigana || ex.question_prompt.japanese,
      subPrompt: `Situation: ${ex.context_setup.japanese} (${ex.context_setup.english})`,
      subPromptFurigana: ex.context_setup.furigana || ex.context_setup.japanese,
      passageTitle: `Listening Prompt (${ex.category})`,
      passageText: ex.dialogue_transcript.map((t) => `${t.speaker}: ${t.japanese}`).join('\n'),
      furiganaPassage: ex.dialogue_transcript.map((t) => `${t.furigana}`).join('\n'),
      audioText: ex.dialogue_transcript.map((t) => t.japanese).join(' '),
      listeningData: ex,
      options: ex.options.map((o) => o.japanese || o.text),
      optionsFurigana: ex.options.map((o) => o.furigana || o.japanese || o.text),
      correctOptionIndex: correctIdx,
      explanation: `${ex.explanation.summary_english} Dialogue context: ${ex.context_setup.english}. Question: ${ex.question_prompt.english}`,
      relatedItemId: ex.exercise_id,
    };
  });
}

// 6. MASTER GENERATOR: FULL EXAM OR FOCUSED DRILL
export function generateTestQuestions(category: TestCategory): {
  title: string;
  questions: TestQuestion[];
  timeLimitMinutes: number;
} {
  switch (category) {
    case 'kanji': {
      const questions = generateKanjiQuestions(10);
      return {
        title: 'N5 Kanji Speed Drill (10 Questions)',
        questions,
        timeLimitMinutes: 10,
      };
    }
    case 'vocab': {
      const questions = generateVocabQuestions(10);
      return {
        title: 'N5 Vocabulary Drill (10 Questions)',
        questions,
        timeLimitMinutes: 10,
      };
    }
    case 'grammar': {
      const questions = generateGrammarQuestions(10);
      return {
        title: 'N5 Grammar & Particles Drill (10 Questions)',
        questions,
        timeLimitMinutes: 10,
      };
    }
    case 'dokkai': {
      const questions = generateDokkaiQuestions(5);
      return {
        title: 'N5 Reading Comprehension Drill (5 Passages)',
        questions,
        timeLimitMinutes: 15,
      };
    }
    case 'listening': {
      const questions = generateListeningQuestions(5);
      return {
        title: 'N5 Listening Chōkai Drill (5 Questions)',
        questions,
        timeLimitMinutes: 10,
      };
    }
    case 'all':
    default: {
      // Full official JLPT N5 style mock exam (25 questions total)
      const kanji = generateKanjiQuestions(5);
      const vocab = generateVocabQuestions(7);
      const grammar = generateGrammarQuestions(6);
      const dokkai = generateDokkaiQuestions(4);
      const listening = generateListeningQuestions(3);

      const allQuestions = [...kanji, ...vocab, ...grammar, ...dokkai, ...listening];
      return {
        title: 'Full JLPT N5 Official Mock Exam (25 Questions)',
        questions: allQuestions,
        timeLimitMinutes: 25,
      };
    }
  }
}

// =========================================================================
// STRICT JLPT N5 QUIZ GENERATORS (Grammar & Vocabulary)
// Strictly adhering to:
// 1. Strict JLPT N5 Alignment
// 2. Zero placeholders, tags, or metadata
// 3. Grammar fill-in with [ ? ] and matching grammatical category distractors
// 4. Vocabulary meaning with clean Japanese word and legitimate N5 meanings
// 5. Strict schema: { quiz_type, question, options, correct_answer, explanation }
// =========================================================================

export const N5_AUTHENTIC_GRAMMAR_QUIZZES: JLPTQuizPayload[] = [
  {
    quiz_type: "grammar",
    question: "わたしは 毎朝七時 [ ? ] 起きます。",
    options: ["に", "で", "を", "へ"],
    correct_answer: "に",
    explanation: "The particle 「に」 (ni) marks a specific point in time at which an action takes place ('七時に' = at 7 o'clock). 'で' indicates action location, 'を' indicates direct object, and 'へ' marks destination."
  },
  {
    quiz_type: "grammar",
    question: "図書館 [ ? ] 本を 三冊 借りました。",
    options: ["で", "に", "を", "へ"],
    correct_answer: "で",
    explanation: "The particle 「で」 (de) marks the physical location where an active event or action ('借りる' / borrowing) takes place. 'に' is for location of existence, 'を' marks direct objects, and 'へ' indicates direction."
  },
  {
    quiz_type: "grammar",
    question: "明日 友達と 新宿 [ ? ] 行きます。",
    options: ["へ", "を", "で", "から"],
    correct_answer: "へ",
    explanation: "The particle 「へ」 (he, pronounced 'e') indicates the direction or destination of motion with motion verbs like 行く (to go), 来る (to come), and 帰る (to return)."
  },
  {
    quiz_type: "grammar",
    question: "毎朝 パン [ ? ] 卵を 食べます。",
    options: ["と", "や", "も", "に"],
    correct_answer: "と",
    explanation: "The particle 「と」 (to) exhaustively joins nouns together in an 'A and B' complete list. 'や' is for non-exhaustive lists ('and things like'), and 'も' means 'also'."
  },
  {
    quiz_type: "grammar",
    question: "駅 [ ? ] 学校まで 歩いて 十五分です。",
    options: ["から", "まで", "より", "へ"],
    correct_answer: "から",
    explanation: "The particle pair 「から〜まで」 indicates the starting point ('from') and ending point ('to/until'). Here, 「駅から」 marks the starting point of the walk."
  },
  {
    quiz_type: "grammar",
    question: "教室に 先生 [ ? ] 生徒が います。",
    options: ["と", "も", "で", "を"],
    correct_answer: "と",
    explanation: "The particle 「と」 connects two nouns '先生' (teacher) and '生徒' (students) exhaustively in the existence sentence with います."
  },
  {
    quiz_type: "grammar",
    question: "すみません、窓を [ ? ] ください。",
    options: ["開けて", "開けないで", "開ける", "開きます"],
    correct_answer: "開けて",
    explanation: "To make a polite affirmative request asking someone to do an action, attach 「〜てください」 to the verb's Te-form. 開ける (Group 2 Ichidan) conjugates to 「開けて」."
  },
  {
    quiz_type: "grammar",
    question: "ここで 写真を [ ? ] ください。",
    options: ["撮らないで", "撮って", "撮る", "撮ります"],
    correct_answer: "撮らないで",
    explanation: "The negative polite request pattern 「〜ないでください」 ('please do not do') attaches to the plain negative Nai-form of the verb. 撮る (Group 1 Godan) conjugates to 「撮らないで」."
  },
  {
    quiz_type: "grammar",
    question: "日本へ 旅行に [ ? ] たいです。",
    options: ["行き", "行って", "行く", "行かない"],
    correct_answer: "行き",
    explanation: "The desire pattern 「〜たいです」 ('want to do') attaches directly to the Masu-stem of verbs. 行く -> 行きます -> Masu-stem is 「行き」."
  },
  {
    quiz_type: "grammar",
    question: "昨日は 天気が とても [ ? ] です。",
    options: ["よかったです", "いいです", "よくないです", "よくなかったです"],
    correct_answer: "よかったです",
    explanation: "The past affirmative polite form of the irregular i-adjective いい (良い / yoi) is 「よかったです」 ('it was good'). The past time indicator 「昨日」 requires past affirmative tense."
  }
];

export function generateStrictGrammarQuiz(): JLPTQuizPayload {
  const item = N5_AUTHENTIC_GRAMMAR_QUIZZES[Math.floor(Math.random() * N5_AUTHENTIC_GRAMMAR_QUIZZES.length)];
  const shuffledOptions = shuffleArray([...item.options]);
  return {
    quiz_type: "grammar",
    question: item.question,
    options: shuffledOptions,
    correct_answer: item.correct_answer,
    explanation: item.explanation,
  };
}

export function generateStrictVocabQuiz(targetWord?: string): JLPTQuizPayload {
  let target = targetWord ? N5_VOCAB_LIST.find((v) => v.word === targetWord) : undefined;
  if (!target) {
    target = N5_VOCAB_LIST[Math.floor(Math.random() * N5_VOCAB_LIST.length)];
  }

  // Filter 3 distinct, legitimate N5 distractors
  const distractors = shuffleArray(
    N5_VOCAB_LIST.filter(
      (v) => v.vocab_id !== target!.vocab_id && v.english_definition !== target!.english_definition
    ).map((v) => v.english_definition)
  ).slice(0, 3);

  const options = shuffleArray([target.english_definition, ...distractors]);

  return {
    quiz_type: "vocab",
    question: target.word,
    options,
    correct_answer: target.english_definition,
    explanation: `「${target.word}」（読み方: ${target.reading}）means "${target.english_definition}". Part of speech: ${target.part_of_speech}. Example: "${target.example_sentence.japanese}" (${target.example_sentence.english})`,
  };
}

export function generateStrictJLPTQuiz(type: 'grammar' | 'vocab'): JLPTQuizPayload {
  return type === 'grammar' ? generateStrictGrammarQuiz() : generateStrictVocabQuiz();
}
