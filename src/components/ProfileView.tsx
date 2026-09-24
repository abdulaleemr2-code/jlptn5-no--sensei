import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Flame, 
  Award, 
  Copy, 
  Check, 
  RefreshCw, 
  ShieldCheck, 
  Layers, 
  BookOpen, 
  Languages, 
  FileText,
  Mail,
  Key,
  ExternalLink
} from 'lucide-react';
import { N5_KANJI_LIST } from '../data/kanjiList';
import { N5_VOCAB_LIST } from '../data/vocabList';
import { N5_GRAMMAR_LIST } from '../data/grammarList';
import { N5_DOKKAI_LIST } from '../data/dokkaiList';

interface ProfileViewProps {
  onOpenAuthModal: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onOpenAuthModal }) => {
  const { user, getUserPayloadJSON, resetProgress, resetStreakToDayOne, logout } = useAuth();
  const [copied, setCopied] = useState<boolean>(false);
  const [streakNotice, setStreakNotice] = useState<string | null>(null);

  if (!user) {
    return null;
  }

  const kanjiPct = Math.round((user.progress_tracker.mastered_kanji.length / N5_KANJI_LIST.length) * 100);
  const vocabPct = Math.round((user.progress_tracker.mastered_vocab.length / N5_VOCAB_LIST.length) * 100);
  const grammarPct = Math.round((user.progress_tracker.completed_grammar.length / N5_GRAMMAR_LIST.length) * 100);
  const dokkaiCount = Object.keys(user.progress_tracker.dokkai_scores).length;
  const dokkaiPct = Math.round((dokkaiCount / N5_DOKKAI_LIST.length) * 100);

  const handleCopyJSON = () => {
    navigator.clipboard.writeText(getUserPayloadJSON());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResetStreak = async () => {
    await resetStreakToDayOne();
    setStreakNotice('Streak calibrated to Day 1!');
    setTimeout(() => setStreakNotice(null), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-20 h-20 rounded-3xl bg-rose-100 border-2 border-rose-200 flex items-center justify-center text-rose-700 font-extrabold text-3xl shadow-inner">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
                {user.name}
              </h1>
              <span className="px-3 py-1 text-xs font-bold bg-rose-600 text-white rounded-full">
                Level {user.jlpt_level}
              </span>
            </div>
            <p className="text-sm text-stone-500 mt-1">{user.email}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Auth: {user.auth_provider.toUpperCase()}
              </span>
              <span className="text-xs text-stone-400 font-mono">
                ID: {user.user_id}
              </span>
            </div>
          </div>
        </div>

        {/* Daily Streak Card */}
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm shrink-0">
              <Flame className="w-7 h-7 fill-white" />
            </div>
            <div>
              <div className="text-2xl font-extrabold text-amber-900 leading-none flex items-center gap-2">
                <span>{user.streak_count} {user.streak_count === 1 ? 'Day' : 'Days'}</span>
                {user.streak_count === 1 && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-900 border border-amber-300">
                    Day 1 Learner
                  </span>
                )}
              </div>
              <div className="text-xs font-bold text-amber-700 uppercase tracking-wider mt-1">
                Active Study Streak
              </div>
              <div className="text-[11px] text-amber-800/80">
                Last Active: {user.last_active_date}
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1.5 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-amber-200/60">
            <button
              onClick={handleResetStreak}
              className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white hover:bg-amber-100/60 text-amber-800 border border-amber-300 shadow-2xs transition-colors flex items-center gap-1.5"
              title="Calibrate streak back to Day 1"
            >
              <RefreshCw className="w-3 h-3 text-amber-600" />
              <span>Set to Day 1</span>
            </button>
            {streakNotice && (
              <span className="text-[11px] font-semibold text-emerald-700 animate-in fade-in">
                {streakNotice}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Progress Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Kanji Card */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              N5 Kanji Mastery
            </span>
            <span className="text-xs font-bold text-stone-900">{kanjiPct}%</span>
          </div>
          <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-rose-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${kanjiPct}%` }}
            />
          </div>
          <div className="text-sm font-semibold text-stone-800 flex justify-between">
            <span>{user.progress_tracker.mastered_kanji.length} Mastered</span>
            <span className="text-stone-400">/ 103 Total</span>
          </div>
        </div>

        {/* Vocab Card */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" />
              N5 Vocabulary
            </span>
            <span className="text-xs font-bold text-stone-900">{vocabPct}%</span>
          </div>
          <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-amber-500 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${vocabPct}%` }}
            />
          </div>
          <div className="text-sm font-semibold text-stone-800 flex justify-between">
            <span>{user.progress_tracker.mastered_vocab.length} Mastered</span>
            <span className="text-stone-400">/ {N5_VOCAB_LIST.length} Core</span>
          </div>
        </div>

        {/* Grammar Card */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 flex items-center gap-1.5">
              <Languages className="w-4 h-4" />
              Grammar Points
            </span>
            <span className="text-xs font-bold text-stone-900">{grammarPct}%</span>
          </div>
          <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-blue-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${grammarPct}%` }}
            />
          </div>
          <div className="text-sm font-semibold text-stone-800 flex justify-between">
            <span>{user.progress_tracker.completed_grammar.length} Completed</span>
            <span className="text-stone-400">/ {N5_GRAMMAR_LIST.length} Lessons</span>
          </div>
        </div>

        {/* Dokkai Card */}
        <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 flex items-center gap-1.5">
              <FileText className="w-4 h-4" />
              Dokkai Reading
            </span>
            <span className="text-xs font-bold text-stone-900">{dokkaiPct}%</span>
          </div>
          <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500"
              style={{ width: `${dokkaiPct}%` }}
            />
          </div>
          <div className="text-sm font-semibold text-stone-800 flex justify-between">
            <span>{dokkaiCount} Passed</span>
            <span className="text-stone-400">/ {N5_DOKKAI_LIST.length} Exercises</span>
          </div>
        </div>
      </div>

      {/* User Payload Schema Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-rose-600" />
              Live User Payload Schema (Deterministic JSON)
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Conforms strictly to User Payload Specification (user_id, email, jlpt_level, progress_tracker, streak_count).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyJSON}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 rounded-xl text-xs font-bold transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied to Clipboard' : 'Copy Payload JSON'}</span>
            </button>
            <button
              onClick={onOpenAuthModal}
              className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold transition-colors border border-stone-200"
            >
              Switch Account
            </button>
            <button
              onClick={() => logout()}
              className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-colors shadow-2xs"
            >
              Log Out
            </button>
          </div>
        </div>

        <div className="relative">
          <pre className="p-5 bg-stone-900 text-stone-100 rounded-2xl text-xs font-mono overflow-x-auto max-h-72 leading-relaxed border border-stone-800">
            {getUserPayloadJSON()}
          </pre>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={resetProgress}
            className="text-xs text-stone-400 hover:text-red-600 transition-colors flex items-center gap-1 font-medium"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset all study progress to initial state
          </button>
        </div>
      </div>
    </div>
  );
};
