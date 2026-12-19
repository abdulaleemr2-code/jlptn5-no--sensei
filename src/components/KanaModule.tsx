import React, { useState, useMemo, useEffect } from 'react';
import { 
  KANA_LIST, 
  GOJUON_MATRIX, 
  KanaCharacter, 
  KanaScript, 
  KanaType 
} from '../data/kanaData';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { speakJapanese } from '../utils/audio';
import { 
  Volume2, 
  VolumeX,
  Search, 
  Sparkles, 
  Award, 
  RotateCw, 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  HelpCircle, 
  Filter, 
  Play, 
  Check, 
  BookOpen,
  Headphones,
  Flame,
  Grid,
  Layers,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Info,
  LogOut
} from 'lucide-react';

export const KanaModule: React.FC = () => {
  const { theme } = useTheme();
  const { user } = useAuth();
  const { registerSession, updateSessionProgress, clearSession, requestExit } = useSessionGuard();

  // Tab & script states
  const [activeScript, setActiveScript] = useState<KanaScript>('hiragana');
  const [activeTab, setActiveTab] = useState<'chart' | 'flashcards' | 'quiz'>('chart');
  const [kanaTypeFilter, setKanaTypeFilter] = useState<'all' | KanaType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showMatrixView, setShowMatrixView] = useState<boolean>(true);

  // Audio settings
  const [audioSpeed, setAudioSpeed] = useState<number>(0.85);
  const [voiceGender, setVoiceGender] = useState<'female' | 'male'>('female');
  const [currentlyPlayingId, setCurrentlyPlayingId] = useState<string | null>(null);

  // Character detail modal
  const [selectedChar, setSelectedChar] = useState<KanaCharacter | null>(null);

  // Flashcard mode state
  const [flashcardIndex, setFlashcardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [autoPlayAudio, setAutoPlayAudio] = useState<boolean>(true);

  // Quiz / Drill state
  const [quizMode, setQuizMode] = useState<'char_to_romaji' | 'romaji_to_char' | 'listening'>('char_to_romaji');
  const [quizScript, setQuizScript] = useState<'hiragana' | 'katakana' | 'mixed'>('hiragana');
  const [quizQuestionsAnswered, setQuizQuestionsAnswered] = useState<number>(0);
  const [quizCorrectCount, setQuizCorrectCount] = useState<number>(0);
  const [quizStreak, setQuizStreak] = useState<number>(0);
  const [quizBestStreak, setQuizBestStreak] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);

  // Play audio for a character
  const handlePlayAudio = (char: KanaCharacter, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setCurrentlyPlayingId(char.id);
    const textToSpeak = activeScript === 'katakana' ? char.katakana : char.hiragana;
    speakJapanese(textToSpeak, audioSpeed, voiceGender);
    setTimeout(() => {
      setCurrentlyPlayingId(null);
    }, 600);
  };

  // Filtered Kana list
  const filteredKana = useMemo(() => {
    return KANA_LIST.filter((k) => {
      const matchesType = kanaTypeFilter === 'all' || k.type === kanaTypeFilter;
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesType;

      const matchesSearch =
        k.romaji.toLowerCase().includes(q) ||
        k.hiragana.includes(q) ||
        k.katakana.includes(q) ||
        k.example.meaning.toLowerCase().includes(q) ||
        k.example.romaji.toLowerCase().includes(q);

      return matchesType && matchesSearch;
    });
  }, [kanaTypeFilter, searchQuery]);

  // Flashcard items pool based on current filter
  const flashcardPool = useMemo(() => {
    return filteredKana.length > 0 ? filteredKana : KANA_LIST;
  }, [filteredKana]);

  const currentFlashcard = flashcardPool[flashcardIndex % flashcardPool.length] || KANA_LIST[0];

  // Auto-play audio when flashcard changes if enabled
  useEffect(() => {
    if (activeTab === 'flashcards' && autoPlayAudio && currentFlashcard) {
      const textToSpeak = activeScript === 'katakana' ? currentFlashcard.katakana : currentFlashcard.hiragana;
      speakJapanese(textToSpeak, audioSpeed, voiceGender);
    }
  }, [flashcardIndex, activeTab, autoPlayAudio, activeScript, currentFlashcard, audioSpeed, voiceGender]);

  // Quiz generator
  const currentQuizItem = useMemo(() => {
    const pool = KANA_LIST.filter(k => kanaTypeFilter === 'all' || k.type === kanaTypeFilter);
    const activePool = pool.length >= 4 ? pool : KANA_LIST;
    const target = activePool[Math.floor(Math.random() * activePool.length)];

    // Pick 3 distractors
    const distractors: KanaCharacter[] = [];
    while (distractors.length < 3) {
      const candidate = activePool[Math.floor(Math.random() * activePool.length)];
      if (candidate.id !== target.id && !distractors.some(d => d.id === candidate.id)) {
        distractors.push(candidate);
      }
    }

    const options = [target, ...distractors].sort(() => Math.random() - 0.5);
    const correctIndex = options.findIndex(o => o.id === target.id);

    // Determine script for this question
    const scriptForQuestion: KanaScript = 
      quizScript === 'mixed' ? (Math.random() > 0.5 ? 'hiragana' : 'katakana') : quizScript;

    return {
      target,
      options,
      correctIndex,
      scriptForQuestion
    };
  }, [quizQuestionsAnswered, quizMode, quizScript, kanaTypeFilter]);

  // Auto-play listening drill question
  useEffect(() => {
    if (activeTab === 'quiz' && quizMode === 'listening' && currentQuizItem) {
      const textToSpeak = currentQuizItem.scriptForQuestion === 'katakana' 
        ? currentQuizItem.target.katakana 
        : currentQuizItem.target.hiragana;
      speakJapanese(textToSpeak, audioSpeed, voiceGender);
    }
  }, [currentQuizItem, activeTab, quizMode, audioSpeed, voiceGender]);

  const handleQuizAnswer = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedOption(optionIndex);
    setIsAnswered(true);

    const isCorrect = optionIndex === currentQuizItem.correctIndex;
    if (isCorrect) {
      const newStreak = quizStreak + 1;
      setQuizCorrectCount(prev => prev + 1);
      setQuizStreak(newStreak);
      if (newStreak > quizBestStreak) {
        setQuizBestStreak(newStreak);
      }
      // Speak confirmation
      const textToSpeak = currentQuizItem.scriptForQuestion === 'katakana' 
        ? currentQuizItem.target.katakana 
        : currentQuizItem.target.hiragana;
      speakJapanese(textToSpeak, audioSpeed, voiceGender);
    } else {
      setQuizStreak(0);
    }
    updateSessionProgress(quizQuestionsAnswered + 1, 0);
  };

  const handleNextQuizQuestion = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    setQuizQuestionsAnswered(prev => prev + 1);
  };

  const handleResetQuiz = () => {
    setIsAnswered(false);
    setSelectedOption(null);
    setQuizQuestionsAnswered(0);
    setQuizCorrectCount(0);
    setQuizStreak(0);
  };

  const handleStartKanaQuiz = () => {
    setActiveTab('quiz');
    handleResetQuiz();
    registerSession({
      session_id: `session_kana_${Date.now()}`,
      session_type: 'quiz',
      module: 'kana',
      total_questions: 10,
      completed_questions: 0,
      elapsed_seconds: 0,
      state: 'active',
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Quit Active Practice Session?",
        modal_body: "You are currently in an active kana drill. Leaving now will discard your current progress. Are you sure you want to quit?",
        confirm_button_label: "Quit Drill",
        cancel_button_label: "Continue Practice",
        action_on_confirm: "DISCARD_AND_REDIRECT",
      },
      onDiscardAndExit: () => {
        setActiveTab('chart');
        handleResetQuiz();
      },
    });
  };

  const handleSwitchTab = (target: 'chart' | 'flashcards' | 'quiz') => {
    if (activeTab === target) return;
    if (activeTab === 'quiz' && quizQuestionsAnswered > 0) {
      requestExit(() => {
        clearSession();
        handleResetQuiz();
        setActiveTab(target);
      });
    } else {
      if (target === 'quiz') {
        handleStartKanaQuiz();
      } else {
        clearSession();
        setActiveTab(target);
      }
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-12">
      {/* Top Banner & Header */}
      <section className={`p-6 sm:p-8 rounded-3xl border shadow-sm relative overflow-hidden transition-colors ${theme.cardClass} ${theme.borderClass}`}>
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-4 right-4 text-7xl sm:text-8xl font-black text-rose-500/5 select-none pointer-events-none font-jp">
          仮名
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                Foundation Module
              </span>
              <span className="text-xs text-stone-500 dark:text-stone-400">
                104 Syllables • Native Audio • Drills
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Japanese Kana Master <span className="font-jp text-rose-600 font-bold ml-1">仮名</span>
            </h1>
            <p className={`mt-2 text-sm sm:text-base max-w-2xl leading-relaxed ${theme.textSecondary}`}>
              Master both Japanese phonetic syllabaries: <strong>Hiragana (ひらがな)</strong> for native grammar & words, and <strong>Katakana (カタカナ)</strong> for loanwords & names. Tap any character to hear authentic Tokyo pronunciation.
            </p>

            {/* Script Switcher Pills */}
            <div className="flex flex-wrap items-center gap-2 mt-5">
              <button
                onClick={() => setActiveScript('hiragana')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs ${
                  activeScript === 'hiragana'
                    ? 'bg-rose-600 text-white shadow-rose-500/20'
                    : theme.isDark
                    ? 'bg-stone-800 text-stone-300 hover:text-white border border-stone-700'
                    : 'bg-stone-100 text-stone-700 hover:text-stone-900 border border-stone-200'
                }`}
              >
                <span className="text-base font-jp">あ</span>
                <span>Hiragana (ひらがな)</span>
              </button>

              <button
                onClick={() => setActiveScript('katakana')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all shadow-xs ${
                  activeScript === 'katakana'
                    ? 'bg-rose-600 text-white shadow-rose-500/20'
                    : theme.isDark
                    ? 'bg-stone-800 text-stone-300 hover:text-white border border-stone-700'
                    : 'bg-stone-100 text-stone-700 hover:text-stone-900 border border-stone-200'
                }`}
              >
                <span className="text-base font-jp">ア</span>
                <span>Katakana (カタカナ)</span>
              </button>
            </div>
          </div>

          {/* Audio Controls & Stats Quick Pill */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            {/* Audio Settings Pill */}
            <div className={`p-4 rounded-2xl border flex flex-col gap-2.5 ${theme.isDark ? 'bg-stone-900/60 border-stone-800' : 'bg-stone-50 border-stone-200'}`}>
              <div className="flex items-center justify-between gap-4 text-xs font-semibold text-stone-400">
                <span className="flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-rose-500" />
                  Pronunciation Settings
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 font-bold">
                  ja-JP Native
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-500 dark:text-stone-400">Speed:</span>
                <button
                  onClick={() => setAudioSpeed(0.85)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    audioSpeed === 0.85
                      ? 'bg-rose-600 text-white'
                      : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  0.85x (Slow)
                </button>
                <button
                  onClick={() => setAudioSpeed(1.0)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    audioSpeed === 1.0
                      ? 'bg-rose-600 text-white'
                      : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  1.0x (Natural)
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-500 dark:text-stone-400">Voice:</span>
                <button
                  onClick={() => setVoiceGender('female')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    voiceGender === 'female'
                      ? 'bg-rose-600 text-white'
                      : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  Female
                </button>
                <button
                  onClick={() => setVoiceGender('male')}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    voiceGender === 'male'
                      ? 'bg-rose-600 text-white'
                      : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                  }`}
                >
                  Male
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mode Navigation Tabs (Chart, Flashcards, Drills) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4 border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <button
            onClick={() => handleSwitchTab('chart')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'chart'
                ? 'bg-rose-600 text-white shadow-xs'
                : theme.isDark
                ? 'bg-stone-800 text-stone-300 hover:text-white'
                : 'bg-stone-100 text-stone-700 hover:text-stone-900'
            }`}
          >
            <Grid className="w-4 h-4 shrink-0" />
            <span>Syllable Chart (五十音表)</span>
          </button>

          <button
            onClick={() => handleSwitchTab('flashcards')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'flashcards'
                ? 'bg-rose-600 text-white shadow-xs'
                : theme.isDark
                ? 'bg-stone-800 text-stone-300 hover:text-white'
                : 'bg-stone-100 text-stone-700 hover:text-stone-900'
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            <span>Interactive Flashcards (単語カード)</span>
          </button>

          <button
            onClick={() => handleSwitchTab('quiz')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all shrink-0 ${
              activeTab === 'quiz'
                ? 'bg-rose-600 text-white shadow-xs'
                : theme.isDark
                ? 'bg-stone-800 text-stone-300 hover:text-white'
                : 'bg-stone-100 text-stone-700 hover:text-stone-900'
            }`}
          >
            <Award className="w-4 h-4 shrink-0" />
            <span>Practice Drills & Quiz (練習テスト)</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-amber-400 text-stone-950 font-extrabold">
              Quiz
            </span>
          </button>
        </div>

        {/* Search Bar for Chart View */}
        {activeTab === 'chart' && (
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search syllable or rōmaji..."
              className={`w-full pl-9 pr-3 py-2 rounded-xl text-xs font-medium border transition-colors outline-hidden focus:ring-2 focus:ring-rose-500/20 ${
                theme.isDark
                  ? 'bg-stone-800/80 border-stone-700 text-stone-200 placeholder-stone-500'
                  : 'bg-white border-stone-200 text-stone-800 placeholder-stone-400'
              }`}
            />
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* 1. SYLLABLE CHART VIEW */}
      {/* ========================================================= */}
      {activeTab === 'chart' && (
        <div className="space-y-6">
          {/* Sub-Filters: All, Seion, Dakuon, Handakuon, Yoon */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
              <button
                onClick={() => setKanaTypeFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  kanaTypeFilter === 'all'
                    ? 'bg-rose-500 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                All Syllables (104)
              </button>
              <button
                onClick={() => setKanaTypeFilter('seion')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  kanaTypeFilter === 'seion'
                    ? 'bg-rose-500 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                Gojūon / Basic (46)
              </button>
              <button
                onClick={() => setKanaTypeFilter('dakuon')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  kanaTypeFilter === 'dakuon'
                    ? 'bg-rose-500 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                Dakuon / 濁音 (20)
              </button>
              <button
                onClick={() => setKanaTypeFilter('handakuon')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  kanaTypeFilter === 'handakuon'
                    ? 'bg-rose-500 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                Handakuon / 半濁音 (5)
              </button>
              <button
                onClick={() => setKanaTypeFilter('yoon')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                  kanaTypeFilter === 'yoon'
                    ? 'bg-rose-500 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                Yōon Combos / 拗音 (33)
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-stone-400">
              <span className="hidden sm:inline">Tip: Tap card to listen & see mnemonics</span>
            </div>
          </div>

          {/* Gojūon Classical Matrix View (Available when viewing basic 46 or all without active search) */}
          {kanaTypeFilter === 'seion' && !searchQuery && (
            <div className={`p-4 sm:p-6 rounded-3xl border shadow-sm transition-colors ${theme.cardClass} ${theme.borderClass}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <h3 className="font-bold text-sm sm:text-base">Classical 50-Sound Table (五十音図)</h3>
                </div>
                <span className="text-xs text-stone-500">Columns: a, i, u, e, o</span>
              </div>

              {/* Column Headers */}
              <div className="grid grid-cols-6 gap-2 text-center text-xs font-bold text-stone-400 mb-2 pb-1 border-b border-stone-200/50 dark:border-stone-800/50">
                <div>Row</div>
                <div>-a (あ)</div>
                <div>-i (い)</div>
                <div>-u (う)</div>
                <div>-e (え)</div>
                <div>-o (お)</div>
              </div>

              <div className="space-y-2">
                {GOJUON_MATRIX.map((rowItem, idx) => (
                  <div key={idx} className="grid grid-cols-6 gap-2 items-center">
                    <div className="text-xs font-bold text-stone-500 dark:text-stone-400 text-center">
                      <span className="block font-jp">{rowItem.rowLabelJa}</span>
                      <span className="text-[10px] hidden sm:block opacity-75">{rowItem.rowName}</span>
                    </div>

                    {rowItem.items.map((char, colIdx) => {
                      if (!char) {
                        return (
                          <div 
                            key={colIdx} 
                            className="aspect-square sm:aspect-auto sm:h-16 rounded-2xl border border-dashed border-stone-200 dark:border-stone-800 flex items-center justify-center text-stone-300 dark:text-stone-700 text-xs select-none"
                          >
                            -
                          </div>
                        );
                      }

                      const isPlaying = currentlyPlayingId === char.id;
                      const charText = activeScript === 'katakana' ? char.katakana : char.hiragana;

                      return (
                        <button
                          key={char.id}
                          onClick={() => {
                            handlePlayAudio(char);
                            setSelectedChar(char);
                          }}
                          className={`aspect-square sm:aspect-auto sm:h-16 rounded-2xl border p-2 flex flex-col items-center justify-center transition-all group relative overflow-hidden select-none hover:scale-105 active:scale-95 ${
                            isPlaying
                              ? 'border-rose-500 bg-rose-500/10 shadow-md ring-2 ring-rose-500/30'
                              : theme.isDark
                              ? 'bg-stone-800/80 hover:bg-stone-700/80 border-stone-700 text-white'
                              : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-800 shadow-2xs'
                          }`}
                        >
                          <span className="text-xl sm:text-2xl font-black font-jp tracking-wide group-hover:text-rose-500 transition-colors">
                            {charText}
                          </span>
                          <span className="text-[11px] font-mono text-stone-400 group-hover:text-rose-400 font-semibold">
                            {char.romaji}
                          </span>
                          <Volume2 className={`w-3 h-3 absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity ${isPlaying ? 'opacity-100 text-rose-500 animate-pulse' : 'text-stone-400'}`} />
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Responsive Card Grid (Works for All Syllable Types and Searches) */}
          <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4">
            {filteredKana.map((char) => {
              const isPlaying = currentlyPlayingId === char.id;
              const charText = activeScript === 'katakana' ? char.katakana : char.hiragana;
              const altScriptText = activeScript === 'katakana' ? char.hiragana : char.katakana;

              return (
                <div
                  key={char.id}
                  onClick={() => {
                    handlePlayAudio(char);
                    setSelectedChar(char);
                  }}
                  className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between select-none relative group hover:scale-[1.03] active:scale-[0.98] ${
                    isPlaying
                      ? 'border-rose-500 bg-rose-500/10 ring-2 ring-rose-500/30 shadow-md'
                      : theme.isDark
                      ? 'bg-stone-800/90 hover:bg-stone-800 border-stone-700 text-white shadow-xs'
                      : 'bg-white hover:bg-stone-50 border-stone-200 text-stone-900 shadow-xs'
                  }`}
                >
                  {/* Top Bar: Romaji & Audio Indicator */}
                  <div className="flex items-center justify-between w-full">
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400">
                      {char.romaji}
                    </span>
                    <button
                      onClick={(e) => handlePlayAudio(char, e)}
                      title="Pronounce aloud"
                      className="p-1 rounded-lg text-stone-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors"
                    >
                      <Volume2 className={`w-3.5 h-3.5 ${isPlaying ? 'text-rose-500 animate-bounce' : ''}`} />
                    </button>
                  </div>

                  {/* Main Character Glyph */}
                  <div className="my-2 text-center">
                    <span className="text-3xl sm:text-4xl font-black font-jp tracking-tight group-hover:text-rose-500 transition-colors inline-block">
                      {charText}
                    </span>
                    <div className="flex items-center justify-center gap-1 mt-0.5 text-xs text-stone-400 font-jp">
                      <span>{altScriptText}</span>
                      <span className="text-[10px] opacity-75">({activeScript === 'katakana' ? 'ひら' : 'カタ'})</span>
                    </div>
                  </div>

                  {/* Bottom: Example word */}
                  <div className="pt-2 border-t border-stone-100 dark:border-stone-700/60 text-[11px] text-stone-500 dark:text-stone-400 flex items-center justify-between">
                    <span className="font-jp truncate max-w-[80px]" title={char.example.meaning}>
                      {char.example.hiragana}
                    </span>
                    <span className="text-[10px] text-stone-400 truncate max-w-[70px]">
                      {char.example.meaning.split('/')[0]}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredKana.length === 0 && (
            <div className="text-center py-12 p-6 rounded-2xl border border-dashed border-stone-300 dark:border-stone-800 text-stone-400">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <p className="font-semibold text-sm">No characters found matching "{searchQuery}"</p>
              <button
                onClick={() => { setSearchQuery(''); setKanaTypeFilter('all'); }}
                className="mt-3 text-xs text-rose-500 hover:underline font-bold"
              >
                Clear filter & show all
              </button>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. INTERACTIVE FLASHCARD MODE */}
      {/* ========================================================= */}
      {activeTab === 'flashcards' && (
        <div className="max-w-xl mx-auto space-y-6">
          <div className="flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
            <span>Card {flashcardIndex + 1} of {flashcardPool.length}</span>
            <label className="flex items-center gap-1.5 cursor-pointer select-none">
              <input 
                type="checkbox"
                checked={autoPlayAudio}
                onChange={(e) => setAutoPlayAudio(e.target.checked)}
                className="rounded accent-rose-600"
              />
              <span>Auto-pronounce</span>
            </label>
          </div>

          {/* Flashcard Box */}
          <div 
            onClick={() => setIsFlipped(!isFlipped)}
            className={`min-h-[320px] sm:min-h-[360px] p-8 rounded-3xl border shadow-lg cursor-pointer transition-all duration-300 select-none flex flex-col justify-between relative group ${
              theme.cardClass
            } ${theme.borderClass} hover:border-rose-500/50`}
          >
            <div className="flex items-center justify-between w-full">
              <span className="px-3 py-1 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                {currentFlashcard.type.toUpperCase()}
              </span>
              <button
                onClick={(e) => handlePlayAudio(currentFlashcard, e)}
                className={`p-2 rounded-xl hover:text-rose-500 transition-colors ${
                  theme.id === 'indigo'
                    ? 'bg-[#1E305C] text-slate-200'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300'
                }`}
                title="Hear audio"
              >
                <Volume2 className="w-5 h-5 text-rose-500" />
              </button>
            </div>

            {/* Main Card Content */}
            {!isFlipped ? (
              <div className="text-center my-6">
                <span className="text-7xl sm:text-8xl font-black font-jp tracking-normal text-rose-600 drop-shadow-xs block">
                  {activeScript === 'katakana' ? currentFlashcard.katakana : currentFlashcard.hiragana}
                </span>
                <p className="mt-4 text-xs text-stone-400 font-medium">
                  Tap to flip & see rōmaji, mnemonic & vocabulary
                </p>
              </div>
            ) : (
              <div className="text-center my-4 space-y-4 animate-in fade-in duration-200">
                <div>
                  <div className="text-3xl font-black font-mono text-rose-500">
                    {currentFlashcard.romaji}
                  </div>
                  <div className="flex items-center justify-center gap-3 mt-1 text-sm font-jp text-stone-400">
                    <span>Hiragana: {currentFlashcard.hiragana}</span>
                    <span>•</span>
                    <span>Katakana: {currentFlashcard.katakana}</span>
                  </div>
                </div>

                <div className={`p-3.5 rounded-2xl text-left border ${
                  theme.id === 'indigo'
                    ? 'bg-[#0B1329]/70 border-[#1E305C]'
                    : 'bg-stone-100/70 dark:bg-stone-800/70 border-stone-200/60 dark:border-stone-700/60'
                }`}>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-500 mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Memory Mnemonic:
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 leading-relaxed">
                    {activeScript === 'katakana' ? currentFlashcard.mnemonic.katakana : currentFlashcard.mnemonic.hiragana}
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-rose-50/60 dark:bg-rose-950/20 text-left border border-rose-200/60 dark:border-rose-900/40">
                  <div className="flex items-center justify-between text-xs font-bold text-rose-600 mb-1">
                    <span>Sample Word:</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        speakJapanese(currentFlashcard.example.hiragana, audioSpeed, voiceGender);
                      }}
                      className="text-[10px] text-rose-500 hover:underline flex items-center gap-1"
                    >
                      <Volume2 className="w-3 h-3" /> Listen
                    </button>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-base font-bold font-jp">
                      {currentFlashcard.example.kanji || currentFlashcard.example.hiragana}
                    </span>
                    <span className="text-xs text-stone-500">
                      ({currentFlashcard.example.romaji})
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                    {currentFlashcard.example.meaning}
                  </p>
                </div>
              </div>
            )}

            {/* Bottom Flip Indicator */}
            <div className="text-center text-[11px] text-stone-400 font-semibold flex items-center justify-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5 text-stone-400" />
              <span>Click anywhere to flip</span>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={() => {
                setIsFlipped(false);
                setFlashcardIndex(prev => (prev > 0 ? prev - 1 : flashcardPool.length - 1));
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm border transition-all hover:scale-105 active:scale-95 ${
                theme.isDark
                  ? 'bg-stone-800 text-white border-stone-700'
                  : 'bg-white text-stone-800 border-stone-200 shadow-2xs'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>

            <button
              onClick={() => {
                const randomIdx = Math.floor(Math.random() * flashcardPool.length);
                setIsFlipped(false);
                setFlashcardIndex(randomIdx);
              }}
              className={`p-2.5 rounded-xl border text-stone-400 hover:text-rose-500 transition-colors ${
                theme.isDark ? 'bg-stone-800 border-stone-700' : 'bg-white border-stone-200'
              }`}
              title="Shuffle random card"
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                setIsFlipped(false);
                setFlashcardIndex(prev => (prev + 1) % flashcardPool.length);
              }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm bg-rose-600 hover:bg-rose-700 text-white shadow-md shadow-rose-600/25 transition-all hover:scale-105 active:scale-95"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. KANA DRILLS & PRACTICE QUIZ */}
      {/* ========================================================= */}
      {activeTab === 'quiz' && (
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Quiz Controls Header */}
          <div className={`p-4 sm:p-5 rounded-2xl border flex flex-wrap items-center justify-between gap-4 ${theme.cardClass} ${theme.borderClass}`}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-stone-400">Drill Mode:</span>
              <button
                onClick={() => { setQuizMode('char_to_romaji'); handleResetQuiz(); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  quizMode === 'char_to_romaji'
                    ? 'bg-rose-600 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                Kana → Rōmaji
              </button>
              <button
                onClick={() => { setQuizMode('romaji_to_char'); handleResetQuiz(); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  quizMode === 'romaji_to_char'
                    ? 'bg-rose-600 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                Rōmaji → Kana
              </button>
              <button
                onClick={() => { setQuizMode('listening'); handleResetQuiz(); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  quizMode === 'listening'
                    ? 'bg-rose-600 text-white'
                    : theme.isDark ? 'bg-stone-800 text-stone-300' : 'bg-stone-200 text-stone-700'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                Listening Drill
              </button>
            </div>

            {/* Script selector & Quit button */}
            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-400">Script:</span>
              <select
                value={quizScript}
                onChange={(e) => { setQuizScript(e.target.value as any); handleResetQuiz(); }}
                className={`px-2 py-1 rounded-lg border text-xs font-semibold outline-hidden ${
                  theme.isDark ? 'bg-stone-800 border-stone-700 text-white' : 'bg-white border-stone-200 text-stone-800'
                }`}
              >
                <option value="hiragana">Hiragana only</option>
                <option value="katakana">Katakana only</option>
                <option value="mixed">Mixed (Both)</option>
              </select>

              <button
                type="button"
                onClick={() => requestExit(() => { clearSession(); handleResetQuiz(); setActiveTab('chart'); })}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold text-stone-400 hover:text-rose-600 transition-colors border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800"
                title="Quit kana drill"
              >
                <LogOut className="w-3 h-3" />
                <span>Quit</span>
              </button>
            </div>
          </div>

          {/* Score & Streak Bar */}
          <div className="grid grid-cols-3 gap-3">
            <div className={`p-3 rounded-2xl border text-center ${theme.cardClass} ${theme.borderClass}`}>
              <div className="text-[11px] font-bold text-stone-400">Answered</div>
              <div className="text-lg font-black mt-0.5">{quizQuestionsAnswered}</div>
            </div>

            <div className={`p-3 rounded-2xl border text-center ${theme.cardClass} ${theme.borderClass}`}>
              <div className="text-[11px] font-bold text-stone-400">Accuracy</div>
              <div className="text-lg font-black text-rose-500 mt-0.5">
                {quizQuestionsAnswered > 0
                  ? `${Math.round((quizCorrectCount / quizQuestionsAnswered) * 100)}%`
                  : '100%'}
              </div>
            </div>

            <div className={`p-3 rounded-2xl border text-center bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300`}>
              <div className="text-[11px] font-bold flex items-center justify-center gap-1">
                <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
                Streak
              </div>
              <div className="text-lg font-black mt-0.5">{quizStreak} <span className="text-xs font-medium opacity-75">🔥</span></div>
            </div>
          </div>

          {/* Drill Question Card */}
          <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg relative overflow-hidden transition-colors ${theme.cardClass} ${theme.borderClass}`}>
            <div className="text-center space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-400">
                {quizMode === 'char_to_romaji' && 'Select the matching pronunciation'}
                {quizMode === 'romaji_to_char' && 'Select the corresponding Kana character'}
                {quizMode === 'listening' && 'Listen carefully and select the spoken syllable'}
              </span>

              {/* Prompt Area */}
              <div className="py-4">
                {quizMode === 'char_to_romaji' && (
                  <div className="text-6xl sm:text-7xl font-black font-jp text-rose-600">
                    {currentQuizItem.scriptForQuestion === 'katakana'
                      ? currentQuizItem.target.katakana
                      : currentQuizItem.target.hiragana}
                  </div>
                )}

                {quizMode === 'romaji_to_char' && (
                  <div>
                    <span className="text-5xl sm:text-6xl font-black font-mono text-rose-600">
                      {currentQuizItem.target.romaji}
                    </span>
                    <span className="block mt-2 text-xs font-bold text-stone-400">
                      Target Script: {currentQuizItem.scriptForQuestion === 'katakana' ? 'カタカナ (Katakana)' : 'ひらがな (Hiragana)'}
                    </span>
                  </div>
                )}

                {quizMode === 'listening' && (
                  <div className="flex flex-col items-center justify-center gap-3">
                    <button
                      onClick={() => {
                        const textToSpeak = currentQuizItem.scriptForQuestion === 'katakana'
                          ? currentQuizItem.target.katakana
                          : currentQuizItem.target.hiragana;
                        speakJapanese(textToSpeak, audioSpeed, voiceGender);
                      }}
                      className="w-20 h-20 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-lg shadow-rose-600/30 hover:scale-105 active:scale-95 transition-all"
                    >
                      <Volume2 className="w-8 h-8" />
                    </button>
                    <span className="text-xs font-bold text-stone-400">Tap to replay audio</span>
                  </div>
                )}
              </div>

              {/* Multiple Choice Options (4 choices) */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {currentQuizItem.options.map((option, idx) => {
                  const isCorrect = idx === currentQuizItem.correctIndex;
                  const isSelected = selectedOption === idx;

                  let buttonStyle = theme.isDark 
                    ? 'bg-stone-800 text-stone-200 border-stone-700 hover:bg-stone-700/70' 
                    : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100';

                  if (isAnswered) {
                    if (isCorrect) {
                      buttonStyle = 'bg-emerald-600 text-white border-emerald-500 shadow-md ring-2 ring-emerald-500/30';
                    } else if (isSelected && !isCorrect) {
                      buttonStyle = 'bg-red-600 text-white border-red-500 shake';
                    } else {
                      buttonStyle = 'opacity-40 border-stone-200 dark:border-stone-800';
                    }
                  }

                  // Determine display label based on mode
                  const optionLabel = quizMode === 'char_to_romaji'
                    ? option.romaji
                    : (currentQuizItem.scriptForQuestion === 'katakana' ? option.katakana : option.hiragana);

                  return (
                    <button
                      key={option.id}
                      onClick={() => handleQuizAnswer(idx)}
                      disabled={isAnswered}
                      className={`p-4 rounded-2xl border font-bold text-xl sm:text-2xl transition-all flex items-center justify-center gap-2 select-none ${buttonStyle}`}
                    >
                      <span className={quizMode !== 'char_to_romaji' ? 'font-jp font-black text-2xl sm:text-3xl' : 'font-mono'}>
                        {optionLabel}
                      </span>
                      {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                      {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button when answered */}
              {isAnswered && (
                <div className="pt-4 border-t border-stone-200/70 dark:border-stone-800/70 animate-in fade-in space-y-4">
                  <div className="flex items-center justify-between text-left text-xs">
                    <div>
                      <span className="font-bold text-stone-500">Correct: </span>
                      <strong className="text-rose-500 font-jp text-sm">
                        {currentQuizItem.target.hiragana} ({currentQuizItem.target.katakana}) = {currentQuizItem.target.romaji}
                      </strong>
                    </div>
                    <button
                      onClick={() => {
                        const text = currentQuizItem.scriptForQuestion === 'katakana' ? currentQuizItem.target.katakana : currentQuizItem.target.hiragana;
                        speakJapanese(text, audioSpeed, voiceGender);
                      }}
                      className="text-stone-400 hover:text-rose-500 flex items-center gap-1"
                    >
                      <Volume2 className="w-3.5 h-3.5" /> Replay
                    </button>
                  </div>

                  <button
                    onClick={handleNextQuizQuestion}
                    className="w-full py-3.5 rounded-2xl font-bold text-sm bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white shadow-md shadow-rose-600/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <span>Next Question</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 4. CHARACTER DETAIL MODAL */}
      {/* ========================================================= */}
      {selectedChar && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs animate-in fade-in">
          <div 
            className="fixed inset-0"
            onClick={() => setSelectedChar(null)}
          />

          <div className={`relative w-full max-w-md p-6 sm:p-7 rounded-3xl border shadow-2xl z-10 transition-all ${theme.cardClass} ${theme.borderClass}`}>
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-stone-200 dark:border-stone-800">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                  {selectedChar.type.toUpperCase()} • {selectedChar.row.toUpperCase()}-ROW
                </span>
                <h3 className="text-xl font-bold mt-1">Syllable Details</h3>
              </div>

              <button
                onClick={() => setSelectedChar(null)}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  theme.id === 'indigo'
                    ? 'bg-[#1E305C] text-slate-300 hover:text-white'
                    : 'bg-stone-100 dark:bg-stone-800 text-stone-500 hover:text-stone-900 dark:hover:text-white'
                }`}
              >
                ✕
              </button>
            </div>

            {/* Character Showcase */}
            <div className="py-6 flex items-center justify-around text-center">
              <div>
                <span className="text-5xl font-black font-jp text-rose-600 block">
                  {selectedChar.hiragana}
                </span>
                <span className="text-xs font-bold text-stone-400 mt-1 block">Hiragana</span>
              </div>

              <div className="w-px h-12 bg-stone-200 dark:bg-stone-800" />

              <div>
                <span className="text-5xl font-black font-jp text-blue-600 block">
                  {selectedChar.katakana}
                </span>
                <span className="text-xs font-bold text-stone-400 mt-1 block">Katakana</span>
              </div>

              <div className="w-px h-12 bg-stone-200 dark:bg-stone-800" />

              <div>
                <span className="text-3xl font-black font-mono text-emerald-600 block">
                  {selectedChar.romaji}
                </span>
                <span className="text-xs font-bold text-stone-400 mt-1 block">Rōmaji</span>
              </div>
            </div>

            {/* Play Sound Button */}
            <button
              onClick={() => handlePlayAudio(selectedChar)}
              className="w-full py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/40 text-xs font-bold flex items-center justify-center gap-2 hover:bg-rose-100 dark:hover:bg-rose-950/50 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              Play Tokyo Pronunciation
            </button>

            {/* Mnemonics */}
            <div className="mt-4 space-y-2.5">
              <div className={`p-3 rounded-2xl border text-xs ${
                theme.id === 'indigo'
                  ? 'bg-[#0B1329]/70 border-[#1E305C]'
                  : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200/60 dark:border-stone-700/60'
              }`}>
                <span className="font-bold text-stone-400 block mb-0.5">Hiragana Mnemonic:</span>
                <p className="text-stone-700 dark:text-stone-300">{selectedChar.mnemonic.hiragana}</p>
              </div>

              <div className={`p-3 rounded-2xl border text-xs ${
                theme.id === 'indigo'
                  ? 'bg-[#0B1329]/70 border-[#1E305C]'
                  : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200/60 dark:border-stone-700/60'
              }`}>
                <span className="font-bold text-stone-400 block mb-0.5">Katakana Mnemonic:</span>
                <p className="text-stone-700 dark:text-stone-300">{selectedChar.mnemonic.katakana}</p>
              </div>
            </div>

            {/* Example Vocabulary */}
            <div className="mt-4 p-3.5 rounded-2xl bg-rose-500/5 border border-rose-500/20">
              <div className="flex items-center justify-between text-xs font-bold text-rose-600 mb-1">
                <span>Example N5 Word:</span>
                <button
                  onClick={() => speakJapanese(selectedChar.example.hiragana, audioSpeed, voiceGender)}
                  className="text-[11px] text-rose-500 hover:underline flex items-center gap-1"
                >
                  <Volume2 className="w-3 h-3" /> Speak
                </button>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold font-jp">
                  {selectedChar.example.kanji || selectedChar.example.hiragana}
                </span>
                <span className="text-xs text-stone-500">
                  [{selectedChar.example.romaji}]
                </span>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-300 mt-0.5">
                {selectedChar.example.meaning}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
