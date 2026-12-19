import { CurriculumIndex, CurriculumLessonMeta, CurriculumModuleKey } from '../types';

export const CURRICULUM_INDEX: CurriculumIndex = {
  curriculum: 'JLPT N5 Master',
  level: 'N5',
  furigana_contract: 'dual_field_japanese_and_bracketed_furigana',
  totals: {
    vocabulary: { lessons: 40, items: 800, id_range: 'v_001-v_800' },
    kanji: { lessons: 10, items: 103, id_range: 'k_001-k_103' },
    grammar: { lessons: 15, items: 85, id_range: 'g_001-g_085' },
    reading: { lessons: 10, items: 20, id_range: 'r_001-r_020' },
    listening: { lessons: 10, items: 30, id_range: 'l_001-l_030' },
  },
  modules: {
    vocabulary: [
      { lesson_number: 1, lesson_title: 'Self-Introductions and Personal Pronouns', item_count: 20, id_range: 'v_001-v_020' },
      { lesson_number: 2, lesson_title: 'Everyday Greetings and Polite Expressions', item_count: 20, id_range: 'v_021-v_040' },
      { lesson_number: 3, lesson_title: 'Demonstratives and Basic Nouns', item_count: 20, id_range: 'v_041-v_060' },
      { lesson_number: 4, lesson_title: 'People, Family, and Relationships', item_count: 20, id_range: 'v_061-v_080' },
      { lesson_number: 5, lesson_title: 'Numbers Zero to Ten Thousand', item_count: 20, id_range: 'v_081-v_100' },
      { lesson_number: 6, lesson_title: 'Common Counters and Quantities', item_count: 20, id_range: 'v_101-v_120' },
      { lesson_number: 7, lesson_title: 'Telling Time, Days of the Week, and Frequency', item_count: 20, id_range: 'v_121-v_140' },
      { lesson_number: 8, lesson_title: 'Dates, Months, Seasons, and Years', item_count: 20, id_range: 'v_141-v_160' },
      { lesson_number: 9, lesson_title: 'School, Classroom, and Stationery', item_count: 20, id_range: 'v_161-v_180' },
      { lesson_number: 10, lesson_title: 'Countries, Languages, and Professions', item_count: 20, id_range: 'v_181-v_200' },
      { lesson_number: 11, lesson_title: 'Essential Everyday Verbs I (Movement and Routine)', item_count: 20, id_range: 'v_201-v_220' },
      { lesson_number: 12, lesson_title: 'Essential Everyday Verbs II (Actions and Study)', item_count: 20, id_range: 'v_221-v_240' },
      { lesson_number: 13, lesson_title: 'Essential Everyday Verbs III (Interaction and Giving)', item_count: 20, id_range: 'v_241-v_260' },
      { lesson_number: 14, lesson_title: 'Essential Everyday Verbs IV (Home, Work, and Chores)', item_count: 20, id_range: 'v_261-v_280' },
      { lesson_number: 15, lesson_title: 'Essential Everyday Verbs V (States and Changes)', item_count: 20, id_range: 'v_281-v_300' },
      { lesson_number: 16, lesson_title: 'Places in Town and Public Facilities', item_count: 20, id_range: 'v_301-v_320' },
      { lesson_number: 17, lesson_title: 'Directions, Positions, and Spatial Nouns', item_count: 20, id_range: 'v_321-v_340' },
      { lesson_number: 18, lesson_title: 'Transportation, Travel, and Stations', item_count: 20, id_range: 'v_341-v_360' },
      { lesson_number: 19, lesson_title: 'Home, Rooms, and Architecture', item_count: 20, id_range: 'v_361-v_380' },
      { lesson_number: 20, lesson_title: 'Furniture, Appliances, and Household Objects', item_count: 20, id_range: 'v_381-v_400' },
      { lesson_number: 21, lesson_title: 'Food, Staples, and Cooking Ingredients', item_count: 20, id_range: 'v_401-v_420' },
      { lesson_number: 22, lesson_title: 'Drinks, Fruit, Vegetables, and Dishes', item_count: 20, id_range: 'v_421-v_440' },
      { lesson_number: 23, lesson_title: 'Dining Out, Kitchen Items, and Taste Words', item_count: 20, id_range: 'v_441-v_460' },
      { lesson_number: 24, lesson_title: 'Shopping, Money, and Store Vocabulary', item_count: 20, id_range: 'v_461-v_480' },
      { lesson_number: 25, lesson_title: 'Clothing, Footwear, and Accessories', item_count: 20, id_range: 'v_481-v_500' },
      { lesson_number: 26, lesson_title: 'Core I-Adjectives I (Size, Temperature, and Quality)', item_count: 20, id_range: 'v_501-v_520' },
      { lesson_number: 27, lesson_title: 'Core I-Adjectives II (Feelings, Speed, and Difficulty)', item_count: 20, id_range: 'v_521-v_540' },
      { lesson_number: 28, lesson_title: 'Core Na-Adjectives I (Descriptions and Impressions)', item_count: 20, id_range: 'v_541-v_560' },
      { lesson_number: 29, lesson_title: 'Core Na-Adjectives II (Personality, Skills, and States)', item_count: 20, id_range: 'v_561-v_580' },
      { lesson_number: 30, lesson_title: 'Colors and Appearance', item_count: 20, id_range: 'v_581-v_600' },
      { lesson_number: 31, lesson_title: 'Weather, Sky, and Nature', item_count: 20, id_range: 'v_601-v_620' },
      { lesson_number: 32, lesson_title: 'Body Parts, Health, and Medicine', item_count: 20, id_range: 'v_621-v_640' },
      { lesson_number: 33, lesson_title: 'Hobbies, Sports, and Entertainment', item_count: 20, id_range: 'v_641-v_660' },
      { lesson_number: 34, lesson_title: 'Media, Mail, Phone, and Everyday Communication', item_count: 20, id_range: 'v_661-v_680' },
      { lesson_number: 35, lesson_title: 'Work, Office, and Daily Business Terms', item_count: 20, id_range: 'v_681-v_700' },
      { lesson_number: 36, lesson_title: 'Animals, Plants, and Outdoor Life', item_count: 20, id_range: 'v_701-v_720' },
      { lesson_number: 37, lesson_title: 'Adverbs of Degree, Quantity, and Time', item_count: 20, id_range: 'v_721-v_740' },
      { lesson_number: 38, lesson_title: 'Question Words, Conjunctions, and Interjections', item_count: 20, id_range: 'v_741-v_760' },
      { lesson_number: 39, lesson_title: 'Common Katakana Loanwords for Daily Life', item_count: 20, id_range: 'v_761-v_780' },
      { lesson_number: 40, lesson_title: 'High-Frequency N5 Nouns, Verbs, and Exam Essentials', item_count: 20, id_range: 'v_781-v_800' },
    ],
    kanji: [
      { lesson_number: 1, lesson_title: 'Numbers and Counting Basics', item_count: 11, id_range: 'k_001-k_011' },
      { lesson_number: 2, lesson_title: 'Large Numbers, Money, and Days of the Week Elements', item_count: 11, id_range: 'k_012-k_022' },
      { lesson_number: 3, lesson_title: 'Time, Calendar, and Sequence', item_count: 11, id_range: 'k_023-k_033' },
      { lesson_number: 4, lesson_title: 'People, Family, and Life', item_count: 10, id_range: 'k_034-k_043' },
      { lesson_number: 5, lesson_title: 'Body, Senses, and Communication', item_count: 10, id_range: 'k_044-k_053' },
      { lesson_number: 6, lesson_title: 'Directions, Positions, and Places', item_count: 10, id_range: 'k_054-k_063' },
      { lesson_number: 7, lesson_title: 'Nature, Weather, and Elements', item_count: 10, id_range: 'k_064-k_073' },
      { lesson_number: 8, lesson_title: 'School, Language, and Society', item_count: 10, id_range: 'k_074-k_083' },
      { lesson_number: 9, lesson_title: 'Essential Action Verbs', item_count: 10, id_range: 'k_084-k_093' },
      { lesson_number: 10, lesson_title: 'Adjectives, Colors, and Movement', item_count: 10, id_range: 'k_094-k_103' },
    ],
    grammar: [
      { lesson_number: 1, lesson_title: 'Copula Sentences, Topic Particle, and Basic Questions', item_count: 6, id_range: 'g_001-g_006' },
      { lesson_number: 2, lesson_title: 'Demonstratives, Possession, and Inclusive Particles', item_count: 6, id_range: 'g_007-g_012' },
      { lesson_number: 3, lesson_title: 'Existence Verbs and Location Expressions', item_count: 6, id_range: 'g_013-g_018' },
      { lesson_number: 4, lesson_title: 'Polite Verbs (Masu-Form), Tense, and Core Case Particles', item_count: 6, id_range: 'g_019-g_024' },
      { lesson_number: 5, lesson_title: 'Movement, Means, Companions, and Time Ranges', item_count: 6, id_range: 'g_025-g_030' },
      { lesson_number: 6, lesson_title: 'I-Adjectives and Na-Adjectives in Present and Past', item_count: 6, id_range: 'g_031-g_036' },
      { lesson_number: 7, lesson_title: 'Likes, Dislikes, Ability, and Invitations', item_count: 6, id_range: 'g_037-g_042' },
      { lesson_number: 8, lesson_title: 'Counting, Frequency, Quantity, and Only/Not Much', item_count: 6, id_range: 'g_043-g_048' },
      { lesson_number: 9, lesson_title: 'Comparisons, Superlatives, and Choices', item_count: 6, id_range: 'g_049-g_054' },
      { lesson_number: 10, lesson_title: 'Te-Form Basics: Requests, Ongoing Actions, and Permissions', item_count: 6, id_range: 'g_055-g_060' },
      { lesson_number: 11, lesson_title: 'Te-Form Connections: Sequences, Prohibitions, and Reasons', item_count: 5, id_range: 'g_061-g_065' },
      { lesson_number: 12, lesson_title: 'Desires, Goals, and Going/Coming for a Purpose', item_count: 5, id_range: 'g_066-g_070' },
      { lesson_number: 13, lesson_title: 'Dictionary Form, Nai-Form, and Obligations', item_count: 5, id_range: 'g_071-g_075' },
      { lesson_number: 14, lesson_title: 'Ta-Form, Past Experiences, Changes, and Before/After', item_count: 5, id_range: 'g_076-g_080' },
      { lesson_number: 15, lesson_title: 'Plain Form, Opinions, Quotations, and Sentence Endings', item_count: 5, id_range: 'g_081-g_085' },
    ],
    reading: [
      { lesson_number: 1, lesson_title: 'Self-Introductions and Daily Notes', item_count: 2, id_range: 'r_001-r_002' },
      { lesson_number: 2, lesson_title: 'Schedules, Hours, and Calendar Notices', item_count: 2, id_range: 'r_003-r_004' },
      { lesson_number: 3, lesson_title: 'Shopping Receipts, Menus, and Store Signs', item_count: 2, id_range: 'r_005-r_006' },
      { lesson_number: 4, lesson_title: 'Directions, Maps, and Town Descriptions', item_count: 2, id_range: 'r_007-r_008' },
      { lesson_number: 5, lesson_title: 'Simple Emails and Short Text Messages', item_count: 2, id_range: 'r_009-r_010' },
      { lesson_number: 6, lesson_title: 'School and Classroom Announcements', item_count: 2, id_range: 'r_011-r_012' },
      { lesson_number: 7, lesson_title: 'Home Life, Family, and Weekend Diaries', item_count: 2, id_range: 'r_013-r_014' },
      { lesson_number: 8, lesson_title: 'Weather, Seasons, and Travel Plans', item_count: 2, id_range: 'r_015-r_016' },
      { lesson_number: 9, lesson_title: 'Invitations, Event Flyers, and Information Retrieval', item_count: 2, id_range: 'r_017-r_018' },
      { lesson_number: 10, lesson_title: 'Past Experiences and Integrated N5 Passages', item_count: 2, id_range: 'r_019-r_020' },
    ],
    listening: [
      { lesson_number: 1, lesson_title: 'Greetings, Names, and Simple Introductions', item_count: 3, id_range: 'l_001-l_003' },
      { lesson_number: 2, lesson_title: 'Times, Dates, and Meeting Arrangements', item_count: 3, id_range: 'l_004-l_006' },
      { lesson_number: 3, lesson_title: 'Prices, Quantities, and Shopping Dialogues', item_count: 3, id_range: 'l_007-l_009' },
      { lesson_number: 4, lesson_title: 'Locations, Directions, and Transportation', item_count: 3, id_range: 'l_010-l_012' },
      { lesson_number: 5, lesson_title: 'Classroom Instructions and Study Tasks', item_count: 3, id_range: 'l_013-l_015' },
      { lesson_number: 6, lesson_title: 'Food, Restaurants, and Ordering', item_count: 3, id_range: 'l_016-l_018' },
      { lesson_number: 7, lesson_title: 'Daily Routines, Phone Calls, and Appointments', item_count: 3, id_range: 'l_019-l_021' },
      { lesson_number: 8, lesson_title: 'Weather, Health, and Asking for Permission', item_count: 3, id_range: 'l_022-l_024' },
      { lesson_number: 9, lesson_title: 'Invitations, Hobbies, and Weekend Plans', item_count: 3, id_range: 'l_025-l_027' },
      { lesson_number: 10, lesson_title: 'Quick Responses and Mixed N5 Exam Practice', item_count: 3, id_range: 'l_028-l_030' },
    ],
  },
};

/**
 * Computes the [startIndex, endIndex) slice for a given module lesson number (1-indexed).
 */
export function getLessonSlice(
  moduleKey: CurriculumModuleKey,
  lessonNumber: number
): { start: number; end: number; meta: CurriculumLessonMeta } {
  const lessons = CURRICULUM_INDEX.modules[moduleKey];
  const clamped = Math.max(1, Math.min(lessonNumber, lessons.length));
  let start = 0;
  for (let i = 0; i < clamped - 1; i++) {
    start += lessons[i].item_count;
  }
  const meta = lessons[clamped - 1];
  return { start, end: start + meta.item_count, meta };
}

/**
 * Returns the 1-indexed lesson number for a given array index within a module.
 */
export function getLessonNumberForIndex(
  moduleKey: CurriculumModuleKey,
  itemIndex: number
): number {
  const lessons = CURRICULUM_INDEX.modules[moduleKey];
  let cursor = 0;
  for (const lesson of lessons) {
    if (itemIndex >= cursor && itemIndex < cursor + lesson.item_count) {
      return lesson.lesson_number;
    }
    cursor += lesson.item_count;
  }
  return lessons[lessons.length - 1].lesson_number;
}
