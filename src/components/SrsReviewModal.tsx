import React, { useMemo, useState } from 'react';
import {
  X,
  Volume2,
  RotateCcw,
  CheckCircle2,
  BookOpen,
  Layers,
  Languages,
  Sparkles,
} from 'lucide-react';
import { SrsReviewItem } from '../types';
import { N5_VOCAB_LIST } from '../data/vocabList';
import { N5_KANJI_LIST } from '../data/kanjiList';
import { N5_GRAMMAR_LIST } from '../data/grammarList';
import { FuriganaText } from '../utils/furigana';
import { buildInlineFurigana } from '../utils/curriculumBuilder';
import { previewIntervalLabel, Sm2Quality } from '../utils/srs';
import { speakJapanese } from '../utils/audio';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

interface SrsReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  dueItems: SrsReviewItem[];
}

interface ResolvedCard {
  typeLabel: string;
  badgeClass: string;
  icon: React.ComponentType<{ className?: string }>;
  frontJapanese: string;
  frontFurigana: string;
  audioText: string;
  meaning: string;
  detailLine?: string;
  exampleJapanese?: string;
  exampleFurigana?: string;
  exampleEnglish?: string;
}

function resolveSrsCard(item: SrsReviewItem): ResolvedCard | null {
  if (item.itemType === 'vocab') {
    const v = N5_VOCAB_LIST.find((x) => x.vocab_id === item.itemId);
    if (!v) return null;
    return {
      typeLabel: 'Vocabulary',
      badgeClass: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
      icon: BookOpen,
      frontJapanese: v.word,
      frontFurigana: buildInlineFurigana(v.word, v.reading),
      audioText: v.word,
      meaning: v.english_definition,
      detailLine: `${v.reading} • ${v.part_of_speech}`,
      exampleJapanese: v.example_sentence.japanese,
      exampleFurigana: v.example_sentence.furigana,
      exampleEnglish: v.example_sentence.english,
    };
  }
  if (item.itemType === 'kanji') {
    const k = N5_KANJI_LIST.find((x) => x.kanji_id === item.itemId);
    if (!k) return null;
    return {
      typeLabel: 'Kanji',
      badgeClass: 'bg-rose-500/10 text-rose-600 border-rose-500/20',
      icon: Layers,
      frontJapanese: k.character,
      frontFurigana: k.character,
      audioText: k.character,
      meaning: k.english_meaning,
      detailLine: `音: ${k.onyomi.join('、') || '—'} / 訓: ${k.kunyomi.join('、') || '—'}`,
      exampleJapanese: k.compounds[0]?.word,
      exampleFurigana: k.compounds[0]
        ? buildInlineFurigana(k.compounds[0].word, k.compounds[0].reading)
        : undefined,
      exampleEnglish: k.compounds[0]?.meaning,
    };
  }
  const g = N5_GRAMMAR_LIST.find((x) => x.grammar_id === item.itemId);
  if (!g) return null;
  const ex = g.example_sentences[0];
  return {
    typeLabel: 'Grammar',
    badgeClass: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    icon: Languages,
    frontJapanese: g.pattern,
    frontFurigana: g.pattern,
    audioText: ex?.japanese || g.pattern,
    meaning: g.meaning,
    detailLine: g.formation_rule,
    exampleJapanese: ex?.japanese,
    exampleFurigana: ex?.furigana,
    exampleEnglish: ex?.english,
  };
}

const GRADE_BUTTONS: Array<{
  quality: Sm2Quality;
  label: string;
  className: string;
}> = [
  { quality: 0, label: 'Again', className: 'bg-rose-600 hover:bg-rose-700 text-white' },
  { quality: 3, label: 'Hard', className: 'bg-amber-500 hover:bg-amber-600 text-white' },
  { quality: 4, label: 'Good', className: 'bg-emerald-600 hover:bg-emerald-700 text-white' },
  { quality: 5, label: 'Easy', className: 'bg-blue-600 hover:bg-blue-700 text-white' },
];

export const SrsReviewModal: React.FC<SrsReviewModalProps> = ({ isOpen, onClose, dueItems }) => {
  const { theme } = useTheme();
  const { reviewSrsItem } = useAuth();
  const [isRevealed, setIsRevealed] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const currentItem = dueItems[0] || null;
  const card = useMemo(() => (currentItem ? resolveSrsCard(currentItem) : null), [currentItem]);

  if (!isOpen) return null;

  const handleGrade = (quality: Sm2Quality) => {
    if (!currentItem) return;
    reviewSrsItem(currentItem.itemType, currentItem.itemId, quality);
    setIsRevealed(false);
    setReviewedCount((c) => c + 1);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div
        className={`w-full max-w-xl rounded-3xl border shadow-2xl overflow-hidden ${theme.cardClass} ${theme.borderClass}`}
      >
        {/* Header */}
        <div className={`px-6 py-4 border-b flex items-center justify-between ${theme.borderClass}`}>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-600">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className={`text-sm font-extrabold ${theme.textPrimary}`}>
                SM-2 Spaced Repetition Review
              </h2>
              <p className={`text-[11px] ${theme.textSecondary}`}>
                {dueItems.length} due • {reviewedCount} reviewed this session
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={`p-2 rounded-xl border transition-colors ${theme.borderClass} ${theme.textSecondary} hover:opacity-80`}
            aria-label="Close review modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {!currentItem || !card ? (
            <div className="text-center py-10 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className={`text-lg font-extrabold ${theme.textPrimary}`}>All Caught Up</h3>
              <p className={`text-xs max-w-xs mx-auto ${theme.textSecondary}`}>
                You have no items due for review right now. Missed Vocab, Kanji, and Grammar quiz items are queued automatically.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          ) : (
            <>
              {/* Item Metadata */}
              <div className="flex items-center justify-between text-xs">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold border ${card.badgeClass}`}>
                  <card.icon className="w-3.5 h-3.5" />
                  {card.typeLabel}
                </span>
                <span className={`font-mono text-[11px] ${theme.textSecondary}`}>
                  Ease {currentItem.ease.toFixed(2)} • Interval {currentItem.interval}d • Lapses {currentItem.lapses}
                </span>
              </div>

              {/* Front */}
              <div
                className={`p-6 rounded-2xl border text-center space-y-3 ${
                  theme.isDark ? 'bg-stone-800/60 border-stone-700' : 'bg-stone-50 border-stone-200'
                }`}
              >
                <div className={`text-3xl sm:text-4xl font-extrabold font-jp ${theme.textPrimary}`}>
                  <FuriganaText text={card.frontFurigana} japanese={card.frontJapanese} />
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(card.audioText)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors ${theme.borderClass} ${theme.textSecondary}`}
                >
                  <Volume2 className="w-3.5 h-3.5 text-rose-500" />
                  <span>Listen</span>
                </button>
              </div>

              {/* Answer Reveal / Back */}
              {!isRevealed ? (
                <button
                  type="button"
                  onClick={() => setIsRevealed(true)}
                  className="w-full py-3 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white font-bold text-sm transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Show Answer</span>
                </button>
              ) : (
                <div className="space-y-4">
                  <div
                    className={`p-4 rounded-2xl border space-y-2 ${
                      theme.isDark ? 'bg-stone-800/40 border-stone-700' : 'bg-white border-stone-200'
                    }`}
                  >
                    <div className={`text-lg font-extrabold capitalize ${theme.textPrimary}`}>
                      {card.meaning}
                    </div>
                    {card.detailLine && (
                      <div className={`text-xs font-mono ${theme.textSecondary}`}>
                        {card.detailLine}
                      </div>
                    )}
                    {card.exampleJapanese && (
                      <div
                        className={`pt-2 mt-2 border-t text-xs space-y-0.5 ${theme.borderClass}`}
                      >
                        <div className={`text-sm font-jp ${theme.textPrimary}`}>
                          <FuriganaText
                            text={card.exampleFurigana || card.exampleJapanese}
                            japanese={card.exampleJapanese}
                          />
                        </div>
                        {card.exampleEnglish && (
                          <div className={theme.textSecondary}>{card.exampleEnglish}</div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* SM-2 Rating Buttons */}
                  <div className="grid grid-cols-4 gap-2">
                    {GRADE_BUTTONS.map((btn) => (
                      <button
                        key={btn.quality}
                        type="button"
                        onClick={() => handleGrade(btn.quality)}
                        className={`py-2.5 px-2 rounded-xl font-bold text-xs transition-all flex flex-col items-center gap-0.5 ${btn.className}`}
                      >
                        <span>{btn.label}</span>
                        <span className="text-[10px] font-mono opacity-85">
                          {previewIntervalLabel(currentItem, btn.quality)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
