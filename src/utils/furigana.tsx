import React from 'react';

interface FuriganaSegment {
  base: string;
  reading?: string;
}

/**
 * Parses strings in format "毎(まい)日(にち)水(みず)を飲(の)みます。"
 * into structured segments for ruby rendering.
 */
export function parseFurigana(text: string): FuriganaSegment[] {
  if (!text) return [];
  const segments: FuriganaSegment[] = [];
  // Regex matches: one or more non-parenthesis chars, followed by (reading in kana)
  // Handles: 食(た) or 食べ物 or 日本(にほん) or 日(に)本(ほん)
  const regex = /([^()\s]+)\(([^)]+)\)/g;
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

interface FuriganaTextProps {
  text: string;
  furiganaMode?: 'visible' | 'hover' | 'hidden';
  className?: string;
  rubyClassName?: string;
}

export const FuriganaText: React.FC<FuriganaTextProps> = ({
  text,
  furiganaMode = 'visible',
  className = '',
  rubyClassName = '',
}) => {
  const segments = parseFurigana(text);

  return (
    <span
      className={`inline-block leading-relaxed tracking-wide font-jp ${className} ${
        furiganaMode === 'hidden'
          ? 'furigana-hidden'
          : furiganaMode === 'hover'
          ? 'furigana-hidden furigana-hover group-hover:visible'
          : ''
      }`}
    >
      {segments.map((seg, idx) => {
        if (seg.reading) {
          return (
            <ruby key={idx} className={`mx-[1px] ${rubyClassName}`}>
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
