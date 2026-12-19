import React, { useState } from 'react';
import { useFurigana, FuriganaMode } from '../context/FuriganaContext';

export type FuriganaDisplayProp = FuriganaMode | 'visible' | 'hidden';

interface FuriganaSegment {
  base: string;
  reading?: string;
}

/**
 * Normalizes legacy ('visible' | 'hidden') and canonical ('always' | 'hover' | 'hide') mode names.
 */
export function normalizeFuriganaMode(mode: FuriganaDisplayProp): FuriganaMode {
  if (mode === 'visible' || mode === 'always') return 'always';
  if (mode === 'hidden' || mode === 'hide') return 'hide';
  return 'hover';
}

/**
 * Ensures the dual-string furigana contract:
 * never returns null/empty furigana — falls back to clean japanese text.
 */
export function ensureDualText(japanese: string, furigana?: string | null): {
  japanese: string;
  furigana: string;
} {
  const cleanJp = (japanese ?? '').trim();
  const cleanFuri = (furigana ?? '').trim();
  return {
    japanese: cleanJp,
    furigana: cleanFuri.length > 0 ? cleanFuri : cleanJp,
  };
}

/**
 * Parses strings in format "毎(まい)日(にち)水(みず)を飲(の)みます。"
 * into structured segments for ruby rendering.
 */
export function parseFurigana(text: string): FuriganaSegment[] {
  if (!text) return [];
  const segments: FuriganaSegment[] = [];
  // Matches kanji/base characters directly followed by (reading), skipping leading punctuation/brackets
  const regex = /([^\s()、。！？「」『』【】・：；,.;:!?\n]+)\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        base: text.slice(lastIndex, match.index),
      });
    }
    segments.push({
      base: match[1],
      reading: match[2],
    });
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    segments.push({
      base: text.slice(lastIndex),
    });
  }

  return segments;
}

/**
 * Strips bracketed furigana readings to produce clean Japanese text.
 */
export function stripFurigana(text: string): string {
  if (!text) return '';
  return text.replace(/([^\s()、。！？「」『』【】・：；,.;:!?\n]+)\(([^)]+)\)/g, '$1');
}

interface FuriganaTextProps {
  text: string;
  /** Optional clean Japanese text fallback for Hide mode / accessibility. */
  japanese?: string;
  /** Optional override. When omitted, reads the global Furigana mode (Always | Hover | Hide). */
  furiganaMode?: FuriganaDisplayProp;
  className?: string;
  rubyClassName?: string;
}

export const FuriganaText: React.FC<FuriganaTextProps> = ({
  text,
  japanese,
  furiganaMode,
  className = '',
  rubyClassName = '',
}) => {
  const { furiganaMode: globalMode } = useFurigana();
  const mode = furiganaMode ? normalizeFuriganaMode(furiganaMode) : globalMode;
  const [revealedIdx, setRevealedIdx] = useState<number | null>(null);

  const source = text || japanese || '';
  const cleanJapanese = japanese || stripFurigana(source);

  if (mode === 'hide') {
    return (
      <span className={`inline leading-relaxed tracking-wide font-jp ${className}`}>
        {cleanJapanese}
      </span>
    );
  }

  const segments = parseFurigana(source);

  return (
    <span
      className={`inline leading-relaxed tracking-wide font-jp ${className} ${
        mode === 'hover' ? 'furigana-hover-group' : ''
      }`}
    >
      {segments.map((seg, idx) => {
        if (seg.reading) {
          const isRevealed = mode === 'hover' && revealedIdx === idx;
          return (
            <ruby
              key={idx}
              onClick={
                mode === 'hover'
                  ? (e) => {
                      e.stopPropagation();
                      setRevealedIdx((prev) => (prev === idx ? null : idx));
                    }
                  : undefined
              }
              title={mode === 'hover' ? seg.reading : undefined}
              className={`mx-[0.5px] ${rubyClassName} ${
                mode === 'hover'
                  ? `cursor-help furigana-ruby-hover ${isRevealed ? 'furigana-revealed' : ''}`
                  : ''
              }`}
            >
              {seg.base}
              <rt className="transition-opacity duration-150 select-none">
                {seg.reading}
              </rt>
            </ruby>
          );
        }
        return <span key={idx}>{seg.base}</span>;
      })}
    </span>
  );
};
