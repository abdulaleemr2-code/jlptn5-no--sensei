/**
 * JLPT N5 Master - Core Types & Schemas
 */

// Module A: Kanji Flashcard Schema
export interface KanjiCompound {
  word: string;
  reading: string;
  meaning: string;
}

export interface KanjiData {
  kanji_id: string;
  character: string;
  stroke_count: number;
  onyomi: string[];
  kunyomi: string[];
  english_meaning: string;
  radical: string;
  mnemonic: string;
  compounds: KanjiCompound[];
  category?: string;
}

export interface KanjiFlashcardPayload {
  module: "kanji_flashcard";
  data: KanjiData;
}

// Module B: Vocabulary Flashcard Schema
export interface VocabExampleSentence {
  japanese: string;
  furigana: string;
  english: string;
}

export type VocabPartOfSpeech =
  | "Noun"
  | "Verb (Group 1 / Godan)"
  | "Verb (Group 2 / Ichidan)"
  | "Verb (Group 3 / Irregular)"
  | "i-Adjective"
  | "na-Adjective"
  | "Adverb"
  | "Expression";

export interface VocabData {
  vocab_id: string;
  word: string;
  reading: string;
  english_definition: string;
  part_of_speech: string;
  pitch_accent: number; // 0 = Heiban, 1 = Atamadaka, 2 = Nakadaka, etc.
  example_sentence: VocabExampleSentence;
  category?: string;
}

export interface VocabFlashcardPayload {
  module: "vocab_flashcard";
  data: VocabData;
}

// Module C: Grammar Lesson Schema
export interface GrammarExampleSentence {
  japanese: string;
  furigana: string;
  english: string;
}

export interface GrammarData {
  grammar_id: string;
  pattern: string;
  meaning: string;
  formation_rule: string;
  explanation: string;
  formality_level?: string;
  common_pitfalls?: string;
  example_sentences: GrammarExampleSentence[];
  category?: string;
}

export interface GrammarLessonPayload {
  module: "grammar_lesson";
  data: GrammarData;
}

// Module D: Reading (Dokkai) Schema
export type PassageType = "short_memo" | "short_story" | "info_retrieval";

export interface DokkaiQuestion {
  question_id: string;
  question_text: string;
  options: string[];
  correct_option_index: number;
  explanation: string;
}

export interface DokkaiData {
  exercise_id: string;
  title: string;
  passage_type: PassageType | string;
  passage_text: string;
  furigana_text: string;
  questions: DokkaiQuestion[];
}

export interface ReadingDokkaiPayload {
  module: "reading_dokkai";
  data: DokkaiData;
}

// Module E: Listening Practice (聴解 - Chōkai) Schema
export type ListeningCategory =
  | "task_based"
  | "point_understanding"
  | "verbal_expression"
  | "quick_response";

export interface ListeningSpeaker {
  id: string;
  gender: "female" | "male";
  role: string;
  voice_name: string;
}

export interface AudioMetadata {
  speech_rate: number;
  ssml_enabled: boolean;
  speakers: ListeningSpeaker[];
}

export interface ContextSetup {
  japanese: string;
  furigana: string;
  english: string;
}

export interface QuestionPrompt {
  japanese: string;
  furigana: string;
  english: string;
}

export interface DialogueTurn {
  speaker: string;
  japanese: string;
  furigana: string;
  english: string;
}

export interface ListeningOption {
  option_id: number;
  text: string;
  is_correct: boolean;
}

export interface KeyVocabulary {
  word: string;
  reading: string;
  meaning: string;
}

export interface ListeningExplanation {
  summary_english: string;
  key_vocabulary: KeyVocabulary[];
}

export interface ListeningExerciseData {
  exercise_id: string;
  category: ListeningCategory;
  audio_metadata: AudioMetadata;
  context_setup: ContextSetup;
  question_prompt: QuestionPrompt;
  ssml_audio_script: string;
  dialogue_transcript: DialogueTurn[];
  options: ListeningOption[];
  explanation: ListeningExplanation;
}

export interface ListeningChokaiPayload {
  module: "listening_chokai";
  data: ListeningExerciseData;
}

// User Profile & Authentication Schema
export interface DokkaiScoreRecord {
  score: number;
  total: number;
  date: string;
}

export interface ProgressTracker {
  mastered_kanji: string[]; // List of kanji_id
  mastered_vocab: string[]; // List of vocab_id
  completed_grammar: string[]; // List of grammar_id
  dokkai_scores: Record<string, DokkaiScoreRecord>; // exercise_id -> record
  listening_scores?: Record<string, DokkaiScoreRecord>; // exercise_id -> record
}

export interface UserProfile {
  user_id: string;
  email: string;
  name: string;
  jlpt_level: "N5";
  progress_tracker: ProgressTracker;
  streak_count: number;
  last_active_date: string;
  auth_provider: "email" | "google" | "apple";
}

// Standard JLPT N5 Quiz Schema (Grammar & Vocab)
export interface JLPTQuizPayload {
  quiz_type: "grammar" | "vocab";
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
}

// AI Engine Generation Request & Response Types
export type SupportedModuleType =
  | "kanji_flashcard"
  | "vocab_flashcard"
  | "grammar_lesson"
  | "reading_dokkai"
  | "listening_chokai"
  | "quiz_grammar"
  | "quiz_vocab";

export interface GeneratePayloadRequest {
  module: SupportedModuleType | "auto";
  prompt: string;
  count?: number;
}

export type GeneratedPayload =
  | KanjiFlashcardPayload
  | VocabFlashcardPayload
  | GrammarLessonPayload
  | ReadingDokkaiPayload
  | ListeningChokaiPayload
  | JLPTQuizPayload;

// Mock Tests & Drills Schema
export type TestCategory = 'all' | 'kanji' | 'vocab' | 'grammar' | 'dokkai' | 'listening';

export interface TestQuestion {
  id: string;
  category: 'kanji' | 'vocab' | 'grammar' | 'dokkai' | 'listening';
  categoryLabel: string;
  questionText: string;
  subPrompt?: string;
  passageTitle?: string;
  passageText?: string;
  furiganaPassage?: string;
  audioText?: string;
  listeningData?: ListeningExerciseData;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  relatedItemId?: string; // kanji_id, vocab_id, grammar_id, or exercise_id
}

export interface SectionScore {
  score: number;
  total: number;
  pct: number;
}

export interface TestResultRecord {
  id: string;
  date: string;
  modeTitle: string;
  category: TestCategory;
  totalScore: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  timeSpentSeconds: number;
  sectionBreakdown: {
    kanji?: SectionScore;
    vocab?: SectionScore;
    grammar?: SectionScore;
    dokkai?: SectionScore;
    listening?: SectionScore;
  };
}

