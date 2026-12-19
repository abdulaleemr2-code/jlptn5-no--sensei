import React, { useState } from 'react';
import { 
  Sparkles, 
  Send, 
  Code, 
  Copy, 
  Check, 
  Download, 
  Terminal, 
  Play, 
  Layers, 
  BookOpen, 
  Languages, 
  FileText, 
  CheckCircle2,
  Volume2,
  AlertCircle,
  Headphones,
  ShieldAlert,
  Database
} from 'lucide-react';
import { FuriganaText } from '../utils/furigana';
import { speakJapanese } from '../utils/audio';
import { CurriculumJsonExporter } from './CurriculumJsonExporter';
import { useTheme } from '../context/ThemeContext';

interface AISurfaceTokens {
  card: string;
  cardRaised: string;
  subSurface: string;
  innerSurface: string;
  buttonSurface: string;
  inputSurface: string;
  presetButton: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  codeBlock: string;
  correctOption: string;
  wrongOption: string;
  guardBox: string;
  guardBadge: string;
}

function getAISurfaceTokens(theme: ReturnType<typeof useTheme>['theme']): AISurfaceTokens {
  const isIndigo = theme.id === 'indigo';
  if (theme.isDark) {
    return {
      card: `${theme.cardClass} ${theme.borderClass}`,
      cardRaised: `${theme.cardClass} ${theme.borderClass}`,
      subSurface: isIndigo ? 'bg-[#0F1933]' : 'bg-stone-900/70',
      innerSurface: isIndigo ? 'bg-[#0B1329]' : 'bg-[#121214]',
      buttonSurface: isIndigo
        ? 'bg-[#18264A] hover:bg-[#1E305C] text-slate-100 border-[#283E73]'
        : 'bg-stone-800 hover:bg-stone-700 text-stone-100 border-stone-700',
      inputSurface: isIndigo
        ? 'bg-[#0B1329] text-white border-[#283E73] placeholder:text-slate-500'
        : 'bg-stone-900 text-stone-100 border-stone-700 placeholder:text-stone-500',
      presetButton: isIndigo
        ? 'bg-[#131F3F] border-[#283E73] hover:border-purple-400 hover:bg-[#1B2B54] text-slate-100'
        : 'bg-stone-900 border-stone-700 hover:border-purple-500 hover:bg-stone-800 text-stone-200',
      border: theme.borderClass,
      textPrimary: theme.textPrimary,
      textSecondary: theme.textSecondary,
      textMuted: isIndigo ? 'text-slate-400' : 'text-stone-400',
      codeBlock: isIndigo
        ? 'bg-[#070D1D] text-slate-100 border-[#1E305C]'
        : 'bg-stone-950 text-stone-100 border-stone-800',
      correctOption: 'bg-emerald-950/60 border-emerald-700/80 text-emerald-200 font-bold',
      wrongOption: isIndigo
        ? 'bg-[#0B1329] border-[#283E73] text-slate-200'
        : 'bg-stone-900 border-stone-700 text-stone-200',
      guardBox: 'bg-amber-950/35 border-amber-800/70',
      guardBadge: 'bg-amber-900/60 text-amber-200',
    };
  }
  return {
    card: `${theme.cardClass} ${theme.borderClass}`,
    cardRaised: `${theme.cardClass} ${theme.borderClass}`,
    subSurface: 'bg-stone-50',
    innerSurface: 'bg-white',
    buttonSurface: 'bg-white hover:bg-stone-100 text-stone-700 border-stone-200',
    inputSurface: 'bg-white text-stone-900 border-stone-300 placeholder:text-stone-400',
    presetButton: 'bg-white border-stone-200 hover:border-purple-300 hover:bg-purple-50 text-stone-700',
    border: theme.borderClass,
    textPrimary: theme.textPrimary,
    textSecondary: theme.textSecondary,
    textMuted: 'text-stone-500',
    codeBlock: 'bg-stone-900 text-stone-100 border-stone-800',
    correctOption: 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold',
    wrongOption: 'bg-white border-stone-200 text-stone-800',
    guardBox: 'bg-amber-50 border-amber-200',
    guardBadge: 'bg-amber-200 text-amber-900',
  };
}

export const AIEngineModule: React.FC = () => {
  const { theme } = useTheme();
  const tokens = getAISurfaceTokens(theme);
  const isDark = theme.isDark;
  const [engineView, setEngineView] = useState<'generator' | 'curriculum'>('curriculum');
  const [prompt, setPrompt] = useState<string>('Generate 5 Vocab flashcards for direction words');
  const [selectedModule, setSelectedModule] = useState<string>('vocab_flashcard');
  const [count, setCount] = useState<number>(5);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [outputPayload, setOutputPayload] = useState<any>(null);
  const [rawJson, setRawJson] = useState<string>('');
  const [sourceEngine, setSourceEngine] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'json' | 'preview'>('json');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const presets = [
    {
      title: 'Practice Quiz + Exit Guard (Schema 1)',
      prompt: 'Generate standard practice drill quiz with embedded exit guard for N5 vocabulary',
      module: 'vocab_quiz',
      count: 1,
    },
    {
      title: 'Reading Quiz + Exit Guard (Schema 2)',
      prompt: 'Generate reading dokkai quiz payload with embedded exit guard and holiday notice passage',
      module: 'reading_dokkai_quiz',
      count: 1,
    },
    {
      title: 'Full Mock Exam + Exit Guard (Schema 3)',
      prompt: 'Generate official full-length JLPT N5 mock exam payload with 3-action exit guard',
      module: 'full_mock_exam',
      count: 1,
    },
    {
      title: 'Dokkai Reading Drill (Dokkai Drill)',
      prompt: 'Generate an official JLPT N5 speed reading drill with furigana text, 4 choices, and explanation breakdown',
      module: 'reading_dokkai_drill',
      count: 1,
    },
    {
      title: 'Navigation Guard Event (Intercepted)',
      prompt: 'Generate router navigation intercepted payload for active reading drill session',
      module: 'router_navigation_intercepted',
      count: 1,
    },
    {
      title: 'Grammar Particle Quiz (文法 [ ? ])',
      prompt: 'Generate an authentic JLPT N5 grammar fill-in question testing particles with [ ? ] slot and matching particle distractors',
      module: 'quiz_grammar',
      count: 1,
    },
    {
      title: 'Vocab Meaning Quiz (語彙問題)',
      prompt: 'Generate an authentic JLPT N5 vocabulary meaning question for a clean target word with legitimate N5 distractors',
      module: 'quiz_vocab',
      count: 1,
    },
    {
      title: 'Store Purchase Listening (聴解)',
      prompt: 'Generate an official JLPT N5 listening exercise with SSML dialogue script for shopping at a department store',
      module: 'listening_chokai',
      count: 1,
    },
    {
      title: 'Direction Vocab (5 cards)',
      prompt: 'Generate 5 Vocab flashcards for direction words',
      module: 'vocab_flashcard',
      count: 5,
    },
    {
      title: 'Store Notice Dokkai',
      prompt: 'Create a short Dokkai exercise about store notices',
      module: 'reading_dokkai',
      count: 1,
    },
    {
      title: 'Negative Request Grammar',
      prompt: 'Generate Grammar lesson for ~ないでください',
      module: 'grammar_lesson',
      count: 1,
    }
  ];

  const handleExecute = async (customPrompt?: string, customModule?: string, customCount?: number) => {
    const targetPrompt = customPrompt || prompt;
    const targetModule = customModule || selectedModule;
    const targetCount = customCount || count;

    if (!targetPrompt.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: targetPrompt,
          module: targetModule,
          count: targetCount,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status}`);
      }

      const resData = await response.json();
      if (resData.payload) {
        setOutputPayload(resData.payload);
        setRawJson(JSON.stringify(resData.payload, null, 2));
        setSourceEngine(resData.source || 'gemini-3.8-flash');
      } else {
        throw new Error('No payload returned');
      }
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Generation request failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyJSON = () => {
    if (!rawJson) return;
    navigator.clipboard.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJSON = () => {
    if (!rawJson) return;
    const blob = new Blob([rawJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `n5_${selectedModule}_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className={`rounded-2xl p-6 border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors duration-300 ${tokens.card}`}>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
              isDark
                ? 'bg-purple-950/60 text-purple-300 border-purple-800'
                : 'bg-purple-100 text-purple-800 border-purple-200'
            }`}>
              Deterministic AI Backend Engine
            </span>
            <span className={`text-xs font-medium ${tokens.textMuted}`}>
              Strict JSON Output • JLPT N5 Standard
            </span>
          </div>
          <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${tokens.textPrimary}`}>
            AI Engine & JSON Generator <span className={`font-mono text-xl ${tokens.textMuted}`}>(API)</span>
          </h1>
          <p className={`text-sm mt-1 ${tokens.textSecondary}`}>
            Execute developer generation prompts with deterministic N5 schemas and zero conversational wrapping.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
          <div className={`flex items-center gap-1 p-1 rounded-xl border ${tokens.subSurface} ${tokens.border}`}>
            <button
              type="button"
              onClick={() => setEngineView('curriculum')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                engineView === 'curriculum'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : `${tokens.textSecondary} ${isDark ? 'hover:text-white' : 'hover:text-stone-900'}`
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Curriculum JSON Library</span>
            </button>
            <button
              type="button"
              onClick={() => setEngineView('generator')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                engineView === 'generator'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : `${tokens.textSecondary} ${isDark ? 'hover:text-white' : 'hover:text-stone-900'}`
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Payload Generator</span>
            </button>
          </div>
          {sourceEngine && engineView === 'generator' && (
            <div className={`px-3.5 py-2 rounded-xl text-xs font-mono flex items-center gap-2 border shadow-xs ${tokens.codeBlock}`}>
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>Active Engine: <strong className="text-white">{sourceEngine}</strong></span>
            </div>
          )}
        </div>
      </div>

      {engineView === 'curriculum' ? (
        <CurriculumJsonExporter />
      ) : (
        <>
      {/* Preset Prompts Row */}
      <div className={`p-4 rounded-2xl border space-y-2 transition-colors duration-300 ${tokens.card}`}>
        <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${tokens.textMuted}`}>
          <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-purple-400' : 'text-purple-600'}`} />
          Quick Test Prompts (Specification Presets):
        </label>
        <div className="flex flex-wrap gap-2">
          {presets.map((p, idx) => (
            <button
              key={idx}
              onClick={() => {
                setPrompt(p.prompt);
                setSelectedModule(p.module);
                setCount(p.count);
                handleExecute(p.prompt, p.module, p.count);
              }}
              className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition-all flex items-center gap-1.5 shadow-2xs ${tokens.presetButton}`}
            >
              <Play className={`w-3 h-3 ${isDark ? 'text-purple-400 fill-purple-400' : 'text-purple-600 fill-purple-600'}`} />
              <span>{p.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Request Composer Card */}
      <div className={`rounded-3xl p-6 border shadow-md space-y-4 transition-colors duration-300 ${tokens.card}`}>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Target Module Selector */}
          <div className="md:col-span-4 space-y-1">
            <label className={`text-xs font-bold uppercase tracking-wider ${tokens.textSecondary}`}>
              Module Schema Target
            </label>
            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value)}
              className={`w-full px-3 py-2.5 rounded-xl border text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-purple-500 ${tokens.inputSurface}`}
            >
              <option value="vocab_quiz">Schema 1: Practice Quiz (vocab_quiz) • Exit Guard</option>
              <option value="kanji_quiz">Schema 1: Kanji Quiz (kanji_quiz) • Exit Guard</option>
              <option value="grammar_quiz">Schema 1: Grammar Quiz (grammar_quiz) • Exit Guard</option>
              <option value="reading_dokkai_quiz">Schema 2: Reading Dokkai Quiz • Exit Guard</option>
              <option value="full_mock_exam">Schema 3: Full Mock Exam • Exit Guard</option>
              <option value="reading_dokkai_drill">Reading Dokkai Drill (reading_dokkai_drill)</option>
              <option value="router_navigation_intercepted">Session Guard Intercept (ROUTER_INTERCEPTED)</option>
              <option value="quiz_grammar">Grammar Fill-in Quiz (文法 [ ? ])</option>
              <option value="quiz_vocab">Vocab Meaning Quiz (語彙問題)</option>
              <option value="listening_chokai">Listening Chōkai (聴解)</option>
              <option value="vocab_flashcard">Vocab Flashcard (語彙)</option>
              <option value="reading_dokkai">Reading Dokkai (読解)</option>
              <option value="kanji_flashcard">Kanji Flashcard (漢字)</option>
              <option value="grammar_lesson">Grammar Lesson (文法)</option>
            </select>
          </div>

          {/* Count Selector */}
          <div className="md:col-span-2 space-y-1">
            <label className={`text-xs font-bold uppercase tracking-wider ${tokens.textSecondary}`}>
              Quantity
            </label>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className={`w-full px-3 py-2.5 rounded-xl border text-sm font-medium focus:outline-hidden focus:ring-2 focus:ring-purple-500 ${tokens.inputSurface}`}
            >
              <option value={1}>1 Item</option>
              <option value={2}>2 Items</option>
              <option value={3}>3 Items</option>
              <option value={5}>5 Items</option>
            </select>
          </div>

          {/* Prompt Input */}
          <div className="md:col-span-6 space-y-1">
            <label className={`text-xs font-bold uppercase tracking-wider ${tokens.textSecondary}`}>
              Prompt Specification
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Generate 5 Vocab flashcards for direction words"
                className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-500 ${tokens.inputSurface}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleExecute();
                }}
              />
              <button
                onClick={() => handleExecute()}
                disabled={isLoading || !prompt.trim()}
                className={`px-5 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-45 text-white font-bold text-sm rounded-xl transition-all flex items-center gap-1.5 shrink-0 ${
                  isDark ? '' : 'shadow-sm shadow-purple-200'
                }`}
              >
                {isLoading ? (
                  <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
                <span>Generate</span>
              </button>
            </div>
          </div>
        </div>

        {errorMessage && (
          <div className={`p-3 rounded-xl border text-xs flex items-center gap-2 ${
            isDark
              ? 'bg-red-950/50 border-red-800 text-red-200'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}>
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Output Inspector & Live Renderer */}
      <div className={`rounded-3xl border shadow-md overflow-hidden transition-colors duration-300 ${tokens.card}`}>
        {/* Output Header Tabs */}
        <div className={`px-6 py-4 border-b flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${tokens.subSurface} ${tokens.border}`}>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('json')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                activeTab === 'json'
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : tokens.buttonSurface
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              Raw Deterministic JSON
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
                activeTab === 'preview'
                  ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                  : tokens.buttonSurface
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              Interactive UI Preview
            </button>
          </div>

          {rawJson && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-[11px] font-semibold border px-2 py-0.5 rounded-md flex items-center gap-1 ${
                isDark
                  ? 'text-emerald-300 bg-emerald-950/60 border-emerald-800'
                  : 'text-emerald-700 bg-emerald-50 border-emerald-200'
              }`}>
                <CheckCircle2 className={`w-3 h-3 ${isDark ? 'text-emerald-400' : 'text-emerald-600'}`} />
                N5 Schema Validated
              </span>
              <button
                onClick={handleCopyJSON}
                className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors ${tokens.buttonSurface}`}
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={handleDownloadJSON}
                className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border transition-colors ${tokens.buttonSurface}`}
              >
                <Download className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>
            </div>
          )}
        </div>

        {/* Content Area */}
        <div className="p-6">
          {isLoading ? (
            <div className="text-center py-20 space-y-3">
              <div className="w-10 h-10 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <p className={`text-sm font-semibold ${tokens.textPrimary}`}>
                Core AI Engine generating deterministic N5 payload...
              </p>
              <p className={`text-xs ${tokens.textMuted}`}>
                Enforcing level restrictions and schema validation
              </p>
            </div>
          ) : rawJson ? (
            activeTab === 'json' ? (
              <div className="relative">
                <pre className={`p-5 rounded-2xl text-xs font-mono overflow-x-auto max-h-[600px] leading-relaxed border shadow-inner ${tokens.codeBlock}`}>
                  {rawJson}
                </pre>
              </div>
            ) : (
              <div className="space-y-6">
                <PayloadRenderer payload={outputPayload} tokens={tokens} isDark={isDark} />
              </div>
            )
          ) : (
            <div className={`text-center py-16 border-2 border-dashed rounded-2xl ${tokens.border}`}>
              <Terminal className={`w-10 h-10 mx-auto mb-2 ${tokens.textMuted} opacity-60`} />
              <h3 className={`text-base font-bold ${tokens.textPrimary}`}>Ready to Generate</h3>
              <p className={`text-xs max-w-sm mx-auto mt-1 ${tokens.textMuted}`}>
                Choose a preset above or type your prompt to generate structured N5 Flashcards, Grammar, or Reading modules.
              </p>
            </div>
          )}
        </div>
      </div>
        </>
      )}
    </div>
  );
};

// Component to render generated payload interactively
const PayloadRenderer: React.FC<{ payload: any; tokens: AISurfaceTokens; isDark: boolean }> = ({
  payload,
  tokens,
  isDark,
}) => {
  if (!payload) return null;

  // If array of items
  if (Array.isArray(payload)) {
    return (
      <div className="space-y-4">
        <div className={`text-xs font-bold uppercase tracking-wider ${tokens.textMuted}`}>
          Generated List ({payload.length} items):
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {payload.map((item, idx) => (
            <div key={idx} className={`p-4 rounded-2xl border ${tokens.subSurface} ${tokens.border}`}>
              <SingleItemRenderer item={item} tokens={tokens} isDark={isDark} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`max-w-2xl mx-auto p-6 rounded-2xl border ${tokens.subSurface} ${tokens.border}`}>
      <SingleItemRenderer item={payload} tokens={tokens} isDark={isDark} />
    </div>
  );
};

const SingleItemRenderer: React.FC<{ item: any; tokens: AISurfaceTokens; isDark: boolean }> = ({
  item,
  tokens,
  isDark,
}) => {
  const moduleType = item?.module;
  const data = item?.data || item;
  const quizType = item?.quiz_type || data?.quiz_type;

  // Render Module 1: Grammar Fill-in Quiz
  if (quizType === 'grammar' || moduleType === 'quiz_grammar') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
            isDark
              ? 'text-blue-300 bg-blue-950/60 border-blue-800'
              : 'text-blue-800 bg-blue-100 border-blue-200'
          }`}>
            JLPT N5 Grammar Drill • [ ? ] Slot
          </span>
          <button
            onClick={() => speakJapanese(data.question.replace(/\[\s*\?\s*\]/g, ''))}
            className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
            title="Pronounce sentence"
          >
            <Volume2 className={`w-4 h-4 ${isDark ? 'text-blue-400' : 'text-blue-600'}`} />
          </button>
        </div>

        {/* Question Text */}
        <div className={`p-4 rounded-xl border shadow-2xs ${tokens.innerSurface} ${tokens.border}`}>
          <div className={`text-xs font-bold uppercase tracking-wider mb-1.5 ${tokens.textMuted}`}>Question:</div>
          <div className={`text-lg font-jp font-bold leading-relaxed ${tokens.textPrimary}`}>
            {data.question.split(/(\[\s*\?\s*\])/).map((part: string, idx: number) => {
              if (part.includes('?')) {
                return (
                  <span
                    key={idx}
                    className={`inline-block px-3 py-0.5 mx-1 border font-mono font-bold rounded-lg shadow-2xs ${
                      isDark
                        ? 'bg-purple-950/70 text-purple-200 border-purple-700'
                        : 'bg-purple-100 text-purple-900 border-purple-300'
                    }`}
                  >
                    [ ? ]
                  </span>
                );
              }
              return <span key={idx}>{part}</span>;
            })}
          </div>
        </div>

        {/* Options Grid */}
        <div className="space-y-1.5">
          <div className={`text-xs font-bold uppercase tracking-wider ${tokens.textSecondary}`}>Grammar Options:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.options?.map((opt: string, oIdx: number) => {
              const isCorrect = opt === data.correct_answer;
              return (
                <div
                  key={oIdx}
                  className={`p-3 rounded-xl border text-sm font-jp font-semibold flex items-center justify-between transition-all ${
                    isCorrect ? `${tokens.correctOption} shadow-2xs` : tokens.wrongOption
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs opacity-50">{String.fromCharCode(65 + oIdx)}.</span>
                    <span>{opt}</span>
                  </div>
                  {isCorrect && (
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      isDark ? 'text-emerald-200 bg-emerald-900/70' : 'text-emerald-700 bg-emerald-100'
                    }`}>
                      <Check className="w-3.5 h-3.5" /> 正解 (Correct)
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Linguistic Explanation */}
        {data.explanation && (
          <div className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-1 ${
            isDark
              ? 'bg-blue-950/40 border-blue-800/70 text-blue-200'
              : 'bg-blue-50/70 border-blue-200 text-blue-950'
          }`}>
            <div className={`font-bold flex items-center gap-1.5 ${isDark ? 'text-blue-200' : 'text-blue-900'}`}>
              <span>Linguistic Explanation:</span>
            </div>
            <p className={tokens.textSecondary}>{data.explanation}</p>
          </div>
        )}
      </div>
    );
  }

  // Render Module 2: Vocabulary Meaning Quiz
  if (quizType === 'vocab' || moduleType === 'quiz_vocab') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
            isDark
              ? 'text-amber-300 bg-amber-950/60 border-amber-800'
              : 'text-amber-800 bg-amber-100 border-amber-200'
          }`}>
            JLPT N5 Vocabulary Meaning Quiz
          </span>
          <button
            onClick={() => speakJapanese(data.question)}
            className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
            title="Pronounce word"
          >
            <Volume2 className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
          </button>
        </div>

        {/* Target Word */}
        <div className={`text-center py-4 rounded-2xl border shadow-2xs ${tokens.innerSurface} ${tokens.border}`}>
          <div className={`text-xs font-bold uppercase tracking-wider mb-1 ${tokens.textMuted}`}>Target Word:</div>
          <div className={`text-4xl font-jp font-bold tracking-tight ${tokens.textPrimary}`}>{data.question}</div>
          <p className={`text-xs mt-1 ${tokens.textMuted}`}>Select the correct English definition below</p>
        </div>

        {/* Options Grid */}
        <div className="space-y-1.5">
          <div className={`text-xs font-bold uppercase tracking-wider ${tokens.textSecondary}`}>Meaning Options:</div>
          <div className="grid grid-cols-1 gap-2">
            {data.options?.map((opt: string, oIdx: number) => {
              const isCorrect = opt === data.correct_answer;
              return (
                <div
                  key={oIdx}
                  className={`p-3 rounded-xl border text-sm font-semibold flex items-center justify-between transition-all ${
                    isCorrect ? `${tokens.correctOption} shadow-2xs` : tokens.wrongOption
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs opacity-50">{String.fromCharCode(65 + oIdx)}.</span>
                    <span>{opt}</span>
                  </div>
                  {isCorrect && (
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                      isDark ? 'text-emerald-200 bg-emerald-900/70' : 'text-emerald-700 bg-emerald-100'
                    }`}>
                      <Check className="w-3.5 h-3.5" /> Correct Meaning
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Linguistic Explanation */}
        {data.explanation && (
          <div className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-1 ${
            isDark
              ? 'bg-amber-950/35 border-amber-800/70 text-amber-200'
              : 'bg-amber-50/70 border-amber-200 text-amber-950'
          }`}>
            <div className={`font-bold flex items-center gap-1.5 ${isDark ? 'text-amber-200' : 'text-amber-900'}`}>
              <span>Linguistic Explanation:</span>
            </div>
            <p className={tokens.textSecondary}>{data.explanation}</p>
          </div>
        )}
      </div>
    );
  }

  if (moduleType === 'vocab_flashcard' || data?.word) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
            isDark ? 'text-amber-300 bg-amber-950/60' : 'text-amber-800 bg-amber-100'
          }`}>
            {data.part_of_speech || 'Vocabulary'}
          </span>
          <button
            onClick={() => speakJapanese(data.word)}
            className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
          >
            <Volume2 className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
          </button>
        </div>

        <div className="text-center py-2">
          <div className={`text-3xl font-jp font-bold ${tokens.textPrimary}`}>{data.word}</div>
          <div className={`text-sm font-jp font-semibold ${isDark ? 'text-amber-300' : 'text-amber-700'}`}>{data.reading}</div>
          <div className={`text-sm font-bold mt-1 ${tokens.textPrimary}`}>{data.english_definition}</div>
          {data.pitch_accent !== undefined && (
            <div className={`text-[11px] font-mono mt-0.5 ${tokens.textMuted}`}>
              Pitch Accent: [{data.pitch_accent}]
            </div>
          )}
        </div>

        {data.example_sentence && (
          <div className={`p-3 rounded-xl border text-xs space-y-1 ${tokens.innerSurface} ${tokens.border}`}>
            <div className={`font-medium ${tokens.textPrimary}`}>
              <FuriganaText text={data.example_sentence.furigana || data.example_sentence.japanese} />
            </div>
            <p className={`italic ${tokens.textMuted}`}>"{data.example_sentence.english}"</p>
          </div>
        )}
      </div>
    );
  }

  if (moduleType === 'kanji_flashcard' || data?.character) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
            isDark ? 'text-rose-300 bg-rose-950/60' : 'text-rose-800 bg-rose-100'
          }`}>
            Kanji • {data.stroke_count} Strokes
          </span>
          <button
            onClick={() => speakJapanese(data.character)}
            className={`p-1.5 rounded-lg border transition-colors ${tokens.buttonSurface}`}
          >
            <Volume2 className={`w-4 h-4 ${isDark ? 'text-rose-400' : 'text-rose-600'}`} />
          </button>
        </div>

        <div className="text-center py-2">
          <div className={`text-6xl font-jp font-bold ${tokens.textPrimary}`}>{data.character}</div>
          <div className={`text-sm font-bold capitalize mt-1 ${isDark ? 'text-rose-300' : 'text-rose-800'}`}>{data.english_meaning}</div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className={`p-2 rounded-lg border ${tokens.innerSurface} ${tokens.border}`}>
            <span className={`font-bold block ${tokens.textMuted}`}>Onyomi:</span>
            <span className={`font-jp ${tokens.textPrimary}`}>{data.onyomi?.join(', ') || '—'}</span>
          </div>
          <div className={`p-2 rounded-lg border ${tokens.innerSurface} ${tokens.border}`}>
            <span className={`font-bold block ${tokens.textMuted}`}>Kunyomi:</span>
            <span className={`font-jp ${tokens.textPrimary}`}>{data.kunyomi?.join(', ') || '—'}</span>
          </div>
        </div>

        {data.mnemonic && (
          <div className={`p-2.5 rounded-xl border text-xs italic ${tokens.innerSurface} ${tokens.border} ${tokens.textSecondary}`}>
            "{data.mnemonic}"
          </div>
        )}
      </div>
    );
  }

  // Schema 1: Unified Practice Quiz / Drill Payload with embedded exit_guard
  if (item?.exit_guard && Array.isArray(item?.content) && item?.module !== 'reading_dokkai_quiz') {
    const exitGuard = item.exit_guard;
    const sessionMeta = item.session_meta;
    const items = item.content;

    return (
      <div className="space-y-4">
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${tokens.border}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border uppercase font-mono ${
              isDark ? 'text-rose-300 bg-rose-950/60 border-rose-800' : 'text-rose-800 bg-rose-100 border-rose-200'
            }`}>
              {item.module || 'PRACTICE_QUIZ'} (Schema 1)
            </span>
            <span className={`text-xs font-mono ${tokens.textMuted}`}>
              Session: {sessionMeta?.session_id}
            </span>
          </div>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg border ${tokens.innerSurface} ${tokens.border} ${tokens.textSecondary}`}>
            Total Items: {sessionMeta?.total_items || items.length}
          </span>
        </div>

        {/* Embedded Exit Guard Spec Card */}
        <div className={`p-4 rounded-2xl border space-y-2 ${tokens.guardBox}`}>
          <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
            <span className={`font-bold flex items-center gap-1.5 ${isDark ? 'text-amber-200' : 'text-amber-900'}`}>
              <ShieldAlert className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
              Embedded Exit Guard Configuration:
            </span>
            <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-[10px] ${tokens.guardBadge}`}>
              {exitGuard.action_on_confirm}
            </span>
          </div>
          <h4 className={`font-extrabold text-sm ${tokens.textPrimary}`}>{exitGuard.modal_title}</h4>
          <p className={`text-xs ${tokens.textSecondary}`}>{exitGuard.modal_body}</p>
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="px-3 py-1 rounded-xl bg-rose-600 text-white font-bold">
              {exitGuard.confirm_button_label}
            </span>
            <span className={`px-3 py-1 rounded-xl border font-bold ${tokens.buttonSurface}`}>
              {exitGuard.cancel_button_label}
            </span>
          </div>
        </div>

        {/* Quiz Items */}
        <div className="space-y-3">
          <h4 className={`text-xs font-bold uppercase tracking-wider ${tokens.textMuted}`}>
            Quiz Items ({items.length}):
          </h4>
          {items.map((q: any, qIdx: number) => (
            <div key={qIdx} className={`p-4 rounded-2xl border text-xs space-y-2.5 ${tokens.innerSurface} ${tokens.border}`}>
              <div className={`font-bold text-sm font-jp ${tokens.textPrimary}`}>
                {qIdx + 1}. {q.prompt}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options?.map((opt: string, optIdx: number) => (
                  <div
                    key={optIdx}
                    className={`p-2 rounded-xl border flex items-center justify-between font-jp ${
                      optIdx === q.correct_index ? tokens.correctOption : tokens.wrongOption
                    }`}
                  >
                    <span>{String.fromCharCode(65 + optIdx)}. {opt}</span>
                    {optIdx === q.correct_index && <Check className="w-3.5 h-3.5 text-emerald-500" />}
                  </div>
                ))}
              </div>
              {q.explanation && (
                <div className={`p-2.5 rounded-xl border text-[11px] leading-relaxed ${tokens.subSurface} ${tokens.border} ${tokens.textSecondary}`}>
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Schema 2: Reading Dokkai Quiz with Exit Guard
  if (item?.module === 'reading_dokkai_quiz' || (item?.exit_guard && item?.content?.[0]?.passage_text)) {
    const exitGuard = item.exit_guard;
    const sessionMeta = item.session_meta;
    const c = item.content?.[0] || {};

    return (
      <div className="space-y-4">
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${tokens.border}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border uppercase font-mono ${
              isDark ? 'text-emerald-300 bg-emerald-950/60 border-emerald-800' : 'text-emerald-800 bg-emerald-100 border-emerald-200'
            }`}>
              READING_DOKKAI_QUIZ (Schema 2)
            </span>
            <span className={`text-xs font-mono ${tokens.textMuted}`}>
              Session: {sessionMeta?.session_id}
            </span>
          </div>
          <button
            onClick={() => speakJapanese(c.passage_text || '')}
            className={`flex items-center gap-1 text-xs font-bold hover:underline ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Listen Passage</span>
          </button>
        </div>

        {/* Embedded Exit Guard Spec Card */}
        {exitGuard && (
          <div className={`p-4 rounded-2xl border space-y-2 ${tokens.guardBox}`}>
            <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
              <span className={`font-bold flex items-center gap-1.5 ${isDark ? 'text-amber-200' : 'text-amber-900'}`}>
                <ShieldAlert className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                Embedded Exit Guard Configuration:
              </span>
              <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-[10px] ${tokens.guardBadge}`}>
                {exitGuard.action_on_confirm}
              </span>
            </div>
            <h4 className={`font-extrabold text-sm ${tokens.textPrimary}`}>{exitGuard.modal_title}</h4>
            <p className={`text-xs ${tokens.textSecondary}`}>{exitGuard.modal_body}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="px-3 py-1 rounded-xl bg-rose-600 text-white font-bold">
                {exitGuard.confirm_button_label}
              </span>
              <span className={`px-3 py-1 rounded-xl border font-bold ${tokens.buttonSurface}`}>
                {exitGuard.cancel_button_label}
              </span>
            </div>
          </div>
        )}

        {/* Reading Passage */}
        <div className="space-y-2">
          <h3 className={`text-base font-bold font-jp ${tokens.textPrimary}`}>{c.passage_title}</h3>
          <div className={`p-4 rounded-2xl border font-jp text-sm leading-relaxed whitespace-pre-line ${tokens.innerSurface} ${tokens.border} ${tokens.textPrimary}`}>
            <FuriganaText text={c.passage_furigana || c.passage_text} />
          </div>
        </div>

        {/* Question */}
        <div className={`p-4 rounded-2xl border text-xs space-y-3 ${tokens.innerSurface} ${tokens.border}`}>
          <div className={`font-bold font-jp text-sm ${tokens.textPrimary}`}>
            {c.question}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {c.options?.map((opt: string, optIdx: number) => (
              <div
                key={optIdx}
                className={`p-2.5 rounded-xl border flex items-center justify-between font-jp ${
                  optIdx === c.correct_index ? tokens.correctOption : tokens.wrongOption
                }`}
              >
                <span>{String.fromCharCode(65 + optIdx)}. {opt}</span>
                {optIdx === c.correct_index && <Check className="w-3.5 h-3.5 text-emerald-500" />}
              </div>
            ))}
          </div>
          {c.explanation && (
            <div className={`p-2.5 rounded-xl border text-[11px] leading-relaxed ${tokens.subSurface} ${tokens.border} ${tokens.textSecondary}`}>
              <strong>Explanation:</strong> {c.explanation}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Schema 3: Official Full-Length JLPT N5 Mock Exam Payload
  if (item?.module === 'full_mock_exam' || item?.exam_sections) {
    const exitGuard = item.exit_guard;
    const sessionMeta = item.session_meta;
    const sections = item.exam_sections || [];

    return (
      <div className="space-y-4">
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${tokens.border}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border uppercase font-mono ${
              isDark ? 'text-purple-300 bg-purple-950/60 border-purple-800' : 'text-purple-800 bg-purple-100 border-purple-200'
            }`}>
              FULL_MOCK_EXAM (Schema 3)
            </span>
            <span className={`text-xs font-mono ${tokens.textMuted}`}>
              Exam ID: {sessionMeta?.exam_id}
            </span>
          </div>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-lg border ${
            isDark ? 'text-purple-200 bg-purple-950/50 border-purple-800' : 'text-purple-700 bg-purple-50 border-purple-200'
          }`}>
            Time Limit: {sessionMeta?.time_limit_minutes || 105} mins
          </span>
        </div>

        {/* Embedded Exit Guard Spec Card (Mode B: 3 Actions) */}
        {exitGuard && (
          <div className={`p-4 rounded-2xl border space-y-2 ${tokens.guardBox}`}>
            <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
              <span className={`font-bold flex items-center gap-1.5 ${isDark ? 'text-amber-200' : 'text-amber-900'}`}>
                <ShieldAlert className={`w-4 h-4 ${isDark ? 'text-amber-400' : 'text-amber-700'}`} />
                Embedded Exit Guard Configuration (Mode B):
              </span>
              <span className={`px-2 py-0.5 rounded-md font-mono font-bold text-[10px] ${tokens.guardBadge}`}>
                3-Action Guard
              </span>
            </div>
            <h4 className={`font-extrabold text-sm ${tokens.textPrimary}`}>{exitGuard.modal_title}</h4>
            <p className={`text-xs ${tokens.textSecondary}`}>{exitGuard.modal_body}</p>
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              {exitGuard.options?.map((opt: any, optIdx: number) => (
                <span
                  key={optIdx}
                  className={`px-3 py-1.5 rounded-xl font-bold border ${
                    opt.action === 'PAUSE_AND_SAVE'
                      ? 'bg-amber-600 text-white border-amber-700'
                      : opt.action === 'SUBMIT_FINAL'
                      ? isDark
                        ? 'bg-rose-950/60 text-rose-200 border-rose-800'
                        : 'bg-rose-100 text-rose-800 border-rose-200'
                      : tokens.buttonSurface
                  }`}
                >
                  {opt.label} <span className="font-mono text-[10px] opacity-75">({opt.action})</span>
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Exam Sections */}
        <div className={`p-4 rounded-2xl border space-y-2 ${tokens.innerSurface} ${tokens.border}`}>
          <span className={`text-xs font-bold uppercase tracking-wider ${tokens.textMuted}`}>
            Mandatory Official Exam Sections:
          </span>
          <div className="flex flex-wrap gap-2">
            {sections.map((sec: string, sIdx: number) => (
              <span
                key={sIdx}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold font-mono capitalize ${tokens.subSurface} ${tokens.border} ${tokens.textPrimary}`}
              >
                {sIdx + 1}. {sec.replace('_', ' ')}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Schema 1: Router Navigation Intercepted Event
  if (item?.event === 'ROUTER_NAVIGATION_INTERCEPTED' || data?.event === 'ROUTER_NAVIGATION_INTERCEPTED') {
    const payload = item?.event ? item : data;
    const session = payload.active_session;
    const modalCfg = payload.modal_config;

    return (
      <div className="space-y-4">
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${tokens.border}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
              isDark ? 'text-amber-200 bg-amber-950/60 border-amber-800' : 'text-amber-800 bg-amber-100 border-amber-200'
            }`}>
              ROUTER_NAVIGATION_INTERCEPTED
            </span>
            <span className={`text-xs font-mono ${tokens.textMuted}`}>
              Session: {session?.session_id}
            </span>
          </div>
          <span className={`text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${
            isDark ? 'text-rose-300 bg-rose-950/60 border-rose-800' : 'text-rose-600 bg-rose-50 border-rose-200'
          }`}>
            State: {session?.state || 'paused'}
          </span>
        </div>

        <div className={`p-4 rounded-2xl border space-y-2 ${tokens.guardBox}`}>
          <h3 className={`font-extrabold text-base flex items-center gap-2 ${tokens.textPrimary}`}>
            <AlertCircle className={`w-5 h-5 ${isDark ? 'text-amber-400' : 'text-amber-600'}`} />
            <span>{modalCfg?.title}</span>
          </h3>
          <p className={`text-xs leading-relaxed font-medium ${tokens.textSecondary}`}>
            {modalCfg?.message}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs">
            <div className={`p-2 rounded-xl border ${tokens.innerSurface} ${tokens.border}`}>
              <span className={`block text-[10px] ${tokens.textMuted}`}>Type</span>
              <strong className={`capitalize ${tokens.textPrimary}`}>{session?.session_type}</strong>
            </div>
            <div className={`p-2 rounded-xl border ${tokens.innerSurface} ${tokens.border}`}>
              <span className={`block text-[10px] ${tokens.textMuted}`}>Module</span>
              <strong className={`capitalize ${tokens.textPrimary}`}>{session?.module}</strong>
            </div>
            <div className={`p-2 rounded-xl border ${tokens.innerSurface} ${tokens.border}`}>
              <span className={`block text-[10px] ${tokens.textMuted}`}>Progress</span>
              <strong className={tokens.textPrimary}>{session?.completed_questions} / {session?.total_questions} Qs</strong>
            </div>
            <div className={`p-2 rounded-xl border ${tokens.innerSurface} ${tokens.border}`}>
              <span className={`block text-[10px] ${tokens.textMuted}`}>Elapsed</span>
              <strong className={`font-mono ${tokens.textPrimary}`}>{session?.elapsed_seconds}s</strong>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-2">
            {modalCfg?.actions?.map((act: any, idx: number) => (
              <span
                key={idx}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                  act.type === 'destructive'
                    ? isDark
                      ? 'bg-rose-950/60 border-rose-800 text-rose-200'
                      : 'bg-rose-50 border-rose-300 text-rose-800'
                    : act.type === 'primary'
                    ? isDark
                      ? 'bg-amber-950/60 border-amber-800 text-amber-200'
                      : 'bg-amber-50 border-amber-300 text-amber-800'
                    : tokens.buttonSurface
                }`}
              >
                {act.label} <span className="font-mono text-[10px] opacity-70">({act.action_code})</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Schema 2: Reading Dokkai Drill
  if (moduleType === 'reading_dokkai_drill' || (data?.passage && data?.question)) {
    const drill = data;
    const passage = drill.passage;
    const question = drill.question;

    return (
      <div className="space-y-4">
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-3 border-b ${tokens.border}`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
              isDark ? 'text-emerald-300 bg-emerald-950/60' : 'text-emerald-800 bg-emerald-100'
            }`}>
              Reading Drill: {drill.drill_type?.replace('_', ' ') || 'Speed Reading'}
            </span>
            <span className={`text-xs font-mono ${tokens.textMuted}`}>
              Limit: {drill.time_limit_seconds || 120}s
            </span>
          </div>
          <button
            onClick={() => speakJapanese(passage?.text || '')}
            className={`flex items-center gap-1 text-xs font-bold hover:underline ${isDark ? 'text-emerald-400' : 'text-emerald-700'}`}
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Listen</span>
          </button>
        </div>

        <div>
          <h3 className={`text-lg font-bold ${tokens.textPrimary}`}>{passage?.title}</h3>
          <div className={`p-4 rounded-2xl border text-sm font-jp leading-relaxed whitespace-pre-line mt-2 ${tokens.innerSurface} ${tokens.border} ${tokens.textPrimary}`}>
            <FuriganaText text={passage?.furigana_text || passage?.text} />
          </div>
        </div>

        {question && (
          <div className={`p-4 rounded-2xl border text-xs space-y-3 ${tokens.innerSurface} ${tokens.border}`}>
            <div className={`font-bold font-jp text-sm ${tokens.textPrimary}`}>
              {question.prompt_japanese}
            </div>
            <div className={`italic text-[11px] ${tokens.textMuted}`}>
              {question.prompt_english}
            </div>

            <div className="space-y-1.5">
              {question.options?.map((opt: any, oIdx: number) => (
                <div
                  key={oIdx}
                  className={`p-2.5 rounded-xl border text-xs font-jp flex items-center justify-between ${
                    opt.is_correct ? tokens.correctOption : tokens.wrongOption
                  }`}
                >
                  <span>{opt.option_id || oIdx + 1}. {opt.text}</span>
                  {opt.is_correct && <Check className="w-4 h-4 text-emerald-500" />}
                </div>
              ))}
            </div>

            {question.explanation && (
              <div className={`p-3 rounded-xl border space-y-2 mt-2 ${tokens.subSurface} ${tokens.border}`}>
                <p className={`text-xs leading-relaxed ${tokens.textSecondary}`}>
                  <strong>Summary:</strong> {question.explanation.summary}
                </p>
                {question.explanation.key_words?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {question.explanation.key_words.map((kw: any, i: number) => (
                      <span key={i} className={`px-2 py-0.5 rounded-md border text-[11px] ${tokens.innerSurface} ${tokens.border} ${tokens.textPrimary}`}>
                        <strong>{kw.word}</strong> ({kw.reading}): {kw.meaning}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  if (moduleType === 'reading_dokkai' || data?.passage_text) {
    return (
      <div className="space-y-4">
        <div>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
            isDark ? 'text-emerald-300 bg-emerald-950/60' : 'text-emerald-800 bg-emerald-100'
          }`}>
            Reading Exercise: {data.passage_type || 'Short'}
          </span>
          <h3 className={`text-lg font-bold mt-1 ${tokens.textPrimary}`}>{data.title}</h3>
        </div>

        <div className={`p-4 rounded-xl border text-sm font-jp leading-relaxed whitespace-pre-line ${tokens.innerSurface} ${tokens.border} ${tokens.textPrimary}`}>
          <FuriganaText text={data.furigana_text || data.passage_text} />
        </div>

        {data.questions?.map((q: any, i: number) => (
          <div key={i} className={`p-3 rounded-xl border text-xs space-y-2 ${tokens.innerSurface} ${tokens.border}`}>
            <div className={`font-bold font-jp ${tokens.textPrimary}`}>Q{i + 1}: {q.question_text}</div>
            <div className="space-y-1">
              {q.options?.map((opt: string, oIdx: number) => (
                <div
                  key={oIdx}
                  className={`p-2 rounded-lg border ${
                    oIdx === q.correct_option_index ? tokens.correctOption : tokens.wrongOption
                  }`}
                >
                  {opt} {oIdx === q.correct_option_index ? '✓ (Correct)' : ''}
                </div>
              ))}
            </div>
            {q.explanation && (
              <p className={`pt-1 text-[11px] leading-relaxed ${tokens.textMuted}`}>
                <strong>Analysis:</strong> {q.explanation}
              </p>
            )}
          </div>
        ))}
      </div>
    );
  }

  if (moduleType === 'grammar_lesson' || data?.pattern) {
    return (
      <div className="space-y-3">
        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
          isDark ? 'text-blue-300 bg-blue-950/60' : 'text-blue-800 bg-blue-100'
        }`}>
          Grammar • {data.formality_level || 'Polite'}
        </span>
        <h3 className={`text-xl font-bold font-jp ${tokens.textPrimary}`}>{data.pattern}</h3>
        <p className={`text-sm font-semibold ${isDark ? 'text-blue-300' : 'text-blue-800'}`}>{data.meaning}</p>
        <div className={`p-2.5 rounded-xl border font-mono text-xs ${tokens.innerSurface} ${tokens.border} ${tokens.textSecondary}`}>
          Formula: {data.formation_rule}
        </div>
        {data.common_pitfalls && (
          <p className={`text-xs p-2 rounded-lg border ${tokens.guardBox} ${isDark ? 'text-amber-200' : 'text-amber-800'}`}>
            <strong>Pitfall:</strong> {data.common_pitfalls}
          </p>
        )}
      </div>
    );
  }

  if (moduleType === 'listening_chokai' || data?.ssml_audio_script || data?.dialogue_transcript) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
            isDark ? 'text-indigo-300 bg-indigo-950/60' : 'text-indigo-800 bg-indigo-100'
          }`}>
            Listening: {data.category?.replace('_', ' ') || 'Point Understanding'}
          </span>
          <span className={`text-xs font-mono ${tokens.textMuted}`}>
            Rate: {data.audio_metadata?.speech_rate ?? 0.85}x
          </span>
        </div>

        {/* Situation */}
        <div className={`p-3 rounded-xl border text-xs space-y-1 ${tokens.innerSurface} ${tokens.border}`}>
          <div className={`font-bold ${tokens.textMuted}`}>Situation (状況):</div>
          <div className={`font-jp text-sm font-semibold ${tokens.textPrimary}`}>
            <FuriganaText text={data.context_setup?.furigana || data.context_setup?.japanese} />
          </div>
          <div className={`italic ${tokens.textMuted}`}>"{data.context_setup?.english}"</div>
        </div>

        {/* Question Prompt */}
        <div className={`p-3 rounded-xl border text-xs space-y-1 ${
          isDark ? 'bg-indigo-950/40 border-indigo-800/70' : 'bg-indigo-50 border-indigo-200'
        }`}>
          <div className={`font-bold ${isDark ? 'text-indigo-300' : 'text-indigo-700'}`}>Question Prompt (質問):</div>
          <div className={`font-jp text-sm font-bold ${tokens.textPrimary}`}>
            <FuriganaText text={data.question_prompt?.furigana || data.question_prompt?.japanese} />
          </div>
          <div className={`italic ${tokens.textMuted}`}>"{data.question_prompt?.english}"</div>
        </div>

        {/* Transcript */}
        {data.dialogue_transcript && (
          <div className={`p-3 rounded-xl border text-xs space-y-2 ${tokens.innerSurface} ${tokens.border}`}>
            <div className={`font-bold uppercase tracking-wider text-[10px] ${tokens.textSecondary}`}>Dialogue Transcript:</div>
            {data.dialogue_transcript.map((t: any, idx: number) => (
              <div key={idx} className={`border-b last:border-0 pb-1.5 pt-1 space-y-0.5 ${tokens.border}`}>
                <span className={`font-bold font-mono text-[11px] ${isDark ? 'text-indigo-300' : 'text-indigo-600'}`}>{t.speaker}: </span>
                <span className={`font-jp font-semibold ${tokens.textPrimary}`}>{t.japanese}</span>
                <p className={`text-[11px] italic ${tokens.textMuted}`}>"{t.english}"</p>
              </div>
            ))}
          </div>
        )}

        {/* Options */}
        {data.options && (
          <div className="space-y-1.5">
            <div className={`text-[10px] font-bold uppercase tracking-wider ${tokens.textMuted}`}>Exam Options:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.options.map((opt: any, oIdx: number) => (
                <div
                  key={oIdx}
                  className={`p-2.5 rounded-xl border text-xs font-jp flex items-center justify-between ${
                    opt.is_correct ? tokens.correctOption : tokens.wrongOption
                  }`}
                >
                  <span>{opt.option_id}. {opt.text}</span>
                  {opt.is_correct && <Check className="w-4 h-4 text-emerald-500" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Explanation */}
        {data.explanation && (
          <div className={`p-3 rounded-xl border text-xs leading-relaxed ${tokens.guardBox} ${isDark ? 'text-amber-200' : 'text-amber-950'}`}>
            <strong>Explanation:</strong> {data.explanation.summary_english}
          </div>
        )}
      </div>
    );
  }

  return (
    <pre className={`text-xs font-mono overflow-x-auto ${tokens.textSecondary}`}>
      {JSON.stringify(item, null, 2)}
    </pre>
  );
};
