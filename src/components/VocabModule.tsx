import React, { useState, useMemo, useEffect } from 'react';
import { N5_VOCAB_LIST } from '../data/vocabList';
import { VocabData } from '../types';
import { useAuth } from '../context/AuthContext';
import { useFurigana } from '../context/FuriganaContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { getLessonSlice } from '../data/curriculumIndex';
import { LessonSelectorBar } from './LessonSelectorBar';
import { speakJapanese, getPitchPatternInfo } from '../utils/audio';
import { FuriganaText } from '../utils/furigana';
import { 
  Search, 
  Volume2, 
  CheckCircle, 
  RotateCw, 
  ChevronLeft, 
  ChevronRight, 
  TrendingUp,
  BookOpen,
  Eye,
  Check,
  Award,
  LogOut
} from 'lucide-react';

export const VocabModule: React.FC = () => {
  const { user, toggleVocabMastered, queueMissedItem, reviewSrsItem } = useAuth();
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const { registerSession, updateSessionProgress, clearSession, requestExit, activeSession } = useSessionGuard();
  const [selectedLesson, setSelectedLesson] = useState<number | null>(1);
  const [selectedPos, setSelectedPos] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'study' | 'list' | 'quiz'>('study');
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [visibleCount, setVisibleCount] = useState<number>(60);

  // Quiz state
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizQuestionIndex, setQuizQuestionIndex] = useState<number>(0);
  const [quizAnswered, setQuizAnswered] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  const posOptions = [
    'All',
    'Noun',
    'Verb (Group 1 / Godan)',
    'Verb (Group 2 / Ichidan)',
    'Verb (Group 3 / Irregular)',
    'i-Adjective',
    'na-Adjective',
    'Adverb',
    'Expression',
  ];

  const filteredVocab = useMemo(() => {
    const baseList = selectedLesson
      ? N5_VOCAB_LIST.slice(...(() => {
          const s = getLessonSlice('vocabulary', selectedLesson);
          return [s.start, s.end] as const;
        })())
      : N5_VOCAB_LIST;

    return baseList.filter((v) => {
      const matchesPos = selectedPos === 'All' || v.part_of_speech.includes(selectedPos) || v.part_of_speech === selectedPos;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        v.word.toLowerCase().includes(q) ||
        v.reading.toLowerCase().includes(q) ||
        v.english_definition.toLowerCase().includes(q) ||
        v.example_sentence.english.toLowerCase().includes(q);

      return matchesPos && matchesSearch;
    });
  }, [selectedLesson, selectedPos, searchQuery]);

  const currentVocab: VocabData | undefined = filteredVocab[currentCardIndex] || filteredVocab[0];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % (filteredVocab.length || 1));
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + (filteredVocab.length || 1)) % (filteredVocab.length || 1));
  };

  // Quiz Generation
  const quizQuestions = useMemo(() => {
    if (viewMode !== 'quiz') return [];
    const pool = [...N5_VOCAB_LIST].sort(() => Math.random() - 0.5).slice(0, 5);
    return pool.map((target) => {
      const distractors = N5_VOCAB_LIST.filter((v) => v.vocab_id !== target.vocab_id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map((v) => v.english_definition);
      const options = [target.english_definition, ...distractors].sort(() => Math.random() - 0.5);
      const correctIndex = options.indexOf(target.english_definition);
      return {
        vocab: target,
        options,
        correctIndex,
      };
    });
  }, [viewMode]);

  const handleQuizAnswer = (idx: number) => {
    if (quizAnswered) return;
    setSelectedOption(idx);
    setQuizAnswered(true);
    const currentItem = quizQuestions[quizQuestionIndex];
    if (idx === currentItem.correctIndex) {
      setQuizScore((prev) => prev + 1);
      if (user.progress_tracker.srsQueue?.[`vocab:${currentItem.vocab.vocab_id}`]) {
        reviewSrsItem('vocab', currentItem.vocab.vocab_id, 4);
      }
    } else {
      queueMissedItem(currentItem.vocab.vocab_id, 'vocab');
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
      session_id: `session_vocab_${Date.now()}`,
      session_type: 'quiz',
      module: 'vocab',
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

  const handleSwitchView = (targetMode: 'study' | 'list' | 'quiz') => {
    if (viewMode === targetMode) return;
    if (viewMode === 'quiz' && quizQuestionIndex < 5) {
      requestExit(() => {
        clearSession();
        resetQuiz();
        setViewMode(targetMode);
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
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
              Module B • Core Vocabulary
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Parts of Speech, Pitch Accent & Examples
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            N5 Vocabulary Flashcards <span className="text-stone-400 font-normal text-xl font-jp">(語彙)</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Master Group 1/2/3 Verbs, Adjectives, Adverbs, and contextual polite sentences.
          </p>
        </div>

        {/* View mode switcher */}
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
              onClick={() => handleSwitchView('list')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'list' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              List View ({N5_VOCAB_LIST.length})
            </button>
            <button
              onClick={() => handleSwitchView('quiz')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                viewMode === 'quiz' ? 'bg-white text-amber-800 shadow-xs' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Vocab Quiz
            </button>
          </div>

          <div className="px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-xl text-xs font-semibold text-amber-800">
            Mastered: {user.progress_tracker.mastered_vocab.length} words
          </div>
        </div>
      </div>

      {/* Lesson-wise Curriculum Navigation (40 Lessons × 20 Words) */}
      <LessonSelectorBar
        moduleKey="vocabulary"
        selectedLesson={selectedLesson}
        onSelectLesson={(lesson) => {
          setSelectedLesson(lesson);
          setCurrentCardIndex(0);
          setIsFlipped(false);
        }}
        accentColor="amber"
      />

      {/* Filter, Search & Furigana Toggle Bar */}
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
              placeholder="Search word, reading, definition..."
              className="w-full pl-9 pr-3 py-2 bg-stone-50 rounded-xl border border-stone-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-amber-500 focus:bg-white"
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

        {/* Part of Speech Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
          {posOptions.map((pos) => (
            <button
              key={pos}
              onClick={() => {
                setSelectedPos(pos);
                setCurrentCardIndex(0);
              }}
              className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
                selectedPos === pos
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>

      {/* Main Flashcard Study Mode */}
      {viewMode === 'study' && (
        <div className="max-w-2xl mx-auto space-y-4">
          {filteredVocab.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-stone-200 p-8">
              <p className="text-stone-500 text-sm">No vocabulary matches your search.</p>
              <button
                onClick={() => {
                  setSelectedPos('All');
                  setSearchQuery('');
                }}
                className="mt-3 px-4 py-2 bg-amber-600 text-white text-xs font-bold rounded-xl"
              >
                Reset Filters
              </button>
            </div>
          ) : currentVocab ? (
            <>
              {/* Counter */}
              <div className="flex items-center justify-between text-xs text-stone-500 px-1 font-medium">
                <span>Card {currentCardIndex + 1} of {filteredVocab.length}</span>
                <span className="font-mono text-stone-400">ID: {currentVocab.vocab_id}</span>
              </div>

              {/* 3D Flip Card */}
              <div
                className="perspective-1000 w-full min-h-[440px] cursor-pointer"
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div
                  className={`w-full min-h-[440px] transition-transform duration-500 transform-style-preserve-3d relative rounded-3xl shadow-md border border-stone-200 bg-white ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* FRONT SIDE */}
                  <div className="absolute inset-0 backface-hidden p-8 flex flex-col justify-between rounded-3xl bg-radial from-amber-50/40 to-white">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-md text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
                        {currentVocab.part_of_speech}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakJapanese(currentVocab.word);
                        }}
                        className="p-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
                        title="Listen Japanese Pronunciation"
                      >
                        <Volume2 className="w-5 h-5 text-amber-600" />
                      </button>
                    </div>

                    {/* Word Display */}
                    <div className="text-center py-6">
                      <div className="text-5xl sm:text-6xl font-jp font-bold text-stone-900 tracking-wide">
                        {currentVocab.word}
                      </div>
                      <div className="text-xl sm:text-2xl font-jp text-amber-800 font-medium mt-2">
                        {currentVocab.reading}
                      </div>

                      {/* Pitch Accent Visualizer */}
                      {(() => {
                        const pitchInfo = getPitchPatternInfo(currentVocab.pitch_accent, currentVocab.reading.length);
                        return (
                          <div className="inline-flex items-center gap-1.5 mt-4 px-3 py-1 rounded-full bg-white border border-stone-200 text-xs text-stone-600 shadow-2xs">
                            <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
                            <span className="font-semibold text-stone-800">Pitch Accent:</span>
                            <span className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-amber-800 font-bold">
                              Pattern [{currentVocab.pitch_accent}]
                            </span>
                            <span className="text-[11px] text-stone-500 font-jp">
                              {pitchInfo.nameJa}
                            </span>
                          </div>
                        );
                      })()}

                      <div className="mt-6 text-stone-400 text-xs font-medium flex items-center justify-center gap-1">
                        <RotateCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '4s' }} />
                        Click to flip and reveal English definition & example sentence
                      </div>
                    </div>

                    {/* Bottom Status */}
                    <div className="flex items-center justify-between pt-4 border-t border-stone-100">
                      <span className="text-xs font-semibold text-stone-400">
                        {currentVocab.category || 'N5 Core Vocabulary'}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVocabMastered(currentVocab.vocab_id);
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          user.progress_tracker.mastered_vocab.includes(currentVocab.vocab_id)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        <CheckCircle className="w-4 h-4" />
                        {user.progress_tracker.mastered_vocab.includes(currentVocab.vocab_id)
                          ? 'Mastered ✓'
                          : 'Mark Mastered'}
                      </button>
                    </div>
                  </div>

                  {/* BACK SIDE */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 p-6 sm:p-8 flex flex-col justify-between rounded-3xl bg-white overflow-y-auto">
                    <div>
                      {/* Top Bar Back */}
                      <div className="flex items-center justify-between pb-3 border-b border-stone-100">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-2xl font-jp font-bold text-stone-900">
                              {currentVocab.word}
                            </span>
                            <span className="text-sm font-jp text-stone-500">
                              ({currentVocab.reading})
                            </span>
                          </div>
                          <div className="text-lg font-bold text-amber-700 mt-0.5">
                            {currentVocab.english_definition}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            speakJapanese(currentVocab.word);
                          }}
                          className="p-2 rounded-full bg-stone-100 hover:bg-stone-200"
                        >
                          <Volume2 className="w-4 h-4 text-amber-600" />
                        </button>
                      </div>

                      {/* Detailed Pitch Contour Card */}
                      {(() => {
                        const pitchInfo = getPitchPatternInfo(currentVocab.pitch_accent, currentVocab.reading.length);
                        return (
                          <div className="bg-amber-50/60 p-3.5 rounded-xl border border-amber-200 my-4 text-xs">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-amber-900 flex items-center gap-1.5">
                                <TrendingUp className="w-3.5 h-3.5" />
                                {pitchInfo.nameEn} • {pitchInfo.nameJa}
                              </span>
                              <span className="font-mono font-bold bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded text-[11px]">
                                {pitchInfo.dropPosition}
                              </span>
                            </div>
                            <p className="text-stone-600 text-[11px] leading-relaxed">
                              {pitchInfo.description}
                            </p>
                          </div>
                        );
                      })()}

                      {/* Contextual Example Sentence */}
                      <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                        <div className="flex items-center justify-between text-xs text-stone-500 font-semibold">
                          <span>Contextual Example Sentence:</span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              speakJapanese(currentVocab.example_sentence.japanese);
                            }}
                            className="inline-flex items-center gap-1 text-amber-700 hover:underline"
                          >
                            <Volume2 className="w-3.5 h-3.5" /> Listen Audio
                          </button>
                        </div>

                        {/* Furigana rendering */}
                        <div className="text-base text-stone-900 font-medium py-1">
                          <FuriganaText
                            text={currentVocab.example_sentence.furigana}
                            japanese={currentVocab.example_sentence.japanese}
                            className="text-stone-900"
                          />
                        </div>

                        <p className="text-xs text-stone-600 font-medium italic pt-1 border-t border-stone-200">
                          "{currentVocab.example_sentence.english}"
                        </p>
                      </div>
                    </div>

                    {/* Bottom action */}
                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
                      <span>Click card to flip back</span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleVocabMastered(currentVocab.vocab_id);
                        }}
                        className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                          user.progress_tracker.mastered_vocab.includes(currentVocab.vocab_id)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                        }`}
                      >
                        {user.progress_tracker.mastered_vocab.includes(currentVocab.vocab_id)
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
                  className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-600 text-white text-sm font-bold shadow-sm shadow-amber-200 hover:bg-amber-700 transition-all active:scale-95"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </>
          ) : null}
        </div>
      )}

      {/* List View Mode */}
      {viewMode === 'list' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-stone-200 shadow-xs overflow-hidden divide-y divide-stone-100">
            {filteredVocab.slice(0, visibleCount).map((vocab) => {
              const isMastered = user.progress_tracker.mastered_vocab.includes(vocab.vocab_id);
              return (
                <div
                  key={vocab.vocab_id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-stone-50 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3">
                    <button
                      onClick={() => speakJapanese(vocab.word)}
                      className="p-2 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700"
                    >
                      <Volume2 className="w-4 h-4 text-amber-600" />
                    </button>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-lg font-jp font-bold text-stone-900">{vocab.word}</span>
                        <span className="text-xs font-jp text-stone-500">[{vocab.reading}]</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 font-medium">
                          {vocab.part_of_speech}
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-stone-800 mt-0.5">
                        {vocab.english_definition}
                      </div>
                      <div className="text-xs text-stone-500 mt-1 font-jp">
                        <FuriganaText
                          text={vocab.example_sentence.furigana}
                          japanese={vocab.example_sentence.japanese}
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleVocabMastered(vocab.vocab_id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all self-end sm:self-center shrink-0 ${
                      isMastered
                        ? 'bg-emerald-600 text-white'
                        : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                    }`}
                  >
                    {isMastered ? 'Mastered ✓' : 'Mark Mastered'}
                  </button>
                </div>
              );
            })}
          </div>

          {visibleCount < filteredVocab.length && (
            <div className="flex justify-center pt-2 pb-6">
              <button
                onClick={() => setVisibleCount((prev) => Math.min(prev + 60, filteredVocab.length))}
                className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold shadow-xs transition-all"
              >
                Load More Words (Showing {Math.min(visibleCount, filteredVocab.length)} of {filteredVocab.length})
              </button>
            </div>
          )}
        </div>
      )}

      {/* Quiz Mode */}
      {viewMode === 'quiz' && quizQuestions.length > 0 && (
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md">
          {quizQuestionIndex < quizQuestions.length ? (
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 pb-2 border-b border-stone-100">
                <div className="flex items-center gap-2">
                  <span>Vocab Question {quizQuestionIndex + 1} of {quizQuestions.length}</span>
                  <span className="text-stone-300">•</span>
                  <span className="text-amber-700 font-bold">Score: {quizScore}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    requestExit(() => {
                      clearSession();
                      resetQuiz();
                      setViewMode('study');
                    });
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-stone-500 font-bold text-xs transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Exit Quiz</span>
                </button>
              </div>

              {/* Word Prompt */}
              <div className="text-center py-6 bg-amber-50/50 rounded-2xl border border-amber-100">
                <div className="text-4xl sm:text-5xl font-jp font-bold text-stone-900 mb-1">
                  {quizQuestions[quizQuestionIndex].vocab.word}
                </div>
                <div className="text-lg font-jp text-stone-600 font-medium mb-2">
                  {quizQuestions[quizQuestionIndex].vocab.reading}
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(quizQuestions[quizQuestionIndex].vocab.word)}
                  className="inline-flex items-center gap-1 text-xs text-amber-700 hover:underline font-semibold"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Listen Audio
                </button>
                <div className="mt-3 text-xs text-stone-500 font-medium">
                  What is the English definition of this word?
                </div>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 gap-2.5">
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
                      className={`p-3.5 rounded-xl border text-sm font-medium transition-all text-left ${btnStyle}`}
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
                    className="px-6 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition-colors shadow-xs"
                  >
                    Next Question →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-800 mx-auto flex items-center justify-center font-extrabold text-2xl">
                {quizScore}/{quizQuestions.length}
              </div>
              <h3 className="text-xl font-bold text-stone-900">Vocabulary Quiz Finished!</h3>
              <p className="text-sm text-stone-600">
                You correctly answered {quizScore} out of {quizQuestions.length} questions.
              </p>
              <button
                onClick={resetQuiz}
                className="px-6 py-2.5 rounded-xl bg-amber-600 text-white font-bold text-sm shadow-xs"
              >
                Retake Quiz
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
