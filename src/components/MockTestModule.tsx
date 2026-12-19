import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useFurigana } from '../context/FuriganaContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { TestQuestion, TestCategory, TestResultRecord, SectionScore } from '../types';
import { generateTestQuestions } from '../utils/testGenerator';
import { speakJapanese } from '../utils/audio';
import { FuriganaText } from '../utils/furigana';
import {
  Award,
  CheckCircle2,
  XCircle,
  Clock,
  RotateCcw,
  Volume2,
  Bookmark,
  ChevronRight,
  ChevronLeft,
  Layers,
  BookOpen,
  Languages,
  FileText,
  Flame,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  Play,
  TrendingUp,
  Eye,
  Check,
  ShieldCheck,
  BarChart3,
  Headphones,
  PauseCircle,
  LogOut,
  Save
} from 'lucide-react';

interface MockTestModuleProps {
  initialCategory?: TestCategory;
  onNavigateHome?: () => void;
}

const STORAGE_KEY_TEST_HISTORY = 'jlpt_n5_mock_test_history_v1';
const STORAGE_KEY_PAUSED_EXAM = 'jlpt_n5_paused_exam_v1';

export const MockTestModule: React.FC<MockTestModuleProps> = ({
  initialCategory = 'all',
  onNavigateHome,
}) => {
  const { user, toggleKanjiMastered, toggleVocabMastered, toggleGrammarCompleted, recordDokkaiScore, recordListeningScore, recordMockTestResult, queueMissedItem } = useAuth();
  const { theme } = useTheme();
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const { registerSession, updateSessionProgress, clearSession, requestExit } = useSessionGuard();

  // Test setup & states: 'lobby' | 'taking' | 'result'
  const [testState, setTestState] = useState<'lobby' | 'taking' | 'result'>('lobby');
  const [selectedCategory, setSelectedCategory] = useState<TestCategory>(initialCategory);
  const [isTimed, setIsTimed] = useState<boolean>(true);

  // Test session state
  const [testTitle, setTestTitle] = useState<string>('');
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<number, boolean>>({});
  const [timeRemainingSeconds, setTimeRemainingSeconds] = useState<number>(25 * 60);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [pausedExam, setPausedExam] = useState<any>(null);

  // Result state
  const [testResult, setTestResult] = useState<TestResultRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');
  const [pastHistory, setPastHistory] = useState<TestResultRecord[]>([]);

  // Refs to allow callback access to current values during exit
  const stateRef = useRef({
    currentIndex,
    userAnswers,
    timeRemainingSeconds,
    elapsedSeconds,
    testTitle,
    selectedCategory,
    questions,
  });
  stateRef.current = {
    currentIndex,
    userAnswers,
    timeRemainingSeconds,
    elapsedSeconds,
    testTitle,
    selectedCategory,
    questions,
  };

  // Load history and paused exam from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TEST_HISTORY);
      if (saved) {
        setPastHistory(JSON.parse(saved));
      }
      const savedPaused = localStorage.getItem(STORAGE_KEY_PAUSED_EXAM);
      if (savedPaused) {
        setPausedExam(JSON.parse(savedPaused));
      }
    } catch {
      // ignore
    }
  }, []);

  // Timer Effect (pure state updaters only)
  useEffect(() => {
    if (testState !== 'taking' || isPaused) return;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (isTimed) {
        setTimeRemainingSeconds((prev) => (prev <= 1 ? 0 : prev - 1));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [testState, isPaused, isTimed]);

  // Sync session guard progress after render instead of inside a state updater
  useEffect(() => {
    if (testState === 'taking' && !isPaused) {
      updateSessionProgress(Object.keys(userAnswers).length, elapsedSeconds);
    }
  }, [testState, isPaused, elapsedSeconds, userAnswers, updateSessionProgress]);

  // Auto-submit when countdown hits zero
  useEffect(() => {
    if (testState === 'taking' && isTimed && !isPaused && timeRemainingSeconds === 0 && elapsedSeconds > 0) {
      handleSubmitTest();
    }
  }, [testState, isTimed, isPaused, timeRemainingSeconds, elapsedSeconds]);

  // Start a new test or drill
  const handleStartTest = (category: TestCategory) => {
    const generated = generateTestQuestions(category);
    const timeLimitSecs = generated.timeLimitMinutes * 60;
    setTestTitle(generated.title);
    setQuestions(generated.questions);
    setSelectedCategory(category);
    setCurrentIndex(0);
    setUserAnswers({});
    setFlaggedQuestions({});
    setTimeRemainingSeconds(timeLimitSecs);
    setElapsedSeconds(0);
    setIsPaused(false);
    setTestState('taking');

    const isMock = category === 'all';
    registerSession({
      session_id: `exam_${Date.now()}`,
      session_type: isMock ? 'mock_exam' : 'drill',
      module: category === 'all' ? 'dokkai' : category,
      total_questions: generated.questions.length,
      completed_questions: 0,
      elapsed_seconds: 0,
      state: 'active',
      exit_guard: isMock
        ? {
            enabled: true,
            trigger_on_section_switch: true,
            modal_title: "Leave Full Mock Exam?",
            modal_body: "Exiting will pause your official exam timer. You can save and resume later, or submit your current answers.",
            options: [
              { label: "Save & Exit", action: "PAUSE_AND_SAVE" },
              { label: "Submit Exam Early", action: "SUBMIT_FINAL" },
              { label: "Resume Test", action: "CANCEL_AND_RESUME" },
            ],
          }
        : {
            enabled: true,
            trigger_on_section_switch: true,
            modal_title: "Quit Active Practice Session?",
            modal_body: "You are currently in an active quiz. Leaving now will discard your current progress. Are you sure you want to quit?",
            confirm_button_label: "Quit Quiz",
            cancel_button_label: "Continue Practice",
            action_on_confirm: "DISCARD_AND_REDIRECT",
          },
      onDiscardAndExit: () => {
        setTestState('lobby');
      },
      onPauseAndExit: () => {
        const cur = stateRef.current;
        const pausedData = {
          testTitle: cur.testTitle,
          selectedCategory: cur.selectedCategory,
          questions: cur.questions,
          currentIndex: cur.currentIndex,
          userAnswers: cur.userAnswers,
          timeRemainingSeconds: cur.timeRemainingSeconds,
          elapsedSeconds: cur.elapsedSeconds,
          timestamp: Date.now(),
        };
        try {
          localStorage.setItem(STORAGE_KEY_PAUSED_EXAM, JSON.stringify(pausedData));
          setPausedExam(pausedData);
        } catch {
          // ignore
        }
        setTestState('lobby');
      },
      onSubmitEarly: () => {
        handleSubmitTest();
      },
      onResume: () => {
        setIsPaused(false);
      },
    });
  };

  // Resume paused exam
  const handleResumePausedExam = () => {
    if (!pausedExam) return;
    setTestTitle(pausedExam.testTitle);
    setQuestions(pausedExam.questions);
    setSelectedCategory(pausedExam.selectedCategory);
    setCurrentIndex(pausedExam.currentIndex || 0);
    setUserAnswers(pausedExam.userAnswers || {});
    setFlaggedQuestions({});
    setTimeRemainingSeconds(pausedExam.timeRemainingSeconds || 25 * 60);
    setElapsedSeconds(pausedExam.elapsedSeconds || 0);
    setIsPaused(false);
    setTestState('taking');

    const isMock = pausedExam.selectedCategory === 'all';
    registerSession({
      session_id: `exam_resume_${Date.now()}`,
      session_type: isMock ? 'mock_exam' : 'drill',
      module: pausedExam.selectedCategory === 'all' ? 'dokkai' : pausedExam.selectedCategory,
      total_questions: pausedExam.questions.length,
      completed_questions: Object.keys(pausedExam.userAnswers || {}).length,
      elapsed_seconds: pausedExam.elapsedSeconds || 0,
      state: 'active',
      exit_guard: isMock
        ? {
            enabled: true,
            trigger_on_section_switch: true,
            modal_title: "Leave Full Mock Exam?",
            modal_body: "Exiting will pause your official exam timer. You can save and resume later, or submit your current answers.",
            options: [
              { label: "Save & Exit", action: "PAUSE_AND_SAVE" },
              { label: "Submit Exam Early", action: "SUBMIT_FINAL" },
              { label: "Resume Test", action: "CANCEL_AND_RESUME" },
            ],
          }
        : {
            enabled: true,
            trigger_on_section_switch: true,
            modal_title: "Quit Active Practice Session?",
            modal_body: "You are currently in an active quiz. Leaving now will discard your current progress. Are you sure you want to quit?",
            confirm_button_label: "Quit Quiz",
            cancel_button_label: "Continue Practice",
            action_on_confirm: "DISCARD_AND_REDIRECT",
          },
      onDiscardAndExit: () => {
        localStorage.removeItem(STORAGE_KEY_PAUSED_EXAM);
        setPausedExam(null);
        setTestState('lobby');
      },
      onPauseAndExit: () => {
        const cur = stateRef.current;
        const pausedData = {
          testTitle: cur.testTitle,
          selectedCategory: cur.selectedCategory,
          questions: cur.questions,
          currentIndex: cur.currentIndex,
          userAnswers: cur.userAnswers,
          timeRemainingSeconds: cur.timeRemainingSeconds,
          elapsedSeconds: cur.elapsedSeconds,
          timestamp: Date.now(),
        };
        try {
          localStorage.setItem(STORAGE_KEY_PAUSED_EXAM, JSON.stringify(pausedData));
          setPausedExam(pausedData);
        } catch {
          // ignore
        }
        setTestState('lobby');
      },
      onSubmitEarly: () => {
        handleSubmitTest();
      },
      onResume: () => {
        setIsPaused(false);
      },
    });
  };

  // Select option for current question
  const handleSelectOption = (optionIndex: number) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex,
    }));
  };

  // Toggle flag for current question
  const toggleFlagCurrent = () => {
    setFlaggedQuestions((prev) => ({
      ...prev,
      [currentIndex]: !prev[currentIndex],
    }));
  };

  // Submit test and calculate final scores
  const handleSubmitTest = () => {
    if (questions.length === 0) return;

    let totalCorrect = 0;
    const sectionCounts: Record<string, { score: number; total: number }> = {
      kanji: { score: 0, total: 0 },
      vocab: { score: 0, total: 0 },
      grammar: { score: 0, total: 0 },
      dokkai: { score: 0, total: 0 },
      listening: { score: 0, total: 0 },
    };

    questions.forEach((q, idx) => {
      const chosen = userAnswers[idx];
      const isCorrect = chosen === q.correctOptionIndex;

      if (sectionCounts[q.category]) {
        sectionCounts[q.category].total += 1;
        if (isCorrect) {
          sectionCounts[q.category].score += 1;
          totalCorrect += 1;
        }
      }
    });

    const totalQuestions = questions.length;
    const percentage = Math.round((totalCorrect / totalQuestions) * 100);

    // Official JLPT N5 Passing Criteria:
    // 1. Overall score >= 60%
    // 2. Minimum sectional threshold >= 30% for each present section
    let passed = percentage >= 60;
    Object.keys(sectionCounts).forEach((key) => {
      const s = sectionCounts[key];
      if (s.total > 0 && Math.round((s.score / s.total) * 100) < 30) {
        passed = false;
      }
    });

    const sectionBreakdown: Record<string, SectionScore> = {};
    Object.keys(sectionCounts).forEach((key) => {
      const s = sectionCounts[key];
      if (s.total > 0) {
        sectionBreakdown[key] = {
          score: s.score,
          total: s.total,
          pct: Math.round((s.score / s.total) * 100),
        };
      }
    });

    // Record dokkai score to user tracker if dokkai was tested
    if (sectionCounts.dokkai.total > 0) {
      recordDokkaiScore(
        `mock_${Date.now()}`,
        sectionCounts.dokkai.score,
        sectionCounts.dokkai.total
      );
    }

    // Record listening score to user tracker if listening was tested
    if (sectionCounts.listening.total > 0) {
      recordListeningScore(
        `mock_listening_${Date.now()}`,
        sectionCounts.listening.score,
        sectionCounts.listening.total
      );
    }

    // Automatically queue missed Vocab, Kanji, and Grammar items into SM-2 SRS queue
    questions.forEach((q, idx) => {
      if (userAnswers[idx] !== q.correctOptionIndex && q.relatedItemId) {
        if (q.category === 'vocab' || q.category === 'kanji' || q.category === 'grammar') {
          queueMissedItem(q.relatedItemId, q.category);
        }
      }
    });

    const nowIso = new Date().toISOString();
    const resultRecord: TestResultRecord = {
      id: `tr_${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      modeTitle: testTitle,
      category: selectedCategory,
      totalScore: totalCorrect,
      totalQuestions,
      percentage,
      passed,
      timeSpentSeconds: elapsedSeconds,
      sectionBreakdown,
    };

    // Persist full attempt to user profile mockTestHistory[]
    recordMockTestResult({
      id: resultRecord.id,
      timestamp: nowIso,
      date: resultRecord.date,
      modeTitle: testTitle,
      category: selectedCategory,
      sectionScores: sectionBreakdown,
      totalScore: totalCorrect,
      totalQuestions,
      percentage,
      passed,
      durationSeconds: elapsedSeconds,
    });

    setTestResult(resultRecord);
    setTestState('result');

    // Clear active session and paused exam storage
    clearSession();
    try {
      localStorage.removeItem(STORAGE_KEY_PAUSED_EXAM);
      setPausedExam(null);
    } catch {
      // ignore
    }

    // Save to test history
    try {
      const updatedHistory = [resultRecord, ...pastHistory.slice(0, 19)];
      setPastHistory(updatedHistory);
      localStorage.setItem(STORAGE_KEY_TEST_HISTORY, JSON.stringify(updatedHistory));
    } catch {
      // ignore
    }
  };

  // Helper formatting for time
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins}:${s < 10 ? '0' : ''}${s}`;
  };

  // Filtered review questions
  const filteredReviewQuestions = useMemo(() => {
    if (!testResult) return [];
    return questions
      .map((q, idx) => ({ q, idx, chosen: userAnswers[idx], isCorrect: userAnswers[idx] === q.correctOptionIndex }))
      .filter(({ isCorrect }) => {
        if (reviewFilter === 'all') return true;
        if (reviewFilter === 'incorrect') return !isCorrect;
        if (reviewFilter === 'correct') return isCorrect;
        return true;
      });
  }, [questions, userAnswers, testResult, reviewFilter]);

  // Current Question in Test-Taking Mode
  const currentQ = questions[currentIndex];
  const answeredCount = Object.keys(userAnswers).length;
  const isCurrentFlagged = !!flaggedQuestions[currentIndex];

  /* ------------------------------------------------------------- */
  /* 1. LOBBY & DRILL SELECTION VIEW                               */
  /* ------------------------------------------------------------- */
  if (testState === 'lobby') {
    return (
      <div className="space-y-8 max-w-6xl mx-auto pb-12 animate-fade-in">
        {/* Banner */}
        <section className={`p-6 sm:p-8 rounded-3xl border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                  JLPT N5 Examination Suite
                </span>
                <span className="text-xs text-stone-400">•</span>
                <span className="text-xs text-stone-500 flex items-center gap-1 font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  Official Scoring & Review
                </span>
              </div>
              <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${theme.textPrimary}`}>
                JLPT N5 Mock Tests & Speed Drills
              </h1>
              <p className={`mt-2 text-xs sm:text-sm max-w-2xl leading-relaxed ${theme.textSecondary}`}>
                Challenge yourself with authentic JLPT N5 simulated exam papers or targeted drills across <strong>Kanji, Vocabulary, Grammar, and Reading Dokkai</strong>. Receive instant section score breakdowns, pass/fail rubrics, and detailed explanation reviews.
              </p>
            </div>

            {/* Test Configuration Controls */}
            <div className={`flex flex-wrap sm:flex-col gap-2.5 shrink-0 p-3 rounded-2xl border text-xs ${
              theme.id === 'indigo'
                ? 'bg-[#0B1329]/70 border-[#1E305C]'
                : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700'
            }`}>
              <label className="flex items-center justify-between gap-4 cursor-pointer">
                <span className="font-semibold text-stone-700 dark:text-stone-300">Exam Timer:</span>
                <input
                  type="checkbox"
                  checked={isTimed}
                  onChange={(e) => setIsTimed(e.target.checked)}
                  className="rounded text-rose-600 focus:ring-rose-500"
                />
              </label>

              <div className={`flex items-center justify-between gap-2 pt-1 border-t ${theme.id === 'indigo' ? 'border-[#1E305C]' : 'border-stone-200 dark:border-stone-700'}`}>
                <span className="font-semibold text-stone-700 dark:text-stone-300">Furigana:</span>
                <div className={`flex items-center gap-1 p-0.5 rounded-lg text-[10px] ${theme.id === 'indigo' ? 'bg-[#131F3F]' : 'bg-stone-200 dark:bg-stone-700'}`}>
                  {(['always', 'hover', 'hide'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setFuriganaMode(mode)}
                      className={`px-2 py-0.5 rounded capitalize font-bold transition-all ${
                        furiganaMode === mode
                          ? `${theme.id === 'indigo' ? 'bg-[#1E305C] text-rose-300' : 'bg-white dark:bg-stone-900 text-rose-600'} shadow-2xs`
                          : theme.id === 'indigo'
                          ? 'text-slate-300 hover:text-white'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Paused Exam Alert Banner */}
        {pausedExam && (
          <div className="p-5 sm:p-6 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/80 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold shrink-0">
                <PauseCircle className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/80 text-amber-900 dark:text-amber-200 uppercase tracking-wide">
                    Saved Paused Attempt
                  </span>
                  <span className="text-xs text-amber-700 dark:text-amber-300 font-mono">
                    {formatTime(pausedExam.timeRemainingSeconds)} remaining
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-stone-900 dark:text-stone-100 mt-0.5">
                  {pausedExam.testTitle}
                </h3>
                <p className="text-xs text-stone-600 dark:text-stone-400 mt-0.5">
                  Question {pausedExam.currentIndex + 1} of {pausedExam.questions.length} • {Object.keys(pausedExam.userAnswers || {}).length} answered
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 self-start sm:self-center">
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem(STORAGE_KEY_PAUSED_EXAM);
                    setPausedExam(null);
                  } catch {
                    // ignore
                  }
                }}
                className="px-3.5 py-2 rounded-xl text-xs font-bold text-stone-500 hover:text-stone-800 dark:hover:text-stone-200 border border-transparent hover:border-stone-300 dark:hover:border-stone-700 transition-colors"
              >
                Discard Attempt
              </button>

              <button
                type="button"
                onClick={handleResumePausedExam}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-sm shadow-amber-600/30 flex items-center gap-1.5 transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Resume Exam Now</span>
              </button>
            </div>
          </div>
        )}

        {/* Drill Cards Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className={`text-lg font-bold tracking-tight ${theme.textPrimary}`}>
                Select Test or Focused Drill Mode
              </h2>
              <p className={`text-xs ${theme.textSecondary}`}>
                Select full exam or targeted section drills to test retention
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Full JLPT N5 Mock Exam (Featured) */}
            <div className={`col-span-1 md:col-span-2 lg:col-span-3 rounded-3xl p-6 border shadow-sm transition-all hover:shadow-md relative overflow-hidden group ${theme.cardClass} ${theme.borderClass}`}>
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-rose-500/5 blur-3xl pointer-events-none" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 relative z-10">
                <div className="space-y-2 max-w-xl">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-600 text-white">
                      FULL EXAM
                    </span>
                    <span className="text-xs font-semibold text-rose-600">
                      25 Questions • 25 Minutes
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold ${theme.textPrimary} group-hover:text-rose-600 transition-colors`}>
                    Official Full-Length JLPT N5 Mock Exam
                  </h3>
                  <p className={`text-xs sm:text-sm ${theme.textSecondary} leading-relaxed`}>
                    Simulates the full authentic JLPT test experience with all 4 sections proportional to the actual exam: 5 Kanji questions, 8 Vocabulary questions, 7 Grammar rules, and 5 Reading Dokkai passages. Includes official section score rubrics and pass criteria.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 text-[11px] font-semibold text-stone-500">
                    <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300">5 Kanji</span>
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300">8 Vocab</span>
                    <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300">7 Grammar</span>
                    <span className="px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300">5 Dokkai</span>
                  </div>
                </div>

                <button
                  onClick={() => handleStartTest('all')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow-md shadow-rose-600/20 transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Full Mock Exam</span>
                </button>
              </div>
            </div>

            {/* 2. Kanji Drill */}
            <div className={`rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md flex flex-col justify-between group ${theme.cardClass} ${theme.borderClass}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-lg border border-rose-100">
                    漢
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
                    10 Questions
                  </span>
                </div>
                <h3 className={`font-bold text-base ${theme.textPrimary} group-hover:text-rose-600 transition-colors`}>
                  Kanji Speed Drill
                </h3>
                <p className={`text-xs mt-1.5 ${theme.textSecondary} leading-relaxed`}>
                  Test Onyomi, Kunyomi readings, character meanings, and compound words from all 103 N5 kanji.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400 font-medium">10 mins • 10 Qs</span>
                <button
                  onClick={() => handleStartTest('kanji')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Start Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 3. Vocab Drill */}
            <div className={`rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md flex flex-col justify-between group ${theme.cardClass} ${theme.borderClass}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg border border-blue-100">
                    語
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                    10 Questions
                  </span>
                </div>
                <h3 className={`font-bold text-base ${theme.textPrimary} group-hover:text-blue-600 transition-colors`}>
                  Vocabulary & Context Drill
                </h3>
                <p className={`text-xs mt-1.5 ${theme.textSecondary} leading-relaxed`}>
                  Drill hiragana readings, English definitions, and contextual sentence fill-ins from 800 core words.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400 font-medium">10 mins • 10 Qs</span>
                <button
                  onClick={() => handleStartTest('vocab')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-blue-950/40 dark:text-blue-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Start Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 4. Grammar Drill */}
            <div className={`rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md flex flex-col justify-between group ${theme.cardClass} ${theme.borderClass}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-lg border border-amber-100">
                    文
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                    10 Questions
                  </span>
                </div>
                <h3 className={`font-bold text-base ${theme.textPrimary} group-hover:text-amber-600 transition-colors`}>
                  Grammar & Particles Drill
                </h3>
                <p className={`text-xs mt-1.5 ${theme.textSecondary} leading-relaxed`}>
                  Test particle choices (は, が, に, で, を), verb conjugations, and avoid N5 pitfall traps.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400 font-medium">10 mins • 10 Qs</span>
                <button
                  onClick={() => handleStartTest('grammar')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Start Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 5. Dokkai Drill */}
            <div className={`rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md flex flex-col justify-between group ${theme.cardClass} ${theme.borderClass}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-lg border border-purple-100">
                    読
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100">
                    5 Passages
                  </span>
                </div>
                <h3 className={`font-bold text-base ${theme.textPrimary} group-hover:text-purple-600 transition-colors`}>
                  Reading Dokkai Drill
                </h3>
                <p className={`text-xs mt-1.5 ${theme.textSecondary} leading-relaxed`}>
                  Passage-based reading comprehension from office memos, short stories, and public announcements.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400 font-medium">15 mins • 5 Qs</span>
                <button
                  onClick={() => handleStartTest('dokkai')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-50 hover:bg-purple-100 text-purple-700 dark:bg-purple-950/40 dark:text-purple-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Start Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* 6. Listening Drill */}
            <div className={`rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md flex flex-col justify-between group ${theme.cardClass} ${theme.borderClass}`}>
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg border border-indigo-100">
                    聴
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                    5 Questions
                  </span>
                </div>
                <h3 className={`font-bold text-base ${theme.textPrimary} group-hover:text-indigo-600 transition-colors`}>
                  Listening Chōkai Drill
                </h3>
                <p className={`text-xs mt-1.5 ${theme.textSecondary} leading-relaxed`}>
                  Task-based, point understanding, and quick response questions with speech synthesis.
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                <span className="text-xs text-stone-400 font-medium">10 mins • 5 Qs</span>
                <button
                  onClick={() => handleStartTest('listening')}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 transition-colors flex items-center gap-1.5"
                >
                  <span>Start Drill</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Past Test History */}
        {pastHistory.length > 0 && (
          <section className={`p-6 rounded-3xl border shadow-xs ${theme.cardClass} ${theme.borderClass}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                  <Award className="w-4 h-4" />
                </div>
                <h2 className={`text-base font-bold ${theme.textPrimary}`}>
                  Recent Test Results & Performance
                </h2>
              </div>
              <span className="text-xs text-stone-400">{pastHistory.length} completed tests</span>
            </div>

            <div className="divide-y divide-stone-100 dark:divide-stone-800 overflow-hidden">
              {pastHistory.slice(0, 5).map((rec) => (
                <div key={rec.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                        rec.passed
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
                      }`}
                    >
                      {rec.passed ? 'PASSED 合格' : 'FAILED 不合格'}
                    </span>
                    <div>
                      <div className={`font-bold ${theme.textPrimary}`}>{rec.modeTitle}</div>
                      <div className="text-stone-400 text-[11px]">{rec.date} • {formatTime(rec.timeSpentSeconds)} elapsed</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-extrabold text-sm text-stone-900 dark:text-stone-100">
                        {rec.totalScore} / {rec.totalQuestions} ({rec.percentage}%)
                      </div>
                      <div className="text-[10px] text-stone-400">Score Accuracy</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  /* ------------------------------------------------------------- */
  /* 2. ACTIVE TEST TAKING VIEW                                    */
  /* ------------------------------------------------------------- */
  if (testState === 'taking' && currentQ) {
    const isChosen = userAnswers[currentIndex] !== undefined;

    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-12 animate-fade-in">
        {/* Test Control Header */}
        <div className={`p-4 sm:p-5 rounded-2xl border shadow-xs flex flex-wrap items-center justify-between gap-4 sticky top-20 z-30 backdrop-blur-md ${theme.cardClass} ${theme.borderClass}`}>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200/50">
                {currentQ.categoryLabel}
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-stone-500 font-semibold">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>
            <div className="text-sm font-extrabold mt-0.5 truncate max-w-sm sm:max-w-md text-stone-900 dark:text-stone-100">
              {testTitle}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Countdown / Elapsed Timer */}
            {isTimed ? (
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold ${
                  timeRemainingSeconds < 120
                    ? 'bg-rose-50 text-rose-700 border-rose-200 animate-pulse'
                    : 'bg-stone-50 text-stone-700 border-stone-200 dark:bg-stone-800 dark:text-stone-200 dark:border-stone-700'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatTime(timeRemainingSeconds)}</span>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border bg-stone-50 text-stone-700 border-stone-200 text-xs font-mono font-bold">
                <Clock className="w-3.5 h-3.5 text-stone-400" />
                <span>{formatTime(elapsedSeconds)}</span>
              </div>
            )}

            {/* Flag / Bookmark button */}
            <button
              onClick={toggleFlagCurrent}
              className={`p-2 rounded-xl border transition-all ${
                isCurrentFlagged
                  ? 'bg-amber-100 text-amber-700 border-amber-300'
                  : 'bg-stone-50 hover:bg-stone-100 text-stone-500 border-stone-200 dark:bg-stone-800 dark:border-stone-700'
              }`}
              title="Flag question for review"
            >
              <Bookmark className={`w-4 h-4 ${isCurrentFlagged ? 'fill-amber-600' : ''}`} />
            </button>

            {/* Leave / Pause Exam with Exit Guard Interception */}
            <button
              type="button"
              onClick={() => {
                requestExit();
              }}
              className="px-3 py-1.5 rounded-xl text-xs font-bold border border-stone-300 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition-colors flex items-center gap-1.5"
              title="Leave or pause test session"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{selectedCategory === 'all' ? 'Pause / Leave Exam' : 'Exit Drill'}</span>
            </button>

            {/* Finish Test Early */}
            <button
              onClick={() => {
                handleSubmitTest();
              }}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition-colors flex items-center gap-1.5"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Submit Test ({answeredCount}/{questions.length})</span>
            </button>
          </div>
        </div>

        {/* Quick Question Jumper Bar */}
        <div className={`p-3 rounded-2xl border shadow-2xs overflow-x-auto no-scrollbar flex items-center gap-1.5 ${theme.cardClass} ${theme.borderClass}`}>
          {questions.map((q, idx) => {
            const isAnswered = userAnswers[idx] !== undefined;
            const isCurrent = idx === currentIndex;
            const isFlagged = flaggedQuestions[idx];

            let badgeStyle = 'bg-stone-100 text-stone-600 hover:bg-stone-200 dark:bg-stone-800 dark:text-stone-400';
            if (isCurrent) {
              badgeStyle = 'bg-rose-600 text-white ring-2 ring-rose-400/50 font-bold';
            } else if (isAnswered) {
              badgeStyle = 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300 font-semibold';
            }

            return (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-8 h-8 rounded-lg text-xs flex items-center justify-center shrink-0 transition-all relative ${badgeStyle}`}
              >
                {idx + 1}
                {isFlagged && (
                  <span className="w-2 h-2 rounded-full bg-amber-500 absolute -top-0.5 -right-0.5 ring-1 ring-white" />
                )}
              </button>
            );
          })}
        </div>

        {/* Question Presentation Card */}
        <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 ${theme.cardClass} ${theme.borderClass}`}>
          {/* Dokkai Passage Display (If Reading Question) */}
          {currentQ.category === 'dokkai' && currentQ.passageText && (
            <div className="p-5 rounded-2xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/50 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-purple-700 dark:text-purple-300">
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4" />
                  <span>
                    Reading Passage:{' '}
                    <FuriganaText
                      text={currentQ.passageTitleFurigana || currentQ.passageTitle || ''}
                      japanese={currentQ.passageTitle}
                    />
                  </span>
                </span>
                {currentQ.audioText && (
                  <button
                    onClick={() => speakJapanese(currentQ.audioText || '')}
                    className="p-1 rounded bg-purple-100 dark:bg-purple-900/50 hover:bg-purple-200 text-purple-800 flex items-center gap-1 text-[11px]"
                  >
                    <Volume2 className="w-3.5 h-3.5" /> Listen Passage
                  </button>
                )}
              </div>
              <div className="text-sm font-jp leading-relaxed text-stone-800 dark:text-stone-200 bg-white/80 dark:bg-stone-900/80 p-4 rounded-xl border border-purple-100 dark:border-purple-800 whitespace-pre-line">
                <FuriganaText
                  text={currentQ.furiganaPassage || currentQ.passageText}
                  japanese={currentQ.passageText}
                />
              </div>
            </div>
          )}

          {/* Question Text */}
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg sm:text-xl font-bold font-jp leading-snug text-stone-900 dark:text-stone-100">
                <FuriganaText
                  text={currentQ.questionFurigana || currentQ.questionText}
                  japanese={currentQ.questionText}
                />
              </h3>
              {currentQ.audioText && (
                <button
                  type="button"
                  onClick={() => speakJapanese(currentQ.audioText || '')}
                  className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 dark:bg-stone-800 dark:hover:bg-stone-700 text-rose-600 shrink-0"
                  title="Listen to Japanese pronunciation"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {currentQ.subPrompt && (
              <div className={`p-3 rounded-xl border font-jp text-sm ${
                theme.id === 'indigo'
                  ? 'bg-[#0B1329]/70 border-[#1E305C] text-slate-200'
                  : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
              }`}>
                <FuriganaText
                  text={currentQ.subPromptFurigana || currentQ.subPrompt}
                  japanese={currentQ.subPrompt}
                />
              </div>
            )}
          </div>

          {/* Multiple Choice Options (A, B, C, D) */}
          <div className="grid grid-cols-1 gap-3 pt-2">
            {currentQ.options.map((opt, optIdx) => {
              const isSelected = userAnswers[currentIndex] === optIdx;
              return (
                <button
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`p-4 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                    isSelected
                      ? 'bg-rose-50 border-rose-500 text-rose-950 dark:bg-rose-950/40 dark:border-rose-500 dark:text-rose-100 shadow-xs ring-1 ring-rose-500'
                      : 'border-stone-200 dark:border-stone-700 hover:border-stone-400 hover:bg-stone-50 dark:hover:bg-stone-800/60 text-stone-800 dark:text-stone-200'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs font-mono transition-colors ${
                        isSelected
                          ? 'bg-rose-600 text-white'
                          : theme.id === 'indigo'
                          ? 'bg-[#1E305C] text-slate-200 group-hover:bg-[#283E73]'
                          : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 group-hover:bg-stone-200'
                      }`}
                    >
                      {String.fromCharCode(65 + optIdx)}
                    </span>
                    <span className="font-jp text-sm sm:text-base font-semibold">
                      <FuriganaText
                        text={currentQ.optionsFurigana?.[optIdx] || opt}
                        japanese={opt}
                      />
                    </span>
                  </div>

                  {isSelected && (
                    <CheckCircle2 className="w-5 h-5 text-rose-600 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Bottom Question Controls */}
          <div className="pt-6 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2 rounded-xl text-xs font-bold border border-stone-200 dark:border-stone-700 disabled:opacity-30 disabled:cursor-not-allowed flex items-center gap-1 text-stone-700 dark:text-stone-300"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            {currentIndex < questions.length - 1 ? (
              <button
                onClick={() => setCurrentIndex((prev) => prev + 1)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition-colors flex items-center gap-1.5"
              >
                <span>Next Question</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmitTest}
                className="px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-colors flex items-center gap-1.5"
              >
                <span>Submit & View Scores</span>
                <Check className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  /* ------------------------------------------------------------- */
  /* 3. TEST SCORE & COMPREHENSIVE RESULT SCREEN                   */
  /* ------------------------------------------------------------- */
  if (testState === 'result' && testResult) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 pb-12 animate-fade-in">
        {/* Grand Score Card */}
        <section className={`p-8 rounded-3xl border shadow-sm relative overflow-hidden text-center space-y-6 ${theme.cardClass} ${theme.borderClass}`}>
          <div className="flex flex-col items-center justify-center space-y-3">
            {testResult.passed ? (
              <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 flex items-center justify-center border-4 border-emerald-300 dark:border-emerald-700 shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>
            ) : (
              <div className="w-20 h-20 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-600 flex items-center justify-center border-4 border-rose-300 dark:border-rose-700 shadow-md">
                <RotateCcw className="w-10 h-10" />
              </div>
            )}

            <div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider ${
                  testResult.passed
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/40 dark:text-rose-300'
                }`}
              >
                {testResult.passed ? 'PASSED • 合格' : 'NOT PASSED • 再挑戦'}
              </span>

              <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight mt-2 ${theme.textPrimary}`}>
                {testResult.modeTitle}
              </h2>

              <p className={`text-xs sm:text-sm mt-1 max-w-lg mx-auto ${theme.textSecondary}`}>
                {testResult.passed
                  ? 'Congratulations! You satisfied both the overall ≥60% passing benchmark and individual sectional thresholds.'
                  : 'Keep reviewing your weak areas! An official JLPT N5 pass requires ≥60% overall and at least 30% in each section.'}
              </p>
            </div>

            {/* Big Score Callout */}
            <div className={`p-6 rounded-2xl border flex flex-wrap items-center justify-center gap-8 text-center min-w-[280px] ${
              theme.id === 'indigo'
                ? 'bg-[#0B1329]/70 border-[#1E305C]'
                : 'bg-stone-50 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700'
            }`}>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-stone-900 dark:text-stone-100">
                  {testResult.totalScore} / {testResult.totalQuestions}
                </div>
                <div className="text-xs text-stone-500 font-semibold mt-0.5">Total Questions Correct</div>
              </div>

              <div className="h-10 w-px bg-stone-200 dark:bg-stone-700 hidden sm:block" />

              <div>
                <div className={`text-3xl sm:text-4xl font-extrabold ${testResult.passed ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {testResult.percentage}%
                </div>
                <div className="text-xs text-stone-500 font-semibold mt-0.5">Accuracy Rate</div>
              </div>

              <div className="h-10 w-px bg-stone-200 dark:bg-stone-700 hidden sm:block" />

              <div>
                <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 dark:text-blue-400">
                  {formatTime(testResult.timeSpentSeconds)}
                </div>
                <div className="text-xs text-stone-500 font-semibold mt-0.5">Time Spent</div>
              </div>
            </div>
          </div>

          {/* Sectional Breakdown Grid */}
          <div className="space-y-3 pt-4 border-t border-stone-100 dark:border-stone-800 text-left">
            <h3 className={`text-sm font-bold ${theme.textPrimary}`}>
              Section-by-Section Performance Breakdown
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {/* Kanji Section Score */}
              {testResult.sectionBreakdown.kanji && (
                <div className="p-4 rounded-xl bg-rose-50/50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/50">
                  <div className="flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-300 mb-1">
                    <span>漢字 Kanji</span>
                    <span>{testResult.sectionBreakdown.kanji.score} / {testResult.sectionBreakdown.kanji.total}</span>
                  </div>
                  <div className="text-xl font-extrabold text-rose-600">
                    {testResult.sectionBreakdown.kanji.pct}%
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-rose-200/50 dark:bg-rose-900/50 mt-2 overflow-hidden">
                    <div
                      className="h-full bg-rose-600 rounded-full"
                      style={{ width: `${testResult.sectionBreakdown.kanji.pct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Vocab Section Score */}
              {testResult.sectionBreakdown.vocab && (
                <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/50">
                  <div className="flex items-center justify-between text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">
                    <span>語彙 Vocabulary</span>
                    <span>{testResult.sectionBreakdown.vocab.score} / {testResult.sectionBreakdown.vocab.total}</span>
                  </div>
                  <div className="text-xl font-extrabold text-blue-600">
                    {testResult.sectionBreakdown.vocab.pct}%
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-blue-200/50 dark:bg-blue-900/50 mt-2 overflow-hidden">
                    <div
                      className="h-full bg-blue-600 rounded-full"
                      style={{ width: `${testResult.sectionBreakdown.vocab.pct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Grammar Section Score */}
              {testResult.sectionBreakdown.grammar && (
                <div className="p-4 rounded-xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/50">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-700 dark:text-amber-300 mb-1">
                    <span>文法 Grammar</span>
                    <span>{testResult.sectionBreakdown.grammar.score} / {testResult.sectionBreakdown.grammar.total}</span>
                  </div>
                  <div className="text-xl font-extrabold text-amber-600">
                    {testResult.sectionBreakdown.grammar.pct}%
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-amber-200/50 dark:bg-amber-900/50 mt-2 overflow-hidden">
                    <div
                      className="h-full bg-amber-600 rounded-full"
                      style={{ width: `${testResult.sectionBreakdown.grammar.pct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Dokkai Section Score */}
              {testResult.sectionBreakdown.dokkai && (
                <div className="p-4 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/50">
                  <div className="flex items-center justify-between text-xs font-bold text-purple-700 dark:text-purple-300 mb-1">
                    <span>読解 Reading</span>
                    <span>{testResult.sectionBreakdown.dokkai.score} / {testResult.sectionBreakdown.dokkai.total}</span>
                  </div>
                  <div className="text-xl font-extrabold text-purple-600">
                    {testResult.sectionBreakdown.dokkai.pct}%
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-purple-200/50 dark:bg-purple-900/50 mt-2 overflow-hidden">
                    <div
                      className="h-full bg-purple-600 rounded-full"
                      style={{ width: `${testResult.sectionBreakdown.dokkai.pct}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => handleStartTest(selectedCategory)}
              className="px-6 py-2.5 rounded-xl font-bold text-xs bg-rose-600 hover:bg-rose-700 text-white shadow-xs transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Drill (New Questions)</span>
            </button>

            <button
              onClick={() => setTestState('lobby')}
              className="px-5 py-2.5 rounded-xl font-bold text-xs border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-300 transition-all"
            >
              Choose Another Test Mode
            </button>
          </div>
        </section>

        {/* Detailed Question-by-Question Review */}
        <section className={`p-6 sm:p-8 rounded-3xl border shadow-xs space-y-6 ${theme.cardClass} ${theme.borderClass}`}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className={`text-lg font-bold ${theme.textPrimary}`}>
                Detailed Answer & Explanations Review
              </h3>
              <p className={`text-xs ${theme.textSecondary}`}>
                Review each question with correct answers, distractor analyses, and master directly to your progress tracker.
              </p>
            </div>

            {/* Filter Tabs */}
            <div className={`flex items-center gap-1 p-1 rounded-xl border self-start sm:self-auto text-xs ${
              theme.id === 'indigo'
                ? 'bg-[#0B1329]/80 border-[#1E305C]'
                : 'bg-stone-100 dark:bg-stone-800 border-stone-200 dark:border-stone-700'
            }`}>
              <button
                onClick={() => setReviewFilter('all')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  reviewFilter === 'all'
                    ? `${theme.cardClass} ${theme.textPrimary} shadow-2xs`
                    : theme.id === 'indigo'
                    ? 'text-slate-300 hover:text-white'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                All ({questions.length})
              </button>

              <button
                onClick={() => setReviewFilter('incorrect')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  reviewFilter === 'incorrect'
                    ? 'bg-rose-600 text-white shadow-2xs'
                    : 'text-rose-600 hover:text-rose-700'
                }`}
              >
                Incorrect Only ({testResult.totalQuestions - testResult.totalScore})
              </button>

              <button
                onClick={() => setReviewFilter('correct')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  reviewFilter === 'correct'
                    ? 'bg-emerald-600 text-white shadow-2xs'
                    : 'text-emerald-600 hover:text-emerald-700'
                }`}
              >
                Correct Only ({testResult.totalScore})
              </button>
            </div>
          </div>

          {/* List of Review Questions */}
          <div className="space-y-4">
            {filteredReviewQuestions.map(({ q, idx, chosen, isCorrect }) => {
              return (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl border transition-all ${
                    isCorrect
                      ? 'border-emerald-200/80 bg-emerald-50/20 dark:border-emerald-900/40 dark:bg-emerald-950/10'
                      : 'border-rose-200/80 bg-rose-50/20 dark:border-rose-900/40 dark:bg-rose-950/10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs ${
                          isCorrect
                            ? 'bg-emerald-600 text-white'
                            : 'bg-rose-600 text-white'
                        }`}
                      >
                        {isCorrect ? '✓' : '✕'}
                      </span>
                      <span className="text-xs font-bold text-stone-500">
                        Question {idx + 1} • {q.categoryLabel}
                      </span>
                    </div>

                    {q.audioText && (
                      <button
                        onClick={() => speakJapanese(q.audioText || '')}
                        className={`p-1.5 rounded-lg transition-colors ${
                          theme.id === 'indigo'
                            ? 'bg-[#1E305C] hover:bg-[#283E73] text-slate-200'
                            : 'bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 text-stone-700 dark:text-stone-300'
                        }`}
                        title="Listen to pronunciation"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-rose-600" />
                      </button>
                    )}
                  </div>

                  {/* Passage if Dokkai */}
                  {q.passageText && (
                    <div className={`p-3 my-2 rounded-xl border text-xs font-jp leading-relaxed ${
                      theme.id === 'indigo'
                        ? 'bg-[#0B1329]/80 border-purple-800/70'
                        : 'bg-white dark:bg-stone-900 border-purple-100 dark:border-purple-900'
                    }`}>
                      {q.passageText}
                    </div>
                  )}

                  <div className="font-bold text-sm text-stone-900 dark:text-stone-100 font-jp mt-1">
                    {q.questionText}
                  </div>
                  {q.subPrompt && (
                    <div className="text-xs text-stone-500 font-jp mt-0.5">
                      {q.subPrompt}
                    </div>
                  )}

                  {/* Options Review */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                    {q.options.map((opt, optIdx) => {
                      const isCorrectOpt = optIdx === q.correctOptionIndex;
                      const isUserChosen = optIdx === chosen;

                      let optClass = theme.id === 'indigo'
                        ? 'bg-[#0B1329]/60 border-[#1E305C] text-slate-200'
                        : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300';
                      if (isCorrectOpt) {
                        optClass = 'bg-emerald-100/90 dark:bg-emerald-950/60 border-emerald-400 text-emerald-900 dark:text-emerald-100 font-bold';
                      } else if (isUserChosen && !isCorrect) {
                        optClass = 'bg-rose-100/90 dark:bg-rose-950/60 border-rose-400 text-rose-900 dark:text-rose-100 line-through';
                      }

                      return (
                        <div
                          key={optIdx}
                          className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${optClass}`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="font-mono font-bold text-[10px] opacity-60">
                              {String.fromCharCode(65 + optIdx)}.
                            </span>
                            <span className="font-jp">{opt}</span>
                          </div>
                          {isCorrectOpt && (
                            <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                              Correct Answer
                            </span>
                          )}
                          {isUserChosen && !isCorrectOpt && (
                            <span className="text-[10px] font-bold text-rose-700 dark:text-rose-300">
                              Your Answer
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Detailed Explanation */}
                  <div className={`mt-3 p-3 rounded-xl border text-xs leading-relaxed space-y-1 ${
                    theme.id === 'indigo'
                      ? 'bg-[#0B1329]/80 border-[#1E305C] text-slate-200'
                      : 'bg-white/80 dark:bg-stone-900/80 border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300'
                  }`}>
                    <div className="font-bold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Pedagogical Explanation:</span>
                    </div>
                    <p>{q.explanation}</p>
                  </div>

                  {/* Quick Action: Master to Tracker */}
                  {q.relatedItemId && (
                    <div className="mt-2 flex justify-end">
                      <button
                        onClick={() => {
                          if (q.category === 'kanji') toggleKanjiMastered(q.relatedItemId!);
                          else if (q.category === 'vocab') toggleVocabMastered(q.relatedItemId!);
                          else if (q.category === 'grammar') toggleGrammarCompleted(q.relatedItemId!);
                        }}
                        className="text-[11px] font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Toggle Mastered in Progress Tracker</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return null;
};
