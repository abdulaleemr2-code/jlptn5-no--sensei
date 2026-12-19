import React from 'react';
import { useSessionGuard } from '../context/SessionGuardContext';
import { useTheme } from '../context/ThemeContext';
import {
  AlertTriangle,
  PauseCircle,
  Play,
  LogOut,
  CheckCircle2,
  Clock,
  HelpCircle,
  Layers,
  RotateCcw,
} from 'lucide-react';

export const ExitGuardModal: React.FC = () => {
  const { activeSession, isGuardModalOpen, modalConfig, handleActionClick, closeGuardModal } = useSessionGuard();
  const { theme } = useTheme();

  if (!isGuardModalOpen || !activeSession || !modalConfig) {
    return null;
  }

  const isMockExam = activeSession.session_type === 'mock_exam';

  const formatElapsed = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const s = sec % 60;
    return `${mins}m ${s < 10 ? '0' : ''}${s}s`;
  };

  const getModuleLabel = (mod: string) => {
    switch (mod) {
      case 'kanji': return 'Kanji (漢字)';
      case 'kana': return 'Kana (仮名)';
      case 'vocab': return 'Vocabulary (語彙)';
      case 'grammar': return 'Grammar (文法)';
      case 'dokkai': return 'Reading (読解)';
      case 'listening': return 'Listening (聴解)';
      default: return 'JLPT N5';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className={`w-full max-w-lg rounded-3xl p-6 sm:p-7 border shadow-2xl transition-all scale-100 ${theme.cardClass} ${theme.borderClass} ${theme.textPrimary}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="exit-modal-title"
      >
        {/* Modal Top Icon & Session Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                isMockExam
                  ? 'bg-amber-100 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 border border-amber-200 dark:border-amber-800'
                  : 'bg-rose-100 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800'
              }`}
            >
              {isMockExam ? (
                <PauseCircle className="w-6 h-6 animate-pulse" />
              ) : (
                <AlertTriangle className="w-6 h-6" />
              )}
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                    isMockExam
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                      : 'bg-rose-100 text-rose-800 dark:bg-rose-900/50 dark:text-rose-300'
                  }`}
                >
                  {isMockExam ? 'Official Mock Exam' : `${getModuleLabel(activeSession.module)} Drill`}
                </span>
                <span className="text-[11px] text-stone-400 font-mono">
                  State: PAUSED
                </span>
              </div>
              <h2 id="exit-modal-title" className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
                {modalConfig.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Modal Body Message */}
        <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-300 mt-2">
          {modalConfig.message}
        </p>

        {/* Active Session Freeze Telemetry Card */}
        <div className={`mt-4 p-3.5 rounded-2xl border flex items-center justify-between text-xs font-medium ${
          theme.id === 'indigo'
            ? 'bg-[#0B1329]/70 border-[#1E305C]'
            : 'bg-stone-50 dark:bg-stone-800/60 border-stone-200 dark:border-stone-700/60'
        }`}>
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
            <Clock className="w-3.5 h-3.5 text-stone-400" />
            <span>Time Elapsed: <strong className="font-mono text-stone-900 dark:text-stone-100">{formatElapsed(activeSession.elapsed_seconds)}</strong></span>
          </div>
          <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300">
            <HelpCircle className="w-3.5 h-3.5 text-stone-400" />
            <span>Questions: <strong className="font-mono text-stone-900 dark:text-stone-100">{activeSession.completed_questions} / {activeSession.total_questions}</strong></span>
          </div>
        </div>

        {/* Dynamic Action Buttons */}
        <div className="mt-6 flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5">
          {modalConfig.actions.map((act) => {
            if (act.action_code === 'RESUME') {
              return (
                <button
                  key={act.action_code}
                  type="button"
                  onClick={() => handleActionClick('RESUME')}
                  className={`w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 ${
                    theme.id === 'indigo'
                      ? 'bg-[#1E305C] hover:bg-[#283E73] text-slate-100'
                      : 'bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-200'
                  }`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{act.label}</span>
                </button>
              );
            }

            if (act.action_code === 'DISCARD_AND_EXIT') {
              return (
                <button
                  key={act.action_code}
                  type="button"
                  onClick={() => handleActionClick('DISCARD_AND_EXIT')}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-rose-600 hover:bg-rose-700 text-white transition-all shadow-sm shadow-rose-600/30 flex items-center justify-center gap-1.5"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{act.label}</span>
                </button>
              );
            }

            if (act.action_code === 'PAUSE_AND_EXIT') {
              return (
                <button
                  key={act.action_code}
                  type="button"
                  onClick={() => handleActionClick('PAUSE_AND_EXIT')}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-sm shadow-amber-600/30 flex items-center justify-center gap-1.5"
                >
                  <PauseCircle className="w-4 h-4" />
                  <span>{act.label}</span>
                </button>
              );
            }

            if (act.action_code === 'SUBMIT_EARLY') {
              return (
                <button
                  key={act.action_code}
                  type="button"
                  onClick={() => handleActionClick('SUBMIT_EARLY')}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-700 text-white transition-all shadow-sm shadow-emerald-600/30 flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{act.label}</span>
                </button>
              );
            }

            return null;
          })}
        </div>
      </div>
    </div>
  );
};
