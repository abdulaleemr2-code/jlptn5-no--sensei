import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  Languages,
  Layers,
  FileText,
  Headphones,
  Code,
  Eye,
  Copy,
  Check,
  Download,
  ChevronLeft,
  ChevronRight,
  Database,
  Volume2,
  CheckCircle2,
} from 'lucide-react';
import { CurriculumModuleKey, VocabCurriculumLesson, KanjiCurriculumLesson, GrammarCurriculumLesson, ReadingCurriculumLesson, ListeningCurriculumLesson } from '../types';
import { CURRICULUM_INDEX } from '../data/curriculumIndex';
import { getCurriculumIndex, buildLessonJson } from '../utils/curriculumBuilder';
import { FuriganaText } from '../utils/furigana';
import { useFurigana, FuriganaMode } from '../context/FuriganaContext';
import { speakJapanese } from '../utils/audio';

const MODULE_META: Array<{
  key: CurriculumModuleKey;
  label: string;
  jpLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  activeClass: string;
}> = [
  {
    key: 'vocabulary',
    label: 'Vocabulary',
    jpLabel: '語彙',
    icon: BookOpen,
    accent: 'text-amber-700',
    activeClass: 'bg-amber-600 text-white border-amber-600 shadow-xs',
  },
  {
    key: 'kanji',
    label: 'Kanji',
    jpLabel: '漢字',
    icon: Languages,
    accent: 'text-rose-700',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-xs',
  },
  {
    key: 'grammar',
    label: 'Grammar',
    jpLabel: '文法',
    icon: Layers,
    accent: 'text-blue-700',
    activeClass: 'bg-blue-600 text-white border-blue-600 shadow-xs',
  },
  {
    key: 'reading',
    label: 'Reading',
    jpLabel: '読解',
    icon: FileText,
    accent: 'text-emerald-700',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
  },
  {
    key: 'listening',
    label: 'Listening',
    jpLabel: '聴解',
    icon: Headphones,
    accent: 'text-indigo-700',
    activeClass: 'bg-indigo-600 text-white border-indigo-600 shadow-xs',
  },
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function downloadJsonFile(filename: string, jsonText: string) {
  const blob = new Blob([jsonText], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export const CurriculumJsonExporter: React.FC = () => {
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const [scope, setScope] = useState<'index' | 'lesson'>('lesson');
  const [selectedModule, setSelectedModule] = useState<CurriculumModuleKey>('vocabulary');
  const [selectedLesson, setSelectedLesson] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'json' | 'preview'>('json');
  const [copied, setCopied] = useState(false);

  const moduleLessons = CURRICULUM_INDEX.modules[selectedModule];
  const currentLessonMeta = moduleLessons[selectedLesson - 1] || moduleLessons[0];
  const moduleTotal = CURRICULUM_INDEX.totals[selectedModule];

  const payload = useMemo(() => {
    if (scope === 'index') return getCurriculumIndex();
    return buildLessonJson(selectedModule, selectedLesson);
  }, [scope, selectedModule, selectedLesson]);

  const rawJson = useMemo(() => JSON.stringify(payload, null, 2), [payload]);

  const handleSelectModule = (key: CurriculumModuleKey) => {
    setSelectedModule(key);
    setSelectedLesson(1);
    setScope('lesson');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(rawJson);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = rawJson;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadCurrent = () => {
    const filename =
      scope === 'index'
        ? 'jlpt_n5_curriculum_index.json'
        : `jlpt_n5_${selectedModule}_lesson_${pad2(selectedLesson)}.json`;
    downloadJsonFile(filename, rawJson);
  };

  const handleDownloadFullModule = () => {
    const allLessons = moduleLessons.map((meta) =>
      buildLessonJson(selectedModule, meta.lesson_number)
    );
    downloadJsonFile(
      `jlpt_n5_${selectedModule}_all_${moduleLessons.length}_lessons.json`,
      JSON.stringify(
        {
          curriculum: CURRICULUM_INDEX.curriculum,
          level: CURRICULUM_INDEX.level,
          furigana_contract: CURRICULUM_INDEX.furigana_contract,
          module: selectedModule,
          totals: moduleTotal,
          lessons: allLessons,
        },
        null,
        2
      )
    );
  };

  const furiganaModes: { id: FuriganaMode; label: string }[] = [
    { id: 'always', label: 'Always' },
    { id: 'hover', label: 'Hover' },
    { id: 'hide', label: 'Hide' },
  ];

  return (
    <div className="space-y-6">
      {/* Totals Summary Bar */}
      <div className="bg-white dark:bg-stone-900 rounded-2xl p-5 border border-stone-200 dark:border-stone-800 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800">
                Dual-Field Furigana Contract
              </span>
              <span className="text-xs text-stone-500 font-medium">
                RFC-8259 Valid JSON • Zero Placeholders
              </span>
            </div>
            <h2 className="text-xl font-extrabold text-stone-900 dark:text-stone-100 flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-600" />
              JLPT N5 Curriculum JSON Library
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              setScope('index');
              setActiveTab('json');
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 self-start sm:self-center ${
              scope === 'index'
                ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700 hover:bg-stone-100'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Full Curriculum Index</span>
          </button>
        </div>

        {/* 5 Module Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {MODULE_META.map((m) => {
            const Icon = m.icon;
            const total = CURRICULUM_INDEX.totals[m.key];
            const isSelected = scope === 'lesson' && selectedModule === m.key;
            return (
              <button
                key={m.key}
                type="button"
                onClick={() => handleSelectModule(m.key)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? m.activeClass
                    : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : m.accent}`} />
                  <span className={`text-[11px] font-jp font-bold ${isSelected ? 'text-white/90' : 'text-stone-400'}`}>
                    {m.jpLabel}
                  </span>
                </div>
                <div className="text-sm font-extrabold">{m.label}</div>
                <div className={`text-[11px] font-mono ${isSelected ? 'text-white/90' : 'text-stone-500 dark:text-stone-400'}`}>
                  {total.items} items • {total.lessons} lessons
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lesson Controls (when inspecting a lesson batch) */}
      {scope === 'lesson' && (
        <div className="bg-white dark:bg-stone-900 rounded-2xl p-4 border border-stone-200 dark:border-stone-800 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSelectedLesson((prev) => Math.max(1, prev - 1))}
              disabled={selectedLesson <= 1}
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous lesson"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <select
              value={selectedLesson}
              onChange={(e) => setSelectedLesson(Number(e.target.value))}
              className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-sm font-semibold text-stone-900 dark:text-stone-100 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
            >
              {moduleLessons.map((meta) => (
                <option key={meta.lesson_number} value={meta.lesson_number}>
                  Lesson {meta.lesson_number}: {meta.lesson_title} ({meta.id_range}, {meta.item_count} items)
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setSelectedLesson((prev) => Math.min(moduleLessons.length, prev + 1))}
              disabled={selectedLesson >= moduleLessons.length}
              className="p-2 rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 hover:bg-stone-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              aria-label="Next lesson"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-xs font-mono text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700">
              {currentLessonMeta.id_range} • {currentLessonMeta.item_count} items
            </span>
            <button
              type="button"
              onClick={handleDownloadFullModule}
              className="px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 dark:bg-stone-100 dark:hover:bg-stone-200 text-white dark:text-stone-900 text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export All {moduleLessons.length} Lessons</span>
            </button>
          </div>
        </div>
      )}

      {/* Inspector Card */}
      <div className="bg-white dark:bg-stone-900 rounded-3xl border border-stone-200 dark:border-stone-800 shadow-md overflow-hidden">
        {/* Toolbar */}
        <div className="px-6 py-4 bg-stone-50 dark:bg-stone-800/60 border-b border-stone-200 dark:border-stone-700 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveTab('json')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'json'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-100'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              Raw RFC-8259 JSON
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              disabled={scope === 'index'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
                activeTab === 'preview' && scope === 'lesson'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-white dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-100'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Live Furigana Preview
            </button>

            {activeTab === 'preview' && scope === 'lesson' && (
              <div className="flex items-center gap-1 ml-1 bg-stone-200/70 dark:bg-stone-700/70 p-0.5 rounded-lg text-[11px]">
                <span className="px-1.5 font-bold text-stone-500 dark:text-stone-300">ふり:</span>
                {furiganaModes.map((fm) => (
                  <button
                    key={fm.id}
                    type="button"
                    onClick={() => setFuriganaMode(fm.id)}
                    className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                      furiganaMode === fm.id
                        ? 'bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 shadow-2xs'
                        : 'text-stone-600 dark:text-stone-300'
                    }`}
                  >
                    {fm.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800 px-2 py-0.5 rounded-md flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" />
              Dual-Field Verified
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="flex items-center gap-1 text-xs font-semibold text-stone-700 dark:text-stone-200 bg-white dark:bg-stone-800 hover:bg-stone-100 dark:hover:bg-stone-700 px-2.5 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy JSON'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadCurrent}
              className="flex items-center gap-1 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 px-3 py-1.5 rounded-lg transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download .json</span>
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {activeTab === 'json' || scope === 'index' ? (
            <pre className="p-5 bg-stone-900 text-stone-100 rounded-2xl text-xs font-mono overflow-x-auto max-h-[620px] leading-relaxed border border-stone-800 shadow-inner">
              {rawJson}
            </pre>
          ) : (
            <CurriculumLessonPreview payload={payload as Exclude<typeof payload, ReturnType<typeof getCurriculumIndex>>} />
          )}
        </div>
      </div>
    </div>
  );
};

const CurriculumLessonPreview: React.FC<{
  payload:
    | VocabCurriculumLesson
    | KanjiCurriculumLesson
    | GrammarCurriculumLesson
    | ReadingCurriculumLesson
    | ListeningCurriculumLesson;
}> = ({ payload }) => {
  if (payload.module === 'vocabulary') {
    return (
      <div className="space-y-4">
        <PreviewHeader
          title={`Lesson ${payload.lesson_number}: ${payload.lesson_title}`}
          subtitle={`${payload.items.length} vocabulary items`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {payload.items.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 mr-2">{item.id}</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    {item.part_of_speech}
                  </span>
                  <div className="text-xl font-bold text-stone-900 dark:text-stone-100 mt-1">
                    <FuriganaText text={item.furigana} japanese={item.japanese} />
                  </div>
                  <div className="text-xs text-stone-500 font-mono">{item.romaji}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(item.japanese)}
                  className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-100"
                  aria-label={`Listen to ${item.japanese}`}
                >
                  <Volume2 className="w-4 h-4 text-amber-600" />
                </button>
              </div>
              <div className="text-sm font-semibold text-stone-800 dark:text-stone-200">
                {item.meaning_en}
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs space-y-0.5">
                <div className="text-stone-900 dark:text-stone-100 font-medium">
                  <FuriganaText text={item.example.furigana} japanese={item.example.japanese} />
                </div>
                <div className="text-stone-500 italic">{item.example.english}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (payload.module === 'kanji') {
    return (
      <div className="space-y-4">
        <PreviewHeader
          title={`Lesson ${payload.lesson_number}: ${payload.lesson_title}`}
          subtitle={`${payload.items.length} kanji characters`}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {payload.items.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 space-y-3"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 flex items-center justify-center text-3xl font-jp font-bold text-stone-900 dark:text-stone-100">
                    {item.character}
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-stone-400">
                      {item.id} • {item.strokes} strokes
                    </div>
                    <div className="text-sm font-bold text-stone-900 dark:text-stone-100 capitalize">
                      {item.meaning_en}
                    </div>
                    <div className="text-[11px] font-jp text-stone-500">
                      音: {item.onyomi.join('、') || '—'} / 訓: {item.kunyomi.join('、') || '—'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(item.character)}
                  className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-100"
                >
                  <Volume2 className="w-4 h-4 text-rose-600" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.compounds.map((c, idx) => (
                  <div
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs"
                  >
                    <span className="font-bold text-stone-900 dark:text-stone-100 mr-1.5">
                      <FuriganaText text={c.furigana} japanese={c.japanese} />
                    </span>
                    <span className="text-stone-500">{c.meaning_en}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (payload.module === 'grammar') {
    return (
      <div className="space-y-4">
        <PreviewHeader
          title={`Lesson ${payload.lesson_number}: ${payload.lesson_title}`}
          subtitle={`${payload.items.length} grammar points`}
        />
        <div className="space-y-3">
          {payload.items.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 space-y-2.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-mono text-stone-400">{item.id}</span>
                <span className="text-base font-jp font-bold text-blue-800 dark:text-blue-300">
                  {item.pattern}
                </span>
                <span className="text-xs font-semibold text-stone-600 dark:text-stone-300">
                  — {item.meaning_en}
                </span>
              </div>
              <div className="text-xs font-mono text-stone-600 dark:text-stone-400 bg-white dark:bg-stone-900 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-stone-700">
                {item.structure}
              </div>
              <p className="text-xs text-stone-700 dark:text-stone-300 leading-relaxed">
                {item.explanation}
              </p>
              <div className="space-y-1.5">
                {item.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-xs flex items-start justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-medium text-stone-900 dark:text-stone-100">
                        <FuriganaText text={ex.furigana} japanese={ex.japanese} />
                      </div>
                      <div className="text-stone-500 italic">{ex.english}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(ex.japanese)}
                      className="p-1 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 shrink-0"
                    >
                      <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (payload.module === 'reading') {
    return (
      <div className="space-y-4">
        <PreviewHeader
          title={`Lesson ${payload.lesson_number}: ${payload.lesson_title}`}
          subtitle={`${payload.passages.length} reading passages`}
        />
        <div className="space-y-4">
          {payload.passages.map((p) => (
            <div
              key={p.id}
              className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono text-stone-400 mr-2">{p.id}</span>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {p.type}
                  </span>
                  <h4 className="text-lg font-bold text-stone-900 dark:text-stone-100 mt-1">
                    <FuriganaText text={p.title.furigana} japanese={p.title.japanese} />
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(p.body.japanese)}
                  className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-100"
                >
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                </button>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 text-base leading-loose whitespace-pre-line text-stone-900 dark:text-stone-100">
                <FuriganaText text={p.body.furigana} japanese={p.body.japanese} />
              </div>
              <p className="text-xs text-stone-500 italic">{p.body.english}</p>

              <div className="space-y-3 pt-1">
                {p.questions.map((q) => (
                  <div key={q.question_id} className="space-y-2">
                    <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                      <FuriganaText text={q.prompt.furigana} japanese={q.prompt.japanese} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <div
                          key={opt.option_id}
                          className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                            opt.is_correct
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-200 font-bold'
                              : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                          }`}
                        >
                          <span>
                            {opt.option_id}. <FuriganaText text={opt.furigana} japanese={opt.japanese} />
                          </span>
                          {opt.is_correct && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <PreviewHeader
        title={`Lesson ${payload.lesson_number}: ${payload.lesson_title}`}
        subtitle={`${payload.items.length} listening items`}
      />
      <div className="space-y-4">
        {payload.items.map((item) => (
          <div
            key={item.id}
            className="p-5 rounded-2xl bg-stone-50 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono text-stone-400 mr-2">{item.id}</span>
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {item.category}
                </span>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">{item.context_en}</p>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(item.script.map((s) => s.japanese).join('。'))}
                className="p-1.5 rounded-lg bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 hover:bg-stone-100"
              >
                <Volume2 className="w-4 h-4 text-indigo-600" />
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 space-y-2 text-sm">
              {item.script.map((turn, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-[11px] font-bold uppercase px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-500 shrink-0">
                    {turn.speaker}
                  </span>
                  <div className="text-stone-900 dark:text-stone-100">
                    <FuriganaText text={turn.furigana} japanese={turn.japanese} />
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <div className="text-sm font-bold text-stone-900 dark:text-stone-100">
                <FuriganaText text={item.question.furigana} japanese={item.question.japanese} />
              </div>
              <div className="text-xs text-stone-500 italic">{item.question.english}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.options.map((opt) => (
                  <div
                    key={opt.option_id}
                    className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                      opt.is_correct
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-200 font-bold'
                        : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                    }`}
                  >
                    <span>
                      {opt.option_id}. <FuriganaText text={opt.furigana} japanese={opt.japanese} />
                    </span>
                    {opt.is_correct && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const PreviewHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-stone-200 dark:border-stone-700">
    <h3 className="text-base font-extrabold text-stone-900 dark:text-stone-100">{title}</h3>
    <span className="text-xs text-stone-500 font-medium">{subtitle} • Toggle Always / Hover / Hide above to test Furigana</span>
  </div>
);
