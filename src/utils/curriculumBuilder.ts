import { N5_VOCAB_LIST } from '../data/vocabList';
import { N5_KANJI_LIST } from '../data/kanjiList';
import { N5_GRAMMAR_LIST } from '../data/grammarList';
import { N5_DOKKAI_LIST } from '../data/dokkaiList';
import { N5_LISTENING_LIST } from '../data/listeningList';
import { CURRICULUM_INDEX, getLessonSlice } from '../data/curriculumIndex';
import { ensureDualText } from './furigana';
import {
  CurriculumModuleKey,
  VocabCurriculumLesson,
  KanjiCurriculumLesson,
  GrammarCurriculumLesson,
  ReadingCurriculumLesson,
  ListeningCurriculumLesson,
  CurriculumIndex,
} from '../types';

const KANA_DIGRAPHS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja',  じゅ: 'ju',  じょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa',  ふぃ: 'fi',  ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti',  でぃ: 'di',  うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ヴぁ: 'va',  ヴぃ: 'vi',  ヴぇ: 've', ヴぉ: 'vo',
};

const KANA_MONOGRAPHS: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', ゐ: 'wi', ゑ: 'we', を: 'wo', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo', ヴ: 'vu',
};

function katakanaToHiragana(str: string): string {
  return str.replace(/[\u30A1-\u30F6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

/**
 * Converts Hiragana or Katakana reading string to Hepburn romaji.
 */
export function kanaToRomaji(input: string): string {
  const hira = katakanaToHiragana(input).replace(/[\s・〜～()（）]/g, '');
  let out = '';
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    const next = hira[i + 1] || '';

    if (ch === 'っ' && next) {
      const pair = KANA_DIGRAPHS[hira.slice(i + 1, i + 3)] || KANA_MONOGRAPHS[next];
      if (pair) {
        out += pair[0];
        continue;
      }
    }

    if (ch === 'ー') {
      const lastVowelMatch = out.match(/[aeiou]$/);
      if (lastVowelMatch) {
        out += lastVowelMatch[0];
      }
      continue;
    }

    const digraph = KANA_DIGRAPHS[ch + next];
    if (digraph) {
      out += digraph;
      i++;
      continue;
    }

    out += KANA_MONOGRAPHS[ch] ?? ch;
  }
  return out;
}

const KANJI_REGEX = /[\u4E00-\u9FAF]/;

/**
 * Builds valid inline bracketed furigana for a standalone vocabulary word or kanji compound
 * when an explicit furigana string is not already provided.
 * Strips matching okurigana suffix so e.g. ("食べる", "たべる") -> "食(た)べる".
 */
export function buildInlineFurigana(japanese: string, reading: string): string {
  const cleanJp = (japanese || '').trim();
  const cleanReading = (reading || '').trim();
  if (!cleanJp) return '';
  if (!KANJI_REGEX.test(cleanJp) || !cleanReading || cleanJp === cleanReading) {
    return cleanJp;
  }

  // Strip shared hiragana/katakana prefix
  let prefixLen = 0;
  while (
    prefixLen < cleanJp.length &&
    prefixLen < cleanReading.length &&
    cleanJp[prefixLen] === cleanReading[prefixLen] &&
    !KANJI_REGEX.test(cleanJp[prefixLen])
  ) {
    prefixLen++;
  }

  // Strip shared okurigana suffix
  let suffixLen = 0;
  while (
    suffixLen < cleanJp.length - prefixLen &&
    suffixLen < cleanReading.length - prefixLen &&
    cleanJp[cleanJp.length - 1 - suffixLen] === cleanReading[cleanReading.length - 1 - suffixLen] &&
    !KANJI_REGEX.test(cleanJp[cleanJp.length - 1 - suffixLen])
  ) {
    suffixLen++;
  }

  const prefix = cleanJp.slice(0, prefixLen);
  const stemJp = cleanJp.slice(prefixLen, cleanJp.length - suffixLen);
  const stemRd = cleanReading.slice(prefixLen, cleanReading.length - suffixLen);
  const suffix = cleanJp.slice(cleanJp.length - suffixLen);

  if (!stemJp || !stemRd) {
    return `${cleanJp}(${cleanReading})`;
  }
  if (!KANJI_REGEX.test(stemJp)) {
    return cleanJp;
  }
  return `${prefix}${stemJp}(${stemRd})${suffix}`;
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function normalizePos(pos: string): string {
  const lower = pos.toLowerCase();
  if (lower.includes('verb')) return 'verb';
  if (lower.includes('i-adj')) return 'i-adjective';
  if (lower.includes('na-adj')) return 'na-adjective';
  if (lower.includes('adverb')) return 'adverb';
  if (lower.includes('expression')) return 'expression';
  if (lower.includes('noun')) return 'noun';
  return lower;
}

export function getCurriculumIndex(): CurriculumIndex {
  return CURRICULUM_INDEX;
}

export function buildVocabLessonJson(lessonNumber: number): VocabCurriculumLesson {
  const { start, end, meta } = getLessonSlice('vocabulary', lessonNumber);
  const slice = N5_VOCAB_LIST.slice(start, end);

  return {
    module: 'vocabulary',
    lesson_number: meta.lesson_number,
    lesson_title: meta.lesson_title,
    items: slice.map((item, idx) => {
      const idNum = start + idx + 1;
      const wordFuri = buildInlineFurigana(item.word, item.reading);
      const exDual = ensureDualText(
        item.example_sentence.japanese,
        item.example_sentence.furigana
      );
      return {
        id: `v_${pad3(idNum)}`,
        japanese: item.word,
        furigana: wordFuri,
        romaji: kanaToRomaji(item.reading || item.word),
        meaning_en: item.english_definition,
        part_of_speech: normalizePos(item.part_of_speech),
        example: {
          japanese: exDual.japanese,
          furigana: exDual.furigana,
          english: item.example_sentence.english,
        },
      };
    }),
  };
}

export function buildKanjiLessonJson(lessonNumber: number): KanjiCurriculumLesson {
  const { start, end, meta } = getLessonSlice('kanji', lessonNumber);
  const slice = N5_KANJI_LIST.slice(start, end);

  return {
    module: 'kanji',
    lesson_number: meta.lesson_number,
    lesson_title: meta.lesson_title,
    items: slice.map((item, idx) => {
      const idNum = start + idx + 1;
      return {
        id: `k_${pad3(idNum)}`,
        character: item.character,
        strokes: item.stroke_count,
        onyomi: item.onyomi,
        kunyomi: item.kunyomi,
        meaning_en: item.english_meaning,
        compounds: item.compounds.map((c) => {
          const jp = c.japanese || c.word;
          const furi = c.furigana || buildInlineFurigana(jp, c.reading);
          const dual = ensureDualText(jp, furi);
          return {
            japanese: dual.japanese,
            furigana: dual.furigana,
            meaning_en: c.meaning,
          };
        }),
      };
    }),
  };
}

export function buildGrammarLessonJson(lessonNumber: number): GrammarCurriculumLesson {
  const { start, end, meta } = getLessonSlice('grammar', lessonNumber);
  const slice = N5_GRAMMAR_LIST.slice(start, end);

  return {
    module: 'grammar',
    lesson_number: meta.lesson_number,
    lesson_title: meta.lesson_title,
    items: slice.map((item, idx) => {
      const idNum = start + idx + 1;
      return {
        id: `g_${pad3(idNum)}`,
        pattern: item.pattern,
        structure: item.formation_rule,
        meaning_en: item.meaning,
        explanation: item.explanation,
        examples: item.example_sentences.map((ex) => {
          const dual = ensureDualText(ex.japanese, ex.furigana);
          return {
            japanese: dual.japanese,
            furigana: dual.furigana,
            english: ex.english,
          };
        }),
      };
    }),
  };
}

export function buildReadingLessonJson(lessonNumber: number): ReadingCurriculumLesson {
  const { start, end, meta } = getLessonSlice('reading', lessonNumber);
  const slice = N5_DOKKAI_LIST.slice(start, end);

  return {
    module: 'reading',
    lesson_number: meta.lesson_number,
    lesson_title: meta.lesson_title,
    passages: slice.map((item, idx) => {
      const idNum = start + idx + 1;
      const rId = `r_${pad3(idNum)}`;
      const titleDual = ensureDualText(item.title_japanese || item.title, item.title_furigana);
      const bodyDual = ensureDualText(item.passage_text, item.furigana_text);

      return {
        id: rId,
        type: item.passage_type,
        title: titleDual,
        body: {
          japanese: bodyDual.japanese,
          furigana: bodyDual.furigana,
          english: item.english_translation || item.title,
        },
        questions: item.questions.map((q, qIdx) => {
          const promptDual = ensureDualText(q.question_text, q.question_furigana);
          return {
            question_id: `${rId}_q${qIdx + 1}`,
            prompt: promptDual,
            options: q.options.map((opt, oIdx) => {
              const optDual = ensureDualText(opt, q.options_furigana?.[oIdx]);
              return {
                option_id: oIdx + 1,
                japanese: optDual.japanese,
                furigana: optDual.furigana,
                is_correct: oIdx === q.correct_option_index,
              };
            }),
            explanation_en: q.explanation,
          };
        }),
      };
    }),
  };
}

export function buildListeningLessonJson(lessonNumber: number): ListeningCurriculumLesson {
  const { start, end, meta } = getLessonSlice('listening', lessonNumber);
  const slice = N5_LISTENING_LIST.slice(start, end);

  return {
    module: 'listening',
    lesson_number: meta.lesson_number,
    lesson_title: meta.lesson_title,
    items: slice.map((item, idx) => {
      const idNum = start + idx + 1;
      const lId = `l_${pad3(idNum)}`;
      const speakerMap = new Map(item.audio_metadata.speakers.map((s) => [s.id, s]));
      const qDual = ensureDualText(item.question_prompt.japanese, item.question_prompt.furigana);

      return {
        id: lId,
        category: item.category,
        context_en: item.context_setup.english,
        script: item.dialogue_transcript.map((turn) => {
          const spk = speakerMap.get(turn.speaker);
          const isMale = spk?.gender === 'male';
          const dual = ensureDualText(turn.japanese, turn.furigana);
          return {
            speaker: spk ? spk.role.split(' ')[0] : isMale ? 'Man' : 'Woman',
            voice_hint: isMale ? 'ja-JP-male' : 'ja-JP-female',
            japanese: dual.japanese,
            furigana: dual.furigana,
          };
        }),
        question: {
          japanese: qDual.japanese,
          furigana: qDual.furigana,
          english: item.question_prompt.english,
        },
        options: item.options.map((opt) => {
          const dual = ensureDualText(opt.japanese || opt.text, opt.furigana);
          return {
            option_id: opt.option_id,
            japanese: dual.japanese,
            furigana: dual.furigana,
            is_correct: opt.is_correct,
          };
        }),
        explanation_en: item.explanation.summary_english,
      };
    }),
  };
}

export function buildLessonJson(moduleKey: CurriculumModuleKey, lessonNumber: number) {
  switch (moduleKey) {
    case 'vocabulary':
      return buildVocabLessonJson(lessonNumber);
    case 'kanji':
      return buildKanjiLessonJson(lessonNumber);
    case 'grammar':
      return buildGrammarLessonJson(lessonNumber);
    case 'reading':
      return buildReadingLessonJson(lessonNumber);
    case 'listening':
      return buildListeningLessonJson(lessonNumber);
  }
}
