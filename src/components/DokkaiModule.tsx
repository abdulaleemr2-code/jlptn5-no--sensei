import React, { useState, useEffect, useRef } from 'react';
import { N5_DOKKAI_LIST } from '../data/dokkaiList';
import { N5_DOKKAI_DRILLS } from '../data/dokkaiDrillsData';
import { DokkaiData, ReadingDokkaiDrillData, ReadingDrillType } from '../types';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useFurigana } from '../context/FuriganaContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { LessonSelectorBar } from './LessonSelectorBar';
import { speakJapanese } from '../utils/audio';
import { FuriganaText } from '../utils/furigana';
import { 
  FileText, 
  Eye, 
  Volume2, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  ArrowRight, 
  Clock, 
  Award,
  Sparkles,
  BookOpen,
  Zap,
  Target,
  Search,
  RotateCcw,
  LogOut,
  ChevronRight,
  ChevronLeft,
  Flame,
  Check,
  Tag
} from 'lucide-react';

export const DokkaiModule: React.FC = () => {
  const { user, recordDokkaiScore } = useAuth();
  const { theme } = useTheme();
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const { registerSession, updateSessionProgress, clearSession, requestExit, activeSession } = useSessionGuard();

  // Top-level module view mode: 'drills' | 'passages'
  const [viewMode, setViewMode] = useState<'drills' | 'passages'>('passages');
  const [selectedLesson, setSelectedLesson] = useState<number | null>(1);

  /* ------------------------------------------------------------- */
  /* DRILLS & QUIZZES STATE                                        */
  /* ------------------------------------------------------------- */
  const [drillTypeFilter, setDrillTypeFilter] = useState<'all' | ReadingDrillType>('all');
  const [activeDrill, setActiveDrill] = useState<ReadingDokkaiDrillData | null>(null);
  const [drillTimeRemaining, setDrillTimeRemaining] = useState<number>(120);
  const [drillElapsed, setDrillElapsed] = useState<number>(0);
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [isDrillSubmitted, setIsDrillSubmitted] = useState<boolean>(false);
  const [drillScores, setDrillScores] = useState<Record<string, { correct: boolean; time: number }>>({});

  // Filtered drills
  const filteredDrills = N5_DOKKAI_DRILLS.filter((d) => {
    if (drillTypeFilter === 'all') return true;
    return d.drill_type === drillTypeFilter;
  });

  // Drill countdown timer effect (pure state updaters only)
  useEffect(() => {
    if (!activeDrill || isDrillSubmitted) return;
    const timer = setInterval(() => {
      setDrillElapsed((prev) => prev + 1);
      setDrillTimeRemaining((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [activeDrill, isDrillSubmitted]);

  // Sync session guard progress after render instead of inside a state updater
  useEffect(() => {
    if (activeDrill && !isDrillSubmitted) {
      updateSessionProgress(selectedOptionId !== null ? 1 : 0, drillElapsed);
    }
  }, [activeDrill, isDrillSubmitted, selectedOptionId, drillElapsed, updateSessionProgress]);

  // Auto-submit when drill countdown expires
  useEffect(() => {
    if (activeDrill && !isDrillSubmitted && drillTimeRemaining === 0 && drillElapsed > 0) {
      handleAutoSubmitDrill();
    }
  }, [activeDrill, isDrillSubmitted, drillTimeRemaining, drillElapsed]);

  // Start a new interactive drill
  const handleStartDrill = (drill: ReadingDokkaiDrillData) => {
    setActiveDrill(drill);
    setSelectedOptionId(null);
    setIsDrillSubmitted(false);
    setDrillTimeRemaining(drill.time_limit_seconds);
    setDrillElapsed(0);

    // Register active session with Exit Guard matching Schema 2
    registerSession({
      session_id: drill.drill_id,
      session_type: 'drill',
      module: 'dokkai',
      total_questions: 1,
      completed_questions: 0,
      elapsed_seconds: 0,
      state: 'active',
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Leave Reading Drill?",
        modal_body: "Your reading passage progress will not be saved. Are you sure you want to switch sections?",
        confirm_button_label: "Quit Drill",
        cancel_button_label: "Keep Reading",
        action_on_confirm: "DISCARD_AND_REDIRECT",
      },
      onDiscardAndExit: () => {
        setActiveDrill(null);
        setSelectedOptionId(null);
        setIsDrillSubmitted(false);
      },
    });
  };

  const handleAutoSubmitDrill = () => {
    if (!activeDrill) return;
    setIsDrillSubmitted(true);
    const isCorrect = selectedOptionId === activeDrill.question.options.find(o => o.is_correct)?.option_id;
    setDrillScores((prev) => ({
      ...prev,
      [activeDrill.drill_id]: { correct: !!isCorrect, time: activeDrill.time_limit_seconds },
    }));
    recordDokkaiScore(activeDrill.drill_id, isCorrect ? 1 : 0, 1);
    clearSession();
  };

  const handleSubmitDrill = () => {
    if (!activeDrill || selectedOptionId === null) return;
    setIsDrillSubmitted(true);

    const isCorrect = selectedOptionId === activeDrill.question.options.find(o => o.is_correct)?.option_id;
    setDrillScores((prev) => ({
      ...prev,
      [activeDrill.drill_id]: { correct: !!isCorrect, time: drillElapsed },
    }));

    recordDokkaiScore(activeDrill.drill_id, isCorrect ? 1 : 0, 1);
    clearSession();
  };

  const handleExitDrill = () => {
    // Triggers Exit Guard Interception
    requestExit(() => {
      setActiveDrill(null);
      setSelectedOptionId(null);
      setIsDrillSubmitted(false);
      clearSession();
    });
  };

  const handleNextDrill = () => {
    if (!activeDrill) return;
    const currentIndex = N5_DOKKAI_DRILLS.findIndex(d => d.drill_id === activeDrill.drill_id);
    const nextDrill = N5_DOKKAI_DRILLS[(currentIndex + 1) % N5_DOKKAI_DRILLS.length];
    handleStartDrill(nextDrill);
  };

  /* ------------------------------------------------------------- */
  /* STANDARD PASSAGES STATE                                       */
  /* ------------------------------------------------------------- */
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(N5_DOKKAI_LIST[0].exercise_id);
  const [passageTypeFilter, setPassageTypeFilter] = useState<'all' | 'short_memo' | 'short_story' | 'info_retrieval'>('all');
  const [passageAnswers, setPassageAnswers] = useState<Record<string, number>>({});
  const [isPassageSubmitted, setIsPassageSubmitted] = useState<boolean>(false);

  const filteredExercises = N5_DOKKAI_LIST.filter((ex) => {
    const matchesLesson = !selectedLesson || ex.lesson_number === selectedLesson;
    const matchesType = passageTypeFilter === 'all' || ex.passage_type === passageTypeFilter;
    return matchesLesson && matchesType;
  });

  const activePassage: DokkaiData | undefined =
    filteredExercises.find((e) => e.exercise_id === selectedExerciseId) || filteredExercises[0] || N5_DOKKAI_LIST[0];

  const handleSelectPassageOption = (questionId: string, optionIndex: number) => {
    if (isPassageSubmitted) return;
    setPassageAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitPassage = () => {
    if (!activePassage) return;
    setIsPassageSubmitted(true);

    let score = 0;
    activePassage.questions.forEach((q) => {
      if (passageAnswers[q.question_id] === q.correct_option_index) {
        score += 1;
      }
    });

    recordDokkaiScore(activePassage.exercise_id, score, activePassage.questions.length);
  };

  const handleResetPassage = () => {
    setPassageAnswers({});
    setIsPassageSubmitted(false);
  };

  const handleSwitchPassage = (id: string) => {
    setSelectedExerciseId(id);
    setPassageAnswers({});
    setIsPassageSubmitted(false);
  };

  // Helper formatting for countdown
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  const getDrillBadge = (type: ReadingDrillType) => {
    switch (type) {
      case 'speed_reading':
        return {
          label: 'Speed Reading (1–2 mins)',
          color: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
          icon: Zap,
        };
      case 'targeted_passage':
        return {
          label: 'Targeted Passage (3–5 mins)',
          color: 'bg-blue-100 text-blue-800 dark:bg-blue-950/40 dark:text-blue-300 border-blue-200 dark:border-blue-800',
          icon: Target,
        };
      case 'info_search':
        return {
          label: 'Information Search (情報検索)',
          color: 'bg-purple-100 text-purple-800 dark:bg-purple-950/40 dark:text-purple-300 border-purple-200 dark:border-purple-800',
          icon: Search,
        };
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner */}
      <div className={`p-6 sm:p-7 rounded-3xl border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6 transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
              Module D • Reading Comprehension (読解)
            </span>
            <span className="text-xs text-stone-500 font-medium">
              Official JLPT N5 Standard
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight">
            N5 Reading Practice <span className="text-stone-400 font-normal text-xl font-jp">(読解 Dokkai)</span>
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-300 mt-1 max-w-2xl leading-relaxed">
            Master authentic JLPT N5 reading: speed reading drills (memos/emails), targeted passage comprehension, and practical information search flyers with active exit guard protection.
          </p>
        </div>

        {/* Quick View Mode Switcher */}
        <div className="flex flex-col gap-2 shrink-0">
          <div className={`flex items-center p-1 rounded-2xl border ${
            theme.id === 'indigo'
              ? 'bg-[#0B1329]/80 border-[#1E305C]'
              : 'bg-stone-100 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700'
          }`}>
            <button
              onClick={() => {
                if (activeDrill) {
                  requestExit(() => {
                    setActiveDrill(null);
                    clearSession();
                    setViewMode('drills');
                  });
                } else {
                  setViewMode('drills');
                }
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'drills'
                  ? `${theme.cardClass} text-emerald-700 dark:text-emerald-300 shadow-xs`
                  : theme.id === 'indigo'
                  ? 'text-slate-300 hover:text-white'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900'
              }`}
            >
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              <span>Practice Drills & Speed Quizzes</span>
              <span className="ml-1 px-1.5 py-0.2 rounded-full text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 font-bold">
                {N5_DOKKAI_DRILLS.length}
              </span>
            </button>

            <button
              onClick={() => {
                if (activeDrill) {
                  requestExit(() => {
                    setActiveDrill(null);
                    clearSession();
                    setViewMode('passages');
                  });
                } else {
                  setViewMode('passages');
                }
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                viewMode === 'passages'
                  ? `${theme.cardClass} ${theme.textPrimary} shadow-xs`
                  : theme.id === 'indigo'
                  ? 'text-slate-300 hover:text-white'
                  : 'text-stone-600 dark:text-stone-300 hover:text-stone-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-stone-500" />
              <span>Passage Library</span>
              <span className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                theme.id === 'indigo' ? 'bg-[#1E305C] text-slate-200' : 'bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300'
              }`}>
                {N5_DOKKAI_LIST.length}
              </span>
            </button>
          </div>

          <div className="text-[11px] text-stone-500 flex items-center justify-between px-1">
            <span>Completed Drills: <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{Object.keys(drillScores).length}</strong></span>
            <span>Passages Studied: <strong className="text-stone-800 dark:text-stone-200 font-bold">{Object.keys(user.progress_tracker.dokkai_scores).length}</strong></span>
          </div>
        </div>
      </div>

      {/* Control Bar: Filters & Furigana Toggles */}
      <div className={`p-4 rounded-2xl border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3 ${theme.cardClass} ${theme.borderClass}`}>
        {/* Type Filter Buttons */}
        {viewMode === 'drills' ? (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs w-full sm:w-auto">
            <button
              onClick={() => setDrillTypeFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                drillTypeFilter === 'all'
                  ? 'bg-stone-900 text-white shadow-xs dark:bg-stone-100 dark:text-stone-900'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              All Formats ({N5_DOKKAI_DRILLS.length})
            </button>
            <button
              onClick={() => setDrillTypeFilter('speed_reading')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                drillTypeFilter === 'speed_reading'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              <Zap className="w-3 h-3" />
              <span>Speed Reading (1–2 min)</span>
            </button>
            <button
              onClick={() => setDrillTypeFilter('targeted_passage')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                drillTypeFilter === 'targeted_passage'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              <Target className="w-3 h-3" />
              <span>Targeted Passages (3–5 min)</span>
            </button>
            <button
              onClick={() => setDrillTypeFilter('info_search')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all flex items-center gap-1 ${
                drillTypeFilter === 'info_search'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              <Search className="w-3 h-3" />
              <span>Information Search (情報検索)</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs w-full sm:w-auto">
            <button
              onClick={() => setPassageTypeFilter('all')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                passageTypeFilter === 'all'
                  ? 'bg-stone-900 text-white shadow-xs dark:bg-stone-100 dark:text-stone-900'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200'
              }`}
            >
              All Passages ({N5_DOKKAI_LIST.length})
            </button>
            <button
              onClick={() => setPassageTypeFilter('short_memo')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                passageTypeFilter === 'short_memo'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
              }`}
            >
              Memos & Notices
            </button>
            <button
              onClick={() => setPassageTypeFilter('short_story')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                passageTypeFilter === 'short_story'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
              }`}
            >
              Short Stories
            </button>
            <button
              onClick={() => setPassageTypeFilter('info_retrieval')}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                passageTypeFilter === 'info_retrieval'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : theme.id === 'indigo'
                  ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                  : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
              }`}
            >
              Flyers & Info
            </button>
          </div>
        )}

        {/* Furigana Mode Toggle (Synced Globally) */}
        <div className={`flex items-center gap-1.5 self-end sm:self-center text-xs p-1 rounded-xl border ${
          theme.id === 'indigo'
            ? 'bg-[#0B1329]/80 border-[#1E305C]'
            : 'bg-stone-100 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700'
        }`}>
          <span className="text-[11px] font-semibold text-stone-500 px-2 flex items-center gap-1">
            <Eye className="w-3 h-3" /> Furigana:
          </span>
          <button
            onClick={() => setFuriganaMode('always')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              furiganaMode === 'always'
                ? `${theme.cardClass} ${theme.textPrimary} shadow-2xs`
                : theme.id === 'indigo'
                ? 'text-slate-300 hover:text-white'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Always
          </button>
          <button
            onClick={() => setFuriganaMode('hover')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              furiganaMode === 'hover'
                ? `${theme.cardClass} ${theme.textPrimary} shadow-2xs`
                : theme.id === 'indigo'
                ? 'text-slate-300 hover:text-white'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Hover
          </button>
          <button
            onClick={() => setFuriganaMode('hide')}
            className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
              furiganaMode === 'hide'
                ? `${theme.cardClass} ${theme.textPrimary} shadow-2xs`
                : theme.id === 'indigo'
                ? 'text-slate-300 hover:text-white'
                : 'text-stone-600 dark:text-stone-400'
            }`}
          >
            Hide
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. VIEW MODE: INTERACTIVE DRILLS & SPEED QUIZZES                         */}
      {/* ========================================================================= */}
      {viewMode === 'drills' && (
        <div className="space-y-6">
          {activeDrill ? (
            /* ACTIVE DRILL RUNNER VIEW WITH EXIT GUARD */
            <div className={`p-6 sm:p-8 rounded-3xl border shadow-lg space-y-6 transition-all ${theme.cardClass} ${theme.borderClass}`}>
              {/* Drill Runner Header with Exit Guard button & Timer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-100 dark:border-stone-800">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${getDrillBadge(activeDrill.drill_type).color}`}>
                    {React.createElement(getDrillBadge(activeDrill.drill_type).icon, { className: 'w-5 h-5' })}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getDrillBadge(activeDrill.drill_type).color}`}>
                        {getDrillBadge(activeDrill.drill_type).label}
                      </span>
                      <span className="font-mono text-xs text-stone-400">ID: {activeDrill.drill_id}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-stone-900 dark:text-stone-100 mt-0.5">
                      <FuriganaText
                        text={activeDrill.passage.title_furigana || activeDrill.passage.title}
                        japanese={activeDrill.passage.title}
                      />
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-start sm:self-center">
                  {/* Countdown Timer */}
                  <div
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border font-mono text-xs font-bold ${
                      drillTimeRemaining <= 30 && !isDrillSubmitted
                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950/40 dark:text-rose-300 animate-pulse'
                        : theme.id === 'indigo'
                        ? 'bg-[#0B1329]/80 text-slate-200 border-[#1E305C]'
                        : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-200 border-stone-200 dark:border-stone-700'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>{isDrillSubmitted ? `Time: ${formatTime(drillElapsed)}` : `Remaining: ${formatTime(drillTimeRemaining)}`}</span>
                  </div>

                  {/* Audio Read Aloud */}
                  <button
                    type="button"
                    onClick={() => speakJapanese(activeDrill.passage.text)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                      theme.id === 'indigo'
                        ? 'bg-[#1E305C] hover:bg-[#283E73] text-slate-100'
                        : 'bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200'
                    }`}
                  >
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Listen</span>
                  </button>

                  {/* Exit Drill Button (Intercepted by Guard) */}
                  <button
                    type="button"
                    onClick={handleExitDrill}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 dark:hover:bg-rose-950/40 text-stone-500 text-xs font-bold transition-colors"
                    title="Exit drill session (protected by exit guard)"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Exit Drill</span>
                  </button>
                </div>
              </div>

              {/* Japanese Passage Card with Furigana */}
              <div className={`p-6 sm:p-7 rounded-2xl border shadow-2xs ${
                theme.id === 'indigo'
                  ? 'bg-[#0B1329]/70 border-[#1E305C]'
                  : 'bg-stone-50/80 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700'
              }`}>
                <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 flex items-center justify-between">
                  <span>Japanese Reading Passage (本文)</span>
                  <span className="text-[11px] text-stone-500 font-mono">
                    {activeDrill.passage.text.length} chars
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-jp text-stone-900 dark:text-stone-100 leading-loose whitespace-pre-line tracking-wide">
                  <FuriganaText
                    text={activeDrill.passage.furigana_text}
                    japanese={activeDrill.passage.text}
                    className="text-stone-900 dark:text-stone-100"
                  />
                </div>
              </div>

              {/* Comprehension Question Prompt */}
              <div className="space-y-4 pt-2">
                <div className="p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                    <HelpCircle className="w-3.5 h-3.5" />
                    <span>Comprehension Question:</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-jp font-bold text-stone-900 dark:text-stone-100">
                    <FuriganaText
                      text={activeDrill.question.prompt_furigana || activeDrill.question.prompt_japanese}
                      japanese={activeDrill.question.prompt_japanese}
                    />
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 italic font-medium">
                    {activeDrill.question.prompt_english}
                  </p>
                </div>

                {/* 4 Choices */}
                <div className="space-y-2.5">
                  {activeDrill.question.options.map((opt) => {
                    const isSelected = selectedOptionId === opt.option_id;
                    const isCorrect = opt.is_correct;

                    let optClass = theme.id === 'indigo'
                      ? 'bg-[#0B1329]/60 border-[#1E305C] text-slate-200 hover:border-emerald-500/60 hover:bg-emerald-950/30'
                      : 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-emerald-300 hover:bg-emerald-50/30';

                    if (isDrillSubmitted) {
                      if (isCorrect) {
                        optClass = 'bg-emerald-100/90 border-emerald-400 text-emerald-950 dark:bg-emerald-950/80 dark:text-emerald-200 dark:border-emerald-600 font-bold';
                      } else if (isSelected && !isCorrect) {
                        optClass = 'bg-rose-100/90 border-rose-300 text-rose-950 dark:bg-rose-950/80 dark:text-rose-200 dark:border-rose-600';
                      } else {
                        optClass = theme.id === 'indigo'
                          ? 'bg-[#0B1329]/40 border-[#1E305C]/70 text-slate-400 opacity-60'
                          : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700 text-stone-400 opacity-60';
                      }
                    } else if (isSelected) {
                      optClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-500 font-semibold shadow-2xs';
                    }

                    return (
                      <div
                        key={opt.option_id}
                        onClick={() => {
                          if (!isDrillSubmitted) {
                            setSelectedOptionId(opt.option_id);
                          }
                        }}
                        className={`p-4 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${optClass}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-xs text-stone-400 font-bold w-4">
                            {String.fromCharCode(64 + opt.option_id)}.
                          </span>
                          <span className="font-jp text-base">
                            <FuriganaText
                              text={opt.furigana || opt.japanese || opt.text}
                              japanese={opt.japanese || opt.text}
                            />
                          </span>
                        </div>

                        {isDrillSubmitted && isCorrect && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                        )}
                        {isDrillSubmitted && isSelected && !isCorrect && (
                          <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Detailed Answer Breakdown (Schema 2 Requirement) */}
                {isDrillSubmitted && (
                  <div className={`mt-5 p-5 rounded-2xl border space-y-3 animate-in fade-in duration-200 ${
                    theme.id === 'indigo'
                      ? 'bg-[#0B1329]/70 border-[#1E305C]'
                      : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700'
                  }`}>
                    <div className="font-bold text-stone-900 dark:text-stone-100 flex items-center gap-1.5 uppercase tracking-wide text-xs">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                      <span>Detailed Answer Breakdown & Linguistic Explanation:</span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {activeDrill.question.explanation.summary}
                    </p>

                    {/* Key Vocabulary Chips */}
                    {activeDrill.question.explanation.key_words?.length > 0 && (
                      <div className="pt-2 border-t border-stone-200 dark:border-stone-700">
                        <div className="text-[11px] font-bold text-stone-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                          <Tag className="w-3 h-3" /> Key Vocabulary (重要語彙):
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {activeDrill.question.explanation.key_words.map((kw, i) => (
                            <div
                              key={i}
                              className={`px-2.5 py-1 rounded-lg border text-xs flex items-center gap-1.5 ${
                                theme.id === 'indigo'
                                  ? 'bg-[#131F3F] border-[#1E305C]'
                                  : 'bg-white dark:bg-stone-700/60 border-stone-200 dark:border-stone-600'
                              }`}
                            >
                              <span className="font-bold font-jp text-stone-900 dark:text-stone-100">{kw.word}</span>
                              <span className="text-[11px] text-stone-400 font-jp">({kw.reading})</span>
                              <span className="text-stone-300">•</span>
                              <span className="text-stone-600 dark:text-stone-300">{kw.meaning}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Drill Bottom Controls */}
                <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800">
                  <button
                    onClick={handleExitDrill}
                    className="text-xs font-bold text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 flex items-center gap-1"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Back to Drill Menu</span>
                  </button>

                  {!isDrillSubmitted ? (
                    <button
                      onClick={handleSubmitDrill}
                      disabled={selectedOptionId === null}
                      className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 dark:disabled:bg-stone-700 text-white font-bold text-xs sm:text-sm transition-all shadow-sm shadow-emerald-200 dark:shadow-none flex items-center gap-2"
                    >
                      <span>Check Answer</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleStartDrill(activeDrill)}
                        className="px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200 font-bold text-xs flex items-center gap-1.5"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Retry Drill</span>
                      </button>

                      <button
                        onClick={handleNextDrill}
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm shadow-emerald-200"
                      >
                        <span>Next Drill</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* DRILL SELECTOR GRID */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredDrills.map((drill) => {
                const badge = getDrillBadge(drill.drill_type);
                const scoreRecord = drillScores[drill.drill_id];

                return (
                  <div
                    key={drill.drill_id}
                    className={`rounded-3xl p-6 border shadow-xs hover:shadow-md transition-all flex flex-col justify-between group ${theme.cardClass} ${theme.borderClass}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badge.color} flex items-center gap-1`}>
                          {React.createElement(badge.icon, { className: 'w-3 h-3' })}
                          <span>{badge.label}</span>
                        </span>

                        {scoreRecord && (
                          <span
                            className={`text-[11px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 ${
                              scoreRecord.correct
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                            }`}
                          >
                            {scoreRecord.correct ? 'Passed' : 'Needs Review'}
                          </span>
                        )}
                      </div>

                      <h3 className="font-extrabold text-base text-stone-900 dark:text-stone-100 group-hover:text-emerald-600 transition-colors">
                        {drill.passage.title}
                      </h3>

                      <p className="text-xs text-stone-500 dark:text-stone-400 font-jp line-clamp-2 mt-2 leading-relaxed">
                        {drill.passage.text}
                      </p>

                      <div className="mt-3 text-xs text-stone-600 dark:text-stone-300 font-medium line-clamp-1 italic">
                        Q: {drill.question.prompt_japanese}
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                      <span className="text-xs text-stone-400 font-mono flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{drill.time_limit_seconds}s limit</span>
                      </span>

                      <button
                        onClick={() => handleStartDrill(drill)}
                        className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:bg-emerald-900/50 transition-colors flex items-center gap-1.5"
                      >
                        <span>Start Drill</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. VIEW MODE: STANDARD PASSAGES LIBRARY                                  */}
      {/* ========================================================================= */}
      {viewMode === 'passages' && (
        <div className="space-y-4">
          <LessonSelectorBar
            moduleKey="reading"
            selectedLesson={selectedLesson}
            onSelectLesson={(lesson) => {
              setSelectedLesson(lesson);
              setPassageTypeFilter('all');
              setPassageAnswers({});
              setIsPassageSubmitted(false);
              if (lesson) {
                const match = N5_DOKKAI_LIST.find((e) => e.lesson_number === lesson);
                if (match) setSelectedExerciseId(match.exercise_id);
              }
            }}
            accentColor="emerald"
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Exercises List */}
          <div className="lg:col-span-4 space-y-2.5">
            {filteredExercises.map((ex) => {
              const isSelected = ex.exercise_id === activePassage?.exercise_id;
              const userScore = user.progress_tracker.dokkai_scores[ex.exercise_id];

              return (
                <div
                  key={ex.exercise_id}
                  onClick={() => handleSwitchPassage(ex.exercise_id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50/70 border-emerald-300 shadow-xs dark:bg-emerald-950/30 dark:border-emerald-700'
                      : theme.id === 'indigo'
                      ? 'bg-[#131F3F] border-[#1E305C] hover:bg-[#1E305C]/60'
                      : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50 dark:bg-stone-800 dark:border-stone-700 dark:hover:bg-stone-750'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-stone-100 text-stone-700 dark:bg-stone-700 dark:text-stone-300 border-stone-200 dark:border-stone-600">
                      {ex.passage_type.replace('_', ' ')}
                    </span>
                    {userScore && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded-md">
                        Score: {userScore.score}/{userScore.total}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-stone-900 dark:text-stone-100 text-sm">{ex.title}</h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-jp truncate mt-1">
                    {ex.passage_text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right Column: Active Exercise & Question Testing */}
          <div className="lg:col-span-8">
            {activePassage ? (
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-md space-y-6 ${theme.cardClass} ${theme.borderClass}`}>
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100 dark:border-stone-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full border bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800">
                        Passage Study
                      </span>
                      <span className="font-mono text-xs text-stone-400">ID: {activePassage.exercise_id}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-stone-900 dark:text-stone-100 mt-1">
                      <FuriganaText
                        text={activePassage.title_furigana || activePassage.title_japanese || activePassage.title}
                        japanese={activePassage.title_japanese || activePassage.title}
                      />
                    </h2>
                    {activePassage.title_japanese && (
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                        {activePassage.title}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => speakJapanese(activePassage.passage_text)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200 text-xs font-semibold transition-colors self-start sm:self-center"
                  >
                    <Volume2 className="w-4 h-4 text-emerald-600" />
                    Read Passage Aloud
                  </button>
                </div>

                {/* Japanese Passage Card */}
                <div className="bg-stone-50/80 dark:bg-stone-800/40 p-6 sm:p-7 rounded-2xl border border-stone-200/80 dark:border-stone-700 shadow-2xs">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 flex items-center justify-between">
                    <span>Japanese Text (N5 Standard)</span>
                    <span className="text-[11px] text-stone-500 lowercase font-mono">
                      {activePassage.passage_text.length} characters
                    </span>
                  </div>
                  <div className="text-lg sm:text-xl font-jp text-stone-900 dark:text-stone-100 leading-loose whitespace-pre-line tracking-wide">
                    <FuriganaText
                      text={activePassage.furigana_text}
                      japanese={activePassage.passage_text}
                      className="text-stone-900 dark:text-stone-100"
                    />
                  </div>
                </div>

                {/* Multiple Choice Questions */}
                <div className="space-y-6 pt-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-extrabold uppercase tracking-wider text-stone-900 dark:text-stone-100 flex items-center gap-2">
                      <HelpCircle className="w-4 h-4 text-emerald-600" />
                      Comprehension Questions ({activePassage.questions.length}):
                    </h3>
                    {isPassageSubmitted && (
                      <button
                        onClick={handleResetPassage}
                        className="text-xs font-bold text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 underline"
                      >
                        Retry Exercise
                      </button>
                    )}
                  </div>

                  {activePassage.questions.map((q, qIndex) => {
                    const chosenIdx = passageAnswers[q.question_id];
                    const isCorrect = chosenIdx === q.correct_option_index;

                    return (
                      <div
                        key={q.question_id}
                        className="p-5 rounded-2xl border border-stone-200 dark:border-stone-700 bg-stone-50/40 dark:bg-stone-800/30 space-y-4"
                      >
                        <div className="flex items-start gap-2">
                          <span className="font-bold text-emerald-700 dark:text-emerald-400 font-mono text-sm bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800 shrink-0">
                            Q{qIndex + 1}
                          </span>
                          <h4 className="text-base font-jp font-bold text-stone-900 dark:text-stone-100">
                            <FuriganaText
                              text={q.question_furigana || q.question_text}
                              japanese={q.question_text}
                            />
                          </h4>
                        </div>

                        {/* Options */}
                        <div className="space-y-2">
                          {q.options.map((opt, optIdx) => {
                            const isOptionChosen = chosenIdx === optIdx;
                            const isOptionCorrect = optIdx === q.correct_option_index;

                            let optionClass = 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-800 dark:text-stone-200 hover:border-emerald-300 hover:bg-emerald-50/30';

                            if (isPassageSubmitted) {
                              if (isOptionCorrect) {
                                optionClass = 'bg-emerald-100/90 border-emerald-400 text-emerald-950 dark:bg-emerald-950 dark:text-emerald-200 font-bold';
                              } else if (isOptionChosen && !isCorrect) {
                                optionClass = 'bg-rose-100/90 border-rose-300 text-rose-950 dark:bg-rose-950 dark:text-rose-200';
                              } else {
                                optionClass = 'bg-white/50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700 text-stone-400 opacity-60';
                              }
                            } else if (isOptionChosen) {
                              optionClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-500 font-semibold shadow-2xs';
                            }

                            return (
                              <div
                                key={optIdx}
                                onClick={() => handleSelectPassageOption(q.question_id, optIdx)}
                                className={`p-3.5 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${optionClass}`}
                              >
                                <div className="flex items-center gap-3">
                                  <span className="font-mono text-xs text-stone-400 font-bold w-4">
                                    {String.fromCharCode(65 + optIdx)}.
                                  </span>
                                  <span className="font-jp">
                                    <FuriganaText
                                      text={q.options_furigana?.[optIdx] || opt}
                                      japanese={opt}
                                    />
                                  </span>
                                </div>

                                {isPassageSubmitted && isOptionCorrect && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
                                )}
                                {isPassageSubmitted && isOptionChosen && !isCorrect && (
                                  <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                                )}
                              </div>
                            );
                          })}
                        </div>

                        {/* Detailed Answer Explanation */}
                        {isPassageSubmitted && (
                          <div className="mt-3 p-4 rounded-xl bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-xs space-y-1.5 animate-in fade-in duration-200">
                            <div className="font-bold text-stone-900 dark:text-stone-100 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                              <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                              Detailed Answer Explanation:
                            </div>
                            <p className="text-stone-700 dark:text-stone-300 leading-relaxed font-normal">
                              {q.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Submit Button */}
                {!isPassageSubmitted && (
                  <div className="flex justify-end pt-3">
                    <button
                      onClick={handleSubmitPassage}
                      disabled={Object.keys(passageAnswers).length < activePassage.questions.length}
                      className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 dark:disabled:bg-stone-700 disabled:cursor-not-allowed text-white font-bold text-sm transition-all shadow-sm shadow-emerald-200 flex items-center gap-2"
                    >
                      <span>Check Answers & View Analysis</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        </div>
        </div>
      )}
    </div>
  );
};
