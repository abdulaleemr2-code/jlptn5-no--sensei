/**
 * Web Speech Audio Synthesizer & Pitch Accent Utility
 */

export const PLAYBACK_SPEED_OPTIONS = [0.75, 1, 1.25] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEED_OPTIONS)[number];

export interface AudioSupportStatus {
  supported: boolean;
  voicesLoaded: boolean;
  hasJapaneseVoice: boolean;
  hasExactJaJP: boolean;
  voiceCount: number;
  femaleVoiceName: string | null;
  maleVoiceName: string | null;
}

function normalizeLang(lang: string): string {
  return lang.replace(/_/g, '-').toLowerCase();
}

/**
 * Returns installed speech synthesis voices prioritized for Japanese:
 * 1. Exact `ja-JP` (normalized)
 * 2. Other `ja-*` variants
 * 3. Voices whose name mentions "japan" or "nihon"
 */
export function getJapaneseVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  const voices = window.speechSynthesis.getVoices();
  const exactJaJP: SpeechSynthesisVoice[] = [];
  const otherJa: SpeechSynthesisVoice[] = [];
  const nameMatch: SpeechSynthesisVoice[] = [];

  for (const v of voices) {
    const lang = normalizeLang(v.lang || '');
    const name = (v.name || '').toLowerCase();
    if (lang === 'ja-jp') {
      exactJaJP.push(v);
    } else if (lang.startsWith('ja')) {
      otherJa.push(v);
    } else if (name.includes('japan') || name.includes('nihon') || name.includes('日本語')) {
      nameMatch.push(v);
    }
  }

  return [...exactJaJP, ...otherJa, ...nameMatch];
}

export function pickJapaneseVoice(
  gender: 'female' | 'male',
  jaVoices: SpeechSynthesisVoice[] = getJapaneseVoices()
): SpeechSynthesisVoice | null {
  if (jaVoices.length === 0) return null;

  if (gender === 'female') {
    return (
      jaVoices.find((v) => {
        const name = v.name.toLowerCase();
        return (
          name.includes('female') ||
          name.includes('kyoko') ||
          name.includes('ayumi') ||
          name.includes('haruka') ||
          name.includes('misaki') ||
          name.includes('nanami') ||
          name.includes('siri') ||
          name.includes('o-ren') ||
          name.includes('neural2-b')
        );
      }) || jaVoices[0]
    );
  }

  return (
    jaVoices.find((v) => {
      const name = v.name.toLowerCase();
      return (
        name.includes('male') ||
        name.includes('otoya') ||
        name.includes('kenji') ||
        name.includes('ichiro') ||
        name.includes('keita') ||
        name.includes('hattori') ||
        name.includes('neural2-c')
      );
    }) ||
    jaVoices[jaVoices.length - 1] ||
    jaVoices[0]
  );
}

export function getAudioSupportStatus(): AudioSupportStatus {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return {
      supported: false,
      voicesLoaded: true,
      hasJapaneseVoice: false,
      hasExactJaJP: false,
      voiceCount: 0,
      femaleVoiceName: null,
      maleVoiceName: null,
    };
  }

  const allVoices = window.speechSynthesis.getVoices();
  const jaVoices = getJapaneseVoices();
  const hasExactJaJP = jaVoices.some((v) => normalizeLang(v.lang || '') === 'ja-jp');
  const female = pickJapaneseVoice('female', jaVoices);
  const male = pickJapaneseVoice('male', jaVoices);

  return {
    supported: true,
    voicesLoaded: allVoices.length > 0,
    hasJapaneseVoice: jaVoices.length > 0,
    hasExactJaJP,
    voiceCount: allVoices.length,
    femaleVoiceName: female ? female.name : null,
    maleVoiceName: male ? male.name : null,
  };
}

export function subscribeVoicesChanged(onUpdate: (status: AudioSupportStatus) => void): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onUpdate(getAudioSupportStatus());
    return () => {};
  }

  const emit = () => onUpdate(getAudioSupportStatus());
  emit();

  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', emit);
  }
  const timer = window.setTimeout(emit, 600);

  return () => {
    window.clearTimeout(timer);
    if (typeof window.speechSynthesis.removeEventListener === 'function') {
      window.speechSynthesis.removeEventListener('voiceschanged', emit);
    }
  };
}

function clampRate(rate: number): number {
  if (!Number.isFinite(rate)) return 1;
  return Math.min(2, Math.max(0.5, rate));
}

export function speakJapanese(text: string, rate = 1, gender: 'female' | 'male' = 'female'): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Strip furigana parentheses and tags for pure audio: "日(に)本(ほん)" -> "日本"
  const cleanText = text.replace(/\(([^)]+)\)/g, '').replace(/<[^>]+>/g, '');
  if (!cleanText.trim()) return false;

  const utterance = new SpeechSynthesisUtterance(cleanText);
  const selectedVoice = pickJapaneseVoice(gender);
  utterance.lang = selectedVoice?.lang || 'ja-JP';
  utterance.rate = clampRate(rate);
  utterance.pitch = gender === 'female' ? 1.1 : 0.9;
  if (selectedVoice) {
    utterance.voice = selectedVoice;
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
  private currentTimeout: ReturnType<typeof setTimeout> | null = null;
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
    rate = 1,
    onStepChange?: (index: number) => void,
    onComplete?: () => void
  ) {
    this.stop();
    this.isCancelled = false;

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onComplete) onComplete();
      return;
    }

    const jaVoices = getJapaneseVoices();
    const safeRate = clampRate(rate);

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
        const selectedVoice = pickJapaneseVoice(item.gender, jaVoices);
        utterance.lang = selectedVoice?.lang || 'ja-JP';
        utterance.rate = safeRate;
        utterance.pitch = item.gender === 'female' ? 1.1 : 0.9;
        if (selectedVoice) {
          utterance.voice = selectedVoice;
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
