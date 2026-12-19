import React, { useState, useMemo, useEffect, useRef } from 'react';
import { N5_LISTENING_LIST } from '../data/listeningList';
import { ListeningExerciseData, ListeningCategory } from '../types';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useFurigana } from '../context/FuriganaContext';
import { useSessionGuard } from '../context/SessionGuardContext';
import { LessonSelectorBar } from './LessonSelectorBar';
import { FuriganaText } from '../utils/furigana';
import {
  globalChokaiPlayer,
  speakJapanese,
  ChokaiPlaybackItem,
  PLAYBACK_SPEED_OPTIONS,
  getAudioSupportStatus,
  subscribeVoicesChanged,
  AudioSupportStatus,
} from '../utils/audio';
import {
  Headphones,
  Play,
  Square,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Code2,
  BookOpen,
  Award,
  Sparkles,
  Layers,
  ArrowRight,
  Check,
  Search,
  Sliders,
  User,
  Clock,
  LogOut,
  AlertTriangle
} from 'lucide-react';

export const ListeningModule: React.FC = () => {
  const { user, recordListeningScore } = useAuth();
  const { theme } = useTheme();
  const { furiganaMode, setFuriganaMode } = useFurigana();
  const { registerSession, updateSessionProgress, clearSession, requestExit } = useSessionGuard();

  // Mode: 'browse' (interactive study) | 'drill' (speed test mode)
  const [viewMode, setViewMode] = useState<'browse' | 'drill'>('browse');

  // Filter & Search
  const [selectedLesson, setSelectedLesson] = useState<number | null>(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Active Exercise in browse mode
  const [activeExerciseId, setActiveExerciseId] = useState<string>(N5_LISTENING_LIST[0].exercise_id);
  const [userSelectedOption, setUserSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [showTranscript, setShowTranscript] = useState<boolean>(false);
  const [showSsmlCode, setShowSsmlCode] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [audioStatus, setAudioStatus] = useState<AudioSupportStatus>(() => getAudioSupportStatus());
  const [voiceCheckSettled, setVoiceCheckSettled] = useState<boolean>(false);

  // Audio Playback State
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const [currentPlaybackStep, setCurrentPlaybackStep] = useState<number>(-1);

  // Drill State
  const [drillQuestions, setDrillQuestions] = useState<ListeningExerciseData[]>([]);
  const [drillIndex, setDrillIndex] = useState<number>(0);
  const [drillAnswers, setDrillAnswers] = useState<Record<number, number>>({});
  const [drillAnswered, setDrillAnswered] = useState<boolean>(false);
  const [drillFinished, setDrillFinished] = useState<boolean>(false);

  // Stop audio on unmount & monitor installed ja-JP speech voices
  useEffect(() => {
    const unsubscribe = subscribeVoicesChanged((status) => {
      setAudioStatus(status);
      if (!status.supported || status.voicesLoaded) {
        setVoiceCheckSettled(true);
      }
    });
    const settleTimer = window.setTimeout(() => setVoiceCheckSettled(true), 1200);
    return () => {
      unsubscribe();
      window.clearTimeout(settleTimer);
      globalChokaiPlayer.stop();
    };
  }, []);

  // Filtered exercises
  const filteredExercises = useMemo(() => {
    return N5_LISTENING_LIST.filter((ex) => {
      const matchesLesson = !selectedLesson || ex.lesson_number === selectedLesson;
      const matchesCat = selectedCategory === 'all' || ex.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        ex.context_setup.japanese.toLowerCase().includes(q) ||
        ex.context_setup.english.toLowerCase().includes(q) ||
        ex.question_prompt.japanese.toLowerCase().includes(q) ||
        ex.question_prompt.english.toLowerCase().includes(q) ||
        ex.dialogue_transcript.some((t) => t.japanese.toLowerCase().includes(q) || t.english.toLowerCase().includes(q));

      return matchesLesson && matchesCat && matchesSearch;
    });
  }, [selectedLesson, selectedCategory, searchQuery]);

  const activeExercise: ListeningExerciseData = useMemo(() => {
    return filteredExercises.find((e) => e.exercise_id === activeExerciseId) || filteredExercises[0] || N5_LISTENING_LIST[0];
  }, [filteredExercises, activeExerciseId]);

  // When changing exercise, reset local answer state
  const handleSelectExercise = (id: string) => {
    globalChokaiPlayer.stop();
    setIsPlayingAudio(false);
    setCurrentPlaybackStep(-1);
    setActiveExerciseId(id);
    setUserSelectedOption(null);
    setIsAnswerSubmitted(false);
    setShowTranscript(false);
  };

  // Play Full Simulated Examination Audio
  const handlePlayFullAudio = (exercise: ListeningExerciseData) => {
    if (isPlayingAudio) {
      globalChokaiPlayer.stop();
      setIsPlayingAudio(false);
      setCurrentPlaybackStep(-1);
      return;
    }

    const speakerMap = new Map<string, { gender: 'female' | 'male'; role: string }>();
    exercise.audio_metadata.speakers.forEach((s) => {
      speakerMap.set(s.id, { gender: s.gender, role: s.role });
    });

    const items: ChokaiPlaybackItem[] = [];

    // Step 0: Context setup
    items.push({
      speakerId: 'narrator',
      gender: 'female',
      role: 'Context Announcement',
      text: exercise.context_setup.japanese,
      pauseAfterMs: 1000,
    });

    // Step 1..N: Dialogue turns
    exercise.dialogue_transcript.forEach((turn) => {
      const spk = speakerMap.get(turn.speaker) || { gender: 'female', role: 'Speaker' };
      items.push({
        speakerId: turn.speaker,
        gender: spk.gender,
        role: spk.role,
        text: turn.japanese,
        pauseAfterMs: 650,
      });
    });

    // Final Step: Question prompt
    items.push({
      speakerId: 'question_narrator',
      gender: 'female',
      role: 'Question Prompt',
      text: exercise.question_prompt.japanese,
      pauseAfterMs: 800,
    });

    setIsPlayingAudio(true);
    setCurrentPlaybackStep(0);

    globalChokaiPlayer.playSequence(
      items,
      playbackSpeed,
      (stepIdx) => {
        setCurrentPlaybackStep(stepIdx);
      },
      () => {
        setIsPlayingAudio(false);
        setCurrentPlaybackStep(-1);
      }
    );
  };

  // Play single line
  const handlePlaySingleLine = (text: string, gender: 'female' | 'male' = 'female') => {
    globalChokaiPlayer.stop();
    setIsPlayingAudio(false);
    speakJapanese(text, playbackSpeed, gender);
  };

  // Answer selection
  const handleSelectOption = (optId: number) => {
    if (isAnswerSubmitted) return;
    setUserSelectedOption(optId);
    setIsAnswerSubmitted(true);
    const correctOpt = activeExercise.options.find((o) => o.is_correct);
    const isCorrect = Boolean(correctOpt && optId === correctOpt.option_id);
    recordListeningScore(activeExercise.exercise_id, isCorrect ? 1 : 0, 1);
  };

  // Start 5-question Drill
  const startDrill = () => {
    globalChokaiPlayer.stop();
    setIsPlayingAudio(false);
    // Shuffle and pick 5 questions
    const shuffled = [...N5_LISTENING_LIST].sort(() => 0.5 - Math.random()).slice(0, 5);
    setDrillQuestions(shuffled);
    setDrillIndex(0);
    setDrillAnswers({});
    setDrillAnswered(false);
    setDrillFinished(false);
    setViewMode('drill');

    registerSession({
      session_id: `drill_listening_${Date.now()}`,
      session_type: 'drill',
      module: 'listening',
      total_questions: 5,
      completed_questions: 0,
      elapsed_seconds: 0,
      state: 'active',
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Quit Active Practice Session?",
        modal_body: "You are currently in an active listening drill. Leaving now will discard your current progress. Are you sure you want to quit?",
        confirm_button_label: "Quit Drill",
        cancel_button_label: "Continue Practice",
        action_on_confirm: "DISCARD_AND_REDIRECT",
      },
      onDiscardAndExit: () => {
        globalChokaiPlayer.stop();
        setIsPlayingAudio(false);
        setViewMode('browse');
        setDrillFinished(false);
      },
    });
  };

  const handleSwitchView = (target: 'browse' | 'drill') => {
    if (viewMode === target) return;
    if (viewMode === 'drill' && !drillFinished) {
      requestExit(() => {
        globalChokaiPlayer.stop();
        setIsPlayingAudio(false);
        clearSession();
        setViewMode('browse');
        setDrillFinished(false);
      });
    } else {
      if (target === 'drill') {
        startDrill();
      } else {
        setViewMode('browse');
      }
    }
  };

  const handleDrillOption = (optId: number) => {
    if (drillAnswered) return;
    setDrillAnswers((prev) => ({
      ...prev,
      [drillIndex]: optId,
    }));
    setDrillAnswered(true);
    const currentQ = drillQuestions[drillIndex];
    if (currentQ) {
      const correctOpt = currentQ.options.find((o) => o.is_correct);
      const isCorrect = Boolean(correctOpt && optId === correctOpt.option_id);
      recordListeningScore(currentQ.exercise_id, isCorrect ? 1 : 0, 1);
    }
    updateSessionProgress(drillIndex + 1, 0);
  };

  const nextDrillQuestion = () => {
    globalChokaiPlayer.stop();
    setIsPlayingAudio(false);
    if (drillIndex < drillQuestions.length - 1) {
      setDrillIndex((prev) => prev + 1);
      setDrillAnswered(false);
    } else {
      setDrillFinished(true);
      clearSession();
    }
  };

  const drillScore = useMemo(() => {
    let s = 0;
    drillQuestions.forEach((q, idx) => {
      const chosen = drillAnswers[idx];
      const correctOpt = q.options.find((o) => o.is_correct);
      if (correctOpt && chosen === correctOpt.option_id) s += 1;
    });
    return s;
  }, [drillQuestions, drillAnswers]);

  const categories = [
    { id: 'all', label: 'All 聴解', count: N5_LISTENING_LIST.length },
    { id: 'task_based', label: '課題理解 Task-Based', count: N5_LISTENING_LIST.filter((e) => e.category === 'task_based').length },
    { id: 'point_understanding', label: 'ポイント理解 Point Understanding', count: N5_LISTENING_LIST.filter((e) => e.category === 'point_understanding').length },
    { id: 'verbal_expression', label: '発話表現 Verbal Expressions', count: N5_LISTENING_LIST.filter((e) => e.category === 'verbal_expression').length },
    { id: 'quick_response', label: '即時応答 Quick Response', count: N5_LISTENING_LIST.filter((e) => e.category === 'quick_response').length },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-7xl mx-auto pb-12">
      {/* 1. Header Banner */}
      <section className={`p-6 sm:p-8 rounded-3xl border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 border border-indigo-500/20">
                JLPT N5 Module E • 聴解 Chōkai
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-stone-500 font-semibold flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-indigo-500" />
                Multi-Voice Japanese Audio • {playbackSpeed}x Speed
              </span>
            </div>

            <h1 className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${theme.textPrimary}`}>
              Listening Practice <span className="text-indigo-600 font-jp font-normal text-xl">(聴解)</span>
            </h1>

            <p className={`mt-2 text-xs sm:text-sm max-w-2xl leading-relaxed ${theme.textSecondary}`}>
              Train your Japanese listening comprehension across all four official N5 exam sections: <strong>Task-Based Understanding (課題理解)</strong>, <strong>Point Understanding (ポイント理解)</strong>, <strong>Verbal Expressions (発話表現)</strong>, and <strong>Quick Response (即時応答)</strong>.
            </p>
          </div>

          {/* Quick Actions & Speed Controller */}
          <div className={`flex flex-wrap sm:flex-col gap-2.5 shrink-0 p-3 rounded-2xl border text-xs ${
            theme.isDark
              ? 'bg-stone-800/60 border-stone-700'
              : 'bg-stone-50 border-stone-200'
          }`}>
            {/* Speed Controller */}
            <div className="flex items-center justify-between gap-3">
              <span className={`font-semibold ${theme.textPrimary}`}>Speed:</span>
              <div className={`flex items-center gap-1 p-0.5 rounded-lg text-[10px] ${
                theme.isDark ? 'bg-stone-700' : 'bg-stone-200'
              }`}>
                {PLAYBACK_SPEED_OPTIONS.map((rate) => (
                  <button
                    key={rate}
                    type="button"
                    onClick={() => setPlaybackSpeed(rate)}
                    className={`px-2 py-0.5 rounded font-bold transition-all ${
                      playbackSpeed === rate
                        ? theme.isDark
                          ? 'bg-indigo-600 text-white shadow-2xs'
                          : 'bg-white text-indigo-600 shadow-2xs'
                        : theme.isDark
                        ? 'text-stone-300 hover:text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            </div>

            {/* Furigana Mode Toggle (Synced Globally) */}
            <div className={`flex items-center justify-between gap-3 pt-1 border-t ${theme.id === 'indigo' ? 'border-[#1E305C]' : 'border-stone-200 dark:border-stone-700'}`}>
              <span className="font-semibold text-stone-700 dark:text-stone-300">Furigana:</span>
              <div className={`flex items-center gap-1 p-0.5 rounded-lg text-[10px] ${theme.id === 'indigo' ? 'bg-[#0B1329]/80' : 'bg-stone-200 dark:bg-stone-700'}`}>
                {(['always', 'hover', 'hide'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setFuriganaMode(mode)}
                    className={`px-2 py-0.5 rounded capitalize font-bold transition-all ${
                      furiganaMode === mode
                        ? `${theme.id === 'indigo' ? 'bg-[#1E305C] text-indigo-200' : 'bg-white dark:bg-stone-900 text-indigo-600'} shadow-2xs`
                        : theme.id === 'indigo'
                        ? 'text-slate-300 hover:text-white'
                        : 'text-stone-600 dark:text-stone-400 hover:text-stone-900'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Mode Switcher */}
            <div className={`flex items-center gap-1.5 pt-1 border-t ${theme.id === 'indigo' ? 'border-[#1E305C]' : 'border-stone-200 dark:border-stone-700'}`}>
              <button
                onClick={() => handleSwitchView('browse')}
                className={`flex-1 py-1.5 px-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-1 ${
                  viewMode === 'browse'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : theme.id === 'indigo'
                    ? 'bg-[#0B1329]/80 text-slate-200 border border-[#1E305C]'
                    : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 border border-stone-200 dark:border-stone-700'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Exercises</span>
              </button>
              <button
                onClick={() => handleSwitchView('drill')}
                className={`flex-1 py-1.5 px-2.5 rounded-xl font-bold transition-all flex items-center justify-center gap-1 ${
                  viewMode === 'drill'
                    ? 'bg-indigo-600 text-white shadow-2xs'
                    : theme.id === 'indigo'
                    ? 'bg-[#0B1329]/80 text-indigo-300 border border-[#1E305C]'
                    : 'bg-white dark:bg-stone-900 text-indigo-600 dark:text-indigo-400 border border-stone-200 dark:border-stone-700'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                <span>5-Q Drill</span>
              </button>
            </div>
          </div>
        </div>

        {/* Voice Availability Notice */}
        {!audioStatus.supported && (
          <div className={`mt-4 p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
            theme.isDark
              ? 'bg-rose-950/40 border-rose-800/70 text-rose-200'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}>
            <VolumeX className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              Speech playback is not supported in this browser. You can still complete every exercise by revealing the Japanese transcript below.
            </span>
          </div>
        )}
        {audioStatus.supported && voiceCheckSettled && !audioStatus.hasJapaneseVoice && (
          <div className={`mt-4 p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
            theme.isDark
              ? 'bg-amber-950/40 border-amber-800/70 text-amber-200'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}>
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              No Japanese (<code>ja-JP</code>) speech voice was detected on this device. Audio will fall back to your browser&apos;s default voice — for natural pronunciation, install a Japanese voice pack in your OS/browser settings or reveal the dialogue transcript.
            </span>
          </div>
        )}
      </section>

      {/* 2. MODE A: BROWSE & STUDY EXERCISES */}
      {viewMode === 'browse' && (
        <div className="space-y-6">
          {/* Lesson-wise Curriculum Navigation (10 Lessons × 3 Items) */}
          <LessonSelectorBar
            moduleKey="listening"
            selectedLesson={selectedLesson}
            onSelectLesson={(lesson) => {
              setSelectedLesson(lesson);
              setSelectedCategory('all');
              if (lesson) {
                const match = N5_LISTENING_LIST.find((e) => e.lesson_number === lesson);
                if (match) handleSelectExercise(match.exercise_id);
              }
            }}
            accentColor="indigo"
          />

          {/* Categories & Search */}
          <div className={`p-4 rounded-2xl border shadow-xs space-y-3 ${theme.cardClass} ${theme.borderClass}`}>
            <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 no-scrollbar">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      const matched = N5_LISTENING_LIST.filter(
                        (e) => cat.id === 'all' || e.category === cat.id
                      );
                      if (matched.length > 0) {
                        handleSelectExercise(matched[0].exercise_id);
                      }
                    }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                      selectedCategory === cat.id
                        ? 'bg-indigo-600 text-white shadow-2xs'
                        : theme.id === 'indigo'
                        ? 'bg-[#0B1329]/80 text-slate-200 hover:bg-[#1E305C]'
                        : theme.isDark
                        ? 'bg-stone-800 text-stone-300 hover:bg-stone-700'
                        : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        selectedCategory === cat.id
                          ? 'bg-white/20 text-white'
                          : 'bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300'
                      }`}
                    >
                      {cat.count}
                    </span>
                  </button>
                ))}
              </div>

              {/* Search Box */}
              <div className="relative w-full sm:w-64 shrink-0">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search audio topics..."
                  className={`w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border focus:outline-hidden focus:ring-2 focus:ring-indigo-500 ${
                    theme.id === 'indigo'
                      ? 'bg-[#0B1329]/80 border-[#1E305C] text-white'
                      : theme.isDark
                      ? 'bg-stone-800 border-stone-700 text-white'
                      : 'bg-stone-50 border-stone-200 text-stone-900'
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Main Layout: Left Exercise List + Right Interactive Stage */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Exercises Selector List */}
            <div className="lg:col-span-4 space-y-2.5">
              <div className="text-xs font-bold text-stone-500 uppercase tracking-wider px-1">
                Audio Practice Tracks ({filteredExercises.length}):
              </div>

              <div className="space-y-2 max-h-[620px] overflow-y-auto pr-1">
                {filteredExercises.map((ex, idx) => {
                  const isSelected = ex.exercise_id === activeExercise.exercise_id;
                  const categoryName =
                    ex.category === 'task_based'
                      ? '課題理解'
                      : ex.category === 'point_understanding'
                      ? 'ポイント理解'
                      : ex.category === 'verbal_expression'
                      ? '発話表現'
                      : '即時応答';

                  return (
                    <button
                      key={ex.exercise_id}
                      onClick={() => handleSelectExercise(ex.exercise_id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 ${
                        isSelected
                          ? 'border-indigo-600 ring-2 ring-indigo-500/20 shadow-xs ' +
                            (theme.isDark ? 'bg-indigo-950/40 text-white' : 'bg-indigo-50/70 text-indigo-950')
                          : theme.id === 'indigo'
                          ? 'bg-[#131F3F] border-[#1E305C] hover:bg-[#1E305C]/60 text-slate-100'
                          : theme.isDark
                          ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800 text-stone-200'
                          : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-800'
                      }`}
                    >
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected
                            ? 'bg-indigo-600 text-white'
                            : 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                        }`}
                      >
                        {idx + 1}
                      </div>

                      <div className="space-y-1 overflow-hidden flex-1">
                        <div className="flex items-center justify-between gap-1 text-[11px]">
                          <span className="font-bold text-indigo-600 dark:text-indigo-400 font-jp">
                            {categoryName}
                          </span>
                          <span className="text-[10px] text-stone-400">
                            {ex.audio_metadata.speakers.length} Speaker(s)
                          </span>
                        </div>

                        <div className="text-xs font-semibold truncate font-jp">
                          {ex.context_setup.japanese}
                        </div>

                        <p className="text-[11px] text-stone-500 truncate">
                          {ex.question_prompt.english}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Audio Stage & Player */}
            <div className="lg:col-span-8 space-y-6">
              <div className={`p-6 sm:p-8 rounded-3xl border shadow-sm space-y-6 ${theme.cardClass} ${theme.borderClass}`}>
                {/* Stage Header */}
                <div className="flex items-center justify-between gap-4 border-b pb-4 border-stone-200 dark:border-stone-700">
                  <div className="space-y-1">
                    <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                      {activeExercise.category.replace('_', ' ')}
                    </span>
                    <h2 className={`text-lg sm:text-xl font-extrabold ${theme.textPrimary}`}>
                      JLPT N5 Listening Exercise
                    </h2>
                  </div>

                  {/* SSML Code Toggle */}
                  <button
                    onClick={() => setShowSsmlCode(!showSsmlCode)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                    title="View Raw SSML Voice Script"
                  >
                    <Code2 className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{showSsmlCode ? 'Hide SSML' : 'View SSML'}</span>
                  </button>
                </div>

                {/* SSML Code Drawer */}
                {showSsmlCode && (
                  <div className="p-4 rounded-2xl bg-stone-900 text-stone-100 font-mono text-xs space-y-2 overflow-x-auto border border-stone-800">
                    <div className="flex items-center justify-between text-[11px] text-stone-400">
                      <span>Neural2 SSML Engine Payload:</span>
                      <span className="text-emerald-400">Rate: {activeExercise.audio_metadata.speech_rate}x</span>
                    </div>
                    <pre className="text-indigo-300 whitespace-pre-wrap leading-relaxed select-all">
                      {activeExercise.ssml_audio_script}
                    </pre>
                  </div>
                )}

                {/* 1. Master Audio Deck */}
                <div className={`p-5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isPlayingAudio
                    ? 'bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-300 dark:border-indigo-800'
                    : theme.id === 'indigo'
                    ? 'bg-[#0B1329]/70 border-[#1E305C]'
                    : 'bg-stone-50 dark:bg-stone-800/40 border-stone-200 dark:border-stone-700'
                }`}>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => handlePlayFullAudio(activeExercise)}
                      className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-md transition-all hover:scale-105 active:scale-95 shrink-0 ${
                        isPlayingAudio
                          ? 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/30'
                          : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/30'
                      }`}
                      title={isPlayingAudio ? 'Stop Audio' : 'Play Exam Dialogue Audio'}
                    >
                      {isPlayingAudio ? (
                        <Square className="w-6 h-6 fill-white" />
                      ) : (
                        <Play className="w-6 h-6 fill-white ml-0.5" />
                      )}
                    </button>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-stone-900 dark:text-stone-100">
                          {isPlayingAudio ? 'Playing Dialogue Audio...' : 'Official Audio Simulation'}
                        </span>
                        {isPlayingAudio && (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 dark:text-indigo-400 animate-pulse">
                            <Headphones className="w-3.5 h-3.5" />
                            <span>ON AIR</span>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-stone-500 mt-0.5">
                        Voice Actors:{' '}
                        {activeExercise.audio_metadata.speakers
                          .map((s) => `${s.role} (${s.voice_name})`)
                          .join(', ')}
                      </p>
                    </div>
                  </div>

                  {/* Audio Controls */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => {
                        globalChokaiPlayer.stop();
                        setIsPlayingAudio(false);
                        setCurrentPlaybackStep(-1);
                      }}
                      className="p-2.5 rounded-xl border border-stone-200 dark:border-stone-700 hover:bg-stone-100 dark:hover:bg-stone-700 text-stone-600 dark:text-stone-300 transition-colors"
                      title="Reset Audio Playback"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handlePlayFullAudio(activeExercise)}
                      className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isPlayingAudio ? 'Stop' : 'Play All'}</span>
                    </button>
                  </div>
                </div>

                {/* 2. Context Setup Box */}
                <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-200/70 dark:border-amber-900/40 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-300">
                    <span className="flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5" />
                      Situation Setup (状況):
                    </span>
                    <button
                      onClick={() => handlePlaySingleLine(activeExercise.context_setup.japanese, 'female')}
                      className="text-amber-700 hover:text-amber-800 flex items-center gap-1"
                      title="Listen setup"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Listen</span>
                    </button>
                  </div>
                  <div className="text-base sm:text-lg font-jp font-semibold text-stone-900 dark:text-stone-100">
                    <FuriganaText
                      text={activeExercise.context_setup.furigana}
                      japanese={activeExercise.context_setup.japanese}
                    />
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 italic">
                    "{activeExercise.context_setup.english}"
                  </p>
                </div>

                {/* 3. Question Prompt Box */}
                <div className="p-4 rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-200/70 dark:border-indigo-900/40 space-y-1">
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-800 dark:text-indigo-300">
                    <span>Question Prompt (質問):</span>
                    <button
                      onClick={() => handlePlaySingleLine(activeExercise.question_prompt.japanese, 'female')}
                      className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
                      title="Listen question"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Listen</span>
                    </button>
                  </div>
                  <div className="text-base sm:text-lg font-jp font-bold text-stone-900 dark:text-stone-100">
                    <FuriganaText
                      text={activeExercise.question_prompt.furigana}
                      japanese={activeExercise.question_prompt.japanese}
                    />
                  </div>
                  <p className="text-xs text-stone-600 dark:text-stone-400 italic">
                    "{activeExercise.question_prompt.english}"
                  </p>
                </div>

                {/* 4. Multiple Choice Options */}
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-500">
                    Select the Correct Answer (正しい答えを選んでください):
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeExercise.options.map((opt) => {
                      const isSelected = userSelectedOption === opt.option_id;
                      let btnStyle = theme.id === 'indigo'
                        ? 'bg-[#0B1329]/60 border-[#1E305C] text-slate-100 hover:bg-[#1E305C]/60'
                        : theme.isDark
                        ? 'bg-stone-800 border-stone-700 text-stone-200 hover:bg-stone-750'
                        : 'bg-stone-50 border-stone-200 text-stone-900 hover:bg-stone-100';

                      if (isAnswerSubmitted) {
                        if (opt.is_correct) {
                          btnStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold dark:bg-emerald-950/60 dark:text-emerald-200 dark:border-emerald-700';
                        } else if (isSelected) {
                          btnStyle = 'bg-rose-100 border-rose-300 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-700';
                        }
                      }

                      return (
                        <button
                          key={opt.option_id}
                          onClick={() => handleSelectOption(opt.option_id)}
                          className={`p-4 rounded-2xl border text-sm font-jp font-semibold text-left transition-all flex items-center justify-between ${btnStyle}`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                              {opt.option_id}
                            </span>
                            <span>
                              <FuriganaText
                                text={opt.furigana || opt.japanese || opt.text}
                                japanese={opt.japanese || opt.text}
                              />
                            </span>
                          </div>

                          {isAnswerSubmitted && opt.is_correct && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          )}
                          {isAnswerSubmitted && isSelected && !opt.is_correct && (
                            <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Transcript Reveal Drawer (Simulating Exam Condition) */}
                <div className="pt-2 border-t border-stone-200 dark:border-stone-700 space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => setShowTranscript(!showTranscript)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-stone-200 dark:border-stone-700 text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-colors"
                    >
                      {showTranscript ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{showTranscript ? 'Hide Dialogue Transcript' : 'Reveal Dialogue Transcript (スクリプト表示)'}</span>
                    </button>

                    <span className="text-[11px] text-stone-400">
                      Tip: Listen without transcript first!
                    </span>
                  </div>

                  {showTranscript && (
                    <div className={`p-4 rounded-2xl border space-y-3 animate-fade-in ${
                      theme.id === 'indigo'
                        ? 'bg-[#0B1329]/70 border-[#1E305C]'
                        : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700'
                    }`}>
                      <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                        Dialogue Turn-by-Turn Transcript:
                      </div>

                      <div className="space-y-3">
                        {activeExercise.dialogue_transcript.map((turn, tIdx) => {
                          const spkMeta = activeExercise.audio_metadata.speakers.find((s) => s.id === turn.speaker);
                          const isFemale = spkMeta ? spkMeta.gender === 'female' : true;

                          return (
                            <div
                              key={tIdx}
                              className={`p-3.5 rounded-xl border transition-colors space-y-1.5 ${
                                currentPlaybackStep === tIdx + 1
                                  ? 'bg-indigo-100/60 border-indigo-300 dark:bg-indigo-950/60 dark:border-indigo-700 ring-2 ring-indigo-400'
                                  : theme.id === 'indigo'
                                  ? 'bg-[#131F3F] border-[#1E305C]'
                                  : 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700'
                              }`}
                            >
                              <div className="flex items-center justify-between text-xs">
                                <span className="font-bold flex items-center gap-1.5 text-stone-700 dark:text-stone-300">
                                  <User className={`w-3.5 h-3.5 ${isFemale ? 'text-pink-500' : 'text-blue-500'}`} />
                                  <span>{spkMeta ? `${spkMeta.role} (${spkMeta.voice_name})` : turn.speaker}</span>
                                </span>
                                <button
                                  onClick={() => handlePlaySingleLine(turn.japanese, isFemale ? 'female' : 'male')}
                                  className="text-stone-400 hover:text-indigo-600 transition-colors p-1"
                                  title="Listen line"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="text-sm font-jp font-semibold text-stone-900 dark:text-stone-100">
                                <FuriganaText text={turn.furigana} japanese={turn.japanese} />
                              </div>

                              <p className="text-xs text-stone-500 dark:text-stone-400 italic">
                                "{turn.english}"
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 6. Explanation & Key Vocabulary (Revealed after answer) */}
                {isAnswerSubmitted && (
                  <div className={`p-5 rounded-2xl border space-y-4 animate-fade-in ${
                    theme.id === 'indigo'
                      ? 'bg-[#0B1329]/70 border-[#1E305C]'
                      : 'bg-stone-50 dark:bg-stone-800/80 border-stone-200 dark:border-stone-700'
                  }`}>
                    <div className="flex items-center gap-2 font-bold text-sm text-stone-900 dark:text-stone-100">
                      <Sparkles className="w-4 h-4 text-amber-500" />
                      <span>Pedagogical Analysis & Key Vocabulary</span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                      {activeExercise.explanation.summary_english}
                    </p>

                    {/* Key Vocabulary chips */}
                    <div className={`space-y-1.5 pt-2 border-t ${theme.id === 'indigo' ? 'border-[#1E305C]' : 'border-stone-200 dark:border-stone-700'}`}>
                      <div className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">
                        Essential N5 Vocabulary in this dialogue:
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {activeExercise.explanation.key_vocabulary.map((vocab, vIdx) => (
                          <div
                            key={vIdx}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border text-xs ${
                              theme.id === 'indigo'
                                ? 'bg-[#131F3F] border-[#1E305C]'
                                : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-700'
                            }`}
                          >
                            <span className="font-bold font-jp text-indigo-600 dark:text-indigo-400">
                              {vocab.word}
                            </span>
                            <span className="text-[10px] text-stone-400 font-mono">
                              ({vocab.reading})
                            </span>
                            <span className="text-stone-600 dark:text-stone-300">
                              — {vocab.meaning}
                            </span>
                            <button
                              onClick={() => handlePlaySingleLine(vocab.word, 'female')}
                              className="text-stone-400 hover:text-indigo-600"
                              title="Pronounce word"
                            >
                              <Volume2 className="w-3 h-3 ml-0.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. MODE B: SPEED DRILL (5-QUESTION LISTENING EXAM) */}
      {viewMode === 'drill' && drillQuestions.length > 0 && (
        <div className={`max-w-3xl mx-auto p-6 sm:p-8 rounded-3xl border shadow-md space-y-6 ${theme.cardClass} ${theme.borderClass}`}>
          {!drillFinished ? (
            <div className="space-y-6">
              {/* Drill Progress Bar */}
              <div className="flex items-center justify-between text-xs font-semibold text-stone-500 border-b pb-3 border-stone-200 dark:border-stone-700">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 font-bold">
                    Listening Question {drillIndex + 1} of {drillQuestions.length}
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-bold">
                    Score: {drillScore} / {drillQuestions.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    requestExit(() => {
                      globalChokaiPlayer.stop();
                      setIsPlayingAudio(false);
                      setViewMode('browse');
                      setDrillFinished(false);
                    });
                  }}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-stone-300 dark:border-stone-700 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 dark:hover:bg-rose-950/40 text-stone-500 text-xs font-bold transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Exit Drill</span>
                </button>
              </div>

              {/* Drill Question Deck */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800">
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300">
                      Category: {drillQuestions[drillIndex].category.replace('_', ' ')}
                    </span>
                    <h3 className="font-extrabold text-base text-stone-900 dark:text-stone-100 font-jp">
                      {drillQuestions[drillIndex].context_setup.japanese}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <div className={`hidden sm:flex items-center gap-0.5 p-0.5 rounded-lg text-[10px] border ${
                      theme.id === 'indigo'
                        ? 'bg-[#0B1329]/80 border-[#1E305C]'
                        : theme.isDark
                        ? 'bg-stone-900 border-indigo-800'
                        : 'bg-white border-indigo-200'
                    }`}>
                      {PLAYBACK_SPEED_OPTIONS.map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setPlaybackSpeed(rate)}
                          className={`px-1.5 py-0.5 rounded font-bold transition-all ${
                            playbackSpeed === rate
                              ? 'bg-indigo-600 text-white'
                              : theme.isDark
                              ? 'text-stone-300'
                              : 'text-stone-600'
                          }`}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={() => handlePlayFullAudio(drillQuestions[drillIndex])}
                      className={`px-4 py-2 rounded-xl text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5 shrink-0 ${
                        isPlayingAudio ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>{isPlayingAudio ? 'Stop' : 'Play Audio'}</span>
                    </button>
                  </div>
                </div>

                <div className={`p-4 rounded-2xl border space-y-1 ${
                  theme.id === 'indigo'
                    ? 'bg-[#0B1329]/70 border-[#1E305C]'
                    : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700'
                }`}>
                  <div className="text-xs font-bold text-stone-500">Question Prompt (質問):</div>
                  <div className="text-base font-bold font-jp text-stone-900 dark:text-stone-100">
                    <FuriganaText
                      text={drillQuestions[drillIndex].question_prompt.furigana}
                      japanese={drillQuestions[drillIndex].question_prompt.japanese}
                    />
                  </div>
                </div>

                {/* Options */}
                <div className="grid grid-cols-1 gap-2.5">
                  {drillQuestions[drillIndex].options.map((opt) => {
                    const isSelected = drillAnswers[drillIndex] === opt.option_id;
                    let optStyle = theme.id === 'indigo'
                      ? 'bg-[#0B1329]/60 border-[#1E305C] text-slate-100 hover:bg-[#1E305C]/60'
                      : theme.isDark
                      ? 'bg-stone-800 border-stone-700 text-stone-200 hover:bg-stone-750'
                      : 'bg-stone-50 border-stone-200 text-stone-900 hover:bg-stone-100';

                    if (drillAnswered) {
                      if (opt.is_correct) {
                        optStyle = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-bold dark:bg-emerald-950/60 dark:text-emerald-200';
                      } else if (isSelected) {
                        optStyle = 'bg-rose-100 border-rose-300 text-rose-950 dark:bg-rose-950/60 dark:text-rose-200';
                      }
                    }

                    return (
                      <button
                        key={opt.option_id}
                        disabled={drillAnswered}
                        onClick={() => handleDrillOption(opt.option_id)}
                        className={`p-4 rounded-2xl border text-sm font-jp font-semibold text-left transition-all flex items-center justify-between ${optStyle}`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                            {opt.option_id}
                          </span>
                          <span>
                            <FuriganaText
                              text={opt.furigana || opt.japanese || opt.text}
                              japanese={opt.japanese || opt.text}
                            />
                          </span>
                        </div>
                        {drillAnswered && opt.is_correct && (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {drillAnswered && (
                  <div className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                    theme.id === 'indigo'
                      ? 'bg-[#0B1329]/70 border-[#1E305C] text-slate-200'
                      : 'bg-stone-50 dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                  }`}>
                    <span className="font-bold text-stone-900 dark:text-stone-100 block mb-1">
                      Explanation:
                    </span>
                    {drillQuestions[drillIndex].explanation.summary_english}
                  </div>
                )}

                {/* Next Button */}
                {drillAnswered && (
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={nextDrillQuestion}
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-xs transition-colors flex items-center gap-1.5"
                    >
                      <span>{drillIndex < drillQuestions.length - 1 ? 'Next Question →' : 'Finish Drill & View Score'}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Drill Result Screen */
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 rounded-full mx-auto flex items-center justify-center font-extrabold text-3xl shadow-sm border-4 border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                {drillScore}/{drillQuestions.length}
              </div>

              <div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                  drillScore >= 3
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                }`}>
                  {drillScore >= 3 ? 'PASSED (合格) • Great Listening' : 'NEEDS PRACTICE (再挑戦)'}
                </span>

                <h3 className={`text-2xl font-extrabold tracking-tight mt-2 ${theme.textPrimary}`}>
                  Listening Drill Finished!
                </h3>
                <p className={`text-xs mt-1 max-w-sm mx-auto ${theme.textSecondary}`}>
                  You answered {drillScore} out of {drillQuestions.length} questions correctly ({Math.round((drillScore / drillQuestions.length) * 100)}%).
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={startDrill}
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-xs transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Try Another Drill</span>
                </button>

                <button
                  onClick={() => setViewMode('browse')}
                  className={`px-5 py-2.5 rounded-xl border font-bold text-xs transition-colors ${
                    theme.id === 'indigo'
                      ? 'border-[#1E305C] text-slate-200 hover:bg-[#1E305C]/60'
                      : 'border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800'
                  }`}
                >
                  Back to Listening Exercises
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
