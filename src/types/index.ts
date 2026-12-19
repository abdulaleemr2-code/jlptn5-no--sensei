/**
 * JLPT N5 Master - Core Types & Schemas
 */

// Shared Dual-Field Furigana Contract
export interface DualJapaneseString {
  japanese: string;
  furigana: string;
}

export interface DualLocalizedString extends DualJapaneseString {
  english: string;
}

export interface DualOptionItem extends DualJapaneseString {
  option_id: number;
  is_correct: boolean;
}

// Module A: Kanji Flashcard Schema
export interface KanjiCompound {
  word: string;
  reading: string;
  meaning: string;
  japanese?: string;
  furigana?: string;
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
  question_furigana?: string;
  options: string[];
  options_furigana?: string[];
  correct_option_index: number;
  explanation: string;
}

export interface DokkaiData {
  exercise_id: string;
  lesson_number?: number;
  title: string;
  title_japanese?: string;
  title_furigana?: string;
  passage_type: PassageType | string;
  passage_text: string;
  furigana_text: string;
  english_translation?: string;
  questions: DokkaiQuestion[];
}

export interface ReadingDokkaiPayload {
  module: "reading_dokkai";
  data: DokkaiData;
}

// Module D2: Interactive Reading Drills & Quizzes (Dokkai Drill Schema 2)
export type ReadingDrillType = 'speed_reading' | 'targeted_passage' | 'info_search';

export interface ReadingDrillPassage {
  title: string;
  title_furigana?: string;
  text: string;
  furigana_text: string;
}

export interface ReadingDrillKeyWord {
  word: string;
  reading: string;
  meaning: string;
}

export interface ReadingDrillExplanation {
  summary: string;
  key_words: ReadingDrillKeyWord[];
}

export interface ReadingDrillOption {
  option_id: number;
  text: string;
  japanese?: string;
  furigana?: string;
  is_correct: boolean;
}

export interface ReadingDrillQuestion {
  question_id: string;
  prompt_japanese: string;
  prompt_furigana?: string;
  prompt_english: string;
  options: ReadingDrillOption[];
  explanation: ReadingDrillExplanation;
}

export interface ReadingDokkaiDrillData {
  drill_id: string;
  drill_type: ReadingDrillType;
  time_limit_seconds: number;
  passage: ReadingDrillPassage;
  question: ReadingDrillQuestion;
}

export interface ReadingDokkaiDrillPayload {
  module: "reading_dokkai_drill";
  data: ReadingDokkaiDrillData;
}

// Session Interruption & Exit Guard Schema (Schema 1, 2, 3)
export type SessionType = 'drill' | 'quiz' | 'mock_exam';
export type SessionModule = 'kanji' | 'kana' | 'vocab' | 'grammar' | 'listening' | 'dokkai';
export type GuardActionCode = 'DISCARD_AND_EXIT' | 'RESUME' | 'PAUSE_AND_EXIT' | 'SUBMIT_EARLY';

export interface GuardModalAction {
  label: string;
  type: 'destructive' | 'cancel' | 'primary' | 'secondary';
  action_code: GuardActionCode;
}

export interface StandardExitGuard {
  enabled: boolean;
  trigger_on_section_switch: boolean;
  modal_title: string;
  modal_body: string;
  confirm_button_label: string;
  cancel_button_label: string;
  action_on_confirm: 'DISCARD_AND_REDIRECT';
}

export interface MockExamExitGuardOption {
  label: string;
  action: 'PAUSE_AND_SAVE' | 'SUBMIT_FINAL' | 'CANCEL_AND_RESUME';
}

export interface MockExamExitGuard {
  enabled: boolean;
  trigger_on_section_switch: boolean;
  modal_title: string;
  modal_body: string;
  options: MockExamExitGuardOption[];
}

// Unified Schemas with Mandatory Exit Guard Protocol
export interface PracticeQuizItem {
  item_id: string;
  prompt: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

export interface StandardPracticeQuizPayload {
  module: "kanji_quiz" | "kana_quiz" | "vocab_quiz" | "grammar_quiz" | "listening_quiz" | "reading_dokkai_quiz";
  session_meta: {
    session_id: string;
    total_items: number;
    allow_pause: boolean;
  };
  exit_guard: StandardExitGuard;
  content: PracticeQuizItem[];
}

export interface ReadingDokkaiQuizContent {
  passage_title: string;
  passage_text: string;
  passage_furigana: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
}

export interface ReadingDokkaiQuizPayload {
  module: "reading_dokkai_quiz";
  session_meta: {
    session_id: string;
    total_items: number;
    allow_pause: boolean;
  };
  exit_guard: StandardExitGuard;
  content: ReadingDokkaiQuizContent[];
}

export interface FullMockExamPayload {
  module: "full_mock_exam";
  session_meta: {
    exam_id: string;
    time_limit_minutes: number;
    allow_pause: boolean;
  };
  exit_guard: MockExamExitGuard;
  exam_sections: string[];
}

export interface SessionGuardInterceptPayload {
  event: "ROUTER_NAVIGATION_INTERCEPTED";
  active_session: {
    session_id: string;
    session_type: SessionType;
    module: SessionModule;
    total_questions: number;
    completed_questions: number;
    elapsed_seconds: number;
    state: 'paused' | 'active';
  };
  modal_config: {
    title: string;
    message: string;
    actions: GuardModalAction[];
  };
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
  japanese?: string;
  furigana?: string;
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
  lesson_number?: number;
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

export interface ListeningScoreEntry {
  id: string;
  exercise_id: string;
  score: number;
  total: number;
  date: string;
  timestamp: string;
}

export interface MockTestHistoryEntry {
  id: string;
  timestamp: string;
  date: string;
  modeTitle: string;
  category: string;
  sectionScores: Record<string, { score: number; total: number; pct: number }>;
  totalScore: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  durationSeconds: number;
}

export type SrsItemType = "vocab" | "kanji" | "grammar";

export interface SrsReviewItem {
  itemId: string;
  itemType: SrsItemType;
  ease: number;
  interval: number; // days
  repetitions: number;
  lapses: number;
  nextReviewAt: string; // ISO timestamp
  lastReviewedAt: string; // ISO timestamp
  lastGrade?: 0 | 3 | 4 | 5;
}

export interface ProgressTracker {
  mastered_kanji: string[]; // List of kanji_id
  mastered_vocab: string[]; // List of vocab_id
  completed_grammar: string[]; // List of grammar_id
  dokkai_scores: Record<string, DokkaiScoreRecord>; // exercise_id -> record
  listening_scores?: Record<string, DokkaiScoreRecord>; // exercise_id -> latest record (legacy/summary map)
  listeningScores?: ListeningScoreEntry[]; // chronological attempt log
  mockTestHistory?: MockTestHistoryEntry[]; // chronological mock exam history
  srsQueue?: Record<string, SrsReviewItem>; // key: `${itemType}:${itemId}`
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
  | "vocab_quiz"
  | "kanji_quiz"
  | "kana_quiz"
  | "grammar_quiz"
  | "listening_quiz"
  | "reading_dokkai_quiz"
  | "full_mock_exam"
  | "kanji_flashcard"
  | "vocab_flashcard"
  | "grammar_lesson"
  | "reading_dokkai"
  | "reading_dokkai_drill"
  | "listening_chokai"
  | "quiz_grammar"
  | "quiz_vocab"
  | "router_navigation_intercepted";

export interface GeneratePayloadRequest {
  module: SupportedModuleType | "auto";
  prompt: string;
  count?: number;
}

export type GeneratedPayload =
  | StandardPracticeQuizPayload
  | ReadingDokkaiQuizPayload
  | FullMockExamPayload
  | KanjiFlashcardPayload
  | VocabFlashcardPayload
  | GrammarLessonPayload
  | ReadingDokkaiPayload
  | ReadingDokkaiDrillPayload
  | ListeningChokaiPayload
  | JLPTQuizPayload
  | SessionGuardInterceptPayload;

// Mock Tests & Drills Schema
export type TestCategory = 'all' | 'kanji' | 'vocab' | 'grammar' | 'dokkai' | 'listening';

export interface TestQuestion {
  id: string;
  category: 'kanji' | 'vocab' | 'grammar' | 'dokkai' | 'listening';
  categoryLabel: string;
  questionText: string;
  questionFurigana?: string;
  subPrompt?: string;
  subPromptFurigana?: string;
  passageTitle?: string;
  passageTitleFurigana?: string;
  passageText?: string;
  furiganaPassage?: string;
  audioText?: string;
  listeningData?: ListeningExerciseData;
  options: string[];
  optionsFurigana?: string[];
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

// =========================================================================
// Lesson-Wise Curriculum Export Schemas (Strict Dual-Field Furigana Contract)
// =========================================================================

export type CurriculumModuleKey = 'vocabulary' | 'kanji' | 'grammar' | 'reading' | 'listening';

export interface CurriculumLessonMeta {
  lesson_number: number;
  lesson_title: string;
  item_count: number;
  id_range: string;
}

export interface CurriculumIndex {
  curriculum: 'JLPT N5 Master';
  level: 'N5';
  furigana_contract: 'dual_field_japanese_and_bracketed_furigana';
  totals: Record<CurriculumModuleKey, { lessons: number; items: number; id_range: string }>;
  modules: Record<CurriculumModuleKey, CurriculumLessonMeta[]>;
}

export interface VocabCurriculumItem {
  id: string;
  japanese: string;
  furigana: string;
  romaji: string;
  meaning_en: string;
  part_of_speech: string;
  example: DualLocalizedString;
}

export interface VocabCurriculumLesson {
  module: 'vocabulary';
  lesson_number: number;
  lesson_title: string;
  items: VocabCurriculumItem[];
}

export interface KanjiCurriculumCompound {
  japanese: string;
  furigana: string;
  meaning_en: string;
}

export interface KanjiCurriculumItem {
  id: string;
  character: string;
  strokes: number;
  onyomi: string[];
  kunyomi: string[];
  meaning_en: string;
  compounds: KanjiCurriculumCompound[];
}

export interface KanjiCurriculumLesson {
  module: 'kanji';
  lesson_number: number;
  lesson_title: string;
  items: KanjiCurriculumItem[];
}

export interface GrammarCurriculumItem {
  id: string;
  pattern: string;
  structure: string;
  meaning_en: string;
  explanation: string;
  examples: DualLocalizedString[];
}

export interface GrammarCurriculumLesson {
  module: 'grammar';
  lesson_number: number;
  lesson_title: string;
  items: GrammarCurriculumItem[];
}

export interface ReadingCurriculumQuestion {
  question_id: string;
  prompt: DualJapaneseString;
  options: DualOptionItem[];
  explanation_en: string;
}

export interface ReadingCurriculumPassage {
  id: string;
  type: string;
  title: DualJapaneseString;
  body: DualLocalizedString;
  questions: ReadingCurriculumQuestion[];
}

export interface ReadingCurriculumLesson {
  module: 'reading';
  lesson_number: number;
  lesson_title: string;
  passages: ReadingCurriculumPassage[];
}

export interface ListeningCurriculumScriptTurn {
  speaker: string;
  voice_hint: 'ja-JP-male' | 'ja-JP-female';
  japanese: string;
  furigana: string;
}

export interface ListeningCurriculumItem {
  id: string;
  category: ListeningCategory;
  context_en: string;
  script: ListeningCurriculumScriptTurn[];
  question: DualLocalizedString;
  options: DualOptionItem[];
  explanation_en: string;
}

export interface ListeningCurriculumLesson {
  module: 'listening';
  lesson_number: number;
  lesson_title: string;
  items: ListeningCurriculumItem[];
}

