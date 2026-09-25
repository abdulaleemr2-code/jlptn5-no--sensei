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
  Headphones
} from 'lucide-react';
import { FuriganaText } from '../utils/furigana';
import { speakJapanese } from '../utils/audio';

export const AIEngineModule: React.FC = () => {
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
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-100 text-purple-800 border border-purple-200">
              Deterministic AI Backend Engine
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Strict JSON Output • JLPT N5 Standard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            AI Engine & JSON Generator <span className="text-stone-400 font-mono text-xl">(API)</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Execute developer generation prompts with deterministic N5 schemas and zero conversational wrapping.
          </p>
        </div>

        {sourceEngine && (
          <div className="px-3.5 py-2 bg-stone-900 rounded-xl text-xs font-mono text-stone-300 flex items-center gap-2 shadow-xs">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span>Active Engine: <strong className="text-white">{sourceEngine}</strong></span>
          </div>
        )}
      </div>

      {/* Preset Prompts Row */}
      <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200 space-y-2">
        <label className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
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
              className="px-3 py-1.5 rounded-xl bg-white border border-stone-200 hover:border-purple-300 hover:bg-purple-50 text-xs font-medium text-stone-700 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Play className="w-3 h-3 text-purple-600 fill-purple-600" />
              <span>{p.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Request Composer Card */}
      <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Target Module Selector */}
          <div className="md:col-span-4 space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700">
              Module Schema Target
            </label>
            <select
              value={selectedModule}
              onChange={(e) => setSelectedModule(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
            >
              <option value="quiz_grammar">Schema 6: Grammar Fill-in Quiz (文法 [ ? ])</option>
              <option value="quiz_vocab">Schema 7: Vocab Meaning Quiz (語彙問題)</option>
              <option value="listening_chokai">Schema 5: Listening Chōkai (聴解)</option>
              <option value="vocab_flashcard">Schema 2: Vocab Flashcard (語彙)</option>
              <option value="reading_dokkai">Schema 4: Reading Dokkai (読解)</option>
              <option value="kanji_flashcard">Schema 1: Kanji Flashcard (漢字)</option>
              <option value="grammar_lesson">Schema 3: Grammar Lesson (文法)</option>
            </select>
          </div>

          {/* Count Selector */}
          <div className="md:col-span-2 space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700">
              Quantity
            </label>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full px-3 py-2.5 rounded-xl border border-stone-300 bg-white text-sm font-medium text-stone-900 focus:outline-hidden focus:ring-2 focus:ring-purple-500"
            >
              <option value={1}>1 Item</option>
              <option value={2}>2 Items</option>
              <option value={3}>3 Items</option>
              <option value={5}>5 Items</option>
            </select>
          </div>

          {/* Prompt Input */}
          <div className="md:col-span-6 space-y-1">
            <label className="text-xs font-bold uppercase tracking-wider text-stone-700">
              Prompt Specification
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g. Generate 5 Vocab flashcards for direction words"
                className="w-full px-4 py-2.5 rounded-xl border border-stone-300 bg-stone-50 focus:bg-white text-sm focus:outline-hidden focus:ring-2 focus:ring-purple-500"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleExecute();
                }}
              />
              <button
                onClick={() => handleExecute()}
                disabled={isLoading || !prompt.trim()}
                className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 disabled:bg-stone-300 text-white font-bold text-sm rounded-xl transition-all shadow-sm shadow-purple-200 flex items-center gap-1.5 shrink-0"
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
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Output Inspector & Live Renderer */}
      <div className="bg-white rounded-3xl border border-stone-200 shadow-md overflow-hidden">
        {/* Output Header Tabs */}
        <div className="px-6 py-4 bg-stone-50 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('json')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'json'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              Raw Deterministic JSON
            </button>
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'preview'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
              }`}
            >
              <Play className="w-3.5 h-3.5" />
              Interactive UI Preview
            </button>
          </div>

          {rawJson && (
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                N5 Schema Validated
              </span>
              <button
                onClick={handleCopyJSON}
                className="flex items-center gap-1 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                onClick={handleDownloadJSON}
                className="flex items-center gap-1 text-xs font-semibold text-stone-700 bg-white hover:bg-stone-100 px-2.5 py-1 rounded-lg border border-stone-200 transition-colors"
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
              <p className="text-sm font-semibold text-stone-700">
                Core AI Engine generating deterministic N5 payload...
              </p>
              <p className="text-xs text-stone-400">
                Enforcing level restrictions and schema validation
              </p>
            </div>
          ) : rawJson ? (
            activeTab === 'json' ? (
              <div className="relative">
                <pre className="p-5 bg-stone-900 text-stone-100 rounded-2xl text-xs font-mono overflow-x-auto max-h-[600px] leading-relaxed border border-stone-800 shadow-inner">
                  {rawJson}
                </pre>
              </div>
            ) : (
              <div className="space-y-6">
                <PayloadRenderer payload={outputPayload} />
              </div>
            )
          ) : (
            <div className="text-center py-16 border-2 border-dashed border-stone-200 rounded-2xl">
              <Terminal className="w-10 h-10 text-stone-300 mx-auto mb-2" />
              <h3 className="text-base font-bold text-stone-700">Ready to Generate</h3>
              <p className="text-xs text-stone-400 max-w-sm mx-auto mt-1">
                Choose a preset above or type your prompt to generate structured N5 Flashcards, Grammar, or Reading modules.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Component to render generated payload interactively
const PayloadRenderer: React.FC<{ payload: any }> = ({ payload }) => {
  if (!payload) return null;

  // If array of items
  if (Array.isArray(payload)) {
    return (
      <div className="space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Generated List ({payload.length} items):
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {payload.map((item, idx) => (
            <div key={idx} className="p-4 bg-stone-50 rounded-2xl border border-stone-200">
              <SingleItemRenderer item={item} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-stone-50 rounded-2xl border border-stone-200">
      <SingleItemRenderer item={payload} />
    </div>
  );
};

const SingleItemRenderer: React.FC<{ item: any }> = ({ item }) => {
  const moduleType = item?.module;
  const data = item?.data || item;
  const quizType = item?.quiz_type || data?.quiz_type;

  // Render Module 1: Grammar Fill-in Quiz
  if (quizType === 'grammar' || moduleType === 'quiz_grammar') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full border border-blue-200">
            JLPT N5 Grammar Drill • [ ? ] Slot
          </span>
          <button
            onClick={() => speakJapanese(data.question.replace(/\[\s*\?\s*\]/g, ''))}
            className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100"
            title="Pronounce sentence"
          >
            <Volume2 className="w-4 h-4 text-blue-600" />
          </button>
        </div>

        {/* Question Text */}
        <div className="bg-white p-4 rounded-xl border border-stone-200 shadow-2xs">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1.5">Question:</div>
          <div className="text-lg font-jp font-bold text-stone-900 leading-relaxed">
            {data.question.split(/(\[\s*\?\s*\])/).map((part: string, idx: number) => {
              if (part.includes('?')) {
                return (
                  <span
                    key={idx}
                    className="inline-block px-3 py-0.5 mx-1 bg-purple-100 text-purple-900 border border-purple-300 font-mono font-bold rounded-lg shadow-2xs"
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
          <div className="text-xs font-bold text-stone-600 uppercase tracking-wider">Grammar Options:</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {data.options?.map((opt: string, oIdx: number) => {
              const isCorrect = opt === data.correct_answer;
              return (
                <div
                  key={oIdx}
                  className={`p-3 rounded-xl border text-sm font-jp font-semibold flex items-center justify-between transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold shadow-2xs'
                      : 'bg-white border-stone-200 text-stone-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs opacity-50">{String.fromCharCode(65 + oIdx)}.</span>
                    <span>{opt}</span>
                  </div>
                  {isCorrect && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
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
          <div className="p-3.5 bg-blue-50/70 rounded-xl border border-blue-200 text-xs text-blue-950 leading-relaxed space-y-1">
            <div className="font-bold text-blue-900 flex items-center gap-1.5">
              <span>Linguistic Explanation:</span>
            </div>
            <p className="text-stone-700">{data.explanation}</p>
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
          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full border border-amber-200">
            JLPT N5 Vocabulary Meaning Quiz
          </span>
          <button
            onClick={() => speakJapanese(data.question)}
            className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100"
            title="Pronounce word"
          >
            <Volume2 className="w-4 h-4 text-amber-600" />
          </button>
        </div>

        {/* Target Word */}
        <div className="text-center py-4 bg-white rounded-2xl border border-stone-200 shadow-2xs">
          <div className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-1">Target Word:</div>
          <div className="text-4xl font-jp font-bold text-stone-900 tracking-tight">{data.question}</div>
          <p className="text-xs text-stone-500 mt-1">Select the correct English definition below</p>
        </div>

        {/* Options Grid */}
        <div className="space-y-1.5">
          <div className="text-xs font-bold text-stone-600 uppercase tracking-wider">Meaning Options:</div>
          <div className="grid grid-cols-1 gap-2">
            {data.options?.map((opt: string, oIdx: number) => {
              const isCorrect = opt === data.correct_answer;
              return (
                <div
                  key={oIdx}
                  className={`p-3 rounded-xl border text-sm font-semibold flex items-center justify-between transition-all ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold shadow-2xs'
                      : 'bg-white border-stone-200 text-stone-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs opacity-50">{String.fromCharCode(65 + oIdx)}.</span>
                    <span>{opt}</span>
                  </div>
                  {isCorrect && (
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full flex items-center gap-1">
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
          <div className="p-3.5 bg-amber-50/70 rounded-xl border border-amber-200 text-xs text-amber-950 leading-relaxed space-y-1">
            <div className="font-bold text-amber-900 flex items-center gap-1.5">
              <span>Linguistic Explanation:</span>
            </div>
            <p className="text-stone-700">{data.explanation}</p>
          </div>
        )}
      </div>
    );
  }

  if (moduleType === 'vocab_flashcard' || data?.word) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full">
            {data.part_of_speech || 'Vocabulary'}
          </span>
          <button
            onClick={() => speakJapanese(data.word)}
            className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100"
          >
            <Volume2 className="w-4 h-4 text-amber-600" />
          </button>
        </div>

        <div className="text-center py-2">
          <div className="text-3xl font-jp font-bold text-stone-900">{data.word}</div>
          <div className="text-sm font-jp text-amber-700 font-semibold">{data.reading}</div>
          <div className="text-sm font-bold text-stone-800 mt-1">{data.english_definition}</div>
          {data.pitch_accent !== undefined && (
            <div className="text-[11px] text-stone-500 font-mono mt-0.5">
              Pitch Accent: [{data.pitch_accent}]
            </div>
          )}
        </div>

        {data.example_sentence && (
          <div className="bg-white p-3 rounded-xl border border-stone-200 text-xs space-y-1">
            <div className="font-medium text-stone-900">
              <FuriganaText text={data.example_sentence.furigana || data.example_sentence.japanese} />
            </div>
            <p className="text-stone-500 italic">"{data.example_sentence.english}"</p>
          </div>
        )}
      </div>
    );
  }

  if (moduleType === 'kanji_flashcard' || data?.character) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-rose-800 bg-rose-100 px-2.5 py-0.5 rounded-full">
            Kanji • {data.stroke_count} Strokes
          </span>
          <button
            onClick={() => speakJapanese(data.character)}
            className="p-1.5 rounded-lg bg-white border border-stone-200 hover:bg-stone-100"
          >
            <Volume2 className="w-4 h-4 text-rose-600" />
          </button>
        </div>

        <div className="text-center py-2">
          <div className="text-6xl font-jp font-bold text-stone-900">{data.character}</div>
          <div className="text-sm font-bold text-rose-800 capitalize mt-1">{data.english_meaning}</div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white p-2 rounded-lg border border-stone-200">
            <span className="font-bold text-stone-500 block">Onyomi:</span>
            <span className="font-jp">{data.onyomi?.join(', ') || '—'}</span>
          </div>
          <div className="bg-white p-2 rounded-lg border border-stone-200">
            <span className="font-bold text-stone-500 block">Kunyomi:</span>
            <span className="font-jp">{data.kunyomi?.join(', ') || '—'}</span>
          </div>
        </div>

        {data.mnemonic && (
          <div className="bg-white p-2.5 rounded-xl border border-stone-200 text-xs italic text-stone-600">
            "{data.mnemonic}"
          </div>
        )}
      </div>
    );
  }

  if (moduleType === 'reading_dokkai' || data?.passage_text) {
    return (
      <div className="space-y-4">
        <div>
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
            Reading Exercise: {data.passage_type || 'Short'}
          </span>
          <h3 className="text-lg font-bold text-stone-900 mt-1">{data.title}</h3>
        </div>

        <div className="bg-white p-4 rounded-xl border border-stone-200 text-sm font-jp leading-relaxed whitespace-pre-line">
          <FuriganaText text={data.furigana_text || data.passage_text} />
        </div>

        {data.questions?.map((q: any, i: number) => (
          <div key={i} className="bg-white p-3 rounded-xl border border-stone-200 text-xs space-y-2">
            <div className="font-bold text-stone-900 font-jp">Q{i + 1}: {q.question_text}</div>
            <div className="space-y-1">
              {q.options?.map((opt: string, oIdx: number) => (
                <div
                  key={oIdx}
                  className={`p-2 rounded-lg border ${
                    oIdx === q.correct_option_index
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-semibold'
                      : 'bg-stone-50 border-stone-200'
                  }`}
                >
                  {opt} {oIdx === q.correct_option_index ? '✓ (Correct)' : ''}
                </div>
              ))}
            </div>
            {q.explanation && (
              <p className="text-stone-500 pt-1 text-[11px] leading-relaxed">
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
        <span className="text-xs font-bold text-blue-800 bg-blue-100 px-2.5 py-0.5 rounded-full">
          Grammar • {data.formality_level || 'Polite'}
        </span>
        <h3 className="text-xl font-bold font-jp text-stone-900">{data.pattern}</h3>
        <p className="text-sm font-semibold text-blue-800">{data.meaning}</p>
        <div className="p-2.5 bg-white rounded-xl border border-stone-200 font-mono text-xs text-stone-800">
          Formula: {data.formation_rule}
        </div>
        {data.common_pitfalls && (
          <p className="text-xs text-amber-800 bg-amber-50 p-2 rounded-lg border border-amber-200">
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
          <span className="text-xs font-bold text-indigo-800 bg-indigo-100 px-2.5 py-0.5 rounded-full">
            Listening: {data.category?.replace('_', ' ') || 'Point Understanding'}
          </span>
          <span className="text-xs text-stone-500 font-mono">
            Rate: {data.audio_metadata?.speech_rate ?? 0.85}x
          </span>
        </div>

        {/* Situation */}
        <div className="bg-stone-50 p-3 rounded-xl border border-stone-200 text-xs space-y-1">
          <div className="font-bold text-stone-500">Situation (状況):</div>
          <div className="font-jp text-sm font-semibold text-stone-900">
            <FuriganaText text={data.context_setup?.furigana || data.context_setup?.japanese} />
          </div>
          <div className="text-stone-500 italic">"{data.context_setup?.english}"</div>
        </div>

        {/* Question Prompt */}
        <div className="bg-indigo-50 p-3 rounded-xl border border-indigo-200 text-xs space-y-1">
          <div className="font-bold text-indigo-700">Question Prompt (質問):</div>
          <div className="font-jp text-sm font-bold text-stone-900">
            <FuriganaText text={data.question_prompt?.furigana || data.question_prompt?.japanese} />
          </div>
          <div className="text-stone-500 italic">"{data.question_prompt?.english}"</div>
        </div>

        {/* Transcript */}
        {data.dialogue_transcript && (
          <div className="bg-white p-3 rounded-xl border border-stone-200 text-xs space-y-2">
            <div className="font-bold text-stone-700 uppercase tracking-wider text-[10px]">Dialogue Transcript:</div>
            {data.dialogue_transcript.map((t: any, idx: number) => (
              <div key={idx} className="border-b last:border-0 pb-1.5 pt-1 space-y-0.5">
                <span className="font-bold text-indigo-600 font-mono text-[11px]">{t.speaker}: </span>
                <span className="font-jp font-semibold text-stone-900">{t.japanese}</span>
                <p className="text-[11px] text-stone-500 italic">"{t.english}"</p>
              </div>
            ))}
          </div>
        )}

        {/* Options */}
        {data.options && (
          <div className="space-y-1.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-stone-500">Exam Options:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {data.options.map((opt: any, oIdx: number) => (
                <div
                  key={oIdx}
                  className={`p-2.5 rounded-xl border text-xs font-jp flex items-center justify-between ${
                    opt.is_correct
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950 font-bold'
                      : 'bg-stone-50 border-stone-200 text-stone-800'
                  }`}
                >
                  <span>{opt.option_id}. {opt.text}</span>
                  {opt.is_correct && <Check className="w-4 h-4 text-emerald-600" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Explanation */}
        {data.explanation && (
          <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-950 leading-relaxed">
            <strong>Explanation:</strong> {data.explanation.summary_english}
          </div>
        )}
      </div>
    );
  }

  return (
    <pre className="text-xs font-mono text-stone-700 overflow-x-auto">
      {JSON.stringify(item, null, 2)}
    </pre>
  );
};
