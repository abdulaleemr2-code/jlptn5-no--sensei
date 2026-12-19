import React, { useState, useMemo } from 'react';
import { N5_GRAMMAR_LIST } from '../data/grammarList';
import { GrammarData, TestQuestion } from '../types';
import { useAuth } from '../context/AuthContext';
import { useFurigana } from '../context/FuriganaContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { getLessonSlice } from '../data/curriculumIndex';
import { LessonSelectorBar } from './LessonSelectorBar';
import { speakJapanese } from '../utils/audio';
import { FuriganaText } from '../utils/furigana';
import { generateGrammarQuestions } from '../utils/testGenerator';
import { 
  Search, 
  Volume2, 
  CheckCircle, 
  AlertTriangle, 
  BookOpen, 
  ChevronRight, 
  Eye, 
  Languages, 
  Sparkles,
  Check,
  Award,
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  LogOut
} from 'lucide-react';

export const GrammarModule: React.FC = () => {
  const { user, toggleGrammarCompleted, queueMissedItem, reviewSrsItem } = useAuth();
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const { registerSession, updateSessionProgress, clearSession, requestExit } = useSessionGuard();
  const [selectedLesson, setSelectedLesson] = useState<number | null>(1);
  const [selectedGrammarId, setSelectedGrammarId] = useState<string>(N5_GRAMMAR_LIST[0].grammar_id);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'study' | 'drill'>('study');

  // Drill state
  const [drillQuestions, setDrillQuestions] = useState<TestQuestion[]>([]);
  const [drillIndex, setDrillIndex] = useState<number>(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});
  const [drillAnswered, setDrillAnswered] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [drillFinished, setDrillFinished] = useState<boolean>(false);

  const startDrill = () => {
    const q = generateGrammarQuestions(10);
    setDrillQuestions(q);
    setDrillIndex(0);
    setDrillAnswers({});
    setDrillAnswered(false);
    setSelectedOption(null);
    setDrillFinished(false);
    setViewMode('drill');

    registerSession({
      session_id: `session_grammar_${Date.now()}`,
      session_type: 'drill',
      module: 'grammar',
      total_questions: q.length,
      completed_questions: 0,
      elapsed_seconds: 0,
      state: 'active',
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Quit Active Practice Session?",
        modal_body: "You are currently in an active grammar drill. Leaving now will discard your current progress. Are you sure you want to quit?",
        confirm_button_label: "Quit Drill",
        cancel_button_label: "Continue Practice",
        action_on_confirm: "DISCARD_AND_REDIRECT",
      },
      onDiscardAndExit: () => {
        setViewMode('study');
        setDrillFinished(false);
      },
    });
  };

  const handleDrillAnswer = (optionIdx: number) => {
    if (drillAnswered) return;
    setSelectedOption(optionIdx);
    setDrillAnswered(true);
    setDrillAnswers((prev) => ({
      ...prev,
      [drillIndex]: optionIdx,
    }));
    const currentQ = drillQuestions[drillIndex];
    const gId = currentQ?.relatedItemId;
    if (gId) {
      if (optionIdx === currentQ.correctOptionIndex) {
        if (user.progress_tracker.srsQueue?.[`grammar:${gId}`]) {
          reviewSrsItem('grammar', gId, 4);
        }
      } else {
        queueMissedItem(gId, 'grammar');
      }
    }
    updateSessionProgress(drillIndex + 1, 0);
  };

  const nextDrillQuestion = () => {
    if (drillIndex < drillQuestions.length - 1) {
      setDrillIndex((prev) => prev + 1);
      setDrillAnswered(false);
      setSelectedOption(null);
    } else {
      setDrillFinished(true);
      clearSession();
    }
  };

  const handleSwitchView = (target: 'study' | 'drill') => {
    if (viewMode === target) return;
    if (viewMode === 'drill' && !drillFinished) {
      requestExit(() => {
        clearSession();
        setViewMode(target);
        setDrillFinished(false);
      });
    } else {
      if (target === 'drill') {
        startDrill();
      } else {
        setViewMode(target);
        setDrillFinished(false);
      }
    }
  };

  const drillScore = useMemo(() => {
    let s = 0;
    drillQuestions.forEach((q, idx) => {
      if (drillAnswers[idx] === q.correctOptionIndex) s += 1;
    });
    return s;
  }, [drillQuestions, drillAnswers]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(N5_GRAMMAR_LIST.map((g) => g.category || 'General')));
    return ['All', ...cats];
  }, []);

  const filteredGrammar = useMemo(() => {
    const baseList = selectedLesson
      ? (() => {
          const s = getLessonSlice('grammar', selectedLesson);
          return N5_GRAMMAR_LIST.slice(s.start, s.end);
        })()
      : N5_GRAMMAR_LIST;

    return baseList.filter((g) => {
      const matchesCat = selectedCategory === 'All' || g.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        g.pattern.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q) ||
        g.formation_rule.toLowerCase().includes(q) ||
        g.explanation.toLowerCase().includes(q);

      return matchesCat && matchesSearch;
    });
  }, [selectedLesson, selectedCategory, searchQuery]);

  const activeLesson: GrammarData | undefined =
    filteredGrammar.find((g) => g.grammar_id === selectedGrammarId) || filteredGrammar[0] || N5_GRAMMAR_LIST[0];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800 border border-blue-200">
              Module C • Complete Syllabus
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Patterns, Formation Rules & Pitfalls
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            N5 Grammar Explanations <span className="text-stone-400 font-normal text-xl font-jp">(文法)</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Master sentence formulas, politeness levels, and avoid frequent beginner traps.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
          <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-xl border border-stone-200 text-xs">
            <button
              onClick={() => handleSwitchView('study')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'study'
                  ? 'bg-white text-blue-800 shadow-2xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Study (85)</span>
            </button>
            <button
              onClick={() => handleSwitchView('drill')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'drill'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'text-blue-700 hover:text-blue-800'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              <span>Grammar Drill (10 Qs)</span>
            </button>
          </div>

          <div className="px-3 py-1.5 bg-blue-50 border border-blue-200 rounded-xl text-xs font-semibold text-blue-800">
            Completed: {user.progress_tracker.completed_grammar.length} / {N5_GRAMMAR_LIST.length}
          </div>
        </div>
      </div>

      {/* Mode A: Study Syllabus */}
      {viewMode === 'study' && (
        <>
          {/* Lesson-wise Curriculum Navigation (15 Lessons × 5–6 Points) */}
          <LessonSelectorBar
            moduleKey="grammar"
            selectedLesson={selectedLesson}
            onSelectLesson={(lesson) => {
              setSelectedLesson(lesson);
              setSelectedCategory('All');
              if (lesson) {
                const s = getLessonSlice('grammar', lesson);
                if (N5_GRAMMAR_LIST[s.start]) {
                  setSelectedGrammarId(N5_GRAMMAR_LIST[s.start].grammar_id);
                }
              }
            }}
            accentColor="indigo"
          />

          {/* Filter & Controls */}
          <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search grammar pattern or meaning..."
              className="w-full pl-9 pr-3 py-2 bg-stone-50 rounded-xl border border-stone-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 focus:bg-white"
            />
          </div>

          {/* Furigana Mode Toggle (Synced Globally) */}
          <div className="flex items-center gap-1.5 self-end sm:self-center text-xs bg-stone-100 p-1 rounded-xl border border-stone-200">
            <span className="text-[11px] font-semibold text-stone-500 px-2 flex items-center gap-1">
              <Eye className="w-3 h-3" /> Furigana:
            </span>
            <button
              onClick={() => setFuriganaMode('always')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                furiganaMode === 'always' ? 'bg-white text-stone-900 shadow-2xs font-bold' : 'text-stone-600'
              }`}
            >
              Always
            </button>
            <button
              onClick={() => setFuriganaMode('hover')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                furiganaMode === 'hover' ? 'bg-white text-stone-900 shadow-2xs font-bold' : 'text-stone-600'
              }`}
            >
              Hover
            </button>
            <button
              onClick={() => setFuriganaMode('hide')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
                furiganaMode === 'hide' ? 'bg-white text-stone-900 shadow-2xs font-bold' : 'text-stone-600'
              }`}
            >
              Hide
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Sidebar List + Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Lesson Selector List */}
        <div className="lg:col-span-4 space-y-2 max-h-[700px] overflow-y-auto pr-1">
          {filteredGrammar.map((item) => {
            const isSelected = item.grammar_id === activeLesson?.grammar_id;
            const isCompleted = user.progress_tracker.completed_grammar.includes(item.grammar_id);
            return (
              <div
                key={item.grammar_id}
                onClick={() => setSelectedGrammarId(item.grammar_id)}
                className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-blue-50/70 border-blue-300 shadow-xs'
                    : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-jp font-bold text-stone-900 text-sm">
                      {item.pattern}
                    </span>
                    {isCompleted && (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    )}
                  </div>
                  <div className="text-xs text-stone-600 capitalize">
                    {item.meaning}
                  </div>
                  <span className="inline-block text-[10px] font-semibold text-stone-400">
                    {item.category}
                  </span>
                </div>
                <ChevronRight className={`w-4 h-4 ${isSelected ? 'text-blue-600' : 'text-stone-300'}`} />
              </div>
            );
          })}
        </div>

        {/* Right Column: Full Lesson View */}
        <div className="lg:col-span-8">
          {activeLesson ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl sm:text-3xl font-jp font-extrabold text-stone-900">
                      {activeLesson.pattern}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                      {activeLesson.formality_level}
                    </span>
                  </div>
                  <p className="text-base font-semibold text-blue-700 mt-1">
                    {activeLesson.meaning}
                  </p>
                </div>

                <button
                  onClick={() => toggleGrammarCompleted(activeLesson.grammar_id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    user.progress_tracker.completed_grammar.includes(activeLesson.grammar_id)
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  {user.progress_tracker.completed_grammar.includes(activeLesson.grammar_id)
                    ? 'Lesson Completed ✓'
                    : 'Mark as Completed'}
                </button>
              </div>

              {/* Usage Rule / Structure Formula */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-2xl border border-blue-200 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-900 flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5" />
                  Structure Formula / Formation Rule:
                </div>
                <div className="font-mono text-sm font-bold text-blue-950 bg-white/70 px-3 py-2 rounded-xl border border-blue-100">
                  {activeLesson.formation_rule}
                </div>
              </div>

              {/* Pedagogical Explanation */}
              <div className="space-y-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Explanation & Usage:
                </h4>
                <p className="text-sm text-stone-700 leading-relaxed">
                  {activeLesson.explanation}
                </p>
              </div>

              {/* Common Pitfalls Breakdown */}
              <div className="bg-amber-50/70 p-4 rounded-2xl border border-amber-200 flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">
                    Common Pitfalls & Examination Traps:
                  </h4>
                  <p className="text-xs text-amber-900/90 leading-relaxed font-medium">
                    {activeLesson.common_pitfalls}
                  </p>
                </div>
              </div>

              {/* Example Sentences */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    3 Contextual Example Sentences:
                  </h4>
                  <span className="text-[11px] text-stone-400">Click speaker icon to listen</span>
                </div>

                <div className="space-y-3">
                  {activeLesson.example_sentences.map((sentence, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-stone-50 border border-stone-200 hover:border-stone-300 transition-colors space-y-1.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-base sm:text-lg text-stone-900 font-medium">
                          <FuriganaText
                            text={sentence.furigana}
                            japanese={sentence.japanese}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => speakJapanese(sentence.japanese)}
                          className="p-1.5 rounded-lg bg-white border border-stone-200 text-stone-600 hover:text-blue-600 hover:border-blue-300 transition-colors shrink-0"
                          title="Listen Pronunciation"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-stone-600 font-medium italic pt-1 border-t border-stone-200/60">
                        "{sentence.english}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-stone-200">
              <p className="text-stone-500 text-sm">Please select a grammar point from the list.</p>
            </div>
          )}
        </div>
      </div>
      </>
    )}

      {/* Mode B: Practice Drill with Test Score Display */}
      {viewMode === 'drill' && drillQuestions.length > 0 && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-6">
          {!drillFinished ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 border-b pb-3">
                <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-bold">
                  Question {drillIndex + 1} of {drillQuestions.length}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-blue-600 font-bold">
                    Current Score: {drillScore}
                  </span>
                  <button
                    type="button"
                    onClick={() => requestExit(() => { clearSession(); setViewMode('study'); setDrillFinished(false); })}
                    className="flex items-center gap-1 text-xs text-stone-400 hover:text-rose-600 transition-colors px-2 py-1 rounded-lg hover:bg-stone-100"
                    title="Quit grammar drill"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Quit Drill</span>
                  </button>
                </div>
              </div>

              {/* Question Content */}
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-bold font-jp text-stone-900 leading-snug">
                    {drillQuestions[drillIndex].questionText}
                  </h3>
                  {drillQuestions[drillIndex].audioText && (
                    <button
                      type="button"
                      onClick={() => speakJapanese(drillQuestions[drillIndex].audioText || '')}
                      className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-blue-600 shrink-0"
                      title="Listen sentence pronunciation"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {drillQuestions[drillIndex].subPrompt && (
                  <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-100 font-jp text-base text-stone-800 font-medium">
                    <FuriganaText
                      text={drillQuestions[drillIndex].subPromptFurigana || drillQuestions[drillIndex].subPrompt || ''}
                      japanese={drillQuestions[drillIndex].subPrompt}
                    />
                  </div>
                )}
              </div>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-2.5">
                {drillQuestions[drillIndex].options.map((opt, optIdx) => {
                  const isCorrect = optIdx === drillQuestions[drillIndex].correctOptionIndex;
                  const isChosen = selectedOption === optIdx;

                  let optClass = 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-800';
                  if (drillAnswered) {
                    if (isCorrect) {
                      optClass = 'bg-emerald-100 border-emerald-300 text-emerald-950 font-bold';
                    } else if (isChosen) {
                      optClass = 'bg-rose-100 border-rose-300 text-rose-950';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      disabled={drillAnswered}
                      onClick={() => handleDrillAnswer(optIdx)}
                      className={`p-3.5 rounded-xl border text-sm font-jp font-semibold text-left transition-all flex items-center justify-between ${optClass}`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs opacity-60">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span>
                          <FuriganaText
                            text={drillQuestions[drillIndex].optionsFurigana?.[optIdx] || opt}
                            japanese={opt}
                          />
                        </span>
                      </div>
                      {drillAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation after answer */}
              {drillAnswered && (
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-700 leading-relaxed space-y-1">
                  <div className="font-bold text-stone-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Explanation:</span>
                  </div>
                  <p>{drillQuestions[drillIndex].explanation}</p>
                </div>
              )}

              {/* Next Button */}
              {drillAnswered && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={nextDrillQuestion}
                    className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-xs transition-colors"
                  >
                    {drillIndex < drillQuestions.length - 1 ? 'Next Question →' : 'Finish Drill & View Score'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Drill Completed & Score Display */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center font-extrabold text-3xl shadow-sm border-4 border-blue-200 bg-blue-50 text-blue-700">
                {drillScore}/{drillQuestions.length}
              </div>

              <div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  drillScore >= 6 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                }`}>
                  {drillScore >= 6 ? 'PASSED (合格)' : 'NEEDS PRACTICE (再挑戦)'}
                </span>

                <h3 className="text-2xl font-extrabold text-stone-900 mt-2">
                  Grammar Drill Completed!
                </h3>
                <p className="text-xs text-stone-600 mt-1 max-w-sm mx-auto">
                  You scored {drillScore} out of {drillQuestions.length} ({Math.round((drillScore / drillQuestions.length) * 100)}%).
                </p>
              </div>

              {/* Review Questions List */}
              <div className="space-y-3 text-left max-h-72 overflow-y-auto p-1 border rounded-2xl border-stone-200 divide-y divide-stone-100">
                {drillQuestions.map((q, idx) => {
                  const chosen = drillAnswers[idx];
                  const isCorrect = chosen === q.correctOptionIndex;

                  return (
                    <div key={idx} className="p-3 text-xs space-y-1">
                      <div className="flex items-center justify-between font-semibold">
                        <span className="flex items-center gap-1.5">
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] text-white ${
                            isCorrect ? 'bg-emerald-600' : 'bg-rose-600'
                          }`}>
                            {isCorrect ? '✓' : '✕'}
                          </span>
                          <span className="text-stone-900 font-jp">{q.questionText}</span>
                        </span>
                        <span className={isCorrect ? 'text-emerald-700 font-bold' : 'text-rose-700 font-bold'}>
                          {isCorrect ? 'Correct' : 'Incorrect'}
                        </span>
                      </div>
                      <div className="text-[11px] text-stone-500 font-jp pl-5">
                        Answer: {q.options[q.correctOptionIndex]}
                      </div>
                      {q.relatedItemId && (
                        <div className="pl-5 pt-1">
                          <button
                            onClick={() => toggleGrammarCompleted(q.relatedItemId!)}
                            className="text-[10px] font-bold text-blue-600 hover:underline flex items-center gap-1"
                          >
                            <CheckCircle2 className="w-3 h-3" />
                            Toggle Completed in Progress Tracker
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={startDrill}
                  className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Another Drill</span>
                </button>

                <button
                  onClick={() => setViewMode('study')}
                  className="px-5 py-2.5 rounded-xl border border-stone-200 text-stone-700 hover:bg-stone-50 font-bold text-xs transition-colors"
                >
                  Back to Grammar Formulas
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

