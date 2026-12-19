import { N5_VOCAB_LIST } from '../src/data/vocabList.ts';
import { N5_KANJI_LIST } from '../src/data/kanjiList.ts';
import { N5_GRAMMAR_LIST } from '../src/data/grammarList.ts';
import { N5_DOKKAI_LIST } from '../src/data/dokkaiList.ts';
import { N5_LISTENING_LIST } from '../src/data/listeningList.ts';

const KANJI_RE = /[\u4E00-\u9FAF\u3400-\u4DBF]/;
const ANNOTATED_RE = /([^\s()、。！？「」『』【】・：；,.;:!?\n]+)\([^)]+\)/g;

/** Removes already-annotated base(reading) segments so only bare characters remain. */
export function stripAnnotatedSegments(furigana: string): string {
  return furigana.replace(ANNOTATED_RE, '');
}

export function hasBareKanji(furigana: string): boolean {
  return KANJI_RE.test(stripAnnotatedSegments(furigana));
}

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

interface AuditIssue {
  module: string;
  id: string;
  field: string;
  japanese: string;
  furigana: string;
  bareChars: string;
}

function runAudit() {
  const issues: AuditIssue[] = [];
  const check = (module: string, id: string, field: string, japanese: string, furigana?: string | null) => {
    const f = (furigana ?? '').trim();
    if (!f) {
      issues.push({ module, id, field, japanese, furigana: f, bareChars: 'EMPTY_FURIGANA' });
      return;
    }
    const remainder = stripAnnotatedSegments(f);
    if (KANJI_RE.test(remainder)) {
      const bareChars = Array.from(new Set(remainder.match(/[\u4E00-\u9FAF\u3400-\u4DBF]/g) || [])).join('');
      issues.push({ module, id, field, japanese, furigana: f, bareChars });
    }
  };

  // 1. Vocabulary
  for (const v of N5_VOCAB_LIST as any[]) {
    check('vocabulary', v.vocab_id, 'example_sentence', v.example_sentence?.japanese || '', v.example_sentence?.furigana);
  }

  // 2. Grammar
  for (const g of N5_GRAMMAR_LIST as any[]) {
    (g.example_sentences || []).forEach((ex: any, idx: number) => {
      check('grammar', g.grammar_id, `example_sentences[${idx}]`, ex.japanese || '', ex.furigana);
    });
  }

  // 3. Reading (Dokkai)
  for (const d of N5_DOKKAI_LIST as any[]) {
    check('reading', d.exercise_id, 'title', d.title_japanese || d.title || '', d.title_furigana);
    check('reading', d.exercise_id, 'passage_text', d.passage_text || '', d.furigana_text);
    (d.questions || []).forEach((q: any, qIdx: number) => {
      check('reading', d.exercise_id, `questions[${qIdx}].question_text`, q.question_text || '', q.question_furigana);
      (q.options || []).forEach((opt: string, oIdx: number) => {
        check('reading', d.exercise_id, `questions[${qIdx}].options[${oIdx}]`, opt, q.options_furigana?.[oIdx]);
      });
    });
  }

  // 4. Listening (Chokai)
  for (const l of N5_LISTENING_LIST as any[]) {
    check('listening', l.exercise_id, 'context_setup', l.context_setup?.japanese || '', l.context_setup?.furigana);
    check('listening', l.exercise_id, 'question_prompt', l.question_prompt?.japanese || '', l.question_prompt?.furigana);
    (l.dialogue_transcript || []).forEach((t: any, idx: number) => {
      check('listening', l.exercise_id, `dialogue_transcript[${idx}]`, t.japanese || '', t.furigana);
    });
    (l.options || []).forEach((o: any, idx: number) => {
      check('listening', l.exercise_id, `options[${idx}]`, o.japanese || o.text || '', o.furigana);
    });
  }

  // Duplicate checks
  const dupes = {
    vocabIds: findDuplicates((N5_VOCAB_LIST as any[]).map((v) => v.vocab_id)),
    vocabWords: findDuplicates((N5_VOCAB_LIST as any[]).map((v) => v.word)),
    kanjiIds: findDuplicates((N5_KANJI_LIST as any[]).map((k) => k.kanji_id)),
    kanjiChars: findDuplicates((N5_KANJI_LIST as any[]).map((k) => k.character)),
    grammarIds: findDuplicates((N5_GRAMMAR_LIST as any[]).map((g) => g.grammar_id)),
    grammarPatterns: findDuplicates((N5_GRAMMAR_LIST as any[]).map((g) => g.pattern)),
    readingIds: findDuplicates((N5_DOKKAI_LIST as any[]).map((d) => d.exercise_id)),
    listeningIds: findDuplicates((N5_LISTENING_LIST as any[]).map((l) => l.exercise_id)),
  };

  const totalDupes = Object.values(dupes).reduce((sum, arr) => sum + arr.length, 0);

  const countsByModule: Record<string, number> = {
    vocabulary: 0,
    grammar: 0,
    reading: 0,
    listening: 0,
  };
  for (const iss of issues) {
    countsByModule[iss.module] = (countsByModule[iss.module] || 0) + 1;
  }

  console.log('=== JLPT N5 Furigana & Duplicate Audit ===');
  console.log('Totals:', {
    vocabulary: N5_VOCAB_LIST.length,
    kanji: N5_KANJI_LIST.length,
    grammar: N5_GRAMMAR_LIST.length,
    reading: N5_DOKKAI_LIST.length,
    listening: N5_LISTENING_LIST.length,
  });
  console.log('Unannotated / Empty Furigana by Module:', countsByModule);
  console.log('Total Duplicate Issues:', totalDupes);
  if (totalDupes > 0) console.log('Duplicates:', dupes);

  if (process.argv.includes('--dump-unannotated')) {
    const uniqueSentences = Array.from(new Set(issues.map((i) => i.japanese)));
    console.log(`\nUnique sentences needing annotation (${uniqueSentences.length}):`);
    uniqueSentences.forEach((s, idx) => console.log(`${idx + 1}. ${s}`));
  } else if (issues.length > 0) {
    console.log('\nSample issues (first 15):');
    issues.slice(0, 15).forEach((iss) => {
      console.log(`- [${iss.module}:${iss.id}] ${iss.field}: bare="${iss.bareChars}" | "${iss.furigana}"`);
    });
  }

  if (issues.length > 0 || totalDupes > 0) {
    process.exit(1);
  }
  console.log('\nPASS: 100% Furigana coverage and 0 duplicates.');
}

import { fileURLToPath } from 'node:url';
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  runAudit();
}
