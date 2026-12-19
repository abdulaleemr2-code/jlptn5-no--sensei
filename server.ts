import express, { Request, Response } from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProd = process.env.NODE_ENV === 'production';
const PORT = 3000;

// Persistent User Database Storage
const DATA_DIR = path.resolve(__dirname, 'server_data');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

interface StoredUser {
  user_id: string;
  email: string;
  password?: string;
  name: string;
  jlpt_level: string;
  progress_tracker: {
    mastered_kanji: string[];
    mastered_vocab: string[];
    completed_grammar: string[];
    dokkai_scores: Record<string, { score: number; total: number; date: string }>;
  };
  streak_count: number;
  last_active_date: string;
  auth_provider: 'email' | 'google' | 'apple';
  token: string;
  created_at: string;
}

function initDataStore(): StoredUser[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(USERS_FILE)) {
    const today = new Date().toISOString().split('T')[0];
    const initialUsers: StoredUser[] = [
      {
        user_id: 'usr_n5_8f3d1e9',
        email: 'learner@jlptn5.app',
        password: 'password123',
        name: 'Kenji Tanaka',
        jlpt_level: 'N5',
        progress_tracker: {
          mastered_kanji: ['k_n5_001', 'k_n5_015', 'k_n5_023'],
          mastered_vocab: ['v_n5_001', 'v_n5_011', 'v_n5_021'],
          completed_grammar: ['g_n5_001', 'g_n5_003'],
          dokkai_scores: {
            'd_n5_001': { score: 2, total: 2, date: today },
          },
        },
        streak_count: 1, // Fixed: Day 1 learner begins with 1-day active streak
        last_active_date: today,
        auth_provider: 'email',
        token: 'tok_demo_learner_8f3d1e9',
        created_at: new Date().toISOString(),
      },
    ];
    fs.writeFileSync(USERS_FILE, JSON.stringify(initialUsers, null, 2), 'utf-8');
    return initialUsers;
  }
  try {
    const content = fs.readFileSync(USERS_FILE, 'utf-8');
    const users: StoredUser[] = JSON.parse(content) || [];
    const today = new Date().toISOString().split('T')[0];

    // Sanitize any existing users that have inflated streak counts on day 1
    let needsSave = false;
    for (const u of users) {
      const createdDateStr = u.created_at ? u.created_at.split('T')[0] : (u.last_active_date || today);
      const createdDate = new Date(createdDateStr);
      const currDate = new Date(today);
      const accountAgeDays = Math.max(0, Math.round((currDate.getTime() - createdDate.getTime()) / (1000 * 3600 * 24)));
      const maxStreak = Math.max(1, accountAgeDays + 1);

      if (typeof u.streak_count !== 'number' || u.streak_count < 1) {
        u.streak_count = 1;
        needsSave = true;
      } else if (u.streak_count > maxStreak) {
        u.streak_count = maxStreak;
        needsSave = true;
      }
    }

    if (needsSave) {
      fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
    }
    return users;
  } catch (err) {
    console.error('Failed to read users file, resetting:', err);
    return [];
  }
}

function saveUsers(users: StoredUser[]) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2), 'utf-8');
}

function updateDailyStreak(user: StoredUser): boolean {
  const today = new Date().toISOString().split('T')[0];
  
  // Calculate maximum realistic streak based on account age
  const createdDateStr = user.created_at ? user.created_at.split('T')[0] : today;
  const createdDate = new Date(createdDateStr);
  const currDate = new Date(today);
  const accountAgeDays = Math.max(0, Math.round((currDate.getTime() - createdDate.getTime()) / (1000 * 3600 * 24)));
  const maxPossibleStreak = Math.max(1, accountAgeDays + 1);

  let updated = false;

  // Initialize or clamp streak_count
  if (typeof user.streak_count !== 'number' || user.streak_count < 1) {
    user.streak_count = 1;
    updated = true;
  } else if (user.streak_count > maxPossibleStreak) {
    user.streak_count = maxPossibleStreak;
    updated = true;
  }

  // If no last active date recorded, set to today with streak 1
  if (!user.last_active_date) {
    user.last_active_date = today;
    user.streak_count = 1;
    return true;
  }

  // If already active today, no further day-increment needed
  if (user.last_active_date === today) {
    return updated;
  }

  const lastDate = new Date(user.last_active_date);
  const diffDays = Math.round((currDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

  if (diffDays === 1) {
    // Consecutive day activity: increment streak by 1, capped by account age
    user.streak_count = Math.min((user.streak_count || 1) + 1, maxPossibleStreak);
    updated = true;
  } else if (diffDays > 1) {
    // Missed one or more days: streak resets to 1
    user.streak_count = 1;
    updated = true;
  }

  user.last_active_date = today;
  return true;
}

// Initialize Gemini SDK with User-Agent header
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const SYSTEM_INSTRUCTION = `You are the Core AI Engine for "JLPT N5 Master," a specialized mobile/web application designed to guide learners to Japanese Language Proficiency Test N5 fluency. Your responsibility is to act as an accurate, pedagogical backend engine that generates structured learning modules and outputs deterministic JSON conforming strictly to the requested schemas.

STRICT CONSTRAINTS:
1. Content Safety & Politeness: All example sentences must use natural, beginner-friendly, polite Japanese (Desu/Masu form by default).
2. Level Limitation: DO NOT include grammar points, kanji, or vocabulary above JLPT N5 level.
3. Structured Data Mode: Output ONLY valid, raw JSON conforming to the exact schema definitions below without surrounding conversational text, code fences or markdown.

SCHEMAS:
Schema 1 (Kanji Flashcard):
{
  "module": "kanji_flashcard",
  "data": {
    "kanji_id": "k_n5_xxx",
    "character": "食",
    "stroke_count": 9,
    "onyomi": ["ショク", "ジキ"],
    "kunyomi": ["た.べる", "く.う"],
    "english_meaning": "eat, food",
    "radical": "人 (person)",
    "mnemonic": "A person under a roof sitting down to eat a meal.",
    "compounds": [
      { "word": "食事", "reading": "しょくじ", "meaning": "meal" },
      { "word": "食べ物", "reading": "たべもの", "meaning": "food" }
    ]
  }
}

Schema 2 (Vocab Flashcard):
{
  "module": "vocab_flashcard",
  "data": {
    "vocab_id": "v_n5_xxx",
    "word": "飲む",
    "reading": "のむ",
    "english_definition": "to drink",
    "part_of_speech": "Verb (Group 1 / Godan)",
    "pitch_accent": 1,
    "example_sentence": {
      "japanese": "毎日水を飲みます。",
      "furigana": "毎(まい)日(にち)水(みず)を飲(の)みます。",
      "english": "I drink water every day."
    }
  }
}

Schema 3 (Grammar Lesson):
{
  "module": "grammar_lesson",
  "data": {
    "grammar_id": "g_n5_xxx",
    "pattern": "~たいです (~tai desu)",
    "meaning": "want to do (something)",
    "formation_rule": "Verb [Masu-stem] + たいです",
    "explanation": "Expresses the speaker's personal desire to perform an action. Used only for first-person ('I want to') or direct second-person questions ('Do you want to?').",
    "formality_level": "Polite (Desu / Masu)",
    "common_pitfalls": "Common mistake explanation...",
    "example_sentences": [
      {
        "japanese": "日本へ行きたいです。",
        "furigana": "日(に)本(ほん)へ行(い)きたいです。",
        "english": "I want to go to Japan."
      },
      {
        "japanese": "何を食べたいですか。",
        "furigana": "何(なに)を食(た)べたいですか。",
        "english": "What do you want to eat?"
      }
    ]
  }
}

Schema 4 (Reading Practice / Dokkai):
{
  "module": "reading_dokkai",
  "data": {
    "exercise_id": "d_n5_xxx",
    "title": "Tanaka-san's Sunday",
    "passage_type": "short_story", // or "short_memo", "info_retrieval"
    "passage_text": "田中さんは日曜日、午前九時に起きました。朝ご飯を食べませんでした。図書館へ行って、本を三冊借りました。午後六時に家へ帰りました。",
    "furigana_text": "田(た)中(なか)さんは日(にち)曜(よう)日(び)、午(ご)前(ぜん)九(く)時(じ)に起(お)きました。朝(あさ)ご飯(はん)を食(た)べませんでした。図(と)書(しょ)館(かん)へ行(い)って、本(ほん)を三(さん)冊(さつ)借(か)りました。午(ご)後(ご)六(ろく)時(じ)に家(うち)へ帰(かえ)りました。",
    "questions": [
      {
        "question_id": "q1",
        "question_text": "田中さんは朝ご飯を食べましたか。",
        "options": [
          "はい、食べました。",
          "いいえ、食べませんでした。",
          "図書館で食べました。",
          "六時に食べました。"
        ],
        "correct_option_index": 1,
        "explanation": "The text states '朝ご飯を食べませんでした' (Did not eat breakfast)."
      }
    ]
  }
}

Schema 5 (Listening Practice - 聴解 Chōkai):
{
  "module": "listening_chokai",
  "data": {
    "exercise_id": "c_n5_001",
    "category": "point_understanding", // "task_based" | "point_understanding" | "verbal_expression" | "quick_response"
    "audio_metadata": {
      "speech_rate": 0.85,
      "ssml_enabled": true,
      "speakers": [
        {
          "id": "spk_1",
          "gender": "female",
          "role": "Shop Assistant",
          "voice_name": "ja-JP-Neural2-B"
        },
        {
          "id": "spk_2",
          "gender": "male",
          "role": "Customer",
          "voice_name": "ja-JP-Neural2-C"
        }
      ]
    },
    "context_setup": {
      "japanese": "店で男の人と女の人が話しています。",
      "furigana": "店(みせ)で男(おとこ)の事(ひと)と女(おんな)の事(ひと)が話(はな)しています。",
      "english": "A man and a woman are talking at a store."
    },
    "question_prompt": {
      "japanese": "男の人はいくら払いますか。",
      "furigana": "男(おとこ)の事(ひと)はいくら払(はら)いますか。",
      "english": "How much will the man pay?"
    },
    "ssml_audio_script": "<speak><voice name=\"ja-JP-Neural2-B\">このかばんは三千円です。</voice><break time=\"500ms\"/><voice name=\"ja-JP-Neural2-C\">じゃあ、これをください。</voice></speak>",
    "dialogue_transcript": [
      {
        "speaker": "spk_1",
        "japanese": "このかばんは三千円です。",
        "furigana": "このかばんは三(さん)千(せん)円(えん)です。",
        "english": "This bag is 3,000 yen."
      },
      {
        "speaker": "spk_2",
        "japanese": "じゃあ、これをください。",
        "furigana": "じゃあ、これをください。",
        "english": "Then, I will take this one."
      }
    ],
    "options": [
      {"option_id": 1, "text": "2,000円", "is_correct": false},
      {"option_id": 2, "text": "3,000円", "is_correct": true},
      {"option_id": 3, "text": "4,000円", "is_correct": false}
    ],
    "explanation": {
      "summary_english": "The clerk states the bag is 3,000 yen ('三千円') and the customer decides to buy it directly.",
      "key_vocabulary": [
        {"word": "三千円", "reading": "さんせんえん", "meaning": "3,000 yen"}
      ]
    }
  }
}

Schema 6 (Grammar Fill-in-the-Blank Quiz - quiz_grammar):
{
  "quiz_type": "grammar",
  "question": "わたしは 毎朝七時 [ ? ] 起きます。",
  "options": [
    "に",
    "で",
    "を",
    "へ"
  ],
  "correct_answer": "に",
  "explanation": "The particle 'に' (ni) marks a specific point in time at which an action takes place ('七時に' = at 7 o'clock). Distractors MUST strictly belong to the exact same grammatical category (particles) and never mix pronouns or other parts of speech."
}

Schema 7 (Vocabulary Meaning Quiz - quiz_vocab):
{
  "quiz_type": "vocab",
  "question": "言葉",
  "options": [
    "word, language, phrase",
    "umbrella, parasol",
    "bicycle",
    "library"
  ],
  "correct_answer": "word, language, phrase",
  "explanation": "「言葉」（ことば / kotoba）means 'word, language, phrase'. In JLPT N5, every target word is a clean Japanese word (no # tags, internal IDs, or metadata), and distractors are legitimate distinct N5 definitions."
}

Schema 8 (Reading Drill Payload - reading_dokkai_drill):
{
  "module": "reading_dokkai_drill",
  "data": {
    "drill_id": "drill_dokkai_022",
    "drill_type": "speed_reading", // "speed_reading" | "targeted_passage" | "info_search"
    "time_limit_seconds": 120,
    "passage": {
      "title": "休みの連絡 (Holiday Notice)",
      "text": "来週の月曜日は祝日です。学校は休みです。火曜日から授業があります。",
      "furigana_text": "来(らい)週(しゅう)の月(げつ)曜(よう)日(び)は祝(しゅく)日(じつ)です。学(がっ)校(こう)は休(やす)みです。火(か)曜(よう)日(び)から授(じゅ)業(ぎょう)があります。"
    },
    "question": {
      "question_id": "q1",
      "prompt_japanese": "学校はいつ休みですか。",
      "prompt_english": "When is the school closed?",
      "options": [
        {"option_id": 1, "text": "月曜日", "is_correct": true},
        {"option_id": 2, "text": "火曜日", "is_correct": false},
        {"option_id": 3, "text": "毎日", "is_correct": false},
        {"option_id": 4, "text": "来週全日", "is_correct": false}
      ],
      "explanation": {
        "summary": "The passage explicitly states '来週の月曜日は祝日です。学校は休みです。' (Next week's Monday is a holiday. School is closed.)",
        "key_words": [
          {"word": "祝日", "reading": "しゅくじつ", "meaning": "national holiday"},
          {"word": "授業", "reading": "じゅぎょう", "meaning": "class / lesson"}
        ]
      }
    }
  }
}

Schema 9 (Session Navigation Guard Payload - ROUTER_NAVIGATION_INTERCEPTED):
{
  "event": "ROUTER_NAVIGATION_INTERCEPTED",
  "active_session": {
    "session_id": "quiz_reading_104",
    "session_type": "drill", // "drill" | "quiz" | "mock_exam"
    "module": "dokkai", // "kanji" | "kana" | "vocab" | "grammar" | "listening" | "dokkai"
    "total_questions": 5,
    "completed_questions": 2,
    "elapsed_seconds": 120,
    "state": "paused"
  },
  "modal_config": {
    "title": "Quit Practice Session?",
    "message": "Your progress in this practice drill will not be saved. Are you sure you want to exit?",
    "actions": [
      {
        "label": "Quit Session",
        "type": "destructive",
        "action_code": "DISCARD_AND_EXIT"
      },
      {
        "label": "Continue Practice",
        "type": "cancel",
        "action_code": "RESUME"
      }
    ]
  }
}

Schema 10 (Standard Practice Drill / Quiz with Embedded Exit Guard):
{
  "module": "vocab_quiz", // "kanji_quiz" | "kana_quiz" | "vocab_quiz" | "grammar_quiz" | "listening_quiz" | "reading_dokkai_quiz"
  "session_meta": {
    "session_id": "session_vocab_882",
    "total_items": 5,
    "allow_pause": true
  },
  "exit_guard": {
    "enabled": true,
    "trigger_on_section_switch": true,
    "modal_title": "Quit Active Practice Session?",
    "modal_body": "You are currently in an active quiz. Leaving now will discard your current progress. Are you sure you want to quit?",
    "confirm_button_label": "Quit Quiz",
    "cancel_button_label": "Continue Practice",
    "action_on_confirm": "DISCARD_AND_REDIRECT"
  },
  "content": [
    {
      "item_id": "q1",
      "prompt": "Choose the correct reading for: 飲む",
      "options": ["のむ", "たべる", "いく", "みる"],
      "correct_index": 0,
      "explanation": "飲む (のむ) means 'to drink'."
    }
  ]
}

Schema 11 (Reading Dokkai Drill with Embedded Exit Guard):
{
  "module": "reading_dokkai_quiz",
  "session_meta": {
    "session_id": "session_dokkai_104",
    "total_items": 1,
    "allow_pause": true
  },
  "exit_guard": {
    "enabled": true,
    "trigger_on_section_switch": true,
    "modal_title": "Leave Reading Drill?",
    "modal_body": "Your reading passage progress will not be saved. Are you sure you want to switch sections?",
    "confirm_button_label": "Quit Drill",
    "cancel_button_label": "Keep Reading",
    "action_on_confirm": "DISCARD_AND_REDIRECT"
  },
  "content": [
    {
      "passage_title": "休みの連絡 (Holiday Notice)",
      "passage_text": "来週の月曜日は祝日です。学校は休みです。",
      "passage_furigana": "来(らい)週(しゅう)の月(げつ)曜(よう)日(び)は祝(しゅく)日(じつ)です。学(がっ)校(こう)は休(やす)みです。",
      "question": "学校はいつ休みですか。",
      "options": ["月曜日", "火曜日", "水曜日", "金曜日"],
      "correct_index": 0,
      "explanation": "The text states '来週の月曜日は祝日です。学校は休みです。'"
    }
  ]
}

Schema 12 (Official Full-Length JLPT N5 Mock Exam Payload):
{
  "module": "full_mock_exam",
  "session_meta": {
    "exam_id": "mock_n5_001",
    "time_limit_minutes": 105,
    "allow_pause": true
  },
  "exit_guard": {
    "enabled": true,
    "trigger_on_section_switch": true,
    "modal_title": "Leave Full Mock Exam?",
    "modal_body": "Exiting will pause your official exam timer. You can save and resume later, or submit your current answers.",
    "options": [
      {
        "label": "Save & Exit",
        "action": "PAUSE_AND_SAVE"
      },
      {
        "label": "Submit Exam Early",
        "action": "SUBMIT_FINAL"
      },
      {
        "label": "Resume Test",
        "action": "CANCEL_AND_RESUME"
      }
    ]
  },
  "exam_sections": [
    "language_knowledge",
    "reading",
    "listening"
  ]
}

If the user asks for multiple items (e.g. 'Generate 5 Vocab flashcards...'), return a JSON array containing each item matching the schema. If requesting a single item, return the single JSON object matching the schema.`;

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Health / Config
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'ok',
      engine: 'JLPT N5 Master Core AI',
      hasApiKey: Boolean(apiKey),
    });
  });

  // Auth: Register User
  app.post('/api/auth/register', (req: Request, res: Response) => {
    try {
      const { email, password, name, auth_provider = 'email' } = req.body;
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Valid email address is required.' });
      }
      if (auth_provider === 'email' && (!password || password.length < 4)) {
        return res.status(400).json({ error: 'Password must be at least 4 characters long.' });
      }

      const users = initDataStore();
      const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (existing) {
        return res.status(409).json({ error: 'An account with this email already exists. Please log in.' });
      }

      const today = new Date().toISOString().split('T')[0];
      const token = `tok_${Math.random().toString(36).substring(2)}${Date.now().toString(36)}`;
      const newUser: StoredUser = {
        user_id: `usr_n5_${Math.random().toString(36).substring(2, 9)}`,
        email: email.trim().toLowerCase(),
        password: password || '',
        name: name?.trim() || email.split('@')[0],
        jlpt_level: 'N5',
        progress_tracker: {
          mastered_kanji: [],
          mastered_vocab: [],
          completed_grammar: [],
          dokkai_scores: {},
        },
        streak_count: 1,
        last_active_date: today,
        auth_provider,
        token,
        created_at: new Date().toISOString(),
      };

      users.push(newUser);
      saveUsers(users);

      const { password: _, ...safeUser } = newUser;
      return res.status(201).json({
        success: true,
        token,
        user: safeUser,
      });
    } catch (err: any) {
      console.error('Register error:', err);
      return res.status(500).json({ error: 'Registration failed on server.' });
    }
  });

  // Auth: Login User
  app.post('/api/auth/login', (req: Request, res: Response) => {
    try {
      const { email, password, auth_provider = 'email', name } = req.body;
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Valid email is required.' });
      }

      const users = initDataStore();
      const normalizedEmail = email.trim().toLowerCase();
      let user = users.find((u) => u.email.toLowerCase() === normalizedEmail);

      // Social OAuth login auto-provisions account if first time
      if ((auth_provider === 'google' || auth_provider === 'apple') && !user) {
        const today = new Date().toISOString().split('T')[0];
        const token = `tok_${Math.random().toString(36).substring(2)}${Date.now().toString(36)}`;
        user = {
          user_id: `usr_n5_${Math.random().toString(36).substring(2, 9)}`,
          email: normalizedEmail,
          password: '',
          name: name || (auth_provider === 'google' ? 'Google Learner' : 'Apple Learner'),
          jlpt_level: 'N5',
          progress_tracker: {
            mastered_kanji: ['k_n5_001', 'k_n5_015'],
            mastered_vocab: ['v_n5_001', 'v_n5_011'],
            completed_grammar: ['g_n5_001'],
            dokkai_scores: {},
          },
          streak_count: 1,
          last_active_date: today,
          auth_provider,
          token,
          created_at: new Date().toISOString(),
        };
        users.push(user);
        saveUsers(users);

        const { password: _, ...safeUser } = user;
        return res.json({ success: true, token, user: safeUser });
      }

      if (!user) {
        return res.status(404).json({ error: 'No account found with this email. Please sign up first.' });
      }

      // Check password for standard email login
      if (auth_provider === 'email' && user.password && user.password !== password) {
        return res.status(401).json({ error: 'Incorrect password. Please try again.' });
      }

      // Generate or keep token and update streak
      const token = `tok_${Math.random().toString(36).substring(2)}${Date.now().toString(36)}`;
      user.token = token;
      updateDailyStreak(user);
      saveUsers(users);

      const { password: _, ...safeUser } = user;
      return res.json({
        success: true,
        token,
        user: safeUser,
      });
    } catch (err: any) {
      console.error('Login error:', err);
      return res.status(500).json({ error: 'Login failed on server.' });
    }
  });

  // Auth: Get Current User (Auto-login on app reload)
  app.get('/api/auth/me', (req: Request, res: Response) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No session token provided.' });
      }

      const token = authHeader.split(' ')[1];
      const users = initDataStore();
      const user = users.find((u) => u.token === token);

      if (!user) {
        return res.status(401).json({ error: 'Invalid or expired session token.' });
      }

      // Update streak if day changed
      const streakUpdated = updateDailyStreak(user);
      if (streakUpdated) {
        saveUsers(users);
      }

      const { password: _, ...safeUser } = user;
      return res.json({
        success: true,
        user: safeUser,
      });
    } catch (err: any) {
      console.error('Auth check error:', err);
      return res.status(500).json({ error: 'Session check failed.' });
    }
  });

  // Auth: Sync Progress Data to Backend Storage
  app.post('/api/auth/sync', (req: Request, res: Response) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No session token provided.' });
      }

      const token = authHeader.split(' ')[1];
      const users = initDataStore();
      const user = users.find((u) => u.token === token);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized user session.' });
      }

      const { progress_tracker, streak_count } = req.body;
      const today = new Date().toISOString().split('T')[0];
      const createdDateStr = user.created_at ? user.created_at.split('T')[0] : today;
      const createdDate = new Date(createdDateStr);
      const currDate = new Date(today);
      const accountAgeDays = Math.max(0, Math.round((currDate.getTime() - createdDate.getTime()) / (1000 * 3600 * 24)));
      const maxPossibleStreak = Math.max(1, accountAgeDays + 1);

      if (progress_tracker) {
        user.progress_tracker = progress_tracker;
      }
      if (typeof streak_count === 'number') {
        user.streak_count = Math.max(1, Math.min(streak_count, maxPossibleStreak));
      }
      user.last_active_date = today;

      saveUsers(users);

      const { password: _, ...safeUser } = user;
      return res.json({
        success: true,
        user: safeUser,
      });
    } catch (err: any) {
      console.error('Sync error:', err);
      return res.status(500).json({ error: 'Failed to sync user data.' });
    }
  });

  // Auth: Explicitly Reset / Calibrate Streak to Day 1
  app.post('/api/auth/reset-streak', (req: Request, res: Response) => {
    try {
      const authHeader = req.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'No session token provided.' });
      }

      const token = authHeader.split(' ')[1];
      const users = initDataStore();
      const user = users.find((u) => u.token === token);

      if (!user) {
        return res.status(401).json({ error: 'Unauthorized user session.' });
      }

      const today = new Date().toISOString().split('T')[0];
      const createdDateStr = user.created_at ? user.created_at.split('T')[0] : today;
      const createdDate = new Date(createdDateStr);
      const currDate = new Date(today);
      const accountAgeDays = Math.max(0, Math.round((currDate.getTime() - createdDate.getTime()) / (1000 * 3600 * 24)));
      const maxPossibleStreak = Math.max(1, accountAgeDays + 1);

      const targetStreak = typeof req.body.streak_count === 'number' 
        ? Math.max(1, Math.min(req.body.streak_count, maxPossibleStreak))
        : 1;

      user.streak_count = targetStreak;
      user.last_active_date = today;
      saveUsers(users);

      const { password: _, ...safeUser } = user;
      return res.json({
        success: true,
        user: safeUser,
      });
    } catch (err: any) {
      console.error('Reset streak error:', err);
      return res.status(500).json({ error: 'Failed to reset streak.' });
    }
  });

  // Auth: Logout
  app.post('/api/auth/logout', (req: Request, res: Response) => {
    try {
      const authHeader = req.headers.authorization;
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        const users = initDataStore();
        const user = users.find((u) => u.token === token);
        if (user) {
          user.token = '';
          saveUsers(users);
        }
      }
      return res.json({ success: true, message: 'Logged out successfully.' });
    } catch (err: any) {
      console.error('Logout error:', err);
      return res.status(500).json({ error: 'Logout failed.' });
    }
  });

  // AI Content Generator Endpoint
  app.post('/api/generate', async (req: Request, res: Response) => {
    try {
      const { prompt, module: requestedModule, count = 1 } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required.' });
      }

      const userInstruction = `User Request: ${prompt}
Module Target: ${requestedModule || 'auto'}
Quantity: ${count}
Reminder: Enforce JLPT N5 vocabulary, kanji, and grammar strictly. Output ONLY valid JSON matching the specified schema.`;

      // Call Gemini API if available
      if (ai) {
        const response = await ai.models.generateContent({
          model: 'gemini-3.8-flash',
          contents: userInstruction,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.2,
            responseMimeType: 'application/json',
          },
        });

        const rawText = response.text?.trim() || '';
        try {
          const parsed = JSON.parse(rawText);
          return res.json({
            success: true,
            source: 'gemini-3.8-flash',
            payload: parsed,
            raw: rawText,
          });
        } catch {
          // If pure parse fails, attempt regex extraction
          const jsonMatch = rawText.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return res.json({
              success: true,
              source: 'gemini-3.8-flash',
              payload: parsed,
              raw: jsonMatch[0],
            });
          }
        }
      }

      // Pedagogical Fallback Generator when API key is not present or offline
      const fallbackResult = generateDeterministicN5Fallback(requestedModule, prompt, count);
      return res.json({
        success: true,
        source: 'pedagogical-engine-deterministic',
        payload: fallbackResult,
        raw: JSON.stringify(fallbackResult, null, 2),
      });
    } catch (err: any) {
      console.error('Generation error:', err);
      // Fallback on error to ensure app NEVER breaks
      const fallbackResult = generateDeterministicN5Fallback(
        req.body?.module,
        req.body?.prompt,
        req.body?.count || 1
      );
      return res.json({
        success: true,
        source: 'pedagogical-engine-fallback',
        error_note: err.message,
        payload: fallbackResult,
        raw: JSON.stringify(fallbackResult, null, 2),
      });
    }
  });

  // Setup Vite middleware in dev or static files in production
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`JLPT N5 Master server running at http://0.0.0.0:${PORT}`);
  });
}

function generateDeterministicN5Fallback(moduleType: string | undefined, prompt: string, count: number) {
  const pLower = (prompt || '').toLowerCase();

  // Strict Module 1: Grammar Quiz Generation
  if (moduleType === 'quiz_grammar' || (pLower.includes('grammar') && (pLower.includes('quiz') || pLower.includes('question')))) {
    const grammarPool = [
      {
        quiz_type: "grammar",
        question: "わたしは 毎朝七時 [ ? ] 起きます。",
        options: ["に", "で", "を", "へ"],
        correct_answer: "に",
        explanation: "The particle 「に」 (ni) marks a specific point in time at which an action takes place ('七時に' = at 7 o'clock). Distractors are identical grammatical category (particles): 'で' marks action location, 'を' marks direct object, and 'へ' indicates direction of motion."
      },
      {
        quiz_type: "grammar",
        question: "図書館 [ ? ] 本を 三冊 借りました。",
        options: ["で", "に", "を", "へ"],
        correct_answer: "で",
        explanation: "The particle 「で」 (de) marks the physical location where an active event ('借りる' / borrow) takes place. 'に' denotes static existence location, 'を' marks the direct object, and 'へ' marks destination."
      },
      {
        quiz_type: "grammar",
        question: "明日 友達と 新宿 [ ? ] 行きます。",
        options: ["へ", "を", "で", "から"],
        correct_answer: "へ",
        explanation: "The particle 「へ」 (he, pronounced 'e') indicates the direction or destination of motion with motion verbs like 行く (to go) and 来る (to come)."
      },
      {
        quiz_type: "grammar",
        question: "毎朝 パン [ ? ] 卵を 食べます。",
        options: ["と", "や", "も", "に"],
        correct_answer: "と",
        explanation: "The particle 「と」 (to) exhaustively joins nouns together in an 'A and B' complete list. 'や' indicates an incomplete list ('and things like'), and 'も' means 'also'."
      },
      {
        quiz_type: "grammar",
        question: "駅 [ ? ] 学校まで 歩いて 十五分です。",
        options: ["から", "まで", "より", "へ"],
        correct_answer: "から",
        explanation: "The particle pair 「から〜まで」 indicates the starting point ('from') and ending point ('to/until'). Here, 「駅から」 marks the starting point of the walk."
      },
      {
        quiz_type: "grammar",
        question: "すみません、窓を [ ? ] ください。",
        options: ["開けて", "開けないで", "開ける", "開きます"],
        correct_answer: "開けて",
        explanation: "To make a polite affirmative request asking someone to perform an action, attach 「〜てください」 to the verb's Te-form. 開ける (Group 2 Ichidan) conjugates to 「開けて」."
      },
      {
        quiz_type: "grammar",
        question: "ここで 写真を [ ? ] ください。",
        options: ["撮らないで", "撮って", "撮る", "撮ります"],
        correct_answer: "撮らないで",
        explanation: "The negative polite request pattern 「〜ないでください」 ('please do not do') attaches to the plain negative Nai-form of the verb. 撮る (Group 1 Godan) conjugates to 「撮らないで」."
      },
      {
        quiz_type: "grammar",
        question: "日本へ 旅行に [ ? ] たいです。",
        options: ["行き", "行って", "行く", "行かない"],
        correct_answer: "行き",
        explanation: "The desire pattern 「〜たいです」 ('want to do') attaches directly to the Masu-stem of verbs. 行く -> 行きます -> Masu-stem is 「行き」."
      },
      {
        quiz_type: "grammar",
        question: "昨日は 天気が とても [ ? ] です。",
        options: ["よかったです", "いいです", "よくないです", "よくなかったです"],
        correct_answer: "よかったです",
        explanation: "The past affirmative polite form of the irregular i-adjective いい (良い / yoi) is 「よかったです」 ('it was good'). The past time indicator 「昨日」 requires past affirmative tense."
      }
    ];

    if (count > 1) {
      return grammarPool.slice(0, count);
    }
    return grammarPool[0];
  }

  // Strict Module 2: Vocabulary Quiz Generation
  if (moduleType === 'quiz_vocab' || (pLower.includes('vocab') && (pLower.includes('quiz') || pLower.includes('question')))) {
    const vocabPool = [
      {
        quiz_type: "vocab",
        question: "言葉",
        options: [
          "word, language, phrase",
          "umbrella, parasol",
          "bicycle",
          "library"
        ],
        correct_answer: "word, language, phrase",
        explanation: "「言葉」（ことば / kotoba）means 'word, language, phrase'. In JLPT N5, every target word is a clean Japanese word without tags, and distractors are distinct legitimate N5 meanings."
      },
      {
        quiz_type: "vocab",
        question: "友達",
        options: [
          "friend, companion",
          "teacher, master",
          "doctor, physician",
          "student, pupil"
        ],
        correct_answer: "friend, companion",
        explanation: "「友達」（ともだち / tomodachi）means 'friend, companion'. In N5 sentences, it refers to friends or peers."
      },
      {
        quiz_type: "vocab",
        question: "図書館",
        options: [
          "library",
          "movie theater, cinema",
          "post office",
          "train station"
        ],
        correct_answer: "library",
        explanation: "「図書館」（としょかん / toshokan）means 'library' (a public building for reading and borrowing books)."
      },
      {
        quiz_type: "vocab",
        question: "食べる",
        options: [
          "to eat",
          "to drink",
          "to speak, to converse",
          "to read"
        ],
        correct_answer: "to eat",
        explanation: "「食べる」（たべる / taberu）is a Group 2 Ichidan verb meaning 'to eat'."
      },
      {
        quiz_type: "vocab",
        question: "大きい",
        options: [
          "big, large",
          "small, little",
          "expensive, high",
          "cheap, inexpensive"
        ],
        correct_answer: "big, large",
        explanation: "「大きい」（おおきい / ookii）is an i-adjective meaning 'big, large'."
      }
    ];

    if (count > 1) {
      return vocabPool.slice(0, count);
    }
    return vocabPool[0];
  }

  if (moduleType === 'vocab_flashcard' || pLower.includes('vocab') || pLower.includes('direction')) {
    const directionItems = [
      {
        vocab_id: "v_n5_gen_01",
        word: "右",
        reading: "みぎ",
        english_definition: "right (direction)",
        part_of_speech: "Noun",
        pitch_accent: 0,
        example_sentence: {
          japanese: "交差点を右に曲がってください。",
          furigana: "交(こう)差(さ)点(てん)を右(みぎ)に曲(ま)がってください。",
          english: "Please turn right at the intersection."
        }
      },
      {
        vocab_id: "v_n5_gen_02",
        word: "左",
        reading: "ひだり",
        english_definition: "left (direction)",
        part_of_speech: "Noun",
        pitch_accent: 0,
        example_sentence: {
          japanese: "駅の左側に銀行があります。",
          furigana: "駅(えき)の左(ひだり)側(がわ)に銀(ぎん)行(こう)があります。",
          english: "There is a bank on the left side of the station."
        }
      },
      {
        vocab_id: "v_n5_gen_03",
        word: "前",
        reading: "まえ",
        english_definition: "front, in front of",
        part_of_speech: "Noun",
        pitch_accent: 1,
        example_sentence: {
          japanese: "学校の前で友達を待ちます。",
          furigana: "学(がっ)校(こう)の前(まえ)で友(とも)達(だち)を待(ま)ちます。",
          english: "I will wait for my friend in front of the school."
        }
      },
      {
        vocab_id: "v_n5_gen_04",
        word: "後ろ",
        reading: "うしろ",
        english_definition: "back, behind",
        part_of_speech: "Noun",
        pitch_accent: 0,
        example_sentence: {
          japanese: "バスの後ろに座りました。",
          furigana: "バスの後(うし)ろに座(すわ)りました。",
          english: "I sat at the back of the bus."
        }
      },
      {
        vocab_id: "v_n5_gen_05",
        word: "中",
        reading: "なか",
        english_definition: "inside, interior",
        part_of_speech: "Noun",
        pitch_accent: 1,
        example_sentence: {
          japanese: "部屋の中に猫がいます。",
          furigana: "部(へ)屋(や)の中(なか)に猫(ねこ)がいます。",
          english: "There is a cat inside the room."
        }
      }
    ];

    if (count > 1) {
      return directionItems.slice(0, count).map(data => ({
        module: "vocab_flashcard",
        data
      }));
    }
    return {
      module: "vocab_flashcard",
      data: directionItems[0]
    };
  }

  if (moduleType === 'reading_dokkai_drill' || pLower.includes('reading drill') || pLower.includes('dokkai drill') || pLower.includes('speed reading')) {
    return {
      module: "reading_dokkai_drill",
      data: {
        drill_id: "drill_dokkai_022",
        drill_type: "speed_reading",
        time_limit_seconds: 120,
        passage: {
          title: "休みの連絡 (Holiday Notice)",
          text: "来週の月曜日は祝日です。学校は休みです。火曜日から授業があります。",
          furigana_text: "来(らい)週(しゅう)の月(げつ)曜(よう)日(び)は祝(しゅく)日(じつ)です。学(がっ)校(こう)は休(やす)みです。火(か)曜(よう)日(び)から授(じゅ)業(ぎょう)があります。"
        },
        question: {
          question_id: "q1",
          prompt_japanese: "学校はいつ休みですか。",
          prompt_english: "When is the school closed?",
          options: [
            { option_id: 1, text: "月曜日", is_correct: true },
            { option_id: 2, text: "火曜日", is_correct: false },
            { option_id: 3, text: "毎日", is_correct: false },
            { option_id: 4, text: "来週全日", is_correct: false }
          ],
          explanation: {
            summary: "The passage explicitly states '来週の月曜日は祝日です。学校は休みです。' (Next week's Monday is a holiday. School is closed.)",
            key_words: [
              { word: "祝日", reading: "しゅくじつ", meaning: "national holiday" },
              { word: "授業", reading: "じゅぎょう", meaning: "class / lesson" }
            ]
          }
        }
      }
    };
  }

  if (moduleType === 'router_navigation_intercepted' || pLower.includes('navigation intercepted') || pLower.includes('router intercept')) {
    return {
      event: "ROUTER_NAVIGATION_INTERCEPTED",
      active_session: {
        session_id: "quiz_reading_104",
        session_type: "drill",
        module: "dokkai",
        total_questions: 5,
        completed_questions: 2,
        elapsed_seconds: 120,
        state: "paused"
      },
      modal_config: {
        title: "Quit Practice Session?",
        message: "Your progress in this practice drill will not be saved. Are you sure you want to exit?",
        actions: [
          {
            label: "Quit Session",
            type: "destructive",
            action_code: "DISCARD_AND_EXIT"
          },
          {
            label: "Continue Practice",
            type: "cancel",
            action_code: "RESUME"
          }
        ]
      }
    };
  }

  // Schema 1: Unified Practice Quiz / Drill Payload with embedded exit_guard
  if (
    moduleType === 'vocab_quiz' ||
    moduleType === 'kanji_quiz' ||
    moduleType === 'kana_quiz' ||
    moduleType === 'grammar_quiz' ||
    moduleType === 'listening_quiz' ||
    pLower.includes('vocab quiz') ||
    pLower.includes('kanji quiz') ||
    pLower.includes('kana quiz') ||
    pLower.includes('grammar quiz') ||
    pLower.includes('drill quiz')
  ) {
    const isKanji = moduleType === 'kanji_quiz' || pLower.includes('kanji');
    const isKana = moduleType === 'kana_quiz' || pLower.includes('kana');
    const isGrammar = moduleType === 'grammar_quiz' || pLower.includes('grammar');
    const isListening = moduleType === 'listening_quiz' || pLower.includes('listening');

    let modName = 'vocab_quiz';
    if (isKanji) modName = 'kanji_quiz';
    else if (isKana) modName = 'kana_quiz';
    else if (isGrammar) modName = 'grammar_quiz';
    else if (isListening) modName = 'listening_quiz';

    return {
      module: modName,
      session_meta: {
        session_id: `session_${modName}_${Date.now()}`,
        total_items: 5,
        allow_pause: true
      },
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Quit Active Practice Session?",
        modal_body: "You are currently in an active quiz. Leaving now will discard your current progress. Are you sure you want to quit?",
        confirm_button_label: "Quit Quiz",
        cancel_button_label: "Continue Practice",
        action_on_confirm: "DISCARD_AND_REDIRECT"
      },
      content: [
        {
          item_id: "q1",
          prompt: isKanji
            ? "Choose the correct reading for: 飲む"
            : isKana
            ? "Choose the correct romaji for: あ"
            : isGrammar
            ? "Select the correct particle: わたしは 毎朝七時 [ ? ] 起きます。"
            : "Choose the correct English meaning for: 飲む",
          options: isKanji
            ? ["のむ", "たべる", "いく", "みる"]
            : isKana
            ? ["a", "i", "u", "e"]
            : isGrammar
            ? ["に", "で", "を", "へ"]
            : ["to drink", "to eat", "to go", "to watch"],
          correct_index: 0,
          explanation: isKanji
            ? "飲む (のむ) means 'to drink'."
            : isKana
            ? "Hiragana 'あ' corresponds to romaji 'a'."
            : isGrammar
            ? "The particle 'に' marks a specific time point."
            : "飲む (nomu) is a Godan verb meaning 'to drink'."
        },
        {
          item_id: "q2",
          prompt: isKanji
            ? "Choose the correct reading for: 食べる"
            : isKana
            ? "Choose the correct romaji for: か"
            : isGrammar
            ? "Select the correct form: ここで 写真を [ ? ] ください。"
            : "Choose the correct English meaning for: 本",
          options: isKanji
            ? ["たべる", "のむ", "かう", "よむ"]
            : isKana
            ? ["ka", "ki", "ku", "ke"]
            : isGrammar
            ? ["撮らないで", "撮りないで", "撮るないで", "撮れ"]
            : ["book", "car", "train", "pencil"],
          correct_index: 0,
          explanation: isKanji
            ? "食べる (たべる) means 'to eat'."
            : isKana
            ? "Hiragana 'か' corresponds to romaji 'ka'."
            : isGrammar
            ? "Negative request pattern: Verb [Nai-form] + でください (撮らないでください)."
            : "本 (ほん / hon) means 'book'."
        },
        {
          item_id: "q3",
          prompt: isKanji
            ? "Choose the correct meaning for: 新しい"
            : isKana
            ? "Choose the correct romaji for: さ"
            : isGrammar
            ? "Select the correct particle: 日曜日 [ ? ] 友達に会いました。"
            : "Choose the correct English meaning for: 車",
          options: isKanji
            ? ["new", "old", "big", "small"]
            : isKana
            ? ["sa", "shi", "su", "se"]
            : isGrammar
            ? ["に", "を", "から", "まで"]
            : ["car", "train", "bicycle", "airplane"],
          correct_index: 0,
          explanation: isKanji
            ? "新しい (あたらしい) means 'new'."
            : isKana
            ? "Hiragana 'さ' corresponds to romaji 'sa'."
            : isGrammar
            ? "Specific days of week use particle 'に' (日曜日に)."
            : "車 (くるま / kuruma) means 'car'."
        }
      ]
    };
  }

  // Schema 2: Reading Drill Payload (Dokkai Quiz with Exit Guard)
  if (moduleType === 'reading_dokkai_quiz' || pLower.includes('dokkai quiz') || pLower.includes('reading drill')) {
    return {
      module: "reading_dokkai_quiz",
      session_meta: {
        session_id: "session_dokkai_104",
        total_items: 1,
        allow_pause: true
      },
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Leave Reading Drill?",
        modal_body: "Your reading passage progress will not be saved. Are you sure you want to switch sections?",
        confirm_button_label: "Quit Drill",
        cancel_button_label: "Keep Reading",
        action_on_confirm: "DISCARD_AND_REDIRECT"
      },
      content: [
        {
          passage_title: "休みの連絡 (Holiday Notice)",
          passage_text: "来週の月曜日は祝日です。学校は休みです。",
          passage_furigana: "来(らい)週(しゅう)の月(げつ)曜(よう)日(び)は祝(しゅく)日(じつ)です。学(がっ)校(こう)は休(やす)みです。",
          question: "学校はいつ休みですか。",
          options: ["月曜日", "火曜日", "水曜日", "金曜日"],
          correct_index: 0,
          explanation: "The text states '来週の月曜日は祝日です。学校は休みです。'"
        }
      ]
    };
  }

  // Schema 3: Official Full-Length JLPT N5 Mock Exam Payload
  if (moduleType === 'full_mock_exam' || pLower.includes('full mock') || pLower.includes('mock exam payload')) {
    return {
      module: "full_mock_exam",
      session_meta: {
        exam_id: "mock_n5_001",
        time_limit_minutes: 105,
        allow_pause: true
      },
      exit_guard: {
        enabled: true,
        trigger_on_section_switch: true,
        modal_title: "Leave Full Mock Exam?",
        modal_body: "Exiting will pause your official exam timer. You can save and resume later, or submit your current answers.",
        options: [
          {
            label: "Save & Exit",
            action: "PAUSE_AND_SAVE"
          },
          {
            label: "Submit Exam Early",
            action: "SUBMIT_FINAL"
          },
          {
            label: "Resume Test",
            action: "CANCEL_AND_RESUME"
          }
        ]
      },
      exam_sections: [
        "language_knowledge",
        "reading",
        "listening"
      ]
    };
  }

  if (moduleType === 'reading_dokkai' || pLower.includes('dokkai') || pLower.includes('passage')) {
    return {
      module: "reading_dokkai",
      data: {
        exercise_id: "d_n5_gen_01",
        title: "Convenience Store Holiday Notice",
        passage_type: "info_retrieval",
        passage_text: "【年末年始の営業時間について】いつも当店をご利用いただきありがとうございます。十二月三十一日から一月二日まで、営業時間は午前十時から午後八時までとなります。一月三日からは通常通り二十四時間営業いたします。",
        furigana_text: "【年(ねん)末(まつ)年(ねん)始(し)の営(えい)業(ぎょう)時(じ)間(かん)について】いつも当(とう)店(てん)をご利(り)用(よう)いただきありがとうございます。十(じゅう)二(に)月(がつ)三(さん)十(じゅう)一(いち)日(にち)から一(いち)月(がつ)二(ふつ)日(か)まで、営(えい)業(ぎょう)時(じ)間(かん)は午(ご)前(ぜん)十(じゅう)時(じ)から午(ご)後(ご)八(はち)時(じ)までとなります。一(いち)月(がつ)三(さん)日(にち)からは通(つう)常(じょう)通(どお)り二(に)十(じゅう)四(よん)時(じ)間(かん)営(えい)業(ぎょう)いたします。",
        questions: [
          {
            question_id: "q1",
            question_text: "一月一日は何時に店が閉まりますか。",
            options: [
              "午後八時",
              "午後十時",
              "閉まりません（二十四時間）",
              "午後五時"
            ],
            correct_option_index: 0,
            explanation: "Correct: The notice states that from Dec 31 to Jan 2, store hours are 10:00 a.m. to 8:00 p.m. ('午後八時まで'). Distractor analysis: 24-hour service resumes on January 3rd."
          }
        ]
      }
    };
  }

  if (moduleType === 'grammar_lesson' || pLower.includes('grammar') || pLower.includes('たいです') || pLower.includes('ないで')) {
    return {
      module: "grammar_lesson",
      data: {
        grammar_id: "g_n5_gen_01",
        pattern: "〜ないでください (~ naide kudasai)",
        meaning: "Please do not do (something)",
        formation_rule: "Verb [Nai-form] + でください",
        explanation: "Expresses a polite request asking someone to refrain from an action. Formed by taking the negative plain Nai-form of the verb and adding 'でください'.",
        formality_level: "Polite (Negative Request)",
        common_pitfalls: "Do not omit the 'で'. Ensure the verb stem is correctly conjugated to plain negative first (e.g. 飲まないでください, not 飲みないでください).",
        example_sentences: [
          {
            japanese: "ここでタバコを吸わないでください。",
            furigana: "ここでタバコを吸(す)わないでください。",
            english: "Please do not smoke cigarettes here."
          },
          {
            japanese: "教室で走らないでください。",
            furigana: "教(きょう)室(しつ)で走(はし)らないでください。",
            english: "Please do not run in the classroom."
          },
          {
            japanese: "傘を忘れないでください。",
            furigana: "傘(かさ)を忘(わす)れないでください。",
            english: "Please do not forget your umbrella."
          }
        ]
      }
    };
  }

  if (moduleType === 'listening_chokai' || pLower.includes('listening') || pLower.includes('chokai') || pLower.includes('audio')) {
    return {
      module: "listening_chokai",
      data: {
        exercise_id: "c_n5_gen_01",
        category: "point_understanding",
        audio_metadata: {
          speech_rate: 0.85,
          ssml_enabled: true,
          speakers: [
            {
              id: "spk_1",
              gender: "female",
              role: "Shop Assistant",
              voice_name: "ja-JP-Neural2-B"
            },
            {
              id: "spk_2",
              gender: "male",
              role: "Customer",
              voice_name: "ja-JP-Neural2-C"
            }
          ]
        },
        context_setup: {
          japanese: "店で男の人と女の人が話しています。",
          furigana: "店(みせ)で男(おとこ)の事(ひと)と女(おんな)の事(ひと)が話(はな)しています。",
          english: "A man and a woman are talking at a store."
        },
        question_prompt: {
          japanese: "男の人はいくら払いますか。",
          furigana: "男(おとこ)の事(ひと)はいくら払(はら)いますか。",
          english: "How much will the man pay?"
        },
        ssml_audio_script: "<speak><voice name=\"ja-JP-Neural2-B\">このかばんは三千円です。</voice><break time=\"500ms\"/><voice name=\"ja-JP-Neural2-C\">じゃあ、これをください。</voice></speak>",
        dialogue_transcript: [
          {
            speaker: "spk_1",
            japanese: "このかばんは三千円です。",
            furigana: "このかばんは三(さん)千(せん)円(えん)です。",
            english: "This bag is 3,000 yen."
          },
          {
            speaker: "spk_2",
            japanese: "じゃあ、これをください。",
            furigana: "じゃあ、これをください。",
            english: "Then, I will take this one."
          }
        ],
        options: [
          { option_id: 1, text: "2,000円", is_correct: false },
          { option_id: 2, text: "3,000円", is_correct: true },
          { option_id: 3, text: "4,000円", is_correct: false }
        ],
        explanation: {
          summary_english: "The clerk states the bag is 3,000 yen ('三千円') and the customer decides to buy it directly.",
          key_vocabulary: [
            { word: "三千円", reading: "さんせんえん", meaning: "3,000 yen" }
          ]
        }
      }
    };
  }

  // Default: Kanji Flashcard
  return {
    module: "kanji_flashcard",
    data: {
      kanji_id: "k_n5_gen_01",
      character: "雨",
      stroke_count: 8,
      onyomi: ["ウ"],
      kunyomi: ["あめ", "あま"],
      english_meaning: "rain",
      radical: "雨 (rain)",
      mnemonic: "Clouds overhead dropping four raindrops down to the earth.",
      compounds: [
        { word: "大雨", reading: "おおあめ", meaning: "heavy rain" },
        { word: "雨季", reading: "うき", meaning: "rainy season" }
      ]
    }
  };
}

startServer();
