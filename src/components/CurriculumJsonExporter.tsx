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
import { useTheme } from '../context/ThemeContext';
import { speakJapanese } from '../utils/audio';

const MODULE_META: Array<{
  key: CurriculumModuleKey;
  label: string;
  jpLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  accentDark: string;
  activeClass: string;
}> = [
  {
    key: 'vocabulary',
    label: 'Vocabulary',
    jpLabel: '語彙',
    icon: BookOpen,
    accent: 'text-amber-700',
    accentDark: 'text-amber-400',
    activeClass: 'bg-amber-600 text-white border-amber-600 shadow-xs',
  },
  {
    key: 'kanji',
    label: 'Kanji',
    jpLabel: '漢字',
    icon: Languages,
    accent: 'text-rose-700',
    accentDark: 'text-rose-400',
    activeClass: 'bg-rose-600 text-white border-rose-600 shadow-xs',
  },
  {
    key: 'grammar',
    label: 'Grammar',
    jpLabel: '文法',
    icon: Layers,
    accent: 'text-blue-700',
    accentDark: 'text-blue-400',
    activeClass: 'bg-blue-600 text-white border-blue-600 shadow-xs',
  },
  {
    key: 'reading',
    label: 'Reading',
    jpLabel: '読解',
    icon: FileText,
    accent: 'text-emerald-700',
    accentDark: 'text-emerald-400',
    activeClass: 'bg-emerald-600 text-white border-emerald-600 shadow-xs',
  },
  {
    key: 'listening',
    label: 'Listening',
    jpLabel: '聴解',
    icon: Headphones,
    accent: 'text-indigo-700',
    accentDark: 'text-indigo-400',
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

interface ExporterSurfaceTokens {
  card: string;
  subSurface: string;
  innerSurface: string;
  buttonSurface: string;
  inputSurface: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  codeBlock: string;
  correctOption: string;
}

function getExporterTokens(theme: ReturnType<typeof useTheme>['theme']): ExporterSurfaceTokens {
  const isIndigo = theme.id === 'indigo';
  if (theme.isDark) {
    return {
      card: `${theme.cardClass} ${theme.borderClass}`,
      subSurface: isIndigo ? 'bg-[#0F1933]' : 'bg-stone-900/70',
      innerSurface: isIndigo ? 'bg-[#0B1329]' : 'bg-[#121214]',
      buttonSurface: isIndigo
        ? 'bg-[#18264A] hover:bg-[#1E305C] text-slate-100 border-[#283E73]'
        : 'bg-stone-800 hover:bg-stone-700 text-stone-100 border-stone-700',
      inputSurface: isIndigo
        ? 'bg-[#0B1329] text-white border-[#283E73]'
        : 'bg-stone-900 text-stone-100 border-stone-700',
      border: theme.borderClass,
      textPrimary: theme.textPrimary,
      textSecondary: theme.textSecondary,
      textMuted: isIndigo ? 'text-slate-400' : 'text-stone-400',
      codeBlock: isIndigo
        ? 'bg-[#070D1D] text-slate-100 border-[#1E305C]'
        : 'bg-stone-950 text-stone-100 border-stone-800',
      correctOption: 'bg-emerald-950/60 border-emerald-700/80 text-emerald-200 font-bold',
    };
  }
  return {
    card: `${theme.cardClass} ${theme.borderClass}`,
    subSurface: 'bg-stone-50',
    innerSurface: 'bg-white',
    buttonSurface: 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200',
    inputSurface: 'bg-white text-stone-900 border-stone-300',
    border: theme.borderClass,
    textPrimary: theme.textPrimary,
    textSecondary: theme.textSecondary,
    textMuted: 'text-stone-500',
    codeBlock: 'bg-stone-900 text-stone-100 border-stone-800',
    correctOption: 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold',
  };
}

export const CurriculumJsonExporter: React.FC = () => {
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const { theme } = useTheme();
  const tokens = getExporterTokens(theme);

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
      <div className={`rounded-2xl p-5 border shadow-xs space-y-4 transition-colors duration-300 ${tokens.card}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                theme.isDark
                  ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                  : 'bg-emerald-100 text-emerald-800 border-emerald-200'
              }`}>
                Dual-Field Furigana Contract
              </span>
              <span className={`text-xs font-medium ${tokens.textMuted}`}>
                RFC-8259 Valid JSON • Zero Placeholders
              </span>
            </div>
            <h2 className={`text-xl font-extrabold flex items-center gap-2 ${tokens.textPrimary}`}>
              <Database className={`w-5 h-5 ${theme.isDark ? 'text-purple-400' : 'text-purple-600'}`} />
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
                : tokens.buttonSurface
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
                    : `${tokens.subSurface} ${tokens.border} ${tokens.textPrimary} ${
                        theme.isDark ? 'hover:opacity-90' : 'hover:border-stone-300'
                      }`
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-white' : theme.isDark ? m.accentDark : m.accent}`} />
                  <span className={`text-[11px] font-jp font-bold ${isSelected ? 'text-white/90' : tokens.textMuted}`}>
                    {m.jpLabel}
                  </span>
                </div>
                <div className="text-sm font-extrabold">{m.label}</div>
                <div className={`text-[11px] font-mono ${isSelected ? 'text-white/90' : tokens.textMuted}`}>
                  {total.items} items • {total.lessons} lessons
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lesson Controls (when inspecting a lesson batch) */}
      {scope === 'lesson' && (
        <div className={`rounded-2xl p-4 border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 transition-colors duration-300 ${tokens.card}`}>
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setSelectedLesson((prev) => Math.max(1, prev - 1))}
              disabled={selectedLesson <= 1}
              className={`p-2 rounded-xl border disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${tokens.buttonSurface}`}
              aria-label="Previous lesson"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <select
              value={selectedLesson}
              onChange={(e) => setSelectedLesson(Number(e.target.value))}
              className={`flex-1 min-w-0 px-3 py-2 rounded-xl border text-sm font-semibold focus:outline-hidden focus:ring-2 focus:ring-purple-500 ${tokens.inputSurface}`}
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
              className={`p-2 rounded-xl border disabled:opacity-40 disabled:cursor-not-allowed transition-colors ${tokens.buttonSurface}`}
              aria-label="Next lesson"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <span className={`px-2.5 py-1 rounded-lg text-xs font-mono border ${tokens.subSurface} ${tokens.border} ${tokens.textSecondary}`}>
              {currentLessonMeta.id_range} • {currentLessonMeta.item_count} items
            </span>
            <button
              type="button"
              onClick={handleDownloadFullModule}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors ${
                theme.isDark
                  ? 'bg-white text-stone-900 hover:bg-stone-200'
                  : 'bg-stone-900 text-white hover:bg-stone-800'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export All {moduleLessons.length} Lessons</span>
            </button>
          </div>
        </div>
      )}

      {/* Inspector Card */}
      <div className={`rounded-3xl border shadow-md overflow-hidden transition-colors duration-300 ${tokens.card}`}>
        {/* Toolbar */}
        <div className={`px-6 py-4 border-b flex flex-col lg:flex-row lg:items-center justify-between gap-3 ${tokens.subSurface} ${tokens.border}`}>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => setActiveTab('json')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                activeTab === 'json'
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : tokens.buttonSurface
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              Raw RFC-8259 JSON
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('preview')}
              disabled={scope === 'index'}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border disabled:opacity-40 disabled:cursor-not-allowed ${
                activeTab === 'preview' && scope === 'lesson'
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : tokens.buttonSurface
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Live Furigana Preview
            </button>

            {activeTab === 'preview' && scope === 'lesson' && (
              <div className={`flex items-center gap-1 ml-1 p-0.5 rounded-lg text-[11px] border ${tokens.innerSurface} ${tokens.border}`}>
                <span className={`px-1.5 font-bold ${tokens.textMuted}`}>ふり:</span>
                {furiganaModes.map((fm) => (
                  <button
                    key={fm.id}
                    type="button"
                    onClick={() => setFuriganaMode(fm.id)}
                    className={`px-2 py-0.5 rounded-md font-bold transition-all ${
                      furiganaMode === fm.id
                        ? theme.isDark
                          ? 'bg-purple-600 text-white shadow-2xs'
                          : 'bg-stone-900 text-white shadow-2xs'
                        : tokens.textSecondary
                    }`}
                  >
                    {fm.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-md flex items-center gap-1 border ${
              theme.isDark
                ? 'bg-emerald-950/60 text-emerald-300 border-emerald-800'
                : 'bg-emerald-50 text-emerald-700 border-emerald-200'
            }`}>
              <CheckCircle2 className="w-3 h-3" />
              Dual-Field Verified
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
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
            <pre className={`p-5 rounded-2xl text-xs font-mono overflow-x-auto max-h-[620px] leading-relaxed border shadow-inner ${tokens.codeBlock}`}>
              {rawJson}
            </pre>
          ) : (
            <CurriculumLessonPreview
              payload={payload as Exclude<typeof payload, ReturnType<typeof getCurriculumIndex>>}
              tokens={tokens}
              isDark={theme.isDark}
            />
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
  tokens: ExporterSurfaceTokens;
  isDark: boolean;
}> = ({ payload, tokens, isDark }) => {
  if (payload.module === 'vocabulary') {
    return (
      <div className="space-y-4">
        <PreviewHeader
          title={`Lesson ${payload.lesson_number}: ${payload.lesson_title}`}
          subtitle={`${payload.items.length} vocabulary items`}
          tokens={tokens}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {payload.items.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border space-y-2 ${tokens.subSurface} ${tokens.border}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className={`text-[10px] font-mono mr-2 ${tokens.textMuted}`}>{item.id}</span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                    isDark ? 'bg-amber-950/60 text-amber-300' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {item.part_of_speech}
                  </span>
                  <div className={`text-xl font-bold mt-1 ${tokens.textPrimary}`}>
                    <FuriganaText text={item.furigana} japanese={item.japanese} />
                  </div>
                  <div className={`text-xs font-mono ${tokens.textMuted}`}>{item.romaji}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(item.japanese)}
                  className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
                  aria-label={`Listen to ${item.japanese}`}
                >
                  <Volume2 className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
                </button>
              </div>
              <div className={`text-sm font-semibold ${tokens.textPrimary}`}>
                {item.meaning_en}
              </div>
              <div className={`p-2.5 rounded-xl border text-xs space-y-0.5 ${tokens.innerSurface} ${tokens.border}`}>
                <div className={`font-medium ${tokens.textPrimary}`}>
                  <FuriganaText text={item.example.furigana} japanese={item.example.japanese} />
                </div>
                <div className={`italic ${tokens.textMuted}`}>{item.example.english}</div>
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
          tokens={tokens}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {payload.items.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border space-y-3 ${tokens.subSurface} ${tokens.border}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-3xl font-jp font-bold ${tokens.innerSurface} ${tokens.border} ${tokens.textPrimary}`}>
                    {item.character}
                  </div>
                  <div>
                    <div className={`text-[10px] font-mono ${tokens.textMuted}`}>
                      {item.id} • {item.strokes} strokes
                    </div>
                    <div className={`text-sm font-bold capitalize ${tokens.textPrimary}`}>
                      {item.meaning_en}
                    </div>
                    <div className={`text-[11px] font-jp ${tokens.textSecondary}`}>
                      音: {item.onyomi.join('、') || '—'} / 訓: {item.kunyomi.join('、') || '—'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(item.character)}
                  className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
                >
                  <Volume2 className={`w-4 h-4 ${isDark ? 'text-rose-400' : 'text-rose-600'}`} />
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.compounds.map((c, idx) => (
                  <div
                    key={idx}
                    className={`px-2.5 py-1 rounded-lg border text-xs ${tokens.innerSurface} ${tokens.border}`}
                  >
                    <span className={`font-bold mr-1.5 ${tokens.textPrimary}`}>
                      <FuriganaText text={c.furigana} japanese={c.japanese} />
                    </span>
                    <span className={tokens.textMuted}>{c.meaning_en}</span>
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
          tokens={tokens}
        />
        <div className="space-y-3">
          {payload.items.map((item) => (
            <div
              key={item.id}
              className={`p-4 rounded-2xl border space-y-2.5 ${tokens.subSurface} ${tokens.border}`}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className={`text-[10px] font-mono ${tokens.textMuted}`}>{item.id}</span>
                <span className={`text-base font-jp font-bold ${isDark ? 'text-blue-300' : 'text-blue-800'}`}>
                  {item.pattern}
                </span>
                <span className={`text-xs font-semibold ${tokens.textSecondary}`}>
                  — {item.meaning_en}
                </span>
              </div>
              <div className={`text-xs font-mono px-3 py-1.5 rounded-lg border ${tokens.innerSurface} ${tokens.border} ${tokens.textSecondary}`}>
                {item.structure}
              </div>
              <p className={`text-xs leading-relaxed ${tokens.textSecondary}`}>
                {item.explanation}
              </p>
              <div className="space-y-1.5">
                {item.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl border text-xs flex items-start justify-between gap-2 ${tokens.innerSurface} ${tokens.border}`}
                  >
                    <div>
                      <div className={`text-sm font-medium ${tokens.textPrimary}`}>
                        <FuriganaText text={ex.furigana} japanese={ex.japanese} />
                      </div>
                      <div className={`italic ${tokens.textMuted}`}>{ex.english}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(ex.japanese)}
                      className={`p-1 rounded-lg border shrink-0 transition-colors ${tokens.buttonSurface}`}
                    >
                      <Volume2 className={`w-3.5 h-3.5 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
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
          tokens={tokens}
        />
        <div className="space-y-4">
          {payload.passages.map((p) => (
            <div
              key={p.id}
              className={`p-5 rounded-2xl border space-y-3 ${tokens.subSurface} ${tokens.border}`}
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className={`text-[10px] font-mono mr-2 ${tokens.textMuted}`}>{p.id}</span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                    isDark ? 'bg-emerald-950/60 text-emerald-300' : 'bg-emerald-100 text-emerald-800'
                  }`}>
                    {p.type}
                  </span>
                  <h4 className={`text-lg font-bold mt-1 ${tokens.textPrimary}`}>
                    <FuriganaText text={p.title.furigana} japanese={p.title.japanese} />
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(p.body.japanese)}
                  className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
                >
                  <Volume2 className={`w-4 h-4 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                </button>
              </div>
              <div className={`p-4 rounded-xl border text-base leading-loose whitespace-pre-line ${tokens.innerSurface} ${tokens.border} ${tokens.textPrimary}`}>
                <FuriganaText text={p.body.furigana} japanese={p.body.japanese} />
              </div>
              <p className={`text-xs italic ${tokens.textMuted}`}>{p.body.english}</p>

              <div className="space-y-3 pt-1">
                {p.questions.map((q) => (
                  <div key={q.question_id} className="space-y-2">
                    <div className={`text-sm font-bold ${tokens.textPrimary}`}>
                      <FuriganaText text={q.prompt.furigana} japanese={q.prompt.japanese} />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <div
                          key={opt.option_id}
                          className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                            opt.is_correct
                              ? tokens.correctOption
                              : `${tokens.innerSurface} ${tokens.border} ${tokens.textSecondary}`
                          }`}
                        >
                          <span>
                            {opt.option_id}. <FuriganaText text={opt.furigana} japanese={opt.japanese} />
                          </span>
                          {opt.is_correct && <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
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
        tokens={tokens}
      />
      <div className="space-y-4">
        {payload.items.map((item) => (
          <div
            key={item.id}
            className={`p-5 rounded-2xl border space-y-3 ${tokens.subSurface} ${tokens.border}`}
          >
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className={`text-[10px] font-mono mr-2 ${tokens.textMuted}`}>{item.id}</span>
                <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                  isDark ? 'bg-indigo-950/60 text-indigo-300' : 'bg-indigo-100 text-indigo-800'
                }`}>
                  {item.category}
                </span>
                <p className={`text-xs mt-1 ${tokens.textSecondary}`}>{item.context_en}</p>
              </div>
              <button
                type="button"
                onClick={() => speakJapanese(item.script.map((s) => s.japanese).join('。'))}
                className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
              >
                <Volume2 className={`w-4 h-4 ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`} />
              </button>
            </div>
            <div className={`p-3.5 rounded-xl border space-y-2 text-sm ${tokens.innerSurface} ${tokens.border}`}>
              {item.script.map((turn, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className={`text-[11px] font-bold uppercase px-1.5 py-0.5 rounded shrink-0 ${tokens.subSurface} ${tokens.textMuted}`}>
                    {turn.speaker}
                  </span>
                  <div className={tokens.textPrimary}>
                    <FuriganaText text={turn.furigana} japanese={turn.japanese} />
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-2">
              <div className={`text-sm font-bold ${tokens.textPrimary}`}>
                <FuriganaText text={item.question.furigana} japanese={item.question.japanese} />
              </div>
              <div className={`text-xs italic ${tokens.textMuted}`}>{item.question.english}</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {item.options.map((opt) => (
                  <div
                    key={opt.option_id}
                    className={`p-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                      opt.is_correct
                        ? tokens.correctOption
                        : `${tokens.innerSurface} ${tokens.border} ${tokens.textSecondary}`
                    }`}
                  >
                    <span>
                      {opt.option_id}. <FuriganaText text={opt.furigana} japanese={opt.japanese} />
                    </span>
                    {opt.is_correct && <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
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

const PreviewHeader: React.FC<{ title: string; subtitle: string; tokens: ExporterSurfaceTokens }> = ({
  title,
  subtitle,
  tokens,
}) => (
  <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b ${tokens.border}`}>
    <h3 className={`text-base font-extrabold ${tokens.textPrimary}`}>{title}</h3>
    <span className={`text-xs font-medium ${tokens.textMuted}`}>
      {subtitle} • Toggle Always / Hover / Hide above to test Furigana
    </span>
  </div>
);
