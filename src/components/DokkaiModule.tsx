import React, { useState } from 'react';
import { N5_DOKKAI_LIST } from '../data/dokkaiList';
import { DokkaiData } from '../types';
import { useAuth } from '../context/AuthContext';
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
  BookOpen
} from 'lucide-react';

export const DokkaiModule: React.FC = () => {
  const { user, recordDokkaiScore } = useAuth();
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(N5_DOKKAI_LIST[0].exercise_id);
  const [typeFilter, setTypeFilter] = useState<'all' | 'short_memo' | 'short_story' | 'info_retrieval'>('all');
  const [furiganaMode, setFuriganaMode] = useState<'visible' | 'hover' | 'hidden'>('visible');

  // Answers state for current exercise: questionId -> chosenIndex
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const filteredExercises = N5_DOKKAI_LIST.filter((ex) => {
    if (typeFilter === 'all') return true;
    return ex.passage_type === typeFilter;
  });

  const activeExercise: DokkaiData | undefined =
    N5_DOKKAI_LIST.find((e) => e.exercise_id === selectedExerciseId) || filteredExercises[0] || N5_DOKKAI_LIST[0];

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (isSubmitted) return;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
  };

  const handleSubmitExercise = () => {
    if (!activeExercise) return;
    setIsSubmitted(true);

    let score = 0;
    activeExercise.questions.forEach((q) => {
      if (answers[q.question_id] === q.correct_option_index) {
        score += 1;
      }
    });

    recordDokkaiScore(activeExercise.exercise_id, score, activeExercise.questions.length);
  };

  const handleResetExercise = () => {
    setAnswers({});
    setIsSubmitted(false);
  };

  const handleSwitchExercise = (id: string) => {
    setSelectedExerciseId(id);
    setAnswers({});
    setIsSubmitted(false);
  };

  const getPassageBadge = (type: DokkaiData['passage_type']): { label: string; color: string } => {
    switch (type) {
      case 'short_memo':
        return { label: 'Short Memo (30–50 words)', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
      case 'short_story':
        return { label: 'Mid-length Story (80–120 words)', color: 'bg-blue-100 text-blue-800 border-blue-200' };
      case 'info_retrieval':
        return { label: 'Info Retrieval (Notice/Flyer)', color: 'bg-purple-100 text-purple-800 border-purple-200' };
      default:
        return { label: 'Reading Passage', color: 'bg-stone-100 text-stone-800 border-stone-200' };
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
              Module D • Reading Comprehension
            </span>
            <span className="text-xs text-stone-500 font-medium">
              読解 Dokkai Section
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight">
            N5 Reading Practice <span className="text-stone-400 font-normal text-xl font-jp">(読解)</span>
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Memos, emails, short stories, and store notices with detailed answer explanations.
          </p>
        </div>

        <div className="px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs font-semibold text-emerald-800 self-start sm:self-center">
          Passed Tests: {Object.keys(user.progress_tracker.dokkai_scores).length} / {N5_DOKKAI_LIST.length}
        </div>
      </div>

      {/* Filter and Furigana Controls */}
      <div className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Type Filter Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs w-full sm:w-auto">
          <button
            onClick={() => setTypeFilter('all')}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
              typeFilter === 'all'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            All Passages ({N5_DOKKAI_LIST.length})
          </button>
          <button
            onClick={() => setTypeFilter('short_memo')}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
              typeFilter === 'short_memo'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Memos & Emails
          </button>
          <button
            onClick={() => setTypeFilter('short_story')}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
              typeFilter === 'short_story'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Daily Stories
          </button>
          <button
            onClick={() => setTypeFilter('info_retrieval')}
            className={`px-3 py-1 rounded-full whitespace-nowrap transition-all font-medium ${
              typeFilter === 'info_retrieval'
                ? 'bg-purple-600 text-white shadow-xs'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            Info Retrieval
          </button>
        </div>

        {/* Furigana Toggle */}
        <div className="flex items-center gap-1.5 self-end sm:self-center text-xs bg-stone-100 p-1 rounded-xl border border-stone-200">
          <span className="text-[11px] font-semibold text-stone-500 px-2 flex items-center gap-1">
            <Eye className="w-3 h-3" /> Furigana:
          </span>
          <button
            onClick={() => setFuriganaMode('visible')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              furiganaMode === 'visible' ? 'bg-white text-stone-900 shadow-2xs font-bold' : 'text-stone-600'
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
            onClick={() => setFuriganaMode('hidden')}
            className={`px-2.5 py-1 rounded-lg font-medium transition-all ${
              furiganaMode === 'hidden' ? 'bg-white text-stone-900 shadow-2xs font-bold' : 'text-stone-600'
            }`}
          >
            Hide
          </button>
        </div>
      </div>

      {/* Main Grid: Passage Selector + Interactive Reading Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Exercises List */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredExercises.map((ex) => {
            const isSelected = ex.exercise_id === activeExercise?.exercise_id;
            const badge = getPassageBadge(ex.passage_type);
            const userScore = user.progress_tracker.dokkai_scores[ex.exercise_id];

            return (
              <div
                key={ex.exercise_id}
                onClick={() => handleSwitchExercise(ex.exercise_id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-50/70 border-emerald-300 shadow-xs'
                    : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${badge.color}`}>
                    {badge.label}
                  </span>
                  {userScore && (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                      Score: {userScore.score}/{userScore.total}
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-stone-900 text-sm">{ex.title}</h3>
                <p className="text-xs text-stone-500 font-jp truncate mt-1">
                  {ex.passage_text}
                </p>
              </div>
            );
          })}
        </div>

        {/* Right Column: Active Exercise & Question Testing */}
        <div className="lg:col-span-8">
          {activeExercise ? (
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-md space-y-6">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-100">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${getPassageBadge(activeExercise.passage_type).color}`}>
                      {getPassageBadge(activeExercise.passage_type).label}
                    </span>
                    <span className="font-mono text-xs text-stone-400">ID: {activeExercise.exercise_id}</span>
                  </div>
                  <h2 className="text-2xl font-bold text-stone-900 mt-1">
                    {activeExercise.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => speakJapanese(activeExercise.passage_text)}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition-colors self-start sm:self-center"
                >
                  <Volume2 className="w-4 h-4 text-emerald-600" />
                  Read Passage Aloud
                </button>
              </div>

              {/* Japanese Passage Card */}
              <div className="bg-stone-50/80 p-6 sm:p-7 rounded-2xl border border-stone-200/80 shadow-2xs">
                <div className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 flex items-center justify-between">
                  <span>Japanese Text (N5 Standard)</span>
                  <span className="text-[11px] text-stone-500 lowercase">
                    {activeExercise.passage_text.length} characters
                  </span>
                </div>
                <div className="text-lg sm:text-xl font-jp text-stone-900 leading-loose whitespace-pre-line tracking-wide">
                  <FuriganaText
                    text={activeExercise.furigana_text}
                    furiganaMode={furiganaMode}
                    className="text-stone-900"
                  />
                </div>
              </div>

              {/* Multiple Choice Questions */}
              <div className="space-y-6 pt-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-stone-900 flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-emerald-600" />
                    Comprehension Questions ({activeExercise.questions.length}):
                  </h3>
                  {isSubmitted && (
                    <button
                      onClick={handleResetExercise}
                      className="text-xs font-bold text-stone-500 hover:text-stone-900 underline"
                    >
                      Retry Exercise
                    </button>
                  )}
                </div>

                {activeExercise.questions.map((q, qIndex) => {
                  const chosenIdx = answers[q.question_id];
                  const isCorrect = chosenIdx === q.correct_option_index;

                  return (
                    <div
                      key={q.question_id}
                      className="p-5 rounded-2xl border border-stone-200 bg-stone-50/40 space-y-4"
                    >
                      <div className="flex items-start gap-2">
                        <span className="font-bold text-emerald-700 font-mono text-sm bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 shrink-0">
                          Q{qIndex + 1}
                        </span>
                        <h4 className="text-base font-jp font-bold text-stone-900">
                          {q.question_text}
                        </h4>
                      </div>

                      {/* 4 Multiple Choice Options */}
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => {
                          const isOptionChosen = chosenIdx === optIdx;
                          const isOptionCorrect = optIdx === q.correct_option_index;

                          let optionClass = 'bg-white border-stone-200 text-stone-800 hover:border-emerald-300 hover:bg-emerald-50/30';

                          if (isSubmitted) {
                            if (isOptionCorrect) {
                              optionClass = 'bg-emerald-100/90 border-emerald-400 text-emerald-950 font-bold';
                            } else if (isOptionChosen && !isCorrect) {
                              optionClass = 'bg-rose-100/90 border-rose-300 text-rose-950';
                            } else {
                              optionClass = 'bg-white/50 border-stone-200 text-stone-400 opacity-60';
                            }
                          } else if (isOptionChosen) {
                            optionClass = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold shadow-2xs';
                          }

                          return (
                            <div
                              key={optIdx}
                              onClick={() => handleSelectOption(q.question_id, optIdx)}
                              className={`p-3.5 rounded-xl border text-sm font-medium transition-all cursor-pointer flex items-center justify-between ${optionClass}`}
                            >
                              <div className="flex items-center gap-3">
                                <span className="font-mono text-xs text-stone-400 font-bold w-4">
                                  {String.fromCharCode(65 + optIdx)}.
                                </span>
                                <span className="font-jp">{opt}</span>
                              </div>

                              {isSubmitted && isOptionCorrect && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                              )}
                              {isSubmitted && isOptionChosen && !isCorrect && (
                                <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Detailed Answer Explanation */}
                      {isSubmitted && (
                        <div className="mt-3 p-4 rounded-xl bg-white border border-stone-200 text-xs space-y-1.5 animate-in fade-in duration-200">
                          <div className="font-bold text-stone-900 flex items-center gap-1.5 uppercase tracking-wide text-[11px]">
                            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                            Detailed Answer Explanation:
                          </div>
                          <p className="text-stone-700 leading-relaxed font-normal">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Submit Button */}
              {!isSubmitted && (
                <div className="flex justify-end pt-3">
                  <button
                    onClick={handleSubmitExercise}
                    disabled={Object.keys(answers).length < activeExercise.questions.length}
                    className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 disabled:bg-stone-300 disabled:cursor-not-allowed text-white font-bold text-sm transition-all shadow-sm shadow-emerald-200 flex items-center gap-2"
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
  );
};
