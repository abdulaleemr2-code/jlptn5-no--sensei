import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { N5_VOCAB_LIST } from '../src/data/vocabList.ts';
import { N5_KANJI_LIST } from '../src/data/kanjiList.ts';
import { N5_GRAMMAR_LIST } from '../src/data/grammarList.ts';
import { N5_DOKKAI_LIST } from '../src/data/dokkaiList.ts';
import { N5_DOKKAI_DRILLS } from '../src/data/dokkaiDrillsData.ts';
import { N5_LISTENING_LIST } from '../src/data/listeningList.ts';
import { N5_AUTHENTIC_GRAMMAR_QUIZZES } from '../src/utils/testGenerator.ts';
import { applySm2Review, createInitialSrsItem } from '../src/utils/srs.ts';
import { stripAnnotatedSegments } from './auditFurigana.ts';

const KANJI_RE = /[\u4E00-\u9FAF\u3400-\u4DBF]/;

function findDuplicates(values: string[]): string[] {
  const counts = new Map<string, number>();
  const dupes: string[] = [];
  for (const v of values) {
    const c = (counts.get(v) || 0) + 1;
    counts.set(v, c);
    if (c === 2) dupes.push(v);
  }
  return dupes;
}

interface Failure {
  category: 'duplicates' | 'furigana' | 'quiz_integrity' | 'pwa_assets' | 'srs';
  detail: string;
}

function runSanityChecks() {
  const failures: Failure[] = [];
  const fail = (category: Failure['category'], detail: string) => failures.push({ category, detail });

  // 1. Duplicate IDs & primary keys
  const duplicateChecks: Array<[string, string[]]> = [
    ['vocab_id', N5_VOCAB_LIST.map((v) => v.vocab_id)],
    ['vocab_word', N5_VOCAB_LIST.map((v) => v.word)],
    ['kanji_id', N5_KANJI_LIST.map((k) => k.kanji_id)],
    ['kanji_character', N5_KANJI_LIST.map((k) => k.character)],
    ['grammar_id', N5_GRAMMAR_LIST.map((g) => g.grammar_id)],
    ['grammar_pattern', N5_GRAMMAR_LIST.map((g) => g.pattern)],
    ['dokkai_id', N5_DOKKAI_LIST.map((d) => d.exercise_id)],
    ['dokkai_drill_id', N5_DOKKAI_DRILLS.map((d) => d.drill_id)],
    ['listening_id', N5_LISTENING_LIST.map((l) => l.exercise_id)],
  ];

  for (const [label, values] of duplicateChecks) {
    const dupes = findDuplicates(values);
    if (dupes.length > 0) {
      fail('duplicates', `${label} has ${dupes.length} duplicate(s): ${dupes.slice(0, 5).join(', ')}`);
    }
  }

  // 2. Furigana coverage (no empty furigana, no bare kanji outside base(reading), exact round-trip)
  const checkFurigana = (scope: string, japanese: string, furigana?: string | null) => {
    const f = (furigana ?? '').trim();
    if (!f) {
      fail('furigana', `${scope}: empty furigana`);
      return;
    }
    const bare = stripAnnotatedSegments(f);
    if (KANJI_RE.test(bare)) {
      const chars = Array.from(new Set(bare.match(/[\u4E00-\u9FAF\u3400-\u4DBF]/g) || [])).join('');
      fail('furigana', `${scope}: unannotated kanji "${chars}"`);
    }
    const stripped = f.replace(/\([\u3040-\u309F\u30A0-\u30FFー・\s/]+\)/g, '');
    if (japanese && stripped !== japanese) {
      fail('furigana', `${scope}: round-trip mismatch ("${stripped}" !== "${japanese}")`);
    }
  };

  for (const v of N5_VOCAB_LIST) {
    checkFurigana(`vocab:${v.vocab_id}.example`, v.example_sentence?.japanese || '', v.example_sentence?.furigana);
  }
  for (const g of N5_GRAMMAR_LIST) {
    (g.example_sentences || []).forEach((ex, idx) => {
      checkFurigana(`grammar:${g.grammar_id}.examples[${idx}]`, ex.japanese || '', ex.furigana);
    });
  }
  for (const d of N5_DOKKAI_LIST) {
    checkFurigana(`dokkai:${d.exercise_id}.title`, d.title_japanese || d.title || '', d.title_furigana);
    checkFurigana(`dokkai:${d.exercise_id}.passage`, d.passage_text || '', d.furigana_text);
    (d.questions || []).forEach((q, qIdx) => {
      checkFurigana(`dokkai:${d.exercise_id}.q[${qIdx}].prompt`, q.question_text || '', q.question_furigana);
      (q.options || []).forEach((opt, oIdx) => {
        checkFurigana(`dokkai:${d.exercise_id}.q[${qIdx}].opt[${oIdx}]`, opt, q.options_furigana?.[oIdx]);
      });
    });
  }
  for (const dr of N5_DOKKAI_DRILLS) {
    checkFurigana(`dokkai_drill:${dr.drill_id}.title`, dr.passage.title || '', dr.passage.title_furigana);
    checkFurigana(`dokkai_drill:${dr.drill_id}.passage`, dr.passage.text || '', dr.passage.furigana_text);
    checkFurigana(`dokkai_drill:${dr.drill_id}.prompt`, dr.question.prompt_japanese || '', dr.question.prompt_furigana);
    dr.question.options.forEach((opt, oIdx) => {
      checkFurigana(`dokkai_drill:${dr.drill_id}.opt[${oIdx}]`, opt.japanese || opt.text, opt.furigana);
    });
  }
  for (const l of N5_LISTENING_LIST) {
    checkFurigana(`listening:${l.exercise_id}.context`, l.context_setup.japanese, l.context_setup.furigana);
    checkFurigana(`listening:${l.exercise_id}.prompt`, l.question_prompt.japanese, l.question_prompt.furigana);
    l.dialogue_transcript.forEach((t, idx) => {
      checkFurigana(`listening:${l.exercise_id}.turn[${idx}]`, t.japanese, t.furigana);
    });
    l.options.forEach((o, idx) => {
      checkFurigana(`listening:${l.exercise_id}.opt[${idx}]`, o.japanese || o.text || '', o.furigana);
    });
  }

  // 3. Quiz Integrity (4 options, valid IDs/indices, exactly 1 correct)
  for (const d of N5_DOKKAI_LIST) {
    (d.questions || []).forEach((q, qIdx) => {
      if (!Array.isArray(q.options) || q.options.length !== 4) {
        fail('quiz_integrity', `dokkai:${d.exercise_id}.q[${qIdx}] has ${q.options?.length ?? 0} options (expected 4)`);
      }
      if (!Array.isArray(q.options_furigana) || q.options_furigana.length !== 4) {
        fail('quiz_integrity', `dokkai:${d.exercise_id}.q[${qIdx}] has ${q.options_furigana?.length ?? 0} options_furigana (expected 4)`);
      }
      if (typeof q.correct_option_index !== 'number' || q.correct_option_index < 0 || q.correct_option_index > 3) {
        fail('quiz_integrity', `dokkai:${d.exercise_id}.q[${qIdx}] invalid correct_option_index: ${q.correct_option_index}`);
      }
    });
  }

  const checkFourOptionObjectArray = (
    label: string,
    options: Array<{ option_id: number; is_correct: boolean; text?: string; japanese?: string }>
  ) => {
    if (!Array.isArray(options) || options.length !== 4) {
      fail('quiz_integrity', `${label} has ${options?.length ?? 0} options (expected 4)`);
      return;
    }
    const ids = options.map((o) => o.option_id).sort((a, b) => a - b);
    if (ids.join(',') !== '1,2,3,4') {
      fail('quiz_integrity', `${label} option_id sequence is [${ids.join(',')}] (expected [1,2,3,4])`);
    }
    const correctCount = options.filter((o) => o.is_correct === true).length;
    if (correctCount !== 1) {
      fail('quiz_integrity', `${label} has ${correctCount} correct options (expected exactly 1)`);
    }
  };

  for (const dr of N5_DOKKAI_DRILLS) {
    checkFourOptionObjectArray(`dokkai_drill:${dr.drill_id}`, dr.question.options);
  }
  for (const l of N5_LISTENING_LIST) {
    checkFourOptionObjectArray(`listening:${l.exercise_id}`, l.options);
  }
  N5_AUTHENTIC_GRAMMAR_QUIZZES.forEach((gq, idx) => {
    if (gq.options.length !== 4) {
      fail('quiz_integrity', `grammar_quiz[${idx}] has ${gq.options.length} options (expected 4)`);
    }
    const matches = gq.options.filter((o) => o === gq.correct_answer).length;
    if (matches !== 1) {
      fail('quiz_integrity', `grammar_quiz[${idx}] correct_answer matches ${matches} options (expected 1)`);
    }
  });

  // 4. PWA required icon assets
  const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const requiredAssets = [
    'public/icon.svg',
    'public/pwa-192x192.png',
    'public/pwa-512x512.png',
    'public/pwa-maskable-512x512.png',
    'public/apple-touch-icon.png',
  ];
  for (const rel of requiredAssets) {
    const full = path.join(rootDir, rel);
    if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
      fail('pwa_assets', `Missing or empty asset: ${rel}`);
    }
  }

  // 5. SM-2 SRS sanity check
  const now = new Date();
  const base = createInitialSrsItem('v_sanity_test', 'vocab', now);
  const g1 = applySm2Review(base, 4, now);
  const g2 = applySm2Review(g1, 4, now);
  const lapsed = applySm2Review(g2, 0, now);
  if (g1.interval !== 1 || g2.interval !== 6 || lapsed.interval !== 0 || lapsed.lapses !== 1) {
    fail('srs', `Unexpected SM-2 progression: g1=${g1.interval}, g2=${g2.interval}, lapsed=${lapsed.interval}/lapses=${lapsed.lapses}`);
  }
  let easeItem = base;
  for (let i = 0; i < 10; i++) {
    easeItem = applySm2Review(easeItem, 3, now);
  }
  if (easeItem.ease < 1.3) {
    fail('srs', `SM-2 ease dropped below 1.3 floor: ${easeItem.ease}`);
  }

  // Summary report
  const byCategory: Record<string, number> = {
    duplicates: 0,
    furigana: 0,
    quiz_integrity: 0,
    pwa_assets: 0,
    srs: 0,
  };
  for (const f of failures) {
    byCategory[f.category] = (byCategory[f.category] || 0) + 1;
  }

  console.log('=== JLPT N5 Master Automated Sanity Check ===');
  console.log('Dataset Totals:', {
    vocabulary: N5_VOCAB_LIST.length,
    kanji: N5_KANJI_LIST.length,
    grammar: N5_GRAMMAR_LIST.length,
    dokkaiPassages: N5_DOKKAI_LIST.length,
    dokkaiDrills: N5_DOKKAI_DRILLS.length,
    listeningItems: N5_LISTENING_LIST.length,
    grammarQuizzes: N5_AUTHENTIC_GRAMMAR_QUIZZES.length,
  });
  console.log('Failures by Category:', byCategory);

  if (failures.length > 0) {
    console.error('\nFailure details (first 20):');
    failures.slice(0, 20).forEach((f) => console.error(`- [${f.category}] ${f.detail}`));
    process.exit(1);
  }

  console.log('\nPASS: 0 duplicates, 100% Furigana coverage, valid 4-option/1-correct quizzes, PWA assets present, SM-2 intact.');
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  runSanityChecks();
}
