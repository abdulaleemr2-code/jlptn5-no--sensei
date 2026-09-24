import { ListeningExerciseData } from '../types';

export const N5_LISTENING_LIST: ListeningExerciseData[] = [
  // =========================================================================
  // CATEGORY 1: TASK-BASED UNDERSTANDING (課題理解)
  // Listening to determine the specific action a character must take next
  // =========================================================================
  {
    exercise_id: "c_n5_task_001",
    category: "task_based",
    audio_metadata: {
      speech_rate: 0.85,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Teacher (先生)",
          voice_name: "ja-JP-Neural2-B"
        },
        {
          id: "spk_2",
          gender: "male",
          role: "Student (学生)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "教室で先生と男子学生が話しています。",
      furigana: "教(きょう)室(しつ)で先(せん)生(せい)と男(だん)子(し)学(がく)生(せい)が話(はな)しています。",
      english: "A teacher and a male student are talking in the classroom."
    },
    question_prompt: {
      japanese: "男子学生はこのあと、まず何をしますか。",
      furigana: "男(だん)子(し)学(がく)生(せい)はこのあと、まず何(なに)をしますか。",
      english: "What will the male student do first after this?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">田中さん、明日のテストの準備をしてください。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">はい。まず机を並べましょうか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">いえ、机はあとでいいです。先に黒板をきれいに拭いてください。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">わかりました。黒板ですね。</voice><break time="1500ms"/><voice name="ja-JP-Neural2-B">男子学生はこのあと、まず何をしますか。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "田中さん、明日のテストの準備をしてください。",
        furigana: "田(た)中(なか)さん、明(あした)日(の)のテストの準(じゅん)備(び)をしてください。",
        english: "Tanaka-san, please prepare for tomorrow's test."
      },
      {
        speaker: "spk_2",
        japanese: "はい。まず机を並べましょうか。",
        furigana: "はい。まず机(つくえ)を並(なら)べましょうか。",
        english: "Yes. Shall I arrange the desks first?"
      },
      {
        speaker: "spk_1",
        japanese: "いえ、机はあとでいいです。先に黒板をきれいに拭いてください。",
        furigana: "いえ、机(つくえ)はあとでいいです。先(さき)に黒(こく)板(ばん)をきれいに拭(ふ)いてください。",
        english: "No, desks are fine later. First, please wipe the blackboard clean."
      },
      {
        speaker: "spk_2",
        japanese: "わかりました。黒板ですね。",
        furigana: "わかりました。黒(こく)板(ばん)ですね。",
        english: "Understood. The blackboard, right."
      }
    ],
    options: [
      { option_id: 1, text: "机を並べます", is_correct: false },
      { option_id: 2, text: "黒板を拭きます", is_correct: true },
      { option_id: 3, text: "テストを作ります", is_correct: false },
      { option_id: 4, text: "教室を出ます", is_correct: false }
    ],
    explanation: {
      summary_english: "The student suggests arranging desks ('まず机を並べましょうか'), but the teacher explicitly corrects him: '机はあとでいいです。先に黒板をきれいに拭いてください' (The desks are fine later. First wipe the blackboard). Therefore, he wipes the blackboard first.",
      key_vocabulary: [
        { word: "黒板", reading: "こくばん", meaning: "blackboard" },
        { word: "拭く", reading: "ふく", meaning: "to wipe" },
        { word: "先に", reading: "さきに", meaning: "first / ahead of time" },
        { word: "机", reading: "つくえ", meaning: "desk" }
      ]
    }
  },
  {
    exercise_id: "c_n5_task_002",
    category: "task_based",
    audio_metadata: {
      speech_rate: 0.85,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Wife (妻)",
          voice_name: "ja-JP-Neural2-B"
        },
        {
          id: "spk_2",
          gender: "male",
          role: "Husband (夫)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "家で女の人と男の人が話しています。",
      furigana: "家(いえ)で女(おんな)のひとと男(おとこ)のひとが話(はな)しています。",
      english: "A woman and a man are talking at home."
    },
    question_prompt: {
      japanese: "男の人はこれから何を買いに行きますか。",
      furigana: "男(おとこ)のひとはこれから何(なに)を買(か)いに行(い)きますか。",
      english: "What will the man go buy now?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">今からスーパーに行って牛乳と卵を買ってきてくれる？</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">いいよ。パンもいる？</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">あ、冷蔵庫を見たら卵はまだ３つあったわ。牛乳とパンだけでいいお願い。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">わかった。牛乳とパンだね。行ってくるよ。</voice><break time="1500ms"/><voice name="ja-JP-Neural2-B">男の人はこれから何を買いに行きますか。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "今からスーパーに行って牛乳と卵を買ってきてくれる？",
        furigana: "今(いま)からスーパーに行(い)って牛(ぎゅう)乳(にゅう)と卵(たまご)を買(か)ってきてくれる？",
        english: "Could you go to the supermarket now and buy milk and eggs?"
      },
      {
        speaker: "spk_2",
        japanese: "いいよ。パンもいる？",
        furigana: "いいよ。パンもいる？",
        english: "Sure. Do we need bread too?"
      },
      {
        speaker: "spk_1",
        japanese: "あ、冷蔵庫を見たら卵はまだ３つあったわ。牛乳とパンだけでいいお願い。",
        furigana: "あ、冷(れい)蔵(ぞう)庫(こ)を見(み)たら卵(たまご)はまだ３(みっ)つあったわ。牛(ぎゅう)乳(にゅう)とパンだけでいいお願(ねが)い。",
        english: "Ah, looking in the fridge we still have 3 eggs. Just milk and bread is fine, please."
      },
      {
        speaker: "spk_2",
        japanese: "わかった。牛乳とパンだね。行ってくるよ。",
        furigana: "わかった。牛(ぎゅう)乳(にゅう)とパンだね。行(い)ってくるよ。",
        english: "Got it. Milk and bread, right. I'm off."
      }
    ],
    options: [
      { option_id: 1, text: "牛乳と卵", is_correct: false },
      { option_id: 2, text: "牛乳とパン", is_correct: true },
      { option_id: 3, text: "卵とパン", is_correct: false },
      { option_id: 4, text: "牛乳と卵とパン", is_correct: false }
    ],
    explanation: {
      summary_english: "Initially, the woman asks for milk and eggs ('牛乳と卵'). But after checking the fridge, she finds 3 eggs left and says: '牛乳とパンだけでいい' (Just milk and bread is fine). Thus, the man buys milk and bread.",
      key_vocabulary: [
        { word: "牛乳", reading: "ぎゅうにゅう", meaning: "milk" },
        { word: "卵", reading: "たまご", meaning: "egg" },
        { word: "冷蔵庫", reading: "れいぞうこ", meaning: "refrigerator" },
        { word: "パン", reading: "パン", meaning: "bread" }
      ]
    }
  },
  {
    exercise_id: "c_n5_task_003",
    category: "task_based",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Station Staff (駅員)",
          voice_name: "ja-JP-Neural2-B"
        },
        {
          id: "spk_2",
          gender: "male",
          role: "Passenger (乗客)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "駅で男の人と駅員が話しています。",
      furigana: "駅(えき)で男(おとこ)のひとと駅(えき)員(いん)が話(はな)しています。",
      english: "A man and station staff are talking at a train station."
    },
    question_prompt: {
      japanese: "男の人はどの電車に乗りますか。",
      furigana: "男(おとこ)のひとはどの電(でん)車(しゃ)に乗(の)りますか。",
      english: "Which train will the man take?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-C">すみません、東京駅に行きたいのですが、何番線ですか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">東京行きですね。次の電車は２番線から出ます。でも、それは急行ですから特急券が必要です。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">特急券は持っていません。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">でしたら、３番線の普通電車に乗ってください。１０分後に来ます。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">わかりました。ありがとうございます。</voice><break time="1500ms"/><voice name="ja-JP-Neural2-B">男の人はどの電車に乗りますか。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_2",
        japanese: "すみません、東京駅に行きたいのですが、何番線ですか。",
        furigana: "すみません、東(とう)京(きょう)駅(えき)に行(い)きたいのですが、何(なん)番(ばん)線(せん)ですか。",
        english: "Excuse me, I'd like to go to Tokyo Station, which track is it?"
      },
      {
        speaker: "spk_1",
        japanese: "東京行きですね。次の電車は２番線から出ます。でも、それは急行ですから特急券が必要です。",
        furigana: "東(とう)京(きょう)行(ゆ)きですね。次(つぎ)の電(でん)車(しゃ)は２(に)番(ばん)線(せん)から出(で)ます。でも、それは急(きゅう)行(こう)ですから特(とっ)急(きゅう)券(けん)が必(ひつ)要(よう)です。",
        english: "Tokyo bound. The next train departs from track 2. But that is an express train, so an express ticket is required."
      },
      {
        speaker: "spk_2",
        japanese: "特急券は持っていません。",
        furigana: "特(とっ)急(きゅう)券(けん)は持(も)っていません。",
        english: "I don't have an express ticket."
      },
      {
        speaker: "spk_1",
        japanese: "でしたら、３番線の普通電車に乗ってください。１０分後に来ます。",
        furigana: "でしたら、３(さん)番(ばん)線(せん)の普(ふ)通(つう)電(でん)車(しゃ)に乗(の)ってください。１０(じゅっ)分(ぷん)後(ご)に来(き)ます。",
        english: "In that case, please take the local train from track 3. It will arrive in 10 minutes."
      },
      {
        speaker: "spk_2",
        japanese: "わかりました。ありがとうございます。",
        furigana: "わかりました。ありがとうございます。",
        english: "Understood. Thank you very much."
      }
    ],
    options: [
      { option_id: 1, text: "２番線の急行電車", is_correct: false },
      { option_id: 2, text: "３番線の普通電車", is_correct: true },
      { option_id: 3, text: "２番線の普通電車", is_correct: false },
      { option_id: 4, text: "４番線の急行電車", is_correct: false }
    ],
    explanation: {
      summary_english: "Track 2 is an express train requiring a special ticket ('特急券が必要です'). Because the passenger does not have one, the attendant instructs him: '３番線の普通電車に乗ってください' (Please take the local train on track 3).",
      key_vocabulary: [
        { word: "何番線", reading: "なんばんせん", meaning: "which track/platform" },
        { word: "普通電車", reading: "ふつうでんしゃ", meaning: "local train" },
        { word: "急行", reading: "きゅうこう", meaning: "express train" },
        { word: "乗る", reading: "のる", meaning: "to ride / board" }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 2: POINT UNDERSTANDING (ポイント理解)
  // Listening for target information (numbers, dates, times, pricing, locations)
  // =========================================================================
  {
    exercise_id: "c_n5_point_001",
    category: "point_understanding",
    audio_metadata: {
      speech_rate: 0.85,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Shop Clerk (店員)",
          voice_name: "ja-JP-Neural2-B"
        },
        {
          id: "spk_2",
          gender: "male",
          role: "Customer (客)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "店で男の人と女の人が話しています。",
      furigana: "店(みせ)で男(おとこ)のひとと女(おんな)のひとが話(はな)しています。",
      english: "A man and a woman are talking at a store."
    },
    question_prompt: {
      japanese: "男の人はいくら払いますか。",
      furigana: "男(おとこ)のひとはいくら払(はら)いますか。",
      english: "How much will the man pay?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-C">すみません、この白いシャツはいくらですか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">そちらは二千五百円です。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">あの黒い靴下は？</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">靴下は五百円です。あ、今日なら二つで八百円になりますよ。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">そうですか。じゃあ、シャツ一枚と靴下を一つください。</voice><break time="1500ms"/><voice name="ja-JP-Neural2-B">男の人はいくら払いますか。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_2",
        japanese: "すみません、この白いシャツはいくらですか。",
        furigana: "すみません、この白(しろ)いシャツはいくらですか。",
        english: "Excuse me, how much is this white shirt?"
      },
      {
        speaker: "spk_1",
        japanese: "そちらは二千五百円です。",
        furigana: "そちらは二(に)千(せん)五(ご)百(ひゃく)円(えん)です。",
        english: "That one is 2,500 yen."
      },
      {
        speaker: "spk_2",
        japanese: "あの黒い靴下は？",
        furigana: "あの黒(くろ)い靴(くつ)下(した)は？",
        english: "What about those black socks?"
      },
      {
        speaker: "spk_1",
        japanese: "靴下は五百円です。あ、今日なら二つで八百円になりますよ。",
        furigana: "靴(くつ)下(した)は五(ご)百(ひゃく)円(えん)です。あ、今(きょ)日(う)なら二(ふた)つで八(はっ)百(ぴゃく)円(えん)になりますよ。",
        english: "Socks are 500 yen. Ah, today two pairs are 800 yen."
      },
      {
        speaker: "spk_2",
        japanese: "そうですか。じゃあ、シャツ一枚と靴下を一つください。",
        furigana: "そうですか。じゃあ、シャツ一(いち)枚(まい)と靴(くつ)下(した)を一(ひと)つください。",
        english: "I see. Then, please give me one shirt and one pair of socks."
      }
    ],
    options: [
      { option_id: 1, text: "2,500円", is_correct: false },
      { option_id: 2, text: "3,000円", is_correct: true },
      { option_id: 3, text: "3,300円", is_correct: false },
      { option_id: 4, text: "3,800円", is_correct: false }
    ],
    explanation: {
      summary_english: "The shirt is 2,500 yen (二千五百円). The socks are 500 yen each. Although the clerk mentions 2 pairs for 800 yen, the man buys only one shirt and one pair ('シャツ一枚と靴下を一つ'): 2,500 + 500 = 3,000 yen (三千円).",
      key_vocabulary: [
        { word: "二千五百円", reading: "にせんごひゃくえん", meaning: "2,500 yen" },
        { word: "靴下", reading: "くつした", meaning: "socks" },
        { word: "一枚", reading: "いちまい", meaning: "one flat item counter" },
        { word: "払う", reading: "はらう", meaning: "to pay" }
      ]
    }
  },
  {
    exercise_id: "c_n5_point_002",
    category: "point_understanding",
    audio_metadata: {
      speech_rate: 0.85,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Friend A (友だちA)",
          voice_name: "ja-JP-Neural2-B"
        },
        {
          id: "spk_2",
          gender: "male",
          role: "Friend B (友だちB)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "大学で女の学生と男の学生が話しています。",
      furigana: "大(だい)学(がく)で女(おんな)の学(がく)生(せい)と男(おとこ)の学(がく)生(せい)が話(はな)しています。",
      english: "A female student and a male student are talking at university."
    },
    question_prompt: {
      japanese: "二人は何時にどこで会いますか。",
      furigana: "二(ふた)人(り)は何(なん)時(じ)にどこで会(あ)いますか。",
      english: "At what time and where will the two meet?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">明日、一緒に図書館で勉強しませんか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">いいですね。何時に会いましょうか。十時はどうですか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">十時は少し早いです。十一時は？</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">はい、大丈夫です。図書館の入口の前でいいですか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">はい、じゃあ十一時に図書館の入口で会いましょう。</voice><break time="1500ms"/><voice name="ja-JP-Neural2-B">二人は何時にどこで会いますか。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "明日、一緒に図書館で勉強しませんか。",
        furigana: "明(あした)日(、)一(いっ)緒(しょ)に図(と)書(しょ)館(かん)で勉(べん)強(きょう)しませんか。",
        english: "Tomorrow, wouldn't you like to study together at the library?"
      },
      {
        speaker: "spk_2",
        japanese: "いいですね。何時に会いましょうか。十時はどうですか。",
        furigana: "いいですね。何(なん)時(じ)に会(あ)いましょうか。十(じゅう)時(じ)はどうですか。",
        english: "Sounds great. What time shall we meet? How about 10 o'clock?"
      },
      {
        speaker: "spk_1",
        japanese: "十時は少し早いです。十一時は？",
        furigana: "十(じゅう)時(じ)は少(すこ)し早(はや)いです。十(じゅう)一(いち)時(じ)は？",
        english: "10:00 is a bit early. How about 11:00?"
      },
      {
        speaker: "spk_2",
        japanese: "はい、大丈夫です。図書館の入口の前でいいですか。",
        furigana: "はい、大(だい)丈(じょう)夫(ぶ)です。図(と)書(しょ)館(かん)の入(いり)口(ぐち)の前(まえ)でいいですか。",
        english: "Yes, that's fine. Is in front of the library entrance okay?"
      },
      {
        speaker: "spk_1",
        japanese: "はい、じゃあ十一時に図書館の入口で会いましょう。",
        furigana: "はい、じゃあ十(じゅう)一(いち)時(じ)に図(と)書(しょ)館(かん)の入(いり)口(ぐち)で会(あ)いましょう。",
        english: "Yes, then let's meet at 11:00 at the library entrance."
      }
    ],
    options: [
      { option_id: 1, text: "10時に 図書館の入口", is_correct: false },
      { option_id: 2, text: "10時に 教室の中", is_correct: false },
      { option_id: 3, text: "11時に 図書館の入口", is_correct: true },
      { option_id: 4, text: "11時に 駅の前", is_correct: false }
    ],
    explanation: {
      summary_english: "The man suggests 10:00, but the woman says it's early and proposes 11:00 ('十一時は？'). They both agree on 11:00 in front of the library entrance ('十一時に図書館の入口').",
      key_vocabulary: [
        { word: "図書館", reading: "としょかん", meaning: "library" },
        { word: "入口", reading: "いりぐち", meaning: "entrance" },
        { word: "十一時", reading: "じゅういちじ", meaning: "11 o'clock" },
        { word: "会う", reading: "あう", meaning: "to meet" }
      ]
    }
  },
  {
    exercise_id: "c_n5_point_003",
    category: "point_understanding",
    audio_metadata: {
      speech_rate: 0.85,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Doctor (医者)",
          voice_name: "ja-JP-Neural2-B"
        },
        {
          id: "spk_2",
          gender: "male",
          role: "Patient (患者)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "病院で医者と男の人が話しています。",
      furigana: "病(びょう)院(いん)で医(い)者(しゃ)と男(おとこ)のひとが話(はな)しています。",
      english: "A doctor and a man are talking at a hospital."
    },
    question_prompt: {
      japanese: "男の人は薬を一日何回飲みますか。",
      furigana: "男(おとこ)のひとは薬(くすり)を一(いち)日(にち)何(なん)回(かい)飲(の)みますか。",
      english: "How many times a day will the man take the medicine?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">風邪ですね。この薬を朝と晩、ご飯のあとに飲んでください。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">昼は飲まなくてもいいですか。</voice><break time="500ms"/><voice name="ja-JP-Neural2-B">ええ、昼はいりません。朝と夜の二回です。</voice><break time="500ms"/><voice name="ja-JP-Neural2-C">わかりました。ありがとうございました。</voice><break time="1500ms"/><voice name="ja-JP-Neural2-B">男の人は薬を一日何回飲みますか。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "風邪ですね。この薬を朝と晩、ご飯のあとに飲んでください。",
        furigana: "風(か)邪(ぜ)ですね。この薬(くすり)を朝(あさ)と晩(ばん)、ご配(はん)のあとに飲(の)んでください。",
        english: "It's a cold. Please take this medicine in the morning and evening after meals."
      },
      {
        speaker: "spk_2",
        japanese: "昼は飲まなくてもいいですか。",
        furigana: "昼(ひる)は飲(の)まなくてもいいですか。",
        english: "Is it okay not to take it in the afternoon?"
      },
      {
        speaker: "spk_1",
        japanese: "ええ、昼はいりません。朝と夜の二回です。",
        furigana: "ええ、昼(ひる)はいりません。朝(あさ)と夜(よる)の二(に)回(かい)です。",
        english: "Yes, you don't need it at noon. Twice, morning and night."
      },
      {
        speaker: "spk_2",
        japanese: "わかりました。ありがとうございました。",
        furigana: "わかりました。ありがとうございました。",
        english: "Understood. Thank you very much."
      }
    ],
    options: [
      { option_id: 1, text: "一回 (Once)", is_correct: false },
      { option_id: 2, text: "二回 (Twice)", is_correct: true },
      { option_id: 3, text: "三回 (Three times)", is_correct: false },
      { option_id: 4, text: "四回 (Four times)", is_correct: false }
    ],
    explanation: {
      summary_english: "The doctor specifies morning and evening ('朝と晩'), and confirms noon is not needed ('朝と夜の二回です'). Therefore, the patient takes the medicine twice a day.",
      key_vocabulary: [
        { word: "薬を飲む", reading: "くすりをのむ", meaning: "to take medicine" },
        { word: "朝と晩", reading: "あさとばん", meaning: "morning and evening" },
        { word: "二回", reading: "にかい", meaning: "two times (counter for frequency)" },
        { word: "風邪", reading: "かぜ", meaning: "cold / illness" }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 3: VERBAL EXPRESSIONS (発話表現)
  // Selecting the appropriate phrase or greeting based on a situational prompt
  // =========================================================================
  {
    exercise_id: "c_n5_verbal_001",
    category: "verbal_expression",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Narrator (ナレーター)",
          voice_name: "ja-JP-Neural2-B"
        }
      ]
    },
    context_setup: {
      japanese: "先生の部屋に入ります。何と言いますか。",
      furigana: "先(せん)生(せい)の部(へ)屋(や)に入(はい)ります。何(なん)と言(い)いますか。",
      english: "You are entering your teacher's room/office. What do you say?"
    },
    question_prompt: {
      japanese: "部屋に入るとき、何と言いますか。",
      furigana: "部(へ)屋(や)に入(はい)るとき、何(なん)と言(い)いますか。",
      english: "What do you say when entering the room?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">先生の部屋に入ります。何と言いますか。<break time="1500ms"/>１番。失礼します。<break time="800ms"/>２番。失礼しました。<break time="800ms"/>３番。お邪魔でした。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "先生の部屋に入ります。何と言いますか。",
        furigana: "先(せん)生(せい)の部(へ)屋(や)に入(はい)ります。何(なん)と言(い)いますか。",
        english: "You are entering your teacher's room. What do you say?"
      }
    ],
    options: [
      { option_id: 1, text: "失礼します (Excuse me)", is_correct: true },
      { option_id: 2, text: "失礼しました (Excuse me - past)", is_correct: false },
      { option_id: 3, text: "お邪魔でした (Sorry for bothering - past)", is_correct: false }
    ],
    explanation: {
      summary_english: "When entering a room, you say '失礼します' (Shitsurei shimasu, present/non-past). '失礼しました' is used upon leaving or after causing an inconvenience.",
      key_vocabulary: [
        { word: "失礼します", reading: "しつれいします", meaning: "Excuse me (entering a room)" },
        { word: "入る", reading: "はいる", meaning: "to enter" },
        { word: "部屋", reading: "へや", meaning: "room" }
      ]
    }
  },
  {
    exercise_id: "c_n5_verbal_002",
    category: "verbal_expression",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Narrator (ナレーター)",
          voice_name: "ja-JP-Neural2-B"
        }
      ]
    },
    context_setup: {
      japanese: "会社で仕事が終わって、先に帰ります。何と言いますか。",
      furigana: "会(かい)社(しゃ)で仕(し)事(ごと)が終(お)わって、先(さき)に帰(かえ)ります。何(なん)と言(い)いますか。",
      english: "Your work at the office is finished and you are leaving first. What do you say?"
    },
    question_prompt: {
      japanese: "先に帰るとき、何と言いますか。",
      furigana: "先(さき)に帰(かえ)るとき、何(なん)と言(い)いますか。",
      english: "What do you say when leaving the office before others?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">会社で仕事が終わって、先に帰ります。同僚に何と言いますか。<break time="1500ms"/>１番。お疲れ様でした。<break time="800ms"/>２番。お先に失礼します。<break time="800ms"/>３番。行ってまいります。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "会社で仕事が終わって、先に帰ります。同僚に何と言いますか。",
        furigana: "会(かい)社(しゃ)で仕(し)事(ごと)が終(お)わって、先(さき)に帰(かえ)ります。同(どう)僚(りょう)に何(なん)と言(い)いますか。",
        english: "At work, finishing and leaving ahead of others. What do you say to colleagues?"
      }
    ],
    options: [
      { option_id: 1, text: "お疲れ様でした (Thank you for your hard work)", is_correct: false },
      { option_id: 2, text: "お先に失礼します (Excuse me for leaving ahead)", is_correct: true },
      { option_id: 3, text: "行ってまいります (I am going and will return)", is_correct: false }
    ],
    explanation: {
      summary_english: "The standard Japanese workplace expression when leaving before colleagues is 'お先に失礼します' (Osaki ni shitsurei shimasu). Colleagues remaining behind reply with 'お疲れ様でした'.",
      key_vocabulary: [
        { word: "お先に失礼します", reading: "おさきにしつれいします", meaning: "Excuse me for leaving first" },
        { word: "先に帰る", reading: "さきにかえる", meaning: "to return/leave ahead of others" },
        { word: "仕事", reading: "しごと", meaning: "work / job" }
      ]
    }
  },
  {
    exercise_id: "c_n5_verbal_003",
    category: "verbal_expression",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Narrator (ナレーター)",
          voice_name: "ja-JP-Neural2-B"
        }
      ]
    },
    context_setup: {
      japanese: "ご飯を食べる前に、何と言いますか。",
      furigana: "ご配(はん)を食(た)べる前(まえ)に、何(なん)と言(い)いますか。",
      english: "What do you say before starting to eat a meal?"
    },
    question_prompt: {
      japanese: "食事の前の挨拶は何ですか。",
      furigana: "食(しょく)事(じ)の前(まえ)の挨(あい)拶(さつ)は何(なん)ですか。",
      english: "What is the greeting before a meal?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">ご飯を食べます。食べる前に何と言いますか。<break time="1500ms"/>１番。いただきます。<break time="800ms"/>２番。ごちそうさまでした。<break time="800ms"/>３番。いってらっしゃい。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "ご飯を食べます。食べる前に何と言いますか。",
        furigana: "ご配(はん)を食(た)べます。食(た)べる前(まえ)に何(なん)と言(い)いますか。",
        english: "You are going to eat a meal. What do you say before eating?"
      }
    ],
    options: [
      { option_id: 1, text: "いただきます (I gratefully receive)", is_correct: true },
      { option_id: 2, text: "ごちそうさまでした (Thank you for the meal)", is_correct: false },
      { option_id: 3, text: "いってらっしゃい (Have a good trip)", is_correct: false }
    ],
    explanation: {
      summary_english: "'いただきます' is the mandatory cultural phrase spoken before eating. 'ごちそうさまでした' is said after finishing the meal.",
      key_vocabulary: [
        { word: "いただきます", reading: "いただきます", meaning: "Phrase said before eating" },
        { word: "ごちそうさまでした", reading: "ごちそうさまでした", meaning: "Phrase said after eating" },
        { word: "食べる前に", reading: "たべるまえに", meaning: "before eating" }
      ]
    }
  },

  // =========================================================================
  // CATEGORY 4: QUICK RESPONSE (即時応答)
  // Listening to a short prompt/question and selecting the correct direct reply
  // =========================================================================
  {
    exercise_id: "c_n5_quick_001",
    category: "quick_response",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Speaker A (話し手)",
          voice_name: "ja-JP-Neural2-B"
        }
      ]
    },
    context_setup: {
      japanese: "短い質問を聞いて、一番いい答えを選んでください。",
      furigana: "短(みじか)い質(しつ)問(もん)を聞(き)いて、一番(いちばん)いい答(こた)えを選(えら)んでください。",
      english: "Listen to the short question and pick the best response."
    },
    question_prompt: {
      japanese: "一緒に映画を見に行きませんか。",
      furigana: "一(いっ)緒(しょ)に映(えい)画(が)を見(み)に行(い)きませんか。",
      english: "Won't you come watch a movie together with me?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">一緒に映画を見に行きませんか。<break time="1500ms"/>１番。はい、見ません。<break time="800ms"/>２番。ええ、行きましょう。<break time="800ms"/>３番。いいえ、映画です。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "一緒に映画を見に行きませんか。",
        furigana: "一(いっ)緒(しょ)に映(えい)画(が)を見(み)に行(い)きませんか。",
        english: "Won't you come watch a movie together with me?"
      }
    ],
    options: [
      { option_id: 1, text: "はい、見ません (Yes, I don't watch)", is_correct: false },
      { option_id: 2, text: "ええ、行きましょう (Yes, let's go)", is_correct: true },
      { option_id: 3, text: "いいえ、映画です (No, it is a movie)", is_correct: false }
    ],
    explanation: {
      summary_english: "'〜ませんか' is an invitation ('Won't you...?'). The standard affirmative response to accept an invitation is 'ええ、行きましょう' (Yes, let's go!).",
      key_vocabulary: [
        { word: "〜ませんか", reading: "ませんか", meaning: "Won't you / Shall we (invitation)" },
        { word: "〜ましょう", reading: "ましょう", meaning: "Let's ... (agreement/suggestion)" },
        { word: "映画", reading: "えいが", meaning: "movie / film" }
      ]
    }
  },
  {
    exercise_id: "c_n5_quick_002",
    category: "quick_response",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "male",
          role: "Speaker A (話し手)",
          voice_name: "ja-JP-Neural2-C"
        }
      ]
    },
    context_setup: {
      japanese: "短い質問を聞いて、一番いい答えを選んでください。",
      furigana: "短(みじか)い質(しつ)問(もん)を聞(き)いて、一番(いちばん)いい答(こた)えを選(えら)んでください。",
      english: "Listen to the short question and pick the best response."
    },
    question_prompt: {
      japanese: "その傘は田中さんのですか。",
      furigana: "その傘(かさ)は田(た)中(なか)さんのですか。",
      english: "Is that umbrella Tanaka-san's?"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-C">その傘は田中さんのですか。<break time="1500ms"/>１番。はい、私のです。<break time="800ms"/>２番。いいえ、田中さんのじゃありません。<break time="800ms"/>３番。はい、傘じゃありません。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "その傘は田中さんのですか。",
        furigana: "その傘(かさ)は田(た)中(なか)さんのですか。",
        english: "Is that umbrella Tanaka-san's?"
      }
    ],
    options: [
      { option_id: 1, text: "はい、私のです (Yes, it is mine)", is_correct: false },
      { option_id: 2, text: "いいえ、田中さんのじゃありません (No, it is not Tanaka-san's)", is_correct: true },
      { option_id: 3, text: "はい、傘じゃありません (Yes, it is not an umbrella)", is_correct: false }
    ],
    explanation: {
      summary_english: "The speaker asks if the umbrella belongs to Tanaka-san ('田中さんのですか'). Option 2 correctly responds with negation: 'いいえ、田中さんのじゃありません' (No, it's not Tanaka-san's). Option 1 contradicts the question.",
      key_vocabulary: [
        { word: "傘", reading: "かさ", meaning: "umbrella" },
        { word: "〜のです", reading: "のです", meaning: "possessive pronoun (belongs to)" },
        { word: "じゃありません", reading: "じゃありません", meaning: "is not (polite negative of です)" }
      ]
    }
  },
  {
    exercise_id: "c_n5_quick_003",
    category: "quick_response",
    audio_metadata: {
      speech_rate: 0.82,
      ssml_enabled: true,
      speakers: [
        {
          id: "spk_1",
          gender: "female",
          role: "Speaker A (話し手)",
          voice_name: "ja-JP-Neural2-B"
        }
      ]
    },
    context_setup: {
      japanese: "短い質問を聞いて、一番いい答えを選んでください。",
      furigana: "短(みじか)い質(しつ)問(もん)を聞(き)いて、一番(いちばん)いい答(こた)えを選(えら)んでください。",
      english: "Listen to the short question and pick the best response."
    },
    question_prompt: {
      japanese: "日本語がお上手ですね。",
      furigana: "日(に)本(ほん)語(ご)がお上(じょう)手(ず)ですね。",
      english: "Your Japanese is very good!"
    },
    ssml_audio_script: '<speak><voice name="ja-JP-Neural2-B">日本語がお上手ですね。<break time="1500ms"/>１番。いいえ、まだまだです。<break time="800ms"/>２番。はい、上手です。<break time="800ms"/>３番。どういたしまして。</voice></speak>',
    dialogue_transcript: [
      {
        speaker: "spk_1",
        japanese: "日本語がお上手ですね。",
        furigana: "日(に)本(ほん)語(ご)がお上(じょう)手(ず)ですね。",
        english: "Your Japanese is very good!"
      }
    ],
    options: [
      { option_id: 1, text: "いいえ、まだまだです (No, I still have a long way to go)", is_correct: true },
      { option_id: 2, text: "はい、上手です (Yes, I am good)", is_correct: false },
      { option_id: 3, text: "どういたしまして (You're welcome)", is_correct: false }
    ],
    explanation: {
      summary_english: "In Japanese culture and JLPT examinations, accepting compliments about your own skill directly ('はい、上手です') is inappropriate. The polite, humble response is 'いいえ、まだまだです' (No, not yet / I still have much to learn).",
      key_vocabulary: [
        { word: "上手", reading: "じょうず", meaning: "skillful / good at" },
        { word: "まだまだ", reading: "まだまだ", meaning: "not yet / still a long way to go" },
        { word: "日本語", reading: "にほんご", meaning: "Japanese language" }
      ]
    }
  }
];
