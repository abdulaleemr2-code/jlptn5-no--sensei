import { ListeningExerciseData, ListeningCategory } from '../types';

interface RawTurn {
  role: string;
  gender: 'female' | 'male';
  japanese: string;
  furigana: string;
  english: string;
}

interface RawListeningSpec {
  id: string;
  lesson: number;
  category: ListeningCategory;
  ctxJp: string;
  ctxFuri: string;
  ctxEn: string;
  qJp: string;
  qFuri: string;
  qEn: string;
  turns: RawTurn[];
  options: [string, string, boolean][]; // [japanese, furigana, is_correct]
  summary: string;
  vocab: [string, string, string][]; // [word, reading, meaning]
}

function buildListeningItem(s: RawListeningSpec): ListeningExerciseData {
  const uniqueSpeakers: { id: string; gender: 'female' | 'male'; role: string; voice_name: string }[] = [];
  const roleToId = new Map<string, string>();
  const roleToVoice = new Map<string, string>();

  s.turns.forEach((t) => {
    if (!roleToId.has(t.role)) {
      const idx = uniqueSpeakers.length + 1;
      const id = `spk_${idx}`;
      const voice = t.gender === 'female' ? 'ja-JP-Neural2-B' : 'ja-JP-Neural2-C';
      roleToId.set(t.role, id);
      roleToVoice.set(t.role, voice);
      uniqueSpeakers.push({ id, gender: t.gender, role: t.role, voice_name: voice });
    }
  });

  const ssmlBody = s.turns
    .map((t) => `<voice name="${roleToVoice.get(t.role)}">${t.japanese}</voice>`)
    .join('<break time="500ms"/>');

  return {
    exercise_id: s.id,
    lesson_number: s.lesson,
    category: s.category,
    audio_metadata: {
      speech_rate: 0.85,
      ssml_enabled: true,
      speakers: uniqueSpeakers,
    },
    context_setup: {
      japanese: s.ctxJp,
      furigana: s.ctxFuri,
      english: s.ctxEn,
    },
    question_prompt: {
      japanese: s.qJp,
      furigana: s.qFuri,
      english: s.qEn,
    },
    ssml_audio_script: `<speak>${ssmlBody}<break time="1200ms"/><voice name="ja-JP-Neural2-B">${s.qJp}</voice></speak>`,
    dialogue_transcript: s.turns.map((t) => ({
      speaker: roleToId.get(t.role) || 'spk_1',
      japanese: t.japanese,
      furigana: t.furigana,
      english: t.english,
    })),
    options: s.options.map(([jp, furi, correct], idx) => ({
      option_id: idx + 1,
      text: jp,
      japanese: jp,
      furigana: furi,
      is_correct: correct,
    })),
    explanation: {
      summary_english: s.summary,
      key_vocabulary: s.vocab.map(([word, reading, meaning]) => ({ word, reading, meaning })),
    },
  };
}

/**
 * JLPT N5 Listening (Chōkai) Curriculum — 10 Lessons × 3 Items (l_001 to l_030)
 * Every prompt, dialogue turn, and option carries clean `japanese` + bracketed `furigana`.
 */
const RAW_LISTENING_SPECS: RawListeningSpec[] = [
  // Lesson 1: Greetings, Names, and Simple Introductions (l_001 - l_003)
  {
    id: 'l_001',
    lesson: 1,
    category: 'point_understanding',
    ctxJp: '教室で学生が自己紹介をしています。',
    ctxFuri: '教(きょう)室(しつ)で学(がく)生(せい)が自(じ)己(こ)紹(しょう)介(かい)をしています。',
    ctxEn: 'A student is introducing himself in the classroom.',
    qJp: 'マイクさんの国はどこですか。',
    qFuri: 'マイクさんの国(くに)はどこですか。',
    qEn: 'Which country is Mike from?',
    turns: [
      { role: 'Teacher (先生)', gender: 'female', japanese: 'マイクさん、自己紹介をお願いします。', furigana: 'マイクさん、自(じ)己(こ)紹(しょう)介(かい)をお願(ねが)いします。', english: 'Mike, please introduce yourself.' },
      { role: 'Student (学生)', gender: 'male', japanese: 'はじめまして。マイクです。カナダから来ました。', furigana: 'はじめまして。マイクです。カナダから来(き)ました。', english: 'Nice to meet you. I am Mike. I came from Canada.' },
      { role: 'Teacher (先生)', gender: 'female', japanese: '今、東京に住んでいますか。', furigana: '今(いま)、東(とう)京(きょう)に住(す)んでいますか。', english: 'Do you live in Tokyo now?' },
      { role: 'Student (学生)', gender: 'male', japanese: 'はい、先月から新宿に住んでいます。よろしくお願いします。', furigana: 'はい、先(せん)月(げつ)から新(しん)宿(じゅく)に住(す)んでいます。よろしくお願(ねが)いします。', english: 'Yes, since last month I have lived in Shinjuku. Pleased to meet you.' },
    ],
    options: [
      ['アメリカ', 'アメリカ', false],
      ['カナダ', 'カナダ', true],
      ['イギリス', 'イギリス', false],
      ['オーストラリア', 'オーストラリア', false],
    ],
    summary: "Mike states 'カナダから来ました' (I came from Canada).",
    vocab: [['自己紹介', 'じこしょうかい', 'self-introduction'], ['住む', 'すむ', 'to live'], ['先月', 'せんげつ', 'last month']],
  },
  {
    id: 'l_002',
    lesson: 1,
    category: 'quick_response',
    ctxJp: '朝、会社で会いました。',
    ctxFuri: '朝(あさ)、会(かい)社(しゃ)で会(あ)いました。',
    ctxEn: 'Meeting a coworker in the morning at the office.',
    qJp: 'なんと答えますか。',
    qFuri: 'なんと答(こた)えますか。',
    qEn: 'How should you reply?',
    turns: [
      { role: 'Colleague (同僚)', gender: 'female', japanese: '山田さん、おはようございます。今日もいい天気ですね。', furigana: '山(やま)田(だ)さん、おはようございます。今日(きょう)もいい天(てん)気(き)ですね。', english: 'Good morning, Yamada-san. Nice weather today, isn’t it?' },
    ],
    options: [
      ['おはようございます。本当にそうですね。', 'おはようございます。本(ほん)当(とう)にそうですね。', true],
      ['おやすみなさい。いい天気ですね。', 'おやすみなさい。いい天(てん)気(き)ですね。', false],
      ['ごちそうさまでした。', 'ごちそうさまでした。', false],
      ['いってきます。', 'いってきます。', false],
    ],
    summary: "In the morning, reply with 'おはようございます' and agree with the weather comment.",
    vocab: [['天気', 'てんき', 'weather'], ['本当', 'ほんとう', 'really / true']],
  },
  {
    id: 'l_003',
    lesson: 1,
    category: 'point_understanding',
    ctxJp: 'パーティーで男の人と女の人が話しています。',
    ctxFuri: 'パーティーで男(おとこ)の人(ひと)と女(おんな)の人(ひと)が話(はな)しています。',
    ctxEn: 'A man and a woman are talking at a party.',
    qJp: '女の人の仕事は何ですか。',
    qFuri: '女(おんな)の人(ひと)の仕(し)事(ごと)は何(なん)ですか。',
    qEn: 'What is the woman’s job?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: 'スミスさん、大学で働いていますか。', furigana: 'スミスさん、大(だい)学(がく)で働(はたら)いていますか。', english: 'Smith-san, do you work at a university?' },
      { role: 'Woman (女性)', gender: 'female', japanese: 'いいえ、病院で働いています。医者です。', furigana: 'いいえ、病(びょう)院(いん)で働(はたら)いています。医(い)者(しゃ)です。', english: 'No, I work at a hospital. I am a doctor.' },
      { role: 'Man (男性)', gender: 'male', japanese: 'すごいですね。私は銀行員です。', furigana: 'すごいですね。私(わたし)は銀(ぎん)行(こう)員(いん)です。', english: 'That’s great. I am a bank clerk.' },
    ],
    options: [
      ['大学の先生', '大(だい)学(がく)の先(せん)生(せい)', false],
      ['銀行員', '銀(ぎん)行(こう)員(いん)', false],
      ['医者', '医(い)者(しゃ)', true],
      ['学生', '学(がく)生(せい)', false],
    ],
    summary: "The woman says '病院で働いています。医者です' (I work at a hospital. I am a doctor).",
    vocab: [['働く', 'はたらく', 'to work'], ['医者', 'いしゃ', 'doctor'], ['銀行員', 'ぎんこういん', 'bank employee']],
  },

  // Lesson 2: Times, Dates, and Meeting Arrangements (l_004 - l_006)
  {
    id: 'l_004',
    lesson: 2,
    category: 'point_understanding',
    ctxJp: '男の人と女の人が映画の時間について話しています。',
    ctxFuri: '男(おとこ)の人(ひと)と女(おんな)の人(ひと)が映(えい)画(が)の時(じ)間(かん)について話(はな)しています。',
    ctxEn: 'A man and a woman are talking about a movie time.',
    qJp: '二人は何時に駅で会いますか。',
    qFuri: '二人(ふたり)は何(なん)時(じ)に駅(えき)で会(あ)いますか。',
    qEn: 'What time will they meet at the station?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: '映画は何時からですか。', furigana: '映(えい)画(が)は何(なん)時(じ)からですか。', english: 'What time does the movie start?' },
      { role: 'Man (男性)', gender: 'male', japanese: '三時半からです。三時に駅で会いましょうか。', furigana: '三(さん)時(じ)半(はん)からです。三(さん)時(じ)に駅(えき)で会(あ)いましょうか。', english: 'From 3:30. Shall we meet at the station at 3:00?' },
      { role: 'Woman (女性)', gender: 'female', japanese: 'チケットを買いたいですから、二時半に会いませんか。', furigana: 'チケットを買(か)いたいですから、二(に)時(じ)半(はん)に会(あ)いませんか。', english: 'I want to buy tickets, so why don’t we meet at 2:30?' },
      { role: 'Man (男性)', gender: 'male', japanese: 'いいですね。二時半ですね。', furigana: 'いいですね。二(に)時(じ)半(はん)ですね。', english: 'Sounds good. 2:30 then.' },
    ],
    options: [
      ['二時', '二(に)時(じ)', false],
      ['二時半', '二(に)時(じ)半(はん)', true],
      ['三時', '三(さん)時(じ)', false],
      ['三時半', '三(さん)時(じ)半(はん)', false],
    ],
    summary: "They agree to meet at 2:30 ('二時半ですね') to buy tickets before the 3:30 movie.",
    vocab: [['映画', 'えいが', 'movie'], ['半', 'はん', 'half (past)'], ['会う', 'あう', 'to meet']],
  },
  {
    id: 'l_005',
    lesson: 2,
    category: 'point_understanding',
    ctxJp: '会社で男の人と女の人が会議の日を話しています。',
    ctxFuri: '会(かい)社(しゃ)で男(おとこ)の人(ひと)と女(おんな)の人(ひと)が会(かい)議(ぎ)の日(ひ)を話(はな)しています。',
    ctxEn: 'Two coworkers discuss the day of a meeting.',
    qJp: '会議は何曜日ですか。',
    qFuri: '会(かい)議(ぎ)は何(なん)曜(よう)日(び)ですか。',
    qEn: 'Which day is the meeting?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: '次の会議は火曜日でしたね。', furigana: '次(つぎ)の会(かい)議(ぎ)は火(か)曜(よう)日(び)でしたね。', english: 'The next meeting is Tuesday, right?' },
      { role: 'Woman (女性)', gender: 'female', japanese: 'いいえ、木曜日に変わりましたよ。', furigana: 'いいえ、木(もく)曜(よう)日(び)に変(か)わりましたよ。', english: 'No, it changed to Thursday.' },
      { role: 'Man (男性)', gender: 'male', japanese: 'そうですか。ありがとうございます。', furigana: 'そうですか。ありがとうございます。', english: 'Oh, really? Thank you.' },
    ],
    options: [
      ['月曜日', '月(げつ)曜(よう)日(び)', false],
      ['火曜日', '火(か)曜(よう)日(び)', false],
      ['水曜日', '水(すい)曜(よう)日(び)', false],
      ['木曜日', '木(もく)曜(よう)日(び)', true],
    ],
    summary: "The woman clarifies that the meeting changed to Thursday ('木曜日に変わりました').",
    vocab: [['会議', 'かいぎ', 'meeting'], ['変わる', 'かわる', 'to change']],
  },
  {
    id: 'l_006',
    lesson: 2,
    category: 'point_understanding',
    ctxJp: '電話で病院の予約をしています。',
    ctxFuri: '電(でん)話(わ)で病(びょう)院(いん)の予(よ)約(やく)をしています。',
    ctxEn: 'Booking a hospital appointment by phone.',
    qJp: '女の人はいつ病院へ行きますか。',
    qFuri: '女(おんな)の人(ひと)はいつ病(びょう)院(いん)へ行(い)きますか。',
    qEn: 'When will the woman go to the hospital?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: '明日、十時に予約できますか。', furigana: '明日(あした)、十(じゅう)時(じ)に予(よ)約(やく)できますか。', english: 'Can I book tomorrow at 10:00?' },
      { role: 'Staff (受付)', gender: 'male', japanese: '十時はいっぱいです。十一時はどうですか。', furigana: '十(じゅう)時(じ)はいっぱいです。十(じゅう)一(いち)時(じ)はどうですか。', english: '10:00 is full. How about 11:00?' },
      { role: 'Woman (女性)', gender: 'female', japanese: 'はい、十一時でお願いします。', furigana: 'はい、十(じゅう)一(いち)時(じ)でお願(ねが)いします。', english: 'Yes, 11:00 please.' },
    ],
    options: [
      ['明日の十時', '明日(あした)の十(じゅう)時(じ)', false],
      ['明日の十一時', '明日(あした)の十(じゅう)一(いち)時(じ)', true],
      ['今日の十時', '今日(きょう)の十(じゅう)時(じ)', false],
      ['今日の十一時', '今日(きょう)の十(じゅう)一(いち)時(じ)', false],
    ],
    summary: "10:00 is full, so the woman books tomorrow at 11:00 ('明日の十一時').",
    vocab: [['予約', 'よやく', 'reservation'], ['いっぱい', 'いっぱい', 'full']],
  },

  // Lesson 3: Prices, Quantities, and Shopping Dialogues (l_007 - l_009)
  {
    id: 'l_007',
    lesson: 3,
    category: 'point_understanding',
    ctxJp: 'デパートで女の人が店員と話しています。',
    ctxFuri: 'デパートで女(おんな)の人(ひと)が店(てん)員(いん)と話(はな)しています。',
    ctxEn: 'A woman is talking to a clerk at a department store.',
    qJp: 'このシャツはいくらですか。',
    qFuri: 'このシャツはいくらですか。',
    qEn: 'How much is this shirt?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: 'すみません、この白いシャツはいくらですか。', furigana: 'すみません、この白(しろ)いシャツはいくらですか。', english: 'Excuse me, how much is this white shirt?' },
      { role: 'Clerk (店員)', gender: 'male', japanese: '三千円ですが、今日から二千五百円です。', furigana: '三(さん)千(ぜん)円(えん)ですが、今日(きょう)から二(に)千(せん)五(ご)百(ひゃく)円(えん)です。', english: 'It is 3,000 yen, but starting today it is 2,500 yen.' },
      { role: 'Woman (女性)', gender: 'female', japanese: '安いですね。これをください。', furigana: '安(やす)いですね。これをください。', english: 'That is cheap. I will take this.' },
    ],
    options: [
      ['千五百円', '千(せん)五(ご)百(ひゃく)円(えん)', false],
      ['二千円', '二(に)千(せん)円(えん)', false],
      ['二千五百円', '二(に)千(せん)五(ご)百(ひゃく)円(えん)', true],
      ['三千円', '三(さん)千(ぜん)円(えん)', false],
    ],
    summary: "The clerk says starting today it is 2,500 yen ('今日から二千五百円です').",
    vocab: [['店員', 'てんいん', 'store clerk'], ['シャツ', 'シャツ', 'shirt'], ['安い', 'やすい', 'inexpensive']],
  },
  {
    id: 'l_008',
    lesson: 3,
    category: 'task_based',
    ctxJp: '妻と夫が買い物の話をしています。',
    ctxFuri: '妻(つま)と夫(おっと)が買(か)い物(もの)の話(はなし)をしています。',
    ctxEn: 'A wife and husband are talking about grocery shopping.',
    qJp: '夫はこのあと、何を買いますか。',
    qFuri: '夫(おっと)はこのあと、何(なに)を買(か)いますか。',
    qEn: 'What will the husband buy after this?',
    turns: [
      { role: 'Wife (妻)', gender: 'female', japanese: 'スーパーへ行きますか。牛乳を買ってきてください。', furigana: 'スーパーへ行(い)きますか。牛(ぎゅう)乳(にゅう)を買(か)ってきてください。', english: 'Are you going to the supermarket? Please buy milk.' },
      { role: 'Husband (夫)', gender: 'male', japanese: 'はい。卵もありますか。', furigana: 'はい。卵(たまご)もありますか。', english: 'Yes. Do we have eggs too?' },
      { role: 'Wife (妻)', gender: 'female', japanese: '卵はまだあります。あ、パンも一つお願いします。', furigana: '卵(たまご)はまだあります。あ、パンも一(ひと)つお願(ねが)いします。', english: 'We still have eggs. Oh, one bread too please.' },
    ],
    options: [
      ['牛乳と卵', '牛(ぎゅう)乳(にゅう)と卵(たまご)', false],
      ['牛乳とパン', '牛(ぎゅう)乳(にゅう)とパン', true],
      ['卵とパン', '卵(たまご)とパン', false],
      ['牛乳だけ', '牛(ぎゅう)乳(にゅう)だけ', false],
    ],
    summary: "They still have eggs, so she asks him to buy milk ('牛乳') and bread ('パン').",
    vocab: [['牛乳', 'ぎゅうにゅう', 'milk'], ['卵', 'たまご', 'egg'], ['まだ', 'まだ', 'still']],
  },
  {
    id: 'l_009',
    lesson: 3,
    category: 'point_understanding',
    ctxJp: '果物屋で男の人と店員が話しています。',
    ctxFuri: '果(くだ)物(もの)屋(や)で男(おとこ)の人(ひと)と店(てん)員(いん)が話(はな)しています。',
    ctxEn: 'A man is talking to a clerk at a fruit shop.',
    qJp: '男の人はりんごをいくつ買いますか。',
    qFuri: '男(おとこ)の人(ひと)はりんごをいくつ買(か)いますか。',
    qEn: 'How many apples does the man buy?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: 'りんごを三つください。', furigana: 'りんごを三(みっ)つください。', english: 'Three apples, please.' },
      { role: 'Clerk (店員)', gender: 'female', japanese: '一つ百円ですが、五つで四百円ですよ。', furigana: '一(ひと)つ百(ひゃく)円(えん)ですが、五(いつ)つで四(よん)百(ひゃく)円(えん)ですよ。', english: 'One is 100 yen, but five are 400 yen.' },
      { role: 'Man (男性)', gender: 'male', japanese: 'じゃあ、五つお願いします。', furigana: 'じゃあ、五(いつ)つお願(ねが)いします。', english: 'Then five, please.' },
    ],
    options: [
      ['一つ', '一(ひと)つ', false],
      ['三つ', '三(みっ)つ', false],
      ['四つ', '四(よっ)つ', false],
      ['五つ', '五(いつ)つ', true],
    ],
    summary: "Because 5 apples are only 400 yen, the man changes his order to 5 ('五つお願いします').",
    vocab: [['果物屋', 'くだものや', 'fruit shop'], ['じゃあ', 'じゃあ', 'well then']],
  },

  // Lesson 4: Locations, Directions, and Transportation (l_010 - l_012)
  {
    id: 'l_010',
    lesson: 4,
    category: 'point_understanding',
    ctxJp: '道で女の人が駅員に聞いています。',
    ctxFuri: '道(みち)で女(おんな)の人(ひと)が駅(えき)員(いん)に聞(き)いています。',
    ctxEn: 'A woman asks a station attendant for directions.',
    qJp: '本屋はどこにありますか。',
    qFuri: '本(ほん)屋(や)はどこにありますか。',
    qEn: 'Where is the bookstore?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: 'すみません、この近くに本屋はありますか。', furigana: 'すみません、この近(ちか)くに本(ほん)屋(や)はありますか。', english: 'Excuse me, is there a bookstore nearby?' },
      { role: 'Staff (駅員)', gender: 'male', japanese: 'ええ、郵便局の隣にありますよ。', furigana: 'ええ、郵(ゆう)便(びん)局(きょく)の隣(となり)にありますよ。', english: 'Yes, it is next to the post office.' },
      { role: 'Woman (女性)', gender: 'female', japanese: '銀行の向かいですね。ありがとうございます。', furigana: '銀(ぎん)行(こう)の向(む)かいですね。ありがとうございます。', english: 'Across from the bank, right? Thank you.' },
    ],
    options: [
      ['駅の二階', '駅(えき)の二(に)階(かい)', false],
      ['郵便局の隣', '郵(ゆう)便(びん)局(きょく)の隣(となり)', true],
      ['銀行の中', '銀(ぎん)行(こう)の中(なか)', false],
      ['病院の前', '病(びょう)院(いん)の前(まえ)', false],
    ],
    summary: "The attendant says the bookstore is next to the post office ('郵便局の隣にあります').",
    vocab: [['郵便局', 'ゆうびんきょく', 'post office'], ['隣', 'となり', 'next to'], ['向かい', 'むかい', 'across from']],
  },
  {
    id: 'l_011',
    lesson: 4,
    category: 'point_understanding',
    ctxJp: '二人が学校への行き方を話しています。',
    ctxFuri: '二人(ふたり)が学(がっ)校(こう)への行(い)き方(かた)を話(はな)しています。',
    ctxEn: 'Two students talk about how they go to school.',
    qJp: '男の人は毎日どうやって学校へ行きますか。',
    qFuri: '男(おとこ)の人(ひと)は毎(まい)日(にち)どうやって学(がっ)校(こう)へ行(い)きますか。',
    qEn: 'How does the man go to school every day?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: '田中さんはいつも電車で学校へ来ますか。', furigana: '田(た)中(なか)さんはいつも電(でん)車(しゃ)で学(がっ)校(こう)へ来(き)ますか。', english: 'Do you always come to school by train?' },
      { role: 'Man (男性)', gender: 'male', japanese: 'いいえ、うちは近いですから、毎日自転車で来ます。', furigana: 'いいえ、うちは近(ちか)いですから、毎(まい)日(にち)自(じ)転(てん)車(しゃ)で来(き)ます。', english: 'No, my home is close, so I come by bicycle every day.' },
      { role: 'Woman (女性)', gender: 'female', japanese: '雨の日もですか。', furigana: '雨(あめ)の日(ひ)もですか。', english: 'Even on rainy days?' },
      { role: 'Man (男性)', gender: 'male', japanese: '雨の日はバスに乗ります。', furigana: '雨(あめ)の日(ひ)はバスに乗(の)ります。', english: 'On rainy days I take the bus.' },
    ],
    options: [
      ['電車', '電(でん)車(しゃ)', false],
      ['バス', 'バス', false],
      ['自転車', '自(じ)転(てん)車(しゃ)', true],
      ['歩いて', '歩(ある)いて', false],
    ],
    summary: "Normally he rides his bicycle every day ('毎日自転車で来ます').",
    vocab: [['自転車', 'じてんしゃ', 'bicycle'], ['乗る', 'のる', 'to ride']],
  },
  {
    id: 'l_012',
    lesson: 4,
    category: 'point_understanding',
    ctxJp: '駅のアナウンスを聞いています。',
    ctxFuri: '駅(えき)のアナウンスを聞(き)いています。',
    ctxEn: 'Listening to a train station announcement.',
    qJp: '京都行きの電車は何番線から出ますか。',
    qFuri: '京(きょう)都(と)行(ゆ)きの電(でん)車(しゃ)は何(なん)番(ばん)線(せん)から出(で)ますか。',
    qEn: 'Which platform does the train bound for Kyoto depart from?',
    turns: [
      { role: 'Announcer (アナウンス)', gender: 'female', japanese: 'まもなく、三番線に京都行きの電車が参ります。', furigana: 'まもなく、三(さん)番(ばん)線(せん)に京(きょう)都(と)行(ゆ)きの電(でん)車(しゃ)が参(まい)ります。', english: 'The train bound for Kyoto will soon arrive on Track 3.' },
      { role: 'Announcer (アナウンス)', gender: 'female', japanese: '四番線は大阪行きです。お間違えのないようにお気をつけください。', furigana: '四(よん)番(ばん)線(せん)は大(おお)阪(さか)行(ゆ)きです。お間(ま)違(ちが)えのないようにお気(き)をつけください。', english: 'Track 4 is bound for Osaka. Please be careful not to take the wrong train.' },
    ],
    options: [
      ['一番線', '一(いち)番(ばん)線(せん)', false],
      ['二番線', '二(に)番(ばん)線(せん)', false],
      ['三番線', '三(さん)番(ばん)線(せん)', true],
      ['四番線', '四(よん)番(ばん)線(せん)', false],
    ],
    summary: "The Kyoto-bound train arrives on Track 3 ('三番線に京都行きの電車').",
    vocab: [['番線', 'ばんせん', 'track / platform'], ['まもなく', 'まもなく', 'soon']],
  },

  // Lesson 5: Classroom Instructions and Study Tasks (l_013 - l_015)
  {
    id: 'l_013',
    lesson: 5,
    category: 'task_based',
    ctxJp: '教室で先生と男子学生が話しています。',
    ctxFuri: '教(きょう)室(しつ)で先(せん)生(せい)と男(だん)子(し)学(がく)生(せい)が話(はな)しています。',
    ctxEn: 'A teacher and a male student are talking in the classroom.',
    qJp: '男子学生はこのあと、まず何をしますか。',
    qFuri: '男(だん)子(し)学(がく)生(せい)はこのあと、まず何(なに)をしますか。',
    qEn: 'What will the male student do first after this?',
    turns: [
      { role: 'Teacher (先生)', gender: 'female', japanese: '田中さん、明日のテストの準備をしてください。', furigana: '田(た)中(なか)さん、明日(あした)のテストの準(じゅん)備(び)をしてください。', english: 'Tanaka-san, please prepare for tomorrow’s test.' },
      { role: 'Student (学生)', gender: 'male', japanese: 'はい。まず机を並べましょうか。', furigana: 'はい。まず机(つくえ)を並(なら)べましょうか。', english: 'Yes. Shall I arrange the desks first?' },
      { role: 'Teacher (先生)', gender: 'female', japanese: 'いえ、机はあとでいいです。先に黒板をきれいに拭いてください。', furigana: 'いえ、机(つくえ)はあとでいいです。先(さき)に黒(こく)板(ばん)をきれいに拭(ふ)いてください。', english: 'No, desks are fine later. First please wipe the blackboard clean.' },
      { role: 'Student (学生)', gender: 'male', japanese: 'わかりました。黒板ですね。', furigana: 'わかりました。黒(こく)板(ばん)ですね。', english: 'Understood. The blackboard, right.' },
    ],
    options: [
      ['机を並べます', '机(つくえ)を並(なら)べます', false],
      ['黒板を拭きます', '黒(こく)板(ばん)を拭(ふ)きます', true],
      ['テストを作ります', 'テストを作(つく)ります', false],
      ['教室を出ます', '教(きょう)室(しつ)を出(で)ます', false],
    ],
    summary: "The teacher tells him: '先に黒板をきれいに拭いてください' (First wipe the blackboard clean).",
    vocab: [['黒板', 'こくばん', 'blackboard'], ['拭く', 'ふく', 'to wipe'], ['先に', 'さきに', 'first']],
  },
  {
    id: 'l_014',
    lesson: 5,
    category: 'task_based',
    ctxJp: '授業の終わりに先生が話しています。',
    ctxFuri: '授(じゅ)業(ぎょう)の終(お)わりに先(せん)生(せい)が話(はな)しています。',
    ctxEn: 'At the end of class, the teacher gives homework instructions.',
    qJp: '学生は来週の月曜日までに何をしますか。',
    qFuri: '学(がく)生(せい)は来(らい)週(しゅう)の月(げつ)曜(よう)日(び)までに何(なに)をしますか。',
    qEn: 'What must students do by next Monday?',
    turns: [
      { role: 'Teacher (先生)', gender: 'male', japanese: 'みなさん、宿題は教科書の二十ページから二十二ページまでです。', furigana: 'みなさん、宿(しゅく)題(だい)は教(きょう)科(か)書(しょ)の二(に)十(じゅう)ページから二(に)十(じゅう)二(に)ページまでです。', english: 'Everyone, homework is textbook pages 20 to 22.' },
      { role: 'Student (学生)', gender: 'female', japanese: 'ノートに書きますか。', furigana: 'ノートに書(か)きますか。', english: 'Do we write it in our notebook?' },
      { role: 'Teacher (先生)', gender: 'male', japanese: 'はい、ノートに書いて、来週の月曜日に出してください。', furigana: 'はい、ノートに書(か)いて、来(らい)週(しゅう)の月(げつ)曜(よう)日(び)に出(だ)してください。', english: 'Yes, write it in your notebook and submit it next Monday.' },
    ],
    options: [
      ['教科書を出します', '教(きょう)科(か)書(しょ)を出(だ)します', false],
      ['ノートに宿題を書きます', 'ノートに宿(しゅく)題(だい)を書(か)きます', true],
      ['漢字テストを作ります', '漢(かん)字(じ)テストを作(つく)ります', false],
      ['二十三ページを読みます', '二(に)十(じゅう)三(さん)ページを読(よ)みます', false],
    ],
    summary: "Students must do pages 20–22 in their notebook ('ノートに書いて...出してください').",
    vocab: [['宿題', 'しゅくだい', 'homework'], ['教科書', 'きょうかしょ', 'textbook'], ['出す', 'だす', 'to submit']],
  },
  {
    id: 'l_015',
    lesson: 5,
    category: 'verbal_expression',
    ctxJp: '授業中に先生の声がよく聞こえません。',
    ctxFuri: '授(じゅ)業(ぎょう)中(ちゅう)に先(せん)生(せい)の声(こえ)がよく聞(き)こえません。',
    ctxEn: 'You could not hear the teacher clearly during class.',
    qJp: '先生に何と言いますか。',
    qFuri: '先(せん)生(せい)に何(なん)と言(い)いますか。',
    qEn: 'What do you say to the teacher?',
    turns: [
      { role: 'Student (学生)', gender: 'female', japanese: 'すみません、よく聞こえませんでした。', furigana: 'すみません、よく聞(き)こえませんでした。', english: 'Excuse me, I couldn’t hear clearly.' },
    ],
    options: [
      ['もう一度言ってください。', 'もう一(いち)度(ど)言(い)ってください。', true],
      ['もう帰ってください。', 'もう帰(かえ)ってください。', false],
      ['お先に失礼します。', 'お先(さき)に失(しつ)礼(れい)します。', false],
      ['どういたしまして。', 'どういたしまして。', false],
    ],
    summary: "Ask politely to repeat using 'もう一度言ってください' (Please say it one more time).",
    vocab: [['もう一度', 'もういちど', 'one more time'], ['聞こえる', 'きこえる', 'to be audible']],
  },

  // Lesson 6: Food, Restaurants, and Ordering (l_016 - l_018)
  {
    id: 'l_016',
    lesson: 6,
    category: 'point_understanding',
    ctxJp: 'レストランで客と店員が話しています。',
    ctxFuri: 'レストランで客(きゃく)と店(てん)員(いん)が話(はな)しています。',
    ctxEn: 'A customer is ordering at a restaurant.',
    qJp: '女の人は何を注文しましたか。',
    qFuri: '女(おんな)の人(ひと)は何(なに)を注(ちゅう)文(もん)しましたか。',
    qEn: 'What did the woman order?',
    turns: [
      { role: 'Waiter (店員)', gender: 'male', japanese: 'ご注文はお決まりですか。', furigana: 'ご注(ちゅう)文(もん)はお決(き)まりですか。', english: 'Are you ready to order?' },
      { role: 'Woman (女性)', gender: 'female', japanese: 'はい。ラーメンを一つと、水をお願いします。', furigana: 'はい。ラーメンを一(ひと)つと、水(みず)をお願(ねが)いします。', english: 'Yes. One ramen and water, please.' },
      { role: 'Waiter (店員)', gender: 'male', japanese: 'かしこまりました。少々お待ちください。', furigana: 'かしこまりました。少(しょう)々(しょう)お待(ま)ちください。', english: 'Certainly. Please wait a moment.' },
    ],
    options: [
      ['カレーとお茶', 'カレーとお茶(ちゃ)', false],
      ['ラーメンと水', 'ラーメンと水(みず)', true],
      ['そばとコーヒー', 'そばとコーヒー', false],
      ['うどんだけ', 'うどんだけ', false],
    ],
    summary: "She ordered one ramen and water ('ラーメンを一つと、水をお願いします').",
    vocab: [['注文', 'ちゅうもん', 'order'], ['水', 'みず', 'water']],
  },
  {
    id: 'l_017',
    lesson: 6,
    category: 'quick_response',
    ctxJp: '友達とレストランでご飯を食べ始めます。',
    ctxFuri: '友(とも)達(だち)とレストランでご飯(はん)を食(た)べ始(はじ)めます。',
    ctxEn: 'About to start eating a meal with a friend.',
    qJp: '食べる前に何と言いますか。',
    qFuri: '食(た)べる前(まえ)に何(なん)と言(い)いますか。',
    qEn: 'What do you say before eating?',
    turns: [
      { role: 'Friend (友達)', gender: 'male', japanese: 'わあ、美味しそうですね！じゃあ、食べましょう。', furigana: 'わあ、美味(おい)しそうですね！じゃあ、食(た)べましょう。', english: 'Wow, that looks delicious! Let’s eat.' },
    ],
    options: [
      ['ごちそうさまでした。', 'ごちそうさまでした。', false],
      ['いただきます。', 'いただきます。', true],
      ['ただいま。', 'ただいま。', false],
      ['いってらっしゃい。', 'いってらっしゃい。', false],
    ],
    summary: "'いただきます' is the standard polite phrase said before beginning a meal.",
    vocab: [['美味しい', 'おいしい', 'delicious'], ['いただきます', 'いただきます', 'expression before eating']],
  },
  {
    id: 'l_018',
    lesson: 6,
    category: 'point_understanding',
    ctxJp: '喫茶店で二人が飲み物を話しています。',
    ctxFuri: '喫(きっ)茶(さ)店(てん)で二人(ふたり)が飲(の)み物(もの)を話(はな)しています。',
    ctxEn: 'Two friends choose drinks at a cafe.',
    qJp: '男の人は何を飲みますか。',
    qFuri: '男(おとこ)の人(ひと)は何(なに)を飲(の)みますか。',
    qEn: 'What will the man drink?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: '私は冷たい紅茶を飲みます。田中さんは？', furigana: '私(わたし)は冷(つめ)たい紅(こう)茶(ちゃ)を飲(の)みます。田(た)中(なか)さんは？', english: 'I will drink iced black tea. What about you, Tanaka-san?' },
      { role: 'Man (男性)', gender: 'male', japanese: '今日は少し寒いですから、熱いコーヒーにします。', furigana: '今日(きょう)は少(すこ)し寒(さむ)いですから、熱(あつ)いコーヒーにします。', english: 'It is a bit cold today, so I will have hot coffee.' },
    ],
    options: [
      ['冷たい紅茶', '冷(つめ)たい紅(こう)茶(ちゃ)', false],
      ['熱い紅茶', '熱(あつ)い紅(こう)茶(ちゃ)', false],
      ['冷たいコーヒー', '冷(つめ)たいコーヒー', false],
      ['熱いコーヒー', '熱(あつ)いコーヒー', true],
    ],
    summary: "Because it is cold, the man chooses hot coffee ('熱いコーヒーにします').",
    vocab: [['紅茶', 'こうちゃ', 'black tea'], ['冷たい', 'つめたい', 'cold (touch)'], ['熱い', 'あつい', 'hot (touch)']],
  },

  // Lesson 7: Daily Routines, Phone Calls, and Appointments (l_019 - l_021)
  {
    id: 'l_019',
    lesson: 7,
    category: 'point_understanding',
    ctxJp: '二人が毎朝の生活について話しています。',
    ctxFuri: '二人(ふたり)が毎(まい)朝(あさ)の生(せい)活(かつ)について話(はな)しています。',
    ctxEn: 'Two people talk about their morning routine.',
    qJp: '女の人は毎朝何時に起きますか。',
    qFuri: '女(おんな)の人(ひと)は毎(まい)朝(あさ)何(なん)時(じ)に起(お)きますか。',
    qEn: 'What time does the woman wake up every morning?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: '鈴木さんは朝早いですね。何時に起きますか。', furigana: '鈴(すず)木(き)さんは朝(あさ)早(はや)いですね。何(なん)時(じ)に起(お)きますか。', english: 'Suzuki-san, you are up early. What time do you wake up?' },
      { role: 'Woman (女性)', gender: 'female', japanese: '毎日六時に起きます。それから六時半に朝ご飯を食べます。', furigana: '毎(まい)日(にち)六(ろく)時(じ)に起(お)きます。それから六(ろく)時(じ)半(はん)に朝(あさ)ご飯(はん)を食(た)べます。', english: 'I wake up at 6:00 every day. Then I eat breakfast at 6:30.' },
    ],
    options: [
      ['五時半', '五(ご)時(じ)半(はん)', false],
      ['六時', '六(ろく)時(じ)', true],
      ['六時半', '六(ろく)時(じ)半(はん)', false],
      ['七時', '七(しち)時(じ)', false],
    ],
    summary: "She says '毎日六時に起きます' (I wake up at 6:00 every day).",
    vocab: [['起きる', 'おきる', 'to wake up'], ['朝ご飯', 'あさごはん', 'breakfast']],
  },
  {
    id: 'l_020',
    lesson: 7,
    category: 'point_understanding',
    ctxJp: '会社で電話がかかってきました。',
    ctxFuri: '会(かい)社(しゃ)で電(でん)話(わ)がかかってきました。',
    ctxEn: 'A phone call arrives at the office.',
    qJp: '高橋さんは今どこにいますか。',
    qFuri: '高(たか)橋(はし)さんは今(いま)どこにいますか。',
    qEn: 'Where is Takahashi-san right now?',
    turns: [
      { role: 'Caller (電話の人)', gender: 'male', japanese: 'もしもし、高橋さんはいらっしゃいますか。', furigana: 'もしもし、高(たか)橋(はし)さんはいらっしゃいますか。', english: 'Hello, is Takahashi-san there?' },
      { role: 'Staff (受付)', gender: 'female', japanese: 'すみません、高橋は今、銀行へ出かけています。', furigana: 'すみません、高(たか)橋(はし)は今(いま)、銀(ぎん)行(こう)へ出(で)かけています。', english: 'Sorry, Takahashi is currently out at the bank.' },
      { role: 'Caller (電話の人)', gender: 'male', japanese: 'わかりました。また三時に電話します。', furigana: 'わかりました。また三(さん)時(じ)に電(でん)話(わ)します。', english: 'Understood. I will call again at 3:00.' },
    ],
    options: [
      ['会議室', '会(かい)議(ぎ)室(しつ)', false],
      ['銀行', '銀(ぎん)行(こう)', true],
      ['郵便局', '郵(ゆう)便(びん)局(きょく)', false],
      ['家', '家(いえ)', false],
    ],
    summary: "Takahashi-san is currently out at the bank ('今、銀行へ出かけています').",
    vocab: [['出かける', 'でかける', 'to go out'], ['銀行', 'ぎんこう', 'bank']],
  },
  {
    id: 'l_021',
    lesson: 7,
    category: 'point_understanding',
    ctxJp: '男の人と女の人が昨日の夜のことを話しています。',
    ctxFuri: '男(おとこ)の人(ひと)と女(おんな)の人(ひと)が昨日(きのう)の夜(よる)のことを話(はな)しています。',
    ctxEn: 'Talking about what happened last night.',
    qJp: '男の人は昨日、何時に寝ましたか。',
    qFuri: '男(おとこ)の人(ひと)は昨日(きのう)、何(なん)時(じ)に寝(ね)ましたか。',
    qEn: 'What time did the man go to bed last night?',
    turns: [
      { role: 'Woman (女性)', gender: 'female', japanese: '眠そうですね。昨日遅かったですか。', furigana: '眠(ねむ)そうですね。昨日(きのう)遅(おそ)かったですか。', english: 'You look sleepy. Were you up late last night?' },
      { role: 'Man (男性)', gender: 'male', japanese: 'はい、十二時まで勉強していましたから、十二時半に寝ました。', furigana: 'はい、十(じゅう)二(に)時(じ)まで勉(べん)強(きょう)していましたから、十(じゅう)二(に)時(じ)半(はん)に寝(ね)ました。', english: 'Yes, I studied until 12:00, so I went to bed at 12:30.' },
    ],
    options: [
      ['十一時', '十(じゅう)一(いち)時(じ)', false],
      ['十二時', '十(じゅう)二(に)時(じ)', false],
      ['十二時半', '十(じゅう)二(に)時(じ)半(はん)', true],
      ['一時', '一(いち)時(じ)', false],
    ],
    summary: "He studied until 12:00 and slept at 12:30 ('十二時半に寝ました').",
    vocab: [['眠い', 'ねむい', 'sleepy'], ['遅い', 'おそい', 'late']],
  },

  // Lesson 8: Weather, Health, and Asking for Permission (l_022 - l_024)
  {
    id: 'l_022',
    lesson: 8,
    category: 'point_understanding',
    ctxJp: '家で母と子どもが話しています。',
    ctxFuri: '家(いえ)で母(はは)と子(こ)どもが話(はな)しています。',
    ctxEn: 'A mother and child talk before going out.',
    qJp: '子どもはなぜ傘を持っていきますか。',
    qFuri: '子(こ)どもはなぜ傘(かさ)を持(も)っていきますか。',
    qEn: 'Why is the child taking an umbrella?',
    turns: [
      { role: 'Mother (母)', gender: 'female', japanese: 'ケンタ、傘を持っていきなさい。', furigana: 'ケンタ、傘(かさ)を持(も)っていきなさい。', english: 'Kenta, take an umbrella.' },
      { role: 'Child (子ども)', gender: 'male', japanese: '今、晴れていますよ。', furigana: '今(いま)、晴(は)れていますよ。', english: 'It is sunny right now.' },
      { role: 'Mother (母)', gender: 'female', japanese: 'でも、午後から強い雨が降りますよ。', furigana: 'でも、午(ご)後(ご)から強(つよ)い雨(あめ)が降(ふ)りますよ。', english: 'But heavy rain will fall from this afternoon.' },
    ],
    options: [
      ['今、雨が降っているから', '今(いま)、雨(あめ)が降(ふ)っているから', false],
      ['午後から強い雨が降るから', '午(ご)後(ご)から強(つよ)い雨(あめ)が降(ふ)るから', true],
      ['雪が降っているから', '雪(ゆき)が降(ふ)っているから', false],
      ['風が強いから', '風(かぜ)が強(つよ)いから', false],
    ],
    summary: "His mother warns him that heavy rain will fall in the afternoon ('午後から強い雨が降ります').",
    vocab: [['傘', 'かさ', 'umbrella'], ['晴れる', 'はれる', 'to be sunny'], ['降る', 'ふる', 'to fall (rain/snow)']],
  },
  {
    id: 'l_023',
    lesson: 8,
    category: 'point_understanding',
    ctxJp: '病院で医者と患者が話しています。',
    ctxFuri: '病(びょう)院(いん)で医(い)者(しゃ)と患(かん)者(じゃ)が話(はな)しています。',
    ctxEn: 'A doctor speaks with a patient at the clinic.',
    qJp: '患者はこの薬をいつ飲みますか。',
    qFuri: '患(かん)者(じゃ)はこの薬(くすり)をいつ飲(の)みますか。',
    qEn: 'When should the patient take this medicine?',
    turns: [
      { role: 'Doctor (医者)', gender: 'male', japanese: 'この薬を一日三回飲んでください。', furigana: 'この薬(くすり)を一(いち)日(にち)三(さん)回(かい)飲(の)んでください。', english: 'Please take this medicine three times a day.' },
      { role: 'Patient (患者)', gender: 'female', japanese: 'ご飯の前ですか。', furigana: 'ご飯(はん)の前(まえ)ですか。', english: 'Before meals?' },
      { role: 'Doctor (医者)', gender: 'male', japanese: 'いいえ、朝・昼・晩、ご飯のあとで飲んでください。', furigana: 'いいえ、朝(あさ)・昼(ひる)・晩(ばん)、ご飯(はん)のあとで飲(の)んでください。', english: 'No, take it after breakfast, lunch, and dinner.' },
    ],
    options: [
      ['ご飯の前', 'ご飯(はん)の前(まえ)', false],
      ['ご飯のあと', 'ご飯(はん)のあと', true],
      ['寝る前だけ', '寝(ね)る前(まえ)だけ', false],
      ['朝だけ', '朝(あさ)だけ', false],
    ],
    summary: "The doctor instructs the patient to take the medicine after meals ('ご飯のあとで飲んでください').",
    vocab: [['薬', 'くすり', 'medicine'], ['一日三回', 'いちにちさんかい', 'three times a day']],
  },
  {
    id: 'l_024',
    lesson: 8,
    category: 'verbal_expression',
    ctxJp: '教室が少し暑いです。窓を開けたいです。',
    ctxFuri: '教(きょう)室(しつ)が少(すこ)し暑(あつ)いです。窓(まど)を開(あ)けたいです。',
    ctxEn: 'The classroom is hot and you want to open the window.',
    qJp: '先生に何と言いますか。',
    qFuri: '先(せん)生(せい)に何(なん)と言(い)いますか。',
    qEn: 'How do you ask the teacher for permission?',
    turns: [
      { role: 'Student (学生)', gender: 'male', japanese: '先生、ちょっと暑いですね。', furigana: '先(せん)生(せい)、ちょっと暑(あつ)いですね。', english: 'Teacher, it is a bit hot.' },
    ],
    options: [
      ['窓を開けてもいいですか。', '窓(まど)を開(あ)けてもいいですか。', true],
      ['窓を閉めてはいけません。', '窓(まど)を閉(し)めてはいけません。', false],
      ['窓を開けてしまいました。', '窓(まど)を開(あ)けてしまいました。', false],
      ['窓がありません。', '窓(まど)がありません。', false],
    ],
    summary: "To politely ask permission, use 〜てもいいですか: '窓を開けてもいいですか'.",
    vocab: [['窓', 'まど', 'window'], ['開ける', 'あける', 'to open']],
  },

  // Lesson 9: Invitations, Hobbies, and Weekend Plans (l_025 - l_027)
  {
    id: 'l_025',
    lesson: 9,
    category: 'point_understanding',
    ctxJp: '男の人と女の人が週末の予定を話しています。',
    ctxFuri: '男(おとこ)の人(ひと)と女(おんな)の人(ひと)が週(しゅう)末(まつ)の予(よ)定(てい)を話(はな)しています。',
    ctxEn: 'Two friends talk about their weekend plans.',
    qJp: '二人は土曜日に何をしますか。',
    qFuri: '二人(ふたり)は土(ど)曜(よう)日(び)に何(なに)をしますか。',
    qEn: 'What will they do on Saturday?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: '土曜日、一緒にテニスをしませんか。', furigana: '土(ど)曜(よう)日(び)、一(いっ)緒(しょ)にテニスをしませんか。', english: 'Won’t you play tennis together on Saturday?' },
      { role: 'Woman (女性)', gender: 'female', japanese: 'すみません、土曜日は仕事があります。でも、午後は空いていますよ。', furigana: 'すみません、土(ど)曜(よう)日(び)は仕(し)事(ごと)があります。でも、午(ご)後(ご)は空(あ)いていますよ。', english: 'Sorry, I have work on Saturday. Wait, I am free in the afternoon.' },
      { role: 'Man (男性)', gender: 'male', japanese: 'じゃあ、二時からテニスをしましょう。', furigana: 'じゃあ、二(に)時(じ)からテニスをしましょう。', english: 'Then let’s play tennis from 2:00.' },
    ],
    options: [
      ['朝から海へ行きます', '朝(あさ)から海(うみ)へ行(い)きます', false],
      ['午後二時からテニスをします', '午(ご)後(ご)二(に)時(じ)からテニスをします', true],
      ['図書館で勉強します', '図(と)書(しょ)館(かん)で勉(べん)強(きょう)します', false],
      ['映画を見ます', '映(えい)画(が)を見(み)ます', false],
    ],
    summary: "They agree to play tennis from 2:00 PM ('二時からテニスをしましょう').",
    vocab: [['予定', 'よてい', 'plan / schedule'], ['空いている', 'あいている', 'to be free']],
  },
  {
    id: 'l_026',
    lesson: 9,
    category: 'point_understanding',
    ctxJp: '二人が趣味について話しています。',
    ctxFuri: '二人(ふたり)が趣(しゅ)味(み)について話(はな)しています。',
    ctxEn: 'Two friends talk about their hobbies.',
    qJp: '女の人の趣味は何ですか。',
    qFuri: '女(おんな)の人(ひと)の趣(しゅ)味(み)は何(なん)ですか。',
    qEn: 'What is the woman’s hobby?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: 'マリアさんの趣味は何ですか。', furigana: 'マリアさんの趣(しゅ)味(み)は何(なん)ですか。', english: 'Maria, what is your hobby?' },
      { role: 'Woman (女性)', gender: 'female', japanese: '音楽を聞くことです。特にピアノの音楽が好きです。', furigana: '音(おん)楽(がく)を聞(き)くことです。特(とく)にピアノの音(おん)楽(がく)が好(す)きです。', english: 'Listening to music. I especially like piano music.' },
    ],
    options: [
      ['絵を描くこと', '絵(え)を描(か)くこと', false],
      ['音楽を聞くこと', '音(おん)楽(がく)を聞(き)くこと', true],
      ['料理を作ること', '料(りょう)理(り)を作(つく)ること', false],
      ['泳ぐこと', '泳(およ)ぐこと', false],
    ],
    summary: "Maria says her hobby is listening to music ('音楽を聞くことです').",
    vocab: [['趣味', 'しゅみ', 'hobby'], ['特に', 'とくに', 'especially']],
  },
  {
    id: 'l_027',
    lesson: 9,
    category: 'quick_response',
    ctxJp: '友達に映画に誘われました。',
    ctxFuri: '友(とも)達(だち)に映(えい)画(が)に誘(さそ)われました。',
    ctxEn: 'A friend invites you to watch a movie.',
    qJp: '行きたいとき、何と言いますか。',
    qFuri: '行(い)きたいとき、何(なん)と言(い)いますか。',
    qEn: 'What do you say when you want to accept?',
    turns: [
      { role: 'Friend (友達)', gender: 'female', japanese: '明日、一緒に映画を見ませんか。', furigana: '明日(あした)、一(いっ)緒(しょ)に映(えい)画(が)を見(み)ませんか。', english: 'Won’t you watch a movie together tomorrow?' },
    ],
    options: [
      ['ええ、いいですね。行きましょう。', 'ええ、いいですね。行(い)きましょう。', true],
      ['いいえ、とても寒いです。', 'いいえ、とても寒(さむ)いです。', false],
      ['ごめんなさい、昨日見ました。', 'ごめんなさい、昨日(きのう)見(み)ました。', false],
      ['お大事に。', 'お大(だい)事(じ)に。', false],
    ],
    summary: "Accept an invitation warmly with 'ええ、いいですね。行きましょう。'.",
    vocab: [['一緒に', 'いっしょに', 'together'], ['行きましょう', 'いきましょう', 'let’s go']],
  },

  // Lesson 10: Quick Responses and Mixed N5 Exam Practice (l_028 - l_030)
  {
    id: 'l_028',
    lesson: 10,
    category: 'quick_response',
    ctxJp: '友達が荷物をたくさん持っています。',
    ctxFuri: '友(とも)達(だち)が荷(に)物(もつ)をたくさん持(も)っています。',
    ctxEn: 'Your friend is carrying a lot of luggage.',
    qJp: 'なんと声をかけますか。',
    qFuri: 'なんと声(こえ)をかけますか。',
    qEn: 'What do you say to offer help?',
    turns: [
      { role: 'Friend (友達)', gender: 'female', japanese: 'うわ、このかばん、すごく重いです。', furigana: 'うわ、このかばん、すごく重(おも)いです。', english: 'Whoa, this bag is super heavy.' },
    ],
    options: [
      ['持ちましょうか。', '持(も)ちましょうか。', true],
      ['食べましょうか。', '食(た)べましょうか。', false],
      ['座りましょうか。', '座(すわ)りましょうか。', false],
      ['帰りましょうか。', '帰(かえ)りましょうか。', false],
    ],
    summary: "Offer to carry the heavy bag using 〜ましょうか: '持ちましょうか' (Shall I carry it?).",
    vocab: [['荷物', 'にもつ', 'luggage'], ['重い', 'おもい', 'heavy']],
  },
  {
    id: 'l_029',
    lesson: 10,
    category: 'quick_response',
    ctxJp: '友達が誕生日プレゼントをくれました。',
    ctxFuri: '友(とも)達(だち)が誕(たん)生(じょう)日(び)プレゼントをくれました。',
    ctxEn: 'A friend gives you a birthday present.',
    qJp: '何と答えますか。',
    qFuri: '何(なん)と答(こた)えますか。',
    qEn: 'How do you reply?',
    turns: [
      { role: 'Friend (友達)', gender: 'male', japanese: 'これ、誕生日のお祝いです。どうぞ。', furigana: 'これ、誕(たん)生(じょう)日(び)のお祝(いわ)いです。どうぞ。', english: 'Here is a birthday gift. Please take it.' },
    ],
    options: [
      ['いいえ、どういたしまして。', 'いいえ、どういたしまして。', false],
      ['ありがとうございます。嬉しいです。', 'ありがとうございます。嬉(うれ)しいです。', true],
      ['おやすみなさい。', 'おやすみなさい。', false],
      ['いってきます。', 'いってきます。', false],
    ],
    summary: "Thank them warmly: 'ありがとうございます。嬉しいです。'.",
    vocab: [['誕生日', 'たんじょうび', 'birthday'], ['嬉しい', 'うれしい', 'happy / glad']],
  },
  {
    id: 'l_030',
    lesson: 10,
    category: 'task_based',
    ctxJp: '空港で男の人と係の人が話しています。',
    ctxFuri: '空(くう)港(こう)で男(おとこ)の人(ひと)と係(かかり)の人(ひと)が話(はな)しています。',
    ctxEn: 'A traveler talks with an airport staff member.',
    qJp: '男の人はこれからまず何をしますか。',
    qFuri: '男(おとこ)の人(ひと)はこれからまず何(なに)をしますか。',
    qEn: 'What will the man do first?',
    turns: [
      { role: 'Man (男性)', gender: 'male', japanese: 'すみません、荷物を預けたいんですが。', furigana: 'すみません、荷(に)物(もつ)を預(あず)けたいんですが。', english: 'Excuse me, I want to check my luggage.' },
      { role: 'Staff (係の人)', gender: 'female', japanese: 'はい、先にパスポートを見せてください。', furigana: 'はい、先(さき)にパスポートを見(み)せてください。', english: 'Yes, first please show me your passport.' },
      { role: 'Man (男性)', gender: 'male', japanese: 'はい、どうぞ。', furigana: 'はい、どうぞ。', english: 'Here you go.' },
    ],
    options: [
      ['荷物を預けます', '荷(に)物(もつ)を預(あず)けます', false],
      ['パスポートを見せます', 'パスポートを見(み)せます', true],
      ['飛行機に乗ります', '飛(ひ)行(こう)機(き)に乗(の)ります', false],
      ['切符を買います', '切(きっ)符(ぷ)を買(か)います', false],
    ],
    summary: "The staff member instructs him to show his passport first ('先にパスポートを見せてください').",
    vocab: [['空港', 'くうこう', 'airport'], ['預ける', 'あずける', 'to check / leave in care'], ['見せる', 'みせる', 'to show']],
  },
];

export const N5_LISTENING_LIST: ListeningExerciseData[] = RAW_LISTENING_SPECS.map(buildListeningItem);
