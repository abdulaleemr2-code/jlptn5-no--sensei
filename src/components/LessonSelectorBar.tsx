import React from 'react';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { CURRICULUM_INDEX } from '../data/curriculumIndex';
import { CurriculumModuleKey } from '../types';
import { useTheme } from '../context/ThemeContext';

interface LessonSelectorBarProps {
  moduleKey: CurriculumModuleKey;
  selectedLesson: number | null; // null = All items
  onSelectLesson: (lesson: number | null) => void;
  accentColor?: 'rose' | 'amber' | 'emerald' | 'indigo' | 'purple';
}

const ACCENT_STYLES = {
  rose: {
    active: 'bg-rose-600 text-white border-rose-600 shadow-2xs',
    pill: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800',
  },
  amber: {
    active: 'bg-amber-600 text-white border-amber-600 shadow-2xs',
    pill: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800',
  },
  emerald: {
    active: 'bg-emerald-600 text-white border-emerald-600 shadow-2xs',
    pill: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800',
  },
  indigo: {
    active: 'bg-indigo-600 text-white border-indigo-600 shadow-2xs',
    pill: 'bg-indigo-50 text-indigo-800 border-indigo-200 dark:bg-indigo-950/50 dark:text-indigo-300 dark:border-indigo-800',
  },
  purple: {
    active: 'bg-purple-600 text-white border-purple-600 shadow-2xs',
    pill: 'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800',
  },
};

export const LessonSelectorBar: React.FC<LessonSelectorBarProps> = ({
  moduleKey,
  selectedLesson,
  onSelectLesson,
  accentColor = 'rose',
}) => {
  const { theme } = useTheme();
  const lessons = CURRICULUM_INDEX.modules[moduleKey];
  const totals = CURRICULUM_INDEX.totals[moduleKey];
  const accent = ACCENT_STYLES[accentColor];

  const activeMeta = selectedLesson
    ? lessons.find((l) => l.lesson_number === selectedLesson)
    : undefined;

  return (
    <div
      className={`rounded-2xl border p-3 sm:p-4 space-y-2.5 ${theme.cardClass} ${theme.borderClass}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-lg border ${accent.pill}`}>
            <Layers className="w-3.5 h-3.5" />
            <span>{lessons.length} Lessons</span>
          </span>
          <span className={`text-xs font-mono ${theme.textSecondary}`}>
            {activeMeta ? activeMeta.id_range : totals.id_range}
          </span>
          {activeMeta && (
            <span className={`text-xs font-bold ${theme.textPrimary}`}>
              L{activeMeta.lesson_number}: {activeMeta.lesson_title}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onSelectLesson(null)}
            className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              selectedLesson === null
                ? accent.active
                : theme.isDark
                ? 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
                : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-stone-100'
            }`}
          >
            All ({totals.items})
          </button>

          <button
            type="button"
            onClick={() => {
              if (selectedLesson === null) {
                onSelectLesson(1);
              } else {
                onSelectLesson(Math.max(1, selectedLesson - 1));
              }
            }}
            disabled={selectedLesson === 1}
            className={`p-1.5 rounded-xl border transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer ${
              theme.isDark
                ? 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
                : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
            }`}
            title="Previous lesson"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>

          <select
            value={selectedLesson ?? ''}
            onChange={(e) => {
              const v = e.target.value;
              onSelectLesson(v ? Number(v) : null);
            }}
            aria-label={`Select ${moduleKey} lesson`}
            className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold outline-none max-w-[230px] sm:max-w-[290px] ${
              theme.isDark
                ? 'bg-stone-800 border-stone-700 text-stone-100'
                : 'bg-stone-50 border-stone-200 text-stone-800'
            }`}
          >
            <option value="">All Lessons ({totals.items} items)</option>
            {lessons.map((l) => (
              <option key={l.lesson_number} value={l.lesson_number}>
                Lesson {l.lesson_number}: {l.lesson_title} ({l.id_range})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              if (selectedLesson === null) {
                onSelectLesson(1);
              } else {
                onSelectLesson(Math.min(lessons.length, selectedLesson + 1));
              }
            }}
            disabled={selectedLesson === lessons.length}
            className={`p-1.5 rounded-xl border transition-colors disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer ${
              theme.isDark
                ? 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
                : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
            }`}
            title="Next lesson"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
