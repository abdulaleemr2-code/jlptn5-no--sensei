import React, { useState, useMemo } from 'react';
import { N5_KANJI_LIST } from '../data/kanjiList';
import { KanjiData } from '../types';
import { useAuth } from '../context/AuthContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { getLessonSlice } from '../data/curriculumIndex';
import { buildInlineFurigana } from '../utils/curriculumBuilder';
import { FuriganaText } from '../utils/furigana';
import { LessonSelectorBar } from './LessonSelectorBar';
import { speakJapanese } from '../utils/audio';
import { 
  Search, 
  Volume2, 
  CheckCircle, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  HelpCircle,
  Lightbulb,
  Check,
  BookOpen,
  LogOut
} from 'lucide-react';

export const KanjiModule: React.FC = () => {
  const { user, toggleKanjiMastered, queueMissedItem, reviewSrsItem } = useAuth();
  const { registerSession, updateSessionProgress, clearSession, requestExit } = useSessionGuard();
  const [selectedLesson, setSelectedLesson] = useState<number | null>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showOnlyMastered, setShowOnlyMastered] = useState<boolean>(false);
  const [showOnlyUnmastered, setShowOnlyUnmastered] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'study' | 'grid' | 'quiz'>('study');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);

  // Quiz state
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState<number>(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(N5_KANJI_LIST.map((k) => k.category || 'General')));
    return ['All', ...cats];
  }, []);

  const filteredKanji = useMemo(() => {
    const baseList = selectedLesson
      ? (() => {
          const s = getLessonSlice('kanji', selectedLesson);
          return N5_KANJI_LIST.slice(s.start, s.end);
        })()
      : N5_KANJI_LIST;

    return baseList.filter((k) => {
      const matchesCategory = selectedCategory === 'All' || k.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        k.character.includes(q) ||
        k.english_meaning.toLowerCase().includes(q) ||
        k.onyomi.some((o) => o.toLowerCase().includes(q)) ||
        k.kunyomi.some((u) => u.toLowerCase().includes(q)) ||
        k.compounds.some((c) => c.word.includes(q) || c.meaning.toLowerCase().includes(q));

      const isMastered = user.progress_tracker.mastered_kanji.includes(k.kanji_id);
      if (showOnlyMastered && !isMastered) return false;
      if (showOnlyUnmastered && isMastered) return false;

      return matchesCategory && matchesSearch;
    });
  }, [selectedLesson, selectedCategory, searchQuery, showOnlyMastered, showOnlyUnmastered, user.progress_tracker.mastered_kanji]);

  const currentKanji: KanjiData | undefined = filteredKanji[currentCardIndex] || filteredKanji[0];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % (filteredKanji.length || 1));
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + (filteredKanji.length || 1)) % (filteredKanji.length || 1));
  };

  // Quiz generation
  const quizQuestions = useMemo(() => {
    if (viewMode !== 'quiz') return [];
    const pool = [...N5_KANJI_LIST].sort(() => Math.random() - 0.5).slice(0, 5);
    return pool.map((target) => {
      const distractors = N5_KANJI_LIST.filter((k) => k.kanji_id !== target.kanji_id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((k) => k.english_meaning);
      const options = [target.english_meaning, ...distractors].sort(() => Math.random() - 0.5);
      const correctIndex = options.indexOf(target.english_meaning);
      return {
        kanji: target,
        options,
        correctIndex,
      };
    });
  }, [viewMode]);

  const handleQuizAnswer = (optionIndex: number) => {
    if (quizAnswered) return;
    setSelectedOption(optionIndex);
    setQuizAnswered(true);
    const currentItem = quizQuestions[quizQuestionIndex];
    if (optionIndex === currentItem.correctIndex) {
      setQuizScore((prev) => prev + 1);
      if (user.progress_tracker.srsQueue?.[`kanji:${currentItem.kanji.kanji_id}`]) {
        reviewSrsItem('kanji', currentItem.kanji.kanji_id, 4);
      }
    } else {
      queueMissedItem(currentItem.kanji.kanji_id, 'kanji');
    }
    updateSessionProgress(quizQuestionIndex + 1, 0);
  };

  const nextQuizQuestion = () => {
    setQuizAnswered(false);
    setSelectedOption(null);
    if (quizQuestionIndex < quizQuestions.length - 1) {
      setQuizQuestionIndex((prev) => prev + 1);
    } else {
      setQuizQuestionIndex((prev) => prev + 1);
      clearSession();
    }
  };

  const resetQuiz = () => {
    setQuizScore(0);
    setQuizQuestionIndex(0);
    setQuizAnswered(false);
    setSelectedOption(null);
  };

  const handleStartQuiz = () => {
    setViewMode('quiz');
    resetQuiz();
    registerSession({
      session_id: `session_kanji_${Date.now()}`,
      session_type: 'quiz',
      module: 'kanji',
      total_questions: 5,
      completed_questions: 0,
      elapsed_seconds: 0,
      state: 'active',
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Quit Active Practice Session?",
        modal_body: "You are currently in an active quiz. Leaving now will discard your current progress. Are you sure you want to quit?",
        confirm_button_label: "Quit Quiz",
        cancel_button_label: "Continue Practice",
        action_on_confirm: "DISCARD_AND_REDIRECT",
      },
      onDiscardAndExit: () => {
        setViewMode('study');
        resetQuiz();
      },
    });
  };

  const handleSwitchView = (targetMode: 'study' | 'grid' | 'quiz') => {
    if (viewMode === targetMode) return;
    if (viewMode === 'quiz' && quizQuestionIndex < 5) {
      requestExit(() => {
        clearSession();
        resetQuiz();
        setViewMode(targetMode);
        if (targetMode === 'study') setIsFlipped(false);
      });
    } else {
      if (targetMode === 'quiz') {
        handleStartQuiz();
      } else {
        setViewMode(targetMode);
        if (targetMode === 'study') setIsFlipped(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Module Header */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
              Module A • Official Syllabus
            </span>
            <span className="text-xs text-stone-500 font-medium">
              103 Official JLPT N5 Characters
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            N5 Kanji Flashcards <span className="text-stone-400 font-normal text-xl font-jp">(漢字)</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Master stroke counts, onyomi, kunyomi, radicals, mnemonics, and compound words.
          </p>
        </div>

        {/* View Mode Switcher & Progress */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
          <div className="bg-stone-100 p-1 rounded-xl flex items-center gap-1 border border-stone-200 text-xs font-semibold">
            <button
              onClick={() => handleSwitchView('study')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'study' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Study Cards
            </button>
            <button
              onClick={() => handleSwitchView('grid')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'grid' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Grid View ({N5_KANJI_LIST.length})
            </button>
            <button
              onClick={() => handleSwitchView('quiz')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'quiz' ? 'bg-white text-rose-700 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Practice Quiz
            </button>
          </div>

          <div className="px-3 py-1.5 bg-rose-50 border border-rose-200 rounded-xl text-xs font-semibold text-rose-800">
            Mastered: {user.progress_tracker.mastered_kanji.length} / 103 ({Math.round((user.progress_tracker.mastered_kanji.length / 103) * 100)}%)
          </div>
        </div>
      </div>

      {/* Lesson-wise Curriculum Navigation (10 Lessons × 10–11 Kanji) */}
      <LessonSelectorBar
        moduleKey="kanji"
        selectedLesson={selectedLesson}
        onSelectLesson={(lesson) => {
          setSelectedLesson(lesson);
          setCurrentCardIndex(0);
          setIsFlipped(false);
        }}
        accentColor="rose"
      />

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentCardIndex(0);
              }}
              placeholder="Search kanji, meaning, readings..."
              className="w-full pl-9 pr-3 py-2 bg-stone-50 rounded-xl border border-stone-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-rose-500 focus:bg-white"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex items-center gap-2 self-end sm:self-center text-xs">
            <button
              onClick={() => {
                setShowOnlyMastered(!showOnlyMastered);
                setShowOnlyUnmastered(false);
                setCurrentCardIndex(0);
              }}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                showOnlyMastered
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800 font-semibold'
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
            >
              ✓ Mastered Only
            </button>
            <button
              onClick={() => {
                setShowOnlyUnmastered(!showOnlyUnmastered);
                setShowOnlyMastered(false);
                setCurrentCardIndex(0);
              }}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors ${
                showOnlyUnmastered
                  ? 'bg-amber-50 border-amber-300 text-amber-800 font-semibold'
                  : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
              }`}
            >
              Learning Needed
            </button>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentCardIndex(0);
              }}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      {viewMode === 'study' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {filteredKanji.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
              <p className="text-stone-500 text-sm">No Kanji match your current search criteria.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setShowOnlyMastered(false);
                  setShowOnlyUnmastered(false);
                }}
                className="mt-3 px-4 py-2 bg-rose-600 text-white text-xs font-bold rounded-xl"
              >
                Clear Filters
              </button>
            </div>
          ) : currentKanji ? (
            <>
              {/* Progress counter */}
              <div className="flex items-center justify-between text-xs text-stone-500 px-1 font-medium">
                <span>Card {currentCardIndex + 1} of {filteredKanji.length}</span>
                <span className="font-mono text-stone-400">ID: {currentKanji.kanji_id}</span>
              </div>

              {/* 3D Flip Card Container */}
              <div
                className="perspective-1000 w-full min-h-[420px] cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div
                  className={`w-full min-h-[420px] transition-transform duration-500 transform-style-preserve-3d relative rounded-3xl shadow-md border border-stone-200 bg-white ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 backface-hidden p-8 flex flex-col justify-between rounded-3xl bg-radial from-stone-50 to-white">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-stone-100 text-stone-700 border border-stone-200">
                          {currentKanji.stroke_count} Strokes
                        </span>
                        <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                          Radical: {currentKanji.radical}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakJapanese(currentKanji.kunyomi[0] || currentKanji.character);
                        }}
                        className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                        title="Pronounce Kanji"
                      >
                        <Volume2 className="w-5 h-5 text-rose-600" />
                      </button>
                    </div>

                    {/* Massive Kanji Character */}
                    <div className="text-center py-6">
                      <div className="text-8xl sm:text-9xl font-jp font-bold text-stone-900 tracking-wider transition-transform hover:scale-105 duration-200">
                        {currentKanji.character}
                      </div>
                      <div className="mt-3 text-stone-400 text-xs font-medium flex items-center justify-center gap-1">
                        <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
                        Click anywhere to flip & reveal readings & mnemonics
                      </div>
                    </div>

                    {/* Bottom Status */}
                    <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                      <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                        {currentKanji.category || 'General N5'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleKanjiMastered(currentKanji.kanji_id);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          user.progress_tracker.mastered_kanji.includes(currentKanji.kanji_id)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        <CheckCircle className="w-4 h-4" />
                        {user.progress_tracker.mastered_kanji.includes(currentKanji.kanji_id)
                          ? 'Mastered ✓'
                          : 'Mark Mastered'}
                      </button>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 p-6 sm:p-8 flex flex-col justify-between rounded-3xl bg-white overflow-y-auto">
                    <div>
                      {/* Top Bar on Back */}
                      <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                        <div className="flex items-center gap-2">
                          <span className="text-3xl font-jp font-bold text-stone-900">
                            {currentKanji.character}
                          </span>
                          <span className="text-base font-bold text-rose-700 capitalize">
                            {currentKanji.english_meaning}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakJapanese(currentKanji.character);
                          }}
                          className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700"
                        >
                          <Volume2 className="w-4 h-4 text-rose-600" />
                        </button>
                      </div>

                      {/* Readings Grid */}
                      <div className="grid grid-cols-2 gap-3 my-4">
                        <div className="bg-rose-50/70 p-3 rounded-xl border border-rose-100">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-rose-800 mb-1">
                            Onyomi (音読み - Katakana)
                          </div>
                          <div className="text-sm font-jp font-bold text-rose-950">
                            {currentKanji.onyomi.length > 0 ? currentKanji.onyomi.join('、 ') : '—'}
                          </div>
                        </div>

                        <div className="bg-amber-50/70 p-3 rounded-xl border border-amber-100">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 mb-1">
                            Kunyomi (訓読み - Hiragana)
                          </div>
                          <div className="text-sm font-jp font-bold text-amber-950">
                            {currentKanji.kunyomi.length > 0 ? currentKanji.kunyomi.join('、 ') : '—'}
                          </div>
                        </div>
                      </div>

                      {/* Mnemonic Story */}
                      <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 mb-4">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700 mb-1">
                          <Lightbulb className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          <span>Mnemonic Story</span>
                        </div>
                        <p className="text-xs text-stone-600 leading-relaxed italic">
                          "{currentKanji.mnemonic}"
                        </p>
                      </div>

                      {/* Compound Words */}
                      <div>
                        <div className="text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-2">
                          Core Compounds (熟語)
                        </div>
                        <div className="space-y-1.5">
                          {currentKanji.compounds.map((comp, idx) => (
                            <div
                              key={idx}
                              onClick={(e) => {
                                e.stopPropagation();
                                speakJapanese(comp.word);
                              }}
                              className="flex items-center justify-between p-2 rounded-lg bg-stone-50 hover:bg-stone-100 transition-colors text-xs border border-stone-100"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-jp font-bold text-sm text-stone-900">
                                  <FuriganaText
                                    text={comp.furigana || buildInlineFurigana(comp.word, comp.reading)}
                                    japanese={comp.japanese || comp.word}
                                  />
                                </span>
                              </div>
                              <span className="text-stone-700 font-medium">
                                {comp.meaning}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom action inside back */}
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                      <span>Click to flip back</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleKanjiMastered(currentKanji.kanji_id);
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                          user.progress_tracker.mastered_kanji.includes(currentKanji.kanji_id)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        {user.progress_tracker.mastered_kanji.includes(currentKanji.kanji_id)
                          ? 'Mastered ✓'
                          : 'Mark Mastered'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <button
                  onClick={handlePrevCard}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-white border border-stone-200 text-stone-700 text-sm font-bold shadow-xs hover:bg-stone-50 transition-all active:scale-95"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Flip Card
                </button>

                <button
                  onClick={handleNextCard}
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-rose-600 text-white text-sm font-bold shadow-sm shadow-rose-200 hover:bg-rose-700 transition-all active:scale-95"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* Grid View Mode */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {filteredKanji.map((kanji) => {
            const isMastered = user.progress_tracker.mastered_kanji.includes(kanji.kanji_id);
            return (
              <div
                key={kanji.kanji_id}
                onClick={() => {
                  const targetIdx = filteredKanji.findIndex((k) => k.kanji_id === kanji.kanji_id);
                  if (targetIdx !== -1) {
                    setCurrentCardIndex(targetIdx);
                    setViewMode('study');
                    setIsFlipped(false);
                  }
                }}
                className={`p-3 rounded-2xl border transition-all cursor-pointer relative group ${
                  isMastered
                    ? 'bg-emerald-50/50 border-emerald-200 hover:border-emerald-300'
                    : 'bg-white border-stone-200 hover:border-stone-300 hover:shadow-xs'
                }`}
              >
                {isMastered && (
                  <Check className="w-3 h-3 text-emerald-600 absolute top-2 right-2" />
                )}
                <div className="text-3xl font-jp font-bold text-stone-900 group-hover:scale-110 transition-transform">
                  {kanji.character}
                </div>
                <div className="text-xs font-semibold text-stone-700 truncate mt-1">
                  {kanji.english_meaning}
                </div>
                <div className="text-[10px] text-stone-400 font-jp truncate">
                  {kanji.onyomi[0] || kanji.kunyomi[0] || ''}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Practice Quiz Mode */}
      {viewMode === 'quiz' && quizQuestions.length > 0 && (
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md">
          {quizQuestionIndex < quizQuestions.length ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500">
                <span>Question {quizQuestionIndex + 1} of {quizQuestions.length}</span>
                <div className="flex items-center gap-3">
                  <span className="text-rose-600 font-bold">Score: {quizScore}</span>
                  <button
                    type="button"
                    onClick={() => requestExit(() => { clearSession(); resetQuiz(); setViewMode('study'); })}
                    className="flex items-center gap-1 text-xs text-stone-400 hover:text-rose-600 transition-colors px-2 py-1 rounded-lg hover:bg-stone-100"
                    title="Quit quiz session"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Quit</span>
                  </button>
                </div>
              </div>

              {/* Character Prompt */}
              <div className="text-center py-6 bg-stone-50 rounded-2xl border border-stone-100">
                <div className="text-7xl font-jp font-bold text-stone-900 mb-2">
                  {quizQuestions[quizQuestionIndex].kanji.character}
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(quizQuestions[quizQuestionIndex].kanji.character)}
                  className="inline-flex items-center gap-1 text-xs text-rose-600 hover:underline font-semibold"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Listen Audio
                </button>
                <div className="mt-2 text-xs text-stone-500 font-medium">
                  What is the English meaning of this JLPT N5 Kanji?
                </div>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {quizQuestions[quizQuestionIndex].options.map((opt, idx) => {
                  const isCorrect = idx === quizQuestions[quizQuestionIndex].correctIndex;
                  const isChosen = selectedOption === idx;
                  let btnStyle = 'bg-stone-50 border-stone-200 text-stone-800 hover:bg-stone-100';

                  if (quizAnswered) {
                    if (isCorrect) {
                      btnStyle = 'bg-emerald-100 border-emerald-300 text-emerald-900 font-bold';
                    } else if (isChosen) {
                      btnStyle = 'bg-rose-100 border-rose-300 text-rose-900';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={quizAnswered}
                      onClick={() => handleQuizAnswer(idx)}
                      className={`p-3.5 rounded-xl border text-sm font-medium transition-all text-left capitalize ${btnStyle}`}
                    >
                      <span className="font-mono text-xs text-stone-400 mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {/* Next Button */}
              {quizAnswered && (
                <div className="flex justify-end pt-2">
                  <button
                    onClick={nextQuizQuestion}
                    className="px-6 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-sm transition-colors shadow-xs"
                  >
                    Next Question →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-700 mx-auto flex items-center justify-center font-extrabold text-2xl">
                {quizScore}/{quizQuestions.length}
              </div>
              <h3 className="text-xl font-bold text-stone-900">Quiz Completed!</h3>
              <p className="text-sm text-stone-600">
                You scored {quizScore} out of {quizQuestions.length}. Keep reviewing your kanji cards!
              </p>
              <button
                onClick={resetQuiz}
                className="px-6 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-sm shadow-xs"
              >
                Try Another Quiz
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
