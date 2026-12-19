import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme, THEMES, ThemeId } from '../context/ThemeContext';
import { ActiveTab } from './Header';
import { LearningActivityChart } from './LearningActivityChart';
import { CURRICULUM_INDEX } from '../data/curriculumIndex';
import { KanjiData, VocabData } from '../types';
import { getDueSrsItems } from '../utils/srs';

const SrsReviewModal = lazy(() =>
  import('./SrsReviewModal').then((m) => ({ default: m.SrsReviewModal }))
);
import {
  Flame,
  BookOpen,
  Languages,
  Layers,
  FileText,
  Sparkles,
  Palette,
  ArrowRight,
  CheckCircle2,
  Trophy,
  Target,
  Clock,
  Compass,
  Zap,
  Volume2,
  Award,
  Headphones,
  SpellCheck
} from 'lucide-react';

interface HomeModuleProps {
  onNavigate: (tab: ActiveTab) => void;
}

export const HomeModule: React.FC<HomeModuleProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { themeId, theme, setThemeId } = useTheme();

  // Progress calculations (uses lightweight index totals so full datasets stay code-split)
  const masteredKanjiCount = user.progress_tracker.mastered_kanji.length;
  const kanjiTotal = CURRICULUM_INDEX.totals.kanji.items;
  const kanjiPct = Math.round((masteredKanjiCount / kanjiTotal) * 100);

  const masteredVocabCount = user.progress_tracker.mastered_vocab.length;
  const vocabTotal = CURRICULUM_INDEX.totals.vocabulary.items;
  const vocabPct = Math.round((masteredVocabCount / vocabTotal) * 100);

  const completedGrammarCount = user.progress_tracker.completed_grammar.length;
  const grammarTotal = CURRICULUM_INDEX.totals.grammar.items;
  const grammarPct = Math.round((completedGrammarCount / grammarTotal) * 100);

  const dokkaiCompletedCount = Object.keys(user.progress_tracker.dokkai_scores).length;
  const dokkaiTotal = CURRICULUM_INDEX.totals.reading.items;
  const dokkaiPct = Math.round((dokkaiCompletedCount / dokkaiTotal) * 100);

  const listeningCompletedCount = Object.keys(user.progress_tracker.listening_scores || {}).length;
  const listeningTotal = CURRICULUM_INDEX.totals.listening.items;
  const listeningPct = Math.round((listeningCompletedCount / listeningTotal) * 100);

  const overallMastery = Math.round(
    ((masteredKanjiCount / kanjiTotal) * 0.22 +
      (masteredVocabCount / vocabTotal) * 0.30 +
      (completedGrammarCount / grammarTotal) * 0.23 +
      (dokkaiCompletedCount / dokkaiTotal) * 0.15 +
      (listeningCompletedCount / listeningTotal) * 0.10) *
      100
  );

  // Daily Kanji & Vocab of the Day (lazy-loaded after initial shell paints)
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
  const [dailyKanji, setDailyKanji] = useState<KanjiData | null>(null);
  const [dailyVocab, setDailyVocab] = useState<VocabData | null>(null);
  const [isFlippedKanji, setIsFlippedKanji] = useState<boolean>(false);
  const [isSrsModalOpen, setIsSrsModalOpen] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    Promise.all([import('../data/kanjiList'), import('../data/vocabList')])
      .then(([kanjiMod, vocabMod]) => {
        if (cancelled) return;
        const kList = kanjiMod.N5_KANJI_LIST;
        const vList = vocabMod.N5_VOCAB_LIST;
        setDailyKanji(kList[dayOfYear % kList.length]);
        setDailyVocab(vList[dayOfYear % vList.length]);
      })
      .catch(() => {
        // Leave null if chunk fails offline before cache warms
      });
    return () => {
      cancelled = true;
    };
  }, [dayOfYear]);

  const dueSrsItems = getDueSrsItems(user.progress_tracker.srsQueue);
  const dueVocabCount = dueSrsItems.filter((i) => i.itemType === 'vocab').length;
  const dueKanjiCount = dueSrsItems.filter((i) => i.itemType === 'kanji').length;
  const dueGrammarCount = dueSrsItems.filter((i) => i.itemType === 'grammar').length;
  const totalSrsCount = Object.keys(user.progress_tracker.srsQueue || {}).length;
  const mockTestHistory = user.progress_tracker.mockTestHistory || [];

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 animate-fade-in">
      {/* 1. HERO BANNER & LEARNER GREETING */}
      <section className={`relative overflow-hidden rounded-3xl p-6 sm:p-10 border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-rose-500/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-12 opacity-5 font-serif text-9xl font-bold select-none pointer-events-none">
          日本語
        </div>

        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 relative z-10">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                JLPT N5 Fluency Engine
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-stone-500 flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-stone-400" />
                Target Exam Level
              </span>
            </div>

            <h1 className={`text-2xl sm:text-4xl font-extrabold tracking-tight ${theme.textPrimary}`}>
              こんにちは、<span className="text-rose-600">{user.name}</span> さん！
            </h1>
            <p className={`mt-2 text-sm sm:text-base max-w-2xl leading-relaxed ${theme.textSecondary}`}>
              Welcome to your dedicated JLPT N5 Master training ground. Master all 103 Kanji, 800 core vocabulary words with pitch accents, 85 grammar points with pitfall explanations, and interactive reading exercises.
            </p>
          </div>

          {/* Quick Streak & Overall Stats Pill */}
          <div className="flex flex-row sm:flex-col gap-3 w-full sm:w-auto shrink-0">
            <div className="grow p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0">
                <Flame className="w-6 h-6 text-amber-500 fill-amber-500 animate-bounce" />
              </div>
              <div>
                <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400">
                  {user.streak_count} {user.streak_count === 1 ? 'Day' : 'Days'}
                </div>
                <div className="text-xs text-stone-500 font-medium">Daily Active Streak</div>
              </div>
            </div>

            <div className="grow p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0">
                <Trophy className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div>
                <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  {overallMastery}%
                </div>
                <div className="text-xs text-stone-500 font-medium">N5 Readiness Score</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Action Cards Grid (Core JLPT N5 Sections) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-6 relative z-10">
          {/* Mock Tests & Drills */}
          <button
            onClick={() => onNavigate('mock_test')}
            className="inline-flex items-center justify-between gap-2 px-4 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 text-white shadow-md shadow-rose-600/25 transition-all hover:scale-[1.02] active:scale-[0.98] w-full"
          >
            <div className="flex items-center gap-2.5">
              <Award className="w-4 h-4 shrink-0" />
              <span>Mock Tests & Drills</span>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>

          {/* Kana (104) */}
          <button
            onClick={() => onNavigate('kana')}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02] active:scale-[0.98] w-full ${
              theme.isDark
                ? 'bg-stone-800 text-white border-stone-700 hover:bg-stone-700'
                : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <SpellCheck className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Kana (仮名 / 104)</span>
            </div>
          </button>

          {/* Kanji (103) */}
          <button
            onClick={() => onNavigate('kanji')}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02] active:scale-[0.98] w-full ${
              theme.isDark
                ? 'bg-stone-800 text-white border-stone-700 hover:bg-stone-700'
                : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Layers className="w-4 h-4 text-rose-500 shrink-0" />
              <span>Kanji (103)</span>
            </div>
          </button>

          {/* Vocab (800) */}
          <button
            onClick={() => onNavigate('vocab')}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02] active:scale-[0.98] w-full ${
              theme.isDark
                ? 'bg-stone-800 text-white border-stone-700 hover:bg-stone-700'
                : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-blue-500 shrink-0" />
              <span>Vocab (800)</span>
            </div>
          </button>

          {/* Grammar (85) */}
          <button
            onClick={() => onNavigate('grammar')}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02] active:scale-[0.98] w-full ${
              theme.isDark
                ? 'bg-stone-800 text-white border-stone-700 hover:bg-stone-700'
                : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Languages className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Grammar (85)</span>
            </div>
          </button>

          {/* Reading (読解 / Dokkai) */}
          <button
            onClick={() => onNavigate('dokkai')}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02] active:scale-[0.98] w-full ${
              theme.isDark
                ? 'bg-stone-800 text-white border-stone-700 hover:bg-stone-700'
                : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FileText className="w-4 h-4 text-purple-500 shrink-0" />
              <span>Reading (読解 / Dokkai)</span>
            </div>
          </button>

          {/* Listening (聴解 / Chōkai) */}
          <button
            onClick={() => onNavigate('listening')}
            className={`inline-flex items-center justify-between sm:justify-start gap-2.5 px-4 py-3 rounded-xl font-bold text-sm border transition-all hover:scale-[1.02] active:scale-[0.98] w-full ${
              theme.isDark
                ? 'bg-stone-800 text-white border-stone-700 hover:bg-stone-700'
                : 'bg-stone-50 text-stone-800 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Headphones className="w-4 h-4 text-indigo-500 shrink-0" />
              <span>Listening (聴解 / Chōkai)</span>
            </div>
          </button>
        </div>
      </section>

      {/* 1.5 DUE FOR REVIEW (SM-2 SRS QUEUE) & RECENT MOCK TEST SUMMARY */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div
          className={`lg:col-span-7 p-5 sm:p-6 rounded-3xl border shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}
        >
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                SM-2 Review Queue
              </span>
              <span className={`text-xs font-mono ${theme.textSecondary}`}>
                {totalSrsCount} tracked
              </span>
            </div>
            <h2 className={`text-lg font-extrabold tracking-tight ${theme.textPrimary}`}>
              {dueSrsItems.length > 0
                ? `${dueSrsItems.length} ${dueSrsItems.length === 1 ? 'Item' : 'Items'} Due for Review`
                : 'No Items Due Right Now'}
            </h2>
            <p className={`text-xs ${theme.textSecondary}`}>
              {dueSrsItems.length > 0
                ? `Vocab: ${dueVocabCount} • Kanji: ${dueKanjiCount} • Grammar: ${dueGrammarCount}`
                : 'Missed Vocab, Kanji, and Grammar quiz items are queued here automatically.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsSrsModalOpen(true)}
            disabled={dueSrsItems.length === 0}
            className="px-5 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 disabled:opacity-45 disabled:cursor-not-allowed text-white font-bold text-sm transition-all flex items-center justify-center gap-2 shrink-0 shadow-sm shadow-rose-600/20"
          >
            <Clock className="w-4 h-4" />
            <span>{dueSrsItems.length > 0 ? `Review Now (${dueSrsItems.length})` : 'All Caught Up'}</span>
          </button>
        </div>

        <div
          className={`lg:col-span-5 p-5 sm:p-6 rounded-3xl border shadow-xs flex flex-col justify-between gap-3 transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}
        >
          <div className="flex items-center justify-between">
            <h3 className={`text-sm font-extrabold flex items-center gap-2 ${theme.textPrimary}`}>
              <Award className="w-4 h-4 text-emerald-500" />
              <span>Recent Mock Tests</span>
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('mock_test')}
              className="text-xs font-bold text-rose-600 hover:text-rose-700"
            >
              Take Test
            </button>
          </div>
          {mockTestHistory.length === 0 ? (
            <p className={`text-xs ${theme.textSecondary}`}>
              Complete a quiz or full mock exam to persist your section breakdown and history here.
            </p>
          ) : (
            <div className="space-y-2">
              {mockTestHistory.slice(0, 2).map((attempt) => (
                <div
                  key={attempt.id}
                  className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs ${
                    theme.isDark ? 'bg-stone-800/60 border-stone-700' : 'bg-stone-50 border-stone-200'
                  }`}
                >
                  <div className="min-w-0">
                    <div className={`font-bold truncate ${theme.textPrimary}`}>{attempt.modeTitle}</div>
                    <div className={`text-[11px] font-mono ${theme.textSecondary}`}>
                      {attempt.date} • {Math.floor(attempt.durationSeconds / 60)}m {attempt.durationSeconds % 60}s
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`font-extrabold font-mono ${attempt.passed ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {attempt.totalScore}/{attempt.totalQuestions} ({attempt.percentage}%)
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. LEARNING ACTIVITY & DAILY STUDY STREAK (RECHARTS) */}
      <LearningActivityChart />

      {/* 3. THEME COLOR SELECTOR (BACKGROUND CUSTOMIZATION) */}
      <section className={`p-6 rounded-3xl border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-500/10 flex items-center justify-center text-rose-600">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className={`text-base font-bold tracking-tight ${theme.textPrimary}`}>
                Background Theme & Aesthetics
              </h2>
              <p className={`text-xs ${theme.textSecondary}`}>
                Select your preferred Japanese learning atmosphere and background canvas
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 border border-stone-200 self-start sm:self-auto">
            Current: <strong className="text-stone-900">{theme.name} ({theme.japanese})</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {(Object.keys(THEMES) as ThemeId[]).map((id) => {
            const t = THEMES[id];
            const isSelected = themeId === id;
            return (
              <button
                key={id}
                onClick={() => setThemeId(id)}
                className={`group relative flex flex-col p-3 rounded-2xl border transition-all text-left ${
                  isSelected
                    ? 'ring-2 ring-rose-500 shadow-md scale-[1.02] border-transparent'
                    : 'border-stone-200/80 hover:border-stone-400/80 hover:scale-[1.01]'
                }`}
                style={{ backgroundColor: t.isDark ? '#1C1C22' : '#FFFFFF' }}
              >
                {/* Color Swatch Preview */}
                <div
                  className="w-full h-12 rounded-xl mb-2.5 border border-stone-200/40 flex items-center justify-between px-3 shadow-inner"
                  style={{ backgroundColor: t.previewColor }}
                >
                  <span
                    className={`font-serif text-base font-bold ${
                      t.isDark ? 'text-white' : 'text-stone-800'
                    }`}
                  >
                    {t.japanese}
                  </span>
                  {isSelected && (
                    <CheckCircle2 className="w-4 h-4 text-rose-600 fill-white" />
                  )}
                </div>

                <span
                  className={`text-xs font-bold leading-none ${
                    t.isDark ? 'text-stone-200' : 'text-stone-800'
                  }`}
                >
                  {t.name}
                </span>
                <span className="text-[10px] text-stone-400 mt-1">
                  {t.isDark ? 'Dark Mode' : 'Light Canvas'}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. SYLLABUS MASTERY BREAKDOWN (4 CORE MODULES) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className={`text-lg font-bold tracking-tight ${theme.textPrimary}`}>
              Complete N5 Core Curriculum
            </h2>
            <p className={`text-xs ${theme.textSecondary}`}>
              Full coverage of all official Japan Foundation & JEES N5 requirements
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {/* Kanji Card */}
          <div
            onClick={() => onNavigate('kanji')}
            className={`cursor-pointer rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 group ${theme.cardClass} ${theme.borderClass}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold text-lg border border-rose-100">
                漢
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
                103 Kanji
              </span>
            </div>
            <h3 className={`font-bold text-sm ${theme.textPrimary} group-hover:text-rose-600 transition-colors`}>
              N5 Kanji Mastery
            </h3>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Stroke orders, Onyomi, Kunyomi, radicals & mnemonics.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-stone-500">Mastered</span>
                <span className="text-rose-600 font-bold">{masteredKanjiCount} / {kanjiTotal} ({kanjiPct}%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full bg-rose-600 rounded-full transition-all duration-500"
                  style={{ width: `${kanjiPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Vocab Card */}
          <div
            onClick={() => onNavigate('vocab')}
            className={`cursor-pointer rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 group ${theme.cardClass} ${theme.borderClass}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-lg border border-blue-100">
                語
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                800 Vocab
              </span>
            </div>
            <h3 className={`font-bold text-sm ${theme.textPrimary} group-hover:text-blue-600 transition-colors`}>
              Core Vocabulary
            </h3>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Group 1/2/3 verbs, i/na adjectives, and pitch accents.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-stone-500">Mastered</span>
                <span className="text-blue-600 font-bold">{masteredVocabCount} / {vocabTotal} ({vocabPct}%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full transition-all duration-500"
                  style={{ width: `${vocabPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Grammar Card */}
          <div
            onClick={() => onNavigate('grammar')}
            className={`cursor-pointer rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 group ${theme.cardClass} ${theme.borderClass}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-lg border border-amber-100">
                文
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
                85 Points
              </span>
            </div>
            <h3 className={`font-bold text-sm ${theme.textPrimary} group-hover:text-amber-600 transition-colors`}>
              85 Grammar Rules
            </h3>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Structure formulas, pitfalls breakdown & polite usage.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-stone-500">Completed</span>
                <span className="text-amber-600 font-bold">{completedGrammarCount} / {grammarTotal} ({grammarPct}%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full bg-amber-600 rounded-full transition-all duration-500"
                  style={{ width: `${grammarPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Dokkai Card */}
          <div
            onClick={() => onNavigate('dokkai')}
            className={`cursor-pointer rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 group ${theme.cardClass} ${theme.borderClass}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold text-lg border border-purple-100">
                読
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-100">
                Reading
              </span>
            </div>
            <h3 className={`font-bold text-sm ${theme.textPrimary} group-hover:text-purple-600 transition-colors`}>
              読解 Dokkai Practice
            </h3>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Short memos, daily stories & information retrieval.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-stone-500">Tested</span>
                <span className="text-purple-600 font-bold">{dokkaiCompletedCount} / {dokkaiTotal} ({dokkaiPct}%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full bg-purple-600 rounded-full transition-all duration-500"
                  style={{ width: `${dokkaiPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Listening Card */}
          <div
            onClick={() => onNavigate('listening')}
            className={`cursor-pointer rounded-2xl p-5 border shadow-xs transition-all hover:shadow-md hover:-translate-y-0.5 group ${theme.cardClass} ${theme.borderClass}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-lg border border-indigo-100">
                聴
              </div>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                Listening
              </span>
            </div>
            <h3 className={`font-bold text-sm ${theme.textPrimary} group-hover:text-indigo-600 transition-colors`}>
              聴解 Chōkai Practice
            </h3>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Task-based, point info, verbal expressions & quick responses.
            </p>
            <div className="mt-4 pt-3 border-t border-stone-100">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-stone-500">Completed</span>
                <span className="text-indigo-600 font-bold">{listeningCompletedCount} / {listeningTotal} ({listeningPct}%)</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${listeningPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DAILY SPOTLIGHT: KANJI & VOCAB OF THE DAY */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Daily Kanji Spotlight */}
        <div className={`p-6 rounded-3xl border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <h3 className={`font-bold text-sm ${theme.textPrimary}`}>
                Kanji of the Day
              </h3>
            </div>
            <button
              onClick={() => setIsFlippedKanji(!isFlippedKanji)}
              className="text-xs text-rose-600 hover:text-rose-700 font-semibold transition-colors"
            >
              {isFlippedKanji ? 'Show Front' : 'Show Mnemonic & Details'}
            </button>
          </div>

          {!dailyKanji ? (
            <div className="flex items-center gap-6 animate-pulse py-2">
              <div className="w-24 h-24 rounded-2xl bg-rose-500/10 border border-rose-500/20 shrink-0" />
              <div className="space-y-2 flex-1">
                <div className="h-5 w-28 rounded bg-stone-500/20" />
                <div className="h-3 w-40 rounded bg-stone-500/15" />
                <div className="h-3 w-32 rounded bg-stone-500/15" />
              </div>
            </div>
          ) : !isFlippedKanji ? (
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-5xl font-serif font-extrabold text-stone-900 shadow-inner">
                {dailyKanji.character}
              </div>
              <div className="space-y-1.5">
                <div className="text-lg font-extrabold text-rose-600">
                  {dailyKanji.english_meaning}
                </div>
                <div className="text-xs text-stone-500">
                  <span className="font-bold text-stone-700">Onyomi:</span>{' '}
                  <span className="font-mono">{dailyKanji.onyomi.join(', ') || '—'}</span>
                </div>
                <div className="text-xs text-stone-500">
                  <span className="font-bold text-stone-700">Kunyomi:</span>{' '}
                  <span className="font-mono">{dailyKanji.kunyomi.join(', ') || '—'}</span>
                </div>
                <div className="text-xs text-stone-400">
                  {dailyKanji.stroke_count} strokes • Radical: {dailyKanji.radical}
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
              <div>
                <strong className="text-stone-800">Mnemonic Story:</strong>
                <p className="text-stone-600 mt-0.5 leading-relaxed">{dailyKanji.mnemonic}</p>
              </div>
              <div className="pt-2 border-t border-stone-200">
                <strong className="text-stone-800">Example Compound:</strong>
                <div className="text-stone-600 mt-0.5">
                  {dailyKanji.compounds[0]?.word} ({dailyKanji.compounds[0]?.reading}) — {dailyKanji.compounds[0]?.meaning}
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-stone-100 flex justify-end">
            <button
              onClick={() => onNavigate('kanji')}
              className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              Browse all 103 Kanji cards <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Daily Vocab Spotlight */}
        <div className={`p-6 rounded-3xl border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <h3 className={`font-bold text-sm ${theme.textPrimary}`}>
                Vocabulary Word of the Day
              </h3>
            </div>
            {dailyVocab && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                {dailyVocab.part_of_speech}
              </span>
            )}
          </div>

          {!dailyVocab ? (
            <div className="space-y-3 animate-pulse py-2">
              <div className="h-8 w-44 rounded bg-stone-500/20" />
              <div className="h-4 w-32 rounded bg-stone-500/15" />
              <div className="h-14 w-full rounded-xl bg-blue-500/10" />
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-baseline gap-3">
                <span className={`text-2xl sm:text-3xl font-extrabold tracking-wide font-sans ${theme.textPrimary}`}>
                  {dailyVocab.word}
                </span>
                <span className={`text-sm font-semibold font-mono ${theme.textSecondary}`}>
                  【{dailyVocab.reading}】
                </span>
                <span className="text-xs px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200">
                  Pitch: {dailyVocab.pitch_accent}
                </span>
              </div>

              <div className={`text-sm font-bold ${theme.isDark ? 'text-blue-300' : 'text-blue-700'}`}>
                {dailyVocab.english_definition}
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-100 text-xs space-y-1">
                <div className="font-semibold text-stone-800">
                  {dailyVocab.example_sentence.japanese}
                </div>
                <div className="text-stone-500">
                  {dailyVocab.example_sentence.english}
                </div>
              </div>
            </div>
          )}

          <div className="mt-5 pt-4 border-t border-stone-100 flex justify-end">
            <button
              onClick={() => onNavigate('vocab')}
              className="text-xs font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Search all 800 Vocab words <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 5. N5 QUICK ACTION SUITE & PEDAGOGICAL TIPS */}
      <section className={`p-6 sm:p-8 rounded-3xl border shadow-xs transition-colors duration-300 ${theme.cardClass} ${theme.borderClass}`}>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h3 className={`font-bold text-base ${theme.textPrimary}`}>
              Speed Drills & AI Practice
            </h3>
            <p className={`text-xs ${theme.textSecondary}`}>
              Targeted study modes designed for maximum N5 exam retention
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate('mock_test')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-rose-950/20 border-rose-900/50 hover:bg-rose-950/30'
                : 'bg-rose-50/50 border-rose-200 hover:bg-rose-50'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-rose-600 text-white flex items-center justify-center font-bold text-sm mb-3">
              <Award className="w-4 h-4" />
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>Full JLPT N5 Mock Exam</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              25 Questions across all 4 sections with timed exam mode and official passing rubrics.
            </p>
          </button>

          <button
            onClick={() => onNavigate('mock_test')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold text-sm mb-3">
              漢
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>Kanji 10-Question Drill</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Test character meanings, Onyomi/Kunyomi readings, and core compound words.
            </p>
          </button>

          <button
            onClick={() => onNavigate('mock_test')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm mb-3">
              語
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>Vocab 10-Question Drill</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Hiragana readings, definitions, and contextual sentence fill-ins.
            </p>
          </button>

          <button
            onClick={() => onNavigate('mock_test')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm mb-3">
              文
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>Grammar 10-Question Drill</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Particle choices, conjugation patterns, and pitfall avoidance tests.
            </p>
          </button>

          <button
            onClick={() => onNavigate('mock_test')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm mb-3">
              読
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>Dokkai Reading Drill</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Comprehension passages from memos, notices, and short everyday stories.
            </p>
          </button>

          <button
            onClick={() => onNavigate('listening')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm mb-3">
              <Headphones className="w-4 h-4" />
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>Listening Chōkai Drill</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Simulated audio dialogue playback with multi-speaker neural voice synthesis.
            </p>
          </button>

          <button
            onClick={() => onNavigate('ai_engine')}
            className={`p-4 rounded-2xl border text-left transition-all hover:scale-[1.01] ${
              theme.isDark
                ? 'bg-stone-800/80 border-stone-700 hover:bg-stone-800'
                : 'bg-stone-50 border-stone-200 hover:bg-stone-100/80'
            }`}
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className={`font-bold text-sm ${theme.textPrimary}`}>AI Practice Engine</div>
            <p className={`text-xs mt-1 ${theme.textSecondary}`}>
              Generate strictly polite Desu/Masu N5 exam questions on demand.
            </p>
          </button>
        </div>
      </section>

      {isSrsModalOpen && (
        <Suspense fallback={null}>
          <SrsReviewModal
            isOpen={isSrsModalOpen}
            onClose={() => setIsSrsModalOpen(false)}
            dueItems={dueSrsItems}
          />
        </Suspense>
      )}
    </div>
  );
};
