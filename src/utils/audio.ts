/**
 * Web Speech Audio Synthesizer & Pitch Accent Utility
 */

export function speakJapanese(text: string, rate = 0.85, gender: 'female' | 'male' = 'female') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Strip furigana parenthesis if present for pure audio: "日(に)本(ほん)" -> "日本"
  const cleanText = text.replace(/\(([^)]+)\)/g, '');

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'ja-JP';
  utterance.rate = rate;
  utterance.pitch = gender === 'female' ? 1.15 : 0.88;

  // Try to find a matching Japanese voice
  const voices = window.speechSynthesis.getVoices();
  const jaVoices = voices.filter(
    (v) => v.lang.startsWith('ja') || v.name.toLowerCase().includes('japan')
  );

  if (jaVoices.length > 0) {
    if (gender === 'female') {
      const female = jaVoices.find((v) =>
        v.name.toLowerCase().includes('female') ||
        v.name.toLowerCase().includes('kyoko') ||
        v.name.toLowerCase().includes('ayumi') ||
        v.name.toLowerCase().includes('haruka') ||
        v.name.toLowerCase().includes('misaki') ||
        v.name.toLowerCase().includes('b')
      );
      utterance.voice = female || jaVoices[0];
    } else {
      const male = jaVoices.find((v) =>
        v.name.toLowerCase().includes('male') ||
        v.name.toLowerCase().includes('otoya') ||
        v.name.toLowerCase().includes('kenji') ||
        v.name.toLowerCase().includes('ichiro') ||
        v.name.toLowerCase().includes('c')
      );
      utterance.voice = male || jaVoices[jaVoices.length - 1] || jaVoices[0];
    }
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

export interface ChokaiPlaybackItem {
  speakerId: string;
  gender: 'female' | 'male';
  role: string;
  text: string;
  pauseAfterMs?: number;
}

export class ChokaiPlayer {
  private currentTimeout: any = null;
  private isCancelled = false;

  public stop() {
    this.isCancelled = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.currentTimeout) {
      clearTimeout(this.currentTimeout);
      this.currentTimeout = null;
    }
  }

  public async playSequence(
    items: ChokaiPlaybackItem[],
    rate = 0.85,
    onStepChange?: (index: number) => void,
    onComplete?: () => void
  ) {
    this.stop();
    this.isCancelled = false;

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onComplete) onComplete();
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    const jaVoices = voices.filter(
      (v) => v.lang.startsWith('ja') || v.name.toLowerCase().includes('japan')
    );

    for (let i = 0; i < items.length; i++) {
      if (this.isCancelled) return;

      const item = items[i];
      if (onStepChange) onStepChange(i);

      await new Promise<void>((resolve) => {
        if (this.isCancelled) {
          resolve();
          return;
        }

        const cleanText = item.text.replace(/\(([^)]+)\)/g, '').replace(/<[^>]+>/g, '');
        if (!cleanText.trim()) {
          resolve();
          return;
        }

        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'ja-JP';
        utterance.rate = rate;
        utterance.pitch = item.gender === 'female' ? 1.15 : 0.88;

        if (jaVoices.length > 0) {
          if (item.gender === 'female') {
            const female = jaVoices.find((v) =>
              v.name.toLowerCase().includes('female') ||
              v.name.toLowerCase().includes('b')
            );
            utterance.voice = female || jaVoices[0];
          } else {
            const male = jaVoices.find((v) =>
              v.name.toLowerCase().includes('male') ||
              v.name.toLowerCase().includes('c')
            );
            utterance.voice = male || jaVoices[jaVoices.length - 1] || jaVoices[0];
          }
        }

        utterance.onend = () => {
          if (this.isCancelled) {
            resolve();
            return;
          }
          const pause = item.pauseAfterMs ?? 600;
          this.currentTimeout = setTimeout(() => {
            resolve();
          }, pause);
        };

        utterance.onerror = () => {
          resolve();
        };

        window.speechSynthesis.speak(utterance);
      });
    }

    if (!this.isCancelled && onComplete) {
      onComplete();
    }
  }
}

export const globalChokaiPlayer = new ChokaiPlayer();

export interface PitchPatternInfo {
  patternNumber: number;
  nameJa: string;
  nameEn: string;
  description: string;
  dropPosition: string;
}

export function getPitchPatternInfo(pitch: number, moraCount = 3): PitchPatternInfo {
  if (pitch === 0) {
    return {
      patternNumber: 0,
      nameJa: '平板型 (へいばん)',
      nameEn: 'Heiban (Flat/Plateau)',
      description: 'First mora is low, subsequent moras are high and stay high with particles.',
      dropPosition: 'No drop (L-H-H...)',
    };
  }
  if (pitch === 1) {
    return {
      patternNumber: 1,
      nameJa: '頭高型 (あたまだか)',
      nameEn: 'Atamadaka (Head-High)',
      description: 'First mora is high, drops sharply on the second mora and remains low.',
      dropPosition: 'Drops after 1st mora (H-L-L...)',
    };
  }
  if (pitch >= 2 && pitch < moraCount) {
    return {
      patternNumber: pitch,
      nameJa: '中高型 (なかだか)',
      nameEn: 'Nakadaka (Middle-High)',
      description: `First mora is low, rises on subsequent moras, and drops after the ${pitch}${
        pitch === 2 ? 'nd' : pitch === 3 ? 'rd' : 'th'
      } mora.`,
      dropPosition: `Drops after ${pitch} mora (L-H-L...)`,
    };
  }
  return {
    patternNumber: pitch,
    nameJa: '尾高型 (おだか)',
    nameEn: 'Odaka (Tail-High)',
    description: 'First mora is low, remaining moras are high. Drops immediately on attached particle.',
    dropPosition: 'Drops on following particle (L-H-H + [L])',
  };
}
