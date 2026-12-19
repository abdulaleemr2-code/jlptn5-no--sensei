import { DokkaiData } from '../types';

/**
 * JLPT N5 Reading (Dokkai) Curriculum — 10 Lessons × 2 Passages (r_001 to r_020)
 * Every Japanese field includes paired clean text and inline bracketed furigana.
 */
export const N5_DOKKAI_LIST: DokkaiData[] = [
  // Lesson 1: Self-Introductions and Daily Notes (r_001 - r_002)
  {
    exercise_id: "r_001",
    lesson_number: 1,
    title: "Self-Introduction of Kenji",
    title_japanese: "けんじさんの自己紹介",
    title_furigana: "けんじさんの自(じ)己(こ)紹(しょう)介(かい)",
    passage_type: "short_memo",
    passage_text: "はじめまして。私は佐藤けんじです。大学生です。日本人で、大阪に住んでいます。趣味は写真と音楽です。毎朝、公園で写真を撮ります。どうぞよろしくお願いします。",
    furigana_text: "はじめまして。私(わたし)は佐(さ)藤(とう)けんじです。大(だい)学(がく)生(せい)です。日(に)本(ほん)人(じん)で、大(おお)阪(さか)に住(す)んでいます。趣(しゅ)味(み)は写(しゃ)真(しん)と音(おん)楽(がく)です。毎(まい)朝(あさ)、公(こう)園(えん)で写(しゃ)真(しん)を撮(と)ります。どうぞよろしくお願(ねが)いします。",
    english_translation: "Nice to meet you. I am Kenji Sato. I am a university student. I am Japanese and live in Osaka. My hobbies are photography and music. Every morning, I take photos in the park. Pleased to meet you.",
    questions: [
      {
        question_id: "r_001_q1",
        question_text: "けんじさんはどこに住んでいますか。",
        question_furigana: "けんじさんはどこに住(す)んでいますか。",
        options: ["東京", "大阪", "京都", "名古屋"],
        options_furigana: ["東(とう)京(きょう)", "大(おお)阪(さか)", "京(きょう)都(と)", "名(な)古(ご)屋(や)"],
        correct_option_index: 1,
        explanation: "The passage states '大阪に住んでいます' (I live in Osaka)."
      },
      {
        question_id: "r_001_q2",
        question_text: "けんじさんは毎朝何をしますか。",
        question_furigana: "けんじさんは毎(まい)朝(あさ)何(なに)をしますか。",
        options: ["公園で写真を撮ります", "学校で音楽を聞きます", "家で本を読みます", "駅まで走ります"],
        options_furigana: [
          "公(こう)園(えん)で写(しゃ)真(しん)を撮(と)ります",
          "学(がっ)校(こう)で音(おん)楽(がく)を聞(き)きます",
          "家(いえ)で本(ほん)を読(よ)みます",
          "駅(えき)まで走(はし)ります"
        ],
        correct_option_index: 0,
        explanation: "It explicitly says '毎朝、公園で写真を撮ります' (Every morning, I take photos in the park)."
      }
    ]
  },
  {
    exercise_id: "r_002",
    lesson_number: 1,
    title: "Tanaka-san's Desk Memo",
    title_japanese: "田中さんのメモ",
    title_furigana: "田(た)中(なか)さんのメモ",
    passage_type: "short_memo",
    passage_text: "山田さんへ。今日、午後二時に銀行へ行きます。二時半に会社へ戻ります。もし電話があったら、私の机の上にメモを置いてください。よろしくお願いします。田中より",
    furigana_text: "山(やま)田(だ)さんへ。今日(きょう)、午(ご)後(ご)二(に)時(じ)に銀(ぎん)行(こう)へ行(い)きます。二(に)時(じ)半(はん)に会(かい)社(しゃ)へ戻(もど)ります。もし電(でん)話(わ)があったら、私(わたし)の机(つくえ)の上(うえ)にメモを置(お)いてください。よろしくお願(ねが)いします。田(た)中(なか)より",
    english_translation: "To Yamada-san. Today I will go to the bank at 2:00 PM. I will return to the office at 2:30 PM. If there is a phone call, please leave a memo on my desk. Thank you. From Tanaka.",
    questions: [
      {
        question_id: "r_002_q1",
        question_text: "田中さんは何時に会社へ戻りますか。",
        question_furigana: "田(た)中(なか)さんは何(なん)時(じ)に会(かい)社(しゃ)へ戻(もど)りますか。",
        options: ["午後二時", "午後二時半", "午後三時", "午後三時半"],
        options_furigana: ["午(ご)後(ご)二(に)時(じ)", "午(ご)後(ご)二(に)時(じ)半(はん)", "午(ご)後(ご)三(さん)時(じ)", "午(ご)後(ご)三(さん)時(じ)半(はん)"],
        correct_option_index: 1,
        explanation: "The memo states '二時半に会社へ戻ります' (I will return to the company at 2:30)."
      },
      {
        question_id: "r_002_q2",
        question_text: "もし電話があったら、山田さんは何をしますか。",
        question_furigana: "もし電(でん)話(わ)があったら、山(やま)田(だ)さんは何(なに)をしますか。",
        options: [
          "田中さんの携帯に電話をかけます。",
          "銀行へメモを持って行きます。",
          "田中さんの机の上にメモを置きます。",
          "何も書かないで帰ります。"
        ],
        options_furigana: [
          "田(た)中(なか)さんの携(けい)帯(たい)に電(でん)話(わ)をかけます。",
          "銀(ぎん)行(こう)へメモを持(も)って行(い)きます。",
          "田(た)中(なか)さんの机(つくえ)の上(うえ)にメモを置(お)きます。",
          "何(なに)も書(か)かないで帰(かえ)ります。"
        ],
        correct_option_index: 2,
        explanation: "The memo asks Yamada-san to place a memo on Tanaka-san's desk ('私の机の上にメモを置いてください')."
      }
    ]
  },

  // Lesson 2: Schedules, Hours, and Calendar Notices (r_003 - r_004)
  {
    exercise_id: "r_003",
    lesson_number: 2,
    title: "Midori Library Opening Notice",
    title_japanese: "みどり図書館のお知らせ",
    title_furigana: "みどり図(と)書(しょ)館(かん)のお知(し)らせ",
    passage_type: "info_retrieval",
    passage_text: "【みどり図書館からのお知らせ】\n・開館時間：火曜日〜土曜日 午前九時〜午後七時\n・日曜日・祝日：午前九時〜午後五時\n・休館日：月曜日（月曜日が祝日のときは火曜日がお休みです）\n・本を借りる：一人五冊まで、二週間借りることができます。",
    furigana_text: "【みどり図(と)書(しょ)館(かん)からのお知(し)らせ】\n・開(かい)館(かん)時(じ)間(かん)：火(か)曜(よう)日(び)〜土(ど)曜(よう)日(び) 午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)七(しち)時(じ)\n・日(にち)曜(よう)日(び)・祝(しゅく)日(じつ)：午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)五(ご)時(じ)\n・休(きゅう)館(かん)日(び)：月(げつ)曜(よう)日(び)（月(げつ)曜(よう)日(び)が祝(しゅく)日(じつ)のときは火(か)曜(よう)日(び)がお休(やす)みです）\n・本(ほん)を借(か)りる：一人(ひとり)五(ご)冊(さつ)まで、二(に)週(しゅう)間(かん)借(か)りることができます。",
    english_translation: "Midori Library Notice: Open Tue–Sat 9:00 AM–7:00 PM; Sun & Holidays 9:00 AM–5:00 PM. Closed Mondays (if Monday is a holiday, closed Tuesday). Borrowing limit: up to 5 books per person for 2 weeks.",
    questions: [
      {
        question_id: "r_003_q1",
        question_text: "図書館は何曜日に休みですか。",
        question_furigana: "図(と)書(しょ)館(かん)は何(なん)曜(よう)日(び)に休(やす)みですか。",
        options: ["日曜日", "月曜日", "水曜日", "土曜日"],
        options_furigana: ["日(にち)曜(よう)日(び)", "月(げつ)曜(よう)日(び)", "水(すい)曜(よう)日(び)", "土(ど)曜(よう)日(び)"],
        correct_option_index: 1,
        explanation: "The notice lists '休館日：月曜日' (Closed day: Monday)."
      },
      {
        question_id: "r_003_q2",
        question_text: "一回に本を何冊、何週間借りることができますか。",
        question_furigana: "一(いっ)回(かい)に本(ほん)を何(なん)冊(さつ)、何(なん)週(しゅう)間(かん)借(か)りることができますか。",
        options: ["三冊、一週間", "五冊、二週間", "五冊、一か月", "十冊、二週間"],
        options_furigana: [
          "三(さん)冊(さつ)、一(いっ)週(しゅう)間(かん)",
          "五(ご)冊(さつ)、二(に)週(しゅう)間(かん)",
          "五(ご)冊(さつ)、一(いっ)か(か)月(げつ)",
          "十(じゅっ)冊(さつ)、二(に)週(しゅう)間(かん)"
        ],
        correct_option_index: 1,
        explanation: "It states '一人五冊まで、二週間借りることができます' (Up to 5 books for 2 weeks)."
      }
    ]
  },
  {
    exercise_id: "r_004",
    lesson_number: 2,
    title: "Hospital Reception Hours",
    title_japanese: "病院の受付時間",
    title_furigana: "病(びょう)院(いん)の受(うけ)付(つけ)時(じ)間(かん)",
    passage_type: "info_retrieval",
    passage_text: "【さくら病院 受付時間】\n・月曜日〜金曜日：午前九時〜十二時／午後二時〜五時\n・土曜日：午前九時〜十二時（午後は休みです）\n・日曜日・祝日：お休み\n※はじめて来る人は、保険証を持ってきてください。",
    furigana_text: "【さくら病(びょう)院(いん) 受(うけ)付(つけ)時(じ)間(かん)】\n・月(げつ)曜(よう)日(び)〜金(きん)曜(よう)日(び)：午(ご)前(ぜん)九(く)時(じ)〜十(じゅう)二(に)時(じ)／午(ご)後(ご)二(に)時(じ)〜五(ご)時(じ)\n・土(ど)曜(よう)日(び)：午(ご)前(ぜん)九(く)時(じ)〜十(じゅう)二(に)時(じ)（午(ご)後(ご)は休(やす)みです）\n・日(にち)曜(よう)日(び)・祝(しゅく)日(じつ)：お休(やす)み\n※はじめて来(く)る人(ひと)は、保(ほ)険(けん)証(しょう)を持(も)ってきてください。",
    english_translation: "Sakura Hospital Hours: Mon–Fri 9:00 AM–12:00 PM / 2:00 PM–5:00 PM. Sat 9:00 AM–12:00 PM (closed afternoon). Sun & Holidays: closed. First-time visitors: please bring your insurance card.",
    questions: [
      {
        question_id: "r_004_q1",
        question_text: "土曜日の午後二時に病院へ行くことができますか。",
        question_furigana: "土(ど)曜(よう)日(び)の午(ご)後(ご)二(に)時(じ)に病(びょう)院(いん)へ行(い)くことができますか。",
        options: [
          "はい、行けます。",
          "いいえ、土曜日の午後は休みです。",
          "いいえ、午前八時だけです。",
          "はい、五時まで開いています。"
        ],
        options_furigana: [
          "はい、行(い)けます。",
          "いいえ、土(ど)曜(よう)日(び)の午(ご)後(ご)は休(やす)みです。",
          "いいえ、午(ご)前(ぜん)八(はち)時(じ)だけです。",
          "はい、五(ご)時(じ)まで開(あ)いています。"
        ],
        correct_option_index: 1,
        explanation: "The sign specifies Saturday is open 9–12 AM and closed in the afternoon ('午後は休みです')."
      }
    ]
  },

  // Lesson 3: Shopping Receipts, Menus, and Store Signs (r_005 - r_006)
  {
    exercise_id: "r_005",
    lesson_number: 3,
    title: "Sakura Supermarket Weekend Sale Flyer",
    title_japanese: "さくらスーパー週末セール",
    title_furigana: "さくらスーパー週(しゅう)末(まつ)セール",
    passage_type: "info_retrieval",
    passage_text: "【さくらスーパー 週末セール】\n・りんご（一個）：百円\n・たまご（十個）：百八十円\n・牛乳（一本）：百五十円\n※土曜日と日曜日は午前十時前に買い物をすると、ポイントが二倍になります！営業時間：午前九時〜午後十時",
    furigana_text: "【さくらスーパー 週(しゅう)末(まつ)セール】\n・りんご（一(いっ)個(こ)）：百(ひゃく)円(えん)\n・たまご（十(じゅっ)個(こ)）：百(ひゃく)八(はち)十(じゅう)円(えん)\n・牛(ぎゅう)乳(にゅう)（一(いっ)本(ぽん)）：百(ひゃく)五(ご)十(じゅう)円(えん)\n※土(ど)曜(よう)日(び)と日(にち)曜(よう)日(び)は午(ご)前(ぜん)十(じゅう)時(じ)前(まえ)に買(か)い物(もの)をすると、ポイントが二(に)倍(ばい)になります！営(えい)業(ぎょう)時(じ)間(かん)：午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)十(じゅう)時(じ)",
    english_translation: "Sakura Supermarket Weekend Sale: Apples 100 yen each, Eggs (10) 180 yen, Milk (1 bottle) 150 yen. Double points before 10:00 AM on Saturday & Sunday! Open 9:00 AM–10:00 PM.",
    questions: [
      {
        question_id: "r_005_q1",
        question_text: "ポイントが二倍になるのはいつですか。",
        question_furigana: "ポイントが二(に)倍(ばい)になるのはいつですか。",
        options: [
          "毎日午後十時以降",
          "月曜日の午前中",
          "土曜日と日曜日の午前十時前",
          "水曜日の午後"
        ],
        options_furigana: [
          "毎(まい)日(にち)午(ご)後(ご)十(じゅう)時(じ)以(い)降(こう)",
          "月(げつ)曜(よう)日(び)の午(ご)前(ぜん)中(ちゅう)",
          "土(ど)曜(よう)日(び)と日(にち)曜(よう)日(び)の午(ご)前(ぜん)十(じゅう)時(じ)前(まえ)",
          "水(すい)曜(よう)日(び)の午(ご)後(ご)"
        ],
        correct_option_index: 2,
        explanation: "Points are doubled when shopping before 10:00 AM on Saturday and Sunday."
      }
    ]
  },
  {
    exercise_id: "r_006",
    lesson_number: 3,
    title: "Lunch Menu at Cafe Hana",
    title_japanese: "カフェはなの昼ご飯メニュー",
    title_furigana: "カフェはなの昼(ひる)ご飯(はん)メニュー",
    passage_type: "info_retrieval",
    passage_text: "【カフェはな ランチセット（十一時〜二時）】\nAセット：サンドイッチとコーヒー　六百円\nBセット：カレーとサラダ　七百円\nCセット：パスタとスープ　八百円\n※ランチセットに百円を足すと、ケーキも食べられます。",
    furigana_text: "【カフェはな ランチセット（十(じゅう)一(いち)時(じ)〜二(に)時(じ)）】\nAセット：サンドイッチとコーヒー　六(ろっ)百(ぴゃく)円(えん)\nBセット：カレーとサラダ　七(なな)百(ひゃく)円(えん)\nCセット：パスタとスープ　八(はっ)百(ぴゃく)円(えん)\n※ランチセットに百(ひゃく)円(えん)を足(た)すと、ケーキも食(た)べられます。",
    english_translation: "Cafe Hana Lunch Sets (11 AM–2 PM): A: Sandwich & Coffee 600 yen. B: Curry & Salad 700 yen. C: Pasta & Soup 800 yen. Add 100 yen for cake.",
    questions: [
      {
        question_id: "r_006_q1",
        question_text: "カレーとケーキを頼むといくらですか。",
        question_furigana: "カレーとケーキを頼(たの)むといくらですか。",
        options: ["六百円", "七百円", "八百円", "九百円"],
        options_furigana: ["六(ろっ)百(ぴゃく)円(えん)", "七(なな)百(ひゃく)円(えん)", "八(はっ)百(ぴゃく)円(えん)", "九(きゅう)百(ひゃく)円(えん)"],
        correct_option_index: 2,
        explanation: "Set B (curry and salad) is 700 yen, plus 100 yen for cake equals 800 yen."
      }
    ]
  },

  // Lesson 4: Directions, Maps, and Town Descriptions (r_007 - r_008)
  {
    exercise_id: "r_007",
    lesson_number: 4,
    title: "Way to the Post Office",
    title_japanese: "郵便局への道",
    title_furigana: "郵(ゆう)便(びん)局(きょく)への道(みち)",
    passage_type: "short_memo",
    passage_text: "駅の北口を出てください。まっすぐ五分歩いて、大きい交差点で右に曲がります。コンビニの隣に郵便局があります。銀行の前にありますから、すぐ分かりますよ。",
    furigana_text: "駅(えき)の北(きた)口(ぐち)を出(で)てください。まっすぐ五(ご)分(ふん)歩(ある)いて、大(おお)きい交(こう)差(さ)点(てん)で右(みぎ)に曲(ま)がります。コンビニの隣(となり)に郵(ゆう)便(びん)局(きょく)があります。銀(ぎん)行(こう)の前(まえ)にありますから、すぐ分(わ)かりますよ。",
    english_translation: "Exit the north exit of the station. Walk straight for 5 minutes and turn right at the big intersection. The post office is next to the convenience store, across from the bank.",
    questions: [
      {
        question_id: "r_007_q1",
        question_text: "郵便局はどこにありますか。",
        question_furigana: "郵(ゆう)便(びん)局(きょく)はどこにありますか。",
        options: [
          "駅の南口の隣",
          "コンビニの隣で銀行の前",
          "交差点の左",
          "銀行の中"
        ],
        options_furigana: [
          "駅(えき)の南(みなみ)口(ぐち)の隣(となり)",
          "コンビニの隣(となり)で銀(ぎん)行(こう)の前(まえ)",
          "交(こう)差(さ)点(てん)の左(ひだり)",
          "銀(ぎん)行(こう)の中(なか)"
        ],
        correct_option_index: 1,
        explanation: "It says 'コンビニの隣に郵便局があります。銀行の前にあります'."
      }
    ]
  },
  {
    exercise_id: "r_008",
    lesson_number: 4,
    title: "My Quiet Neighborhood",
    title_japanese: "私の町",
    title_furigana: "私(わたし)の町(まち)",
    passage_type: "short_story",
    passage_text: "私の町はとても静かです。駅の近くに小さいスーパーとパン屋があります。毎日、パン屋で朝ご飯を買います。町の中に大きい病院がありませんから、病気のときは隣の町へ電車で行きます。",
    furigana_text: "私(わたし)の町(まち)はとても静(しず)かです。駅(えき)の近(ちか)くに小(ちい)さいスーパーとパン屋(や)があります。毎(まい)日(にち)、パン屋(や)で朝(あさ)ご飯(はん)を買(か)います。町(まち)の中(なか)に大(おお)きい病(びょう)院(いん)がありませんから、病(びょう)気(き)のときは隣(となり)の町(まち)へ電(でん)車(しゃ)で行(い)きます。",
    english_translation: "My town is very quiet. Near the station there is a small supermarket and a bakery. Every day I buy breakfast at the bakery. There is no big hospital in town, so when sick I take the train to the next town.",
    questions: [
      {
        question_id: "r_008_q1",
        question_text: "この人は病気のときどうしますか。",
        question_furigana: "この人(ひと)は病(びょう)気(き)のときどうしますか。",
        options: [
          "駅の近くの病院へ行きます",
          "電車で隣の町へ行きます",
          "歩いて大きい病院へ行きます",
          "パン屋へ行きます"
        ],
        options_furigana: [
          "駅(えき)の近(ちか)くの病(びょう)院(いん)へ行(い)きます",
          "電(でん)車(しゃ)で隣(となり)の町(まち)へ行(い)きます",
          "歩(ある)いて大(おお)きい病(びょう)院(いん)へ行(い)きます",
          "パン屋(や)へ行(い)きます"
        ],
        correct_option_index: 1,
        explanation: "The writer takes the train to the neighboring town ('隣の町へ電車で行きます')."
      }
    ]
  },

  // Lesson 5: Simple Emails and Short Text Messages (r_009 - r_010)
  {
    exercise_id: "r_009",
    lesson_number: 5,
    title: "Email to Sensei",
    title_japanese: "先生へのメール",
    title_furigana: "先(せん)生(せい)へのメール",
    passage_type: "short_memo",
    passage_text: "先生、こんにちは。スミスです。昨日の夜から熱があって、頭も痛いです。今日は病院へ行きますから、日本語の授業を休みます。宿題は明日出します。すみません。",
    furigana_text: "先(せん)生(せい)、こんにちは。スミスです。昨日(きのう)の夜(よる)から熱(ねつ)があって、頭(あたま)も痛(いた)いです。今日(きょう)は病(びょう)院(いん)へ行(い)きますから、日(に)本(ほん)語(ご)の授(じゅ)業(ぎょう)を休(やす)みます。宿(しゅく)題(だい)は明日(あした)出(だ)します。すみません。",
    english_translation: "Hello Sensei. This is Smith. Since last night I have had a fever and headache. I am going to the hospital today, so I will miss Japanese class. I will submit my homework tomorrow.",
    questions: [
      {
        question_id: "r_009_q1",
        question_text: "スミスさんはなぜ授業を休みますか。",
        question_furigana: "スミスさんはなぜ授(じゅ)業(ぎょう)を休(やす)みますか。",
        options: [
          "宿題が終わらなかったからです。",
          "熱があって、病院へ行くからです。",
          "友達と映画を見に行くからです。",
          "先生が休むと言ったからです。"
        ],
        options_furigana: [
          "宿(しゅく)題(だい)が終(お)わらなかったからです。",
          "熱(ねつ)があって、病(びょう)院(いん)へ行(い)くからです。",
          "友(とも)達(だち)と映(えい)画(が)を見(み)に行(い)くからです。",
          "先(せん)生(せい)が休(やす)むと言(い)ったからです。"
        ],
        correct_option_index: 1,
        explanation: "Smith has a fever and headache and is going to the hospital."
      }
    ]
  },
  {
    exercise_id: "r_010",
    lesson_number: 5,
    title: "Text About Meeting Time",
    title_japanese: "約束のメッセージ",
    title_furigana: "約(やく)束(そく)のメッセージ",
    passage_type: "short_memo",
    passage_text: "ゆきさん、お疲れ様です。明日、一時半に駅の前で会う約束でしたね。でも、電車の時間がありますから、二時にしてもいいですか。映画は二時半から始まります。よろしくお願いします。",
    furigana_text: "ゆきさん、お疲(つか)れ様(さま)です。明日(あした)、一(いち)時(じ)半(はん)に駅(えき)の前(まえ)で会(あ)う約(やく)束(そく)でしたね。でも、電(でん)車(しゃ)の時(じ)間(かん)がありますから、二(に)時(じ)にしてもいいですか。映(えい)画(が)は二(に)時(じ)半(はん)から始(はじ)まります。よろしくお願(ねが)いします。",
    english_translation: "Hi Yuki. We planned to meet in front of the station at 1:30 tomorrow, right? Because of the train schedule, may we make it 2:00? The movie starts at 2:30.",
    questions: [
      {
        question_id: "r_010_q1",
        question_text: "二人は明日、何時に会いたいですか。",
        question_furigana: "二人(ふたり)は明日(あした)、何(なん)時(じ)に会(あ)いたいですか。",
        options: ["一時半", "二時", "二時半", "三時"],
        options_furigana: ["一(いち)時(じ)半(はん)", "二(に)時(じ)", "二(に)時(じ)半(はん)", "三(さん)時(じ)"],
        correct_option_index: 1,
        explanation: "The sender asks to change the meeting time from 1:30 to 2:00 ('二時にしてもいいですか')."
      }
    ]
  },

  // Lesson 6: School and Classroom Announcements (r_011 - r_012)
  {
    exercise_id: "r_011",
    lesson_number: 6,
    title: "Classroom Change Notice",
    title_japanese: "教室のお知らせ",
    title_furigana: "教(きょう)室(しつ)のお知(し)らせ",
    passage_type: "info_retrieval",
    passage_text: "【学生のみなさんへ】\n明日の日本語のテストは、いつもの二百一号室ではありません。三階の三百四号室で行います。午前九時十五分までに来てください。忘れないでください。鉛筆と消しゴムだけ机の上に出してください。",
    furigana_text: "【学(がく)生(せい)のみなさんへ】\n明日(あした)の日(に)本(ほん)語(ご)のテストは、いつもの二(に)百(ひゃく)一(いち)号(ごう)室(しつ)ではありません。三(さん)階(がい)の三(さん)百(びゃく)四(よん)号(ごう)室(しつ)で行(おこな)います。午(ご)前(ぜん)九(く)時(じ)十(じゅう)五(ご)分(ふん)までに来(き)てください。忘(わす)れないでください。鉛(えん)筆(ぴつ)と消(け)しゴムだけ机(つくえ)の上(うえ)に出(だ)してください。",
    english_translation: "Notice to students: Tomorrow's Japanese test is NOT in Room 201. It will be held in Room 304 on the 3rd floor. Arrive by 9:15 AM. Put only pencil and eraser on your desk.",
    questions: [
      {
        question_id: "r_011_q1",
        question_text: "明日のテストはどの教室ですか。",
        question_furigana: "明日(あした)のテストはどの教(きょう)室(しつ)ですか。",
        options: ["二百一号室", "三百一号室", "三百四号室", "四百三号室"],
        options_furigana: ["二(に)百(ひゃく)一(いち)号(ごう)室(しつ)", "三(さん)百(びゃく)一(いち)号(ごう)室(しつ)", "三(さん)百(びゃく)四(よん)号(ごう)室(しつ)", "四(よん)百(ひゃく)三(さん)号(ごう)室(しつ)"],
        correct_option_index: 2,
        explanation: "The announcement specifies '三階の三百四号室で行います' (held in Room 304 on the 3rd floor)."
      }
    ]
  },
  {
    exercise_id: "r_012",
    lesson_number: 6,
    title: "Speaking Practice Club",
    title_japanese: "会話の練習会",
    title_furigana: "会(かい)話(わ)の練(れん)習(しゅう)会(かい)",
    passage_type: "info_retrieval",
    passage_text: "毎週水曜日の午後四時から、学生ホールで日本語の会話の練習会があります。日本人の学生と一緒に楽しく話しましょう。お金はかかりません。飲み物は自分で持ってきてください。",
    furigana_text: "毎(まい)週(しゅう)水(すい)曜(よう)日(び)の午(ご)後(ご)四(よ)時(じ)から、学(がく)生(せい)ホールで日(に)本(ほん)語(ご)の会(かい)話(わ)の練(れん)習(しゅう)会(かい)があります。日(に)本(ほん)人(じん)の学(がく)生(せい)と一(いっ)緒(しょ)に楽(たの)しく話(はな)しましょう。お金(かね)はかかりません。飲(の)み物(もの)は自(じ)分(ぶん)で持(も)ってきてください。",
    english_translation: "Every Wednesday from 4:00 PM there is a Japanese conversation practice group in the student hall. Talk happily with Japanese students. Free of charge. Bring your own drink.",
    questions: [
      {
        question_id: "r_012_q1",
        question_text: "練習会に行く人は何をしなければなりませんか。",
        question_furigana: "練(れん)習(しゅう)会(かい)に行(い)く人(ひと)は何(なに)をしなければなりませんか。",
        options: [
          "千円を払います",
          "飲み物を自分で持ってきます",
          "本を五冊買います",
          "月曜日に予約します"
        ],
        options_furigana: [
          "千(せん)円(えん)を払(はら)います",
          "飲(の)み物(もの)を自(じ)分(ぶん)で持(も)ってきます",
          "本(ほん)を五(ご)冊(さつ)買(か)います",
          "月(げつ)曜(よう)日(び)に予(よ)約(やく)します"
        ],
        correct_option_index: 1,
        explanation: "Attendees must bring their own drinks ('飲み物は自分で持ってきてください')."
      }
    ]
  },

  // Lesson 7: Home Life, Family, and Weekend Diaries (r_013 - r_014)
  {
    exercise_id: "r_013",
    lesson_number: 7,
    title: "Tanaka-san's Sunday",
    title_japanese: "田中さんの日曜日",
    title_furigana: "田(た)中(なか)さんの日(にち)曜(よう)日(び)",
    passage_type: "short_story",
    passage_text: "田中さんは日曜日、午前九時に起きました。朝ご飯を食べませんでした。図書館へ行って、本を三冊借りました。昼ご飯は駅の近くのレストランでカレーを食べました。とても美味しかったです。午後は公園を散歩して、六時に家へ帰りました。夜はテレビを見ました。",
    furigana_text: "田(た)中(なか)さんは日(にち)曜(よう)日(び)、午(ご)前(ぜん)九(く)時(じ)に起(お)きました。朝(あさ)ご飯(はん)を食(た)べませんでした。図(と)書(しょ)館(かん)へ行(い)って、本(ほん)を三(さん)冊(さつ)借(か)りました。昼(ひる)ご飯(はん)は駅(えき)の近(ちか)くのレストランでカレーを食(た)べました。とても美味(おい)しかったです。午(ご)後(ご)は公(こう)園(えん)を散(さん)歩(ぽ)して、六(ろく)時(じ)に家(うち)へ帰(かえ)りました。夜(よる)はテレビを見(み)ました。",
    english_translation: "On Sunday Tanaka woke up at 9 AM and skipped breakfast. He went to the library and borrowed 3 books. For lunch he ate curry near the station. In the afternoon he walked in the park, returned home at 6 PM, and watched TV.",
    questions: [
      {
        question_id: "r_013_q1",
        question_text: "田中さんは朝ご飯を食べましたか。",
        question_furigana: "田(た)中(なか)さんは朝(あさ)ご飯(はん)を食(た)べましたか。",
        options: ["はい、食べました。", "いいえ、食べませんでした。", "図書館で食べました。", "六時に食べました。"],
        options_furigana: [
          "はい、食(た)べました。",
          "いいえ、食(た)べませんでした。",
          "図(と)書(しょ)館(かん)で食(た)べました。",
          "六(ろく)時(じ)に食(た)べました。"
        ],
        correct_option_index: 1,
        explanation: "The passage clearly states '朝ご飯を食べませんでした'."
      },
      {
        question_id: "r_013_q2",
        question_text: "田中さんは昼ご飯に何を食べましたか。",
        question_furigana: "田(た)中(なか)さんは昼(ひる)ご飯(はん)に何(なに)を食(た)べましたか。",
        options: ["パンと卵", "本を三冊", "カレー", "ラーメン"],
        options_furigana: ["パンと卵(たまご)", "本(ほん)を三(さん)冊(さつ)", "カレー", "ラーメン"],
        correct_option_index: 2,
        explanation: "He ate curry at a restaurant near the station ('カレーを食べました')."
      }
    ]
  },
  {
    exercise_id: "r_014",
    lesson_number: 7,
    title: "My Room in Tokyo",
    title_japanese: "東京の私の部屋",
    title_furigana: "東(とう)京(きょう)の私(わたし)の部(へ)屋(や)",
    passage_type: "short_story",
    passage_text: "私の部屋はアパートの二階にあります。広くないですが、新しくて静かです。部屋の中にベッドと机と椅子があります。机の上にパソコンと日本語の辞書があります。窓から大きい公園が見えます。毎朝、鳥の声を聞きながらコーヒーを飲みます。",
    furigana_text: "私(わたし)の部(へ)屋(や)はアパートの二(に)階(かい)にあります。広(ひろ)くないですが、新(あたら)しくて静(しず)かです。部(へ)屋(や)の中(なか)にベッドと机(つくえ)と椅(い)子(す)があります。机(つくえ)の上(うえ)にパソコンと日(に)本(ほん)語(ご)の辞(じ)書(しょ)があります。窓(まど)から大(おお)きい公(こう)園(えん)が見(み)えます。毎(まい)朝(あさ)、鳥(とり)の声(こえ)を聞(き)きながらコーヒーを飲(の)みます。",
    english_translation: "My room is on the 2nd floor of an apartment. It isn't big, but it's new and quiet. Inside are a bed, desk, and chair. On the desk are a computer and dictionary. From the window I can see a large park.",
    questions: [
      {
        question_id: "r_014_q1",
        question_text: "この人の部屋はどんな部屋ですか。",
        question_furigana: "この人(ひと)の部(へ)屋(や)はどんな部(へ)屋(や)ですか。",
        options: [
          "広くて古いです。",
          "広くて賑やかです。",
          "広くないですが、新しくて静かです。",
          "アパートの一階にあって暗いです。"
        ],
        options_furigana: [
          "広(ひろ)くて古(ふる)いです。",
          "広(ひろ)くて賑(にぎ)やかです。",
          "広(ひろ)くないですが、新(あたら)しくて静(しず)かです。",
          "アパートの一(いっ)階(かい)にあって暗(くら)いです。"
        ],
        correct_option_index: 2,
        explanation: "It says '広くないですが、新しくて静かです'."
      },
      {
        question_id: "r_014_q2",
        question_text: "机の上には何がありますか。",
        question_furigana: "机(つくえ)の上(うえ)には何(なに)がありますか。",
        options: ["ベッドと椅子", "パソコンと辞書", "コーヒーとパン", "テレビと電話"],
        options_furigana: [
          "ベッドと椅(い)子(す)",
          "パソコンと辞(じ)書(しょ)",
          "コーヒーとパン",
          "テレビと電(でん)話(わ)"
        ],
        correct_option_index: 1,
        explanation: "It says '机の上にパソコンと日本語の辞書があります'."
      }
    ]
  },

  // Lesson 8: Weather, Seasons, and Travel Plans (r_015 - r_016)
  {
    exercise_id: "r_015",
    lesson_number: 8,
    title: "Weather Forecast for Kyoto",
    title_japanese: "京都の天気予報",
    title_furigana: "京(きょう)都(と)の天(てん)気(き)予(よ)報(ほう)",
    passage_type: "info_retrieval",
    passage_text: "明日の京都は朝からいい天気です。午後は少し曇りますが、雨は降りません。寒い日ですから、暖かいコートを着てください。日曜日は強い雨が降るでしょう。傘を忘れないでください。",
    furigana_text: "明日(あした)の京(きょう)都(と)は朝(あさ)からいい天(てん)気(き)です。午(ご)後(ご)は少(すこ)し曇(くも)りますが、雨(あめ)は降(ふ)りません。寒(さむ)い日(ひ)ですから、暖(あたた)かいコートを着(き)てください。日(にち)曜(よう)日(び)は強(つよ)い雨(あめ)が降(ふ)るでしょう。傘(かさ)を忘(わす)れないでください。",
    english_translation: "Tomorrow Kyoto will have nice weather from morning. Afternoon will be slightly cloudy, no rain. It's cold so wear a warm coat. Sunday will have heavy rain; don't forget an umbrella.",
    questions: [
      {
        question_id: "r_015_q1",
        question_text: "明日の京都の天気はどうですか。",
        question_furigana: "明日(あした)の京(きょう)都(と)の天(てん)気(き)はどうですか。",
        options: [
          "朝から強い雨が降ります",
          "晴れますが、午後は少し曇ります",
          "とても暑くなります",
          "一日中雪が降ります"
        ],
        options_furigana: [
          "朝(あさ)から強(つよ)い雨(あめ)が降(ふ)ります",
          "晴(は)れますが、午(ご)後(ご)は少(すこ)し曇(くも)ります",
          "とても暑(あつ)くなります",
          "一(いち)日(にち)中(じゅう)雪(ゆき)が降(ふ)ります"
        ],
        correct_option_index: 1,
        explanation: "It will be nice in the morning and slightly cloudy in the afternoon without rain."
      }
    ]
  },
  {
    exercise_id: "r_016",
    lesson_number: 8,
    title: "Summer Trip to Hokkaido",
    title_japanese: "北海道の夏旅行",
    title_furigana: "北(ほっ)海(かい)道(どう)の夏(なつ)旅(りょ)行(こう)",
    passage_type: "short_story",
    passage_text: "来月の八月に、家族と一緒に北海道へ旅行に行きます。飛行機で一時間半かかります。東京はとても暑いですが、北海道は涼しいです。美味しいラーメンと魚を食べたいです。お土産もたくさん買いたいです。",
    furigana_text: "来(らい)月(げつ)の八(はち)月(がつ)に、家(か)族(ぞく)と一(いっ)緒(しょ)に北(ほっ)海(かい)道(どう)へ旅(りょ)行(こう)に行(い)きます。飛(ひ)行(こう)機(き)で一(いち)時(じ)間(かん)半(はん)かかります。東(とう)京(きょう)はとても暑(あつ)いですが、北(ほっ)海(かい)道(どう)は涼(すず)しいです。美味(おい)しいラーメンと魚(さかな)を食(た)べたいです。お土(み)産(やげ)もたくさん買(か)いたいです。",
    english_translation: "Next month in August I will travel to Hokkaido with my family. It takes 1.5 hours by plane. Tokyo is hot, but Hokkaido is cool. I want to eat delicious ramen and fish, and buy lots of souvenirs.",
    questions: [
      {
        question_id: "r_016_q1",
        question_text: "どうやって北海道へ行きますか。",
        question_furigana: "どうやって北(ほっ)海(かい)道(どう)へ行(い)きますか。",
        options: ["電車", "バス", "飛行機", "船"],
        options_furigana: ["電(でん)車(しゃ)", "バス", "飛(ひ)行(こう)機(き)", "船(ふね)"],
        correct_option_index: 2,
        explanation: "The passage states '飛行機で一時間半かかります' (Takes 1.5 hours by airplane)."
      }
    ]
  },

  // Lesson 9: Invitations, Event Flyers, and Information Retrieval (r_017 - r_018)
  {
    exercise_id: "r_017",
    lesson_number: 9,
    title: "Birthday Party Invitation",
    title_japanese: "誕生日パーティーのお知らせ",
    title_furigana: "誕(たん)生(じょう)日(び)パーティーのお知(し)らせ",
    passage_type: "short_memo",
    passage_text: "今度の土曜日、午後六時から私の家で誕生日のパーティーをします。みんなでお寿司とケーキを食べましょう。飲み物はありますが、好きな食べ物を一つ持ってきてもいいです。来る前に電話をください。",
    furigana_text: "今(こん)度(ど)の土(ど)曜(よう)日(び)、午(ご)後(ご)六(ろく)時(じ)から私(わたし)の家(いえ)で誕(たん)生(じょう)日(び)のパーティーをします。みんなでお寿(す)司(し)とケーキを食(た)べましょう。飲(の)み物(もの)はありますが、好(す)きな食(た)べ物(もの)を一(ひと)つ持(も)ってきてもいいです。来(く)る前(まえ)に電(でん)話(わ)をください。",
    english_translation: "This Saturday from 6:00 PM we're having a birthday party at my house. Let's eat sushi and cake. We have drinks, and you may bring one favorite food. Please call before coming.",
    questions: [
      {
        question_id: "r_017_q1",
        question_text: "パーティーは何曜日の何時から始まりますか。",
        question_furigana: "パーティーは何(なん)曜(よう)日(び)の何(なん)時(じ)から始(はじ)まりますか。",
        options: ["金曜日の午後六時", "土曜日の午後六時", "土曜日の午後八時", "日曜日の午前六時"],
        options_furigana: [
          "金(きん)曜(よう)日(び)の午(ご)後(ご)六(ろく)時(じ)",
          "土(ど)曜(よう)日(び)の午(ご)後(ご)六(ろく)時(じ)",
          "土(ど)曜(よう)日(び)の午(ご)後(ご)八(はち)時(じ)",
          "日(にち)曜(よう)日(び)の午(ご)前(ぜん)六(ろく)時(じ)"
        ],
        correct_option_index: 1,
        explanation: "It says '今度の土曜日、午後六時から' (This Saturday from 6 PM)."
      }
    ]
  },
  {
    exercise_id: "r_018",
    lesson_number: 9,
    title: "Town Music Festival Flyer",
    title_japanese: "町の音楽会",
    title_furigana: "町(まち)の音(おん)楽(がく)会(かい)",
    passage_type: "info_retrieval",
    passage_text: "【秋の音楽会】\n・日：十月十二日（日）\n・時間：午後一時半〜午後四時\n・場所：みどり公園\n・値段：大人 五百円／子ども 無料\n※雨のときは、駅の近くの市民会館で行います。",
    furigana_text: "【秋(あき)の音(おん)楽(がく)会(かい)】\n・日(ひ)：十(じゅう)月(がつ)十(じゅう)二(に)日(にち)（日(にち)）\n・時(じ)間(かん)：午(ご)後(ご)一(いち)時(じ)半(はん)〜午(ご)後(ご)四(よ)時(じ)\n・場(ば)所(しょ)：みどり公(こう)園(えん)\n・値(ね)段(だん)：大(おと)人(な) 五(ご)百(ひゃく)円(えん)／子(こ)ども 無(む)料(りょう)\n※雨(あめ)のときは、駅(えき)の近(ちか)くの市(し)民(みん)会(かい)館(かん)で行(おこな)います。",
    english_translation: "Autumn Music Festival: Oct 12 (Sun), 1:30–4:00 PM at Midori Park. Price: Adults 500 yen / Children free. In case of rain, held at the Civic Hall near the station.",
    questions: [
      {
        question_id: "r_018_q1",
        question_text: "雨のとき、音楽会はどこで行いますか。",
        question_furigana: "雨(あめ)のとき、音(おん)楽(がく)会(かい)はどこで行(おこな)いますか。",
        options: ["みどり公園", "駅の近くの市民会館", "図書館の前", "小学校"],
        options_furigana: [
          "みどり公(こう)園(えん)",
          "駅(えき)の近(ちか)くの市(し)民(みん)会(かい)館(かん)",
          "図(と)書(しょ)館(かん)の前(まえ)",
          "小(しょう)学(がっ)校(こう)"
        ],
        correct_option_index: 1,
        explanation: "The note specifies '雨のときは、駅の近くの市民会館で行います'."
      }
    ]
  },

  // Lesson 10: Past Experiences and Integrated N5 Passages (r_019 - r_020)
  {
    exercise_id: "r_019",
    lesson_number: 10,
    title: "My First Mount Fuji Hike",
    title_japanese: "はじめての富士山",
    title_furigana: "はじめての富(ふ)士(じ)山(さん)",
    passage_type: "short_story",
    passage_text: "去年の夏、友達と二人で富士山に登りました。とても高くて大変でしたが、上の景色はとてもきれいでした。夜はとても寒かったですから、暖かいお茶を飲みました。いつかもう一度行きたいです。",
    furigana_text: "去(きょ)年(ねん)の夏(なつ)、友(とも)達(だち)と二人(ふたり)で富(ふ)士(じ)山(さん)に登(のぼ)りました。とても高(たか)くて大(たい)変(へん)でしたが、上(うえ)の景(け)色(しき)はとてもきれいでした。夜(よる)はとても寒(さむ)かったですから、暖(あたた)かいお茶(ちゃ)を飲(の)みました。いつかもう一(いち)度(ど)行(い)きたいです。",
    english_translation: "Last summer, I climbed Mt. Fuji with a friend. It was very high and tough, but the view from the top was beautiful. Because it was very cold at night, we drank warm tea. I want to go again someday.",
    questions: [
      {
        question_id: "r_019_q1",
        question_text: "この人はなぜ暖かいお茶を飲みましたか。",
        question_furigana: "この人(ひと)はなぜ暖(あたた)かいお茶(ちゃ)を飲(の)みましたか。",
        options: [
          "のどが渇いたからです",
          "夜はとても寒かったからです",
          "友達が作ってくれたからです",
          "とても暑かったからです"
        ],
        options_furigana: [
          "のどが渇(かわ)いたからです",
          "夜(よる)はとても寒(さむ)かったからです",
          "友(とも)達(だち)が作(つく)ってくれたからです",
          "とても暑(あつ)かったからです"
        ],
        correct_option_index: 1,
        explanation: "It says '夜はとても寒かったですから、暖かいお茶を飲みました'."
      }
    ]
  },
  {
    exercise_id: "r_020",
    lesson_number: 10,
    title: "Starting a Part-Time Job",
    title_japanese: "私のアルバイト",
    title_furigana: "私(わたし)のアルバイト",
    passage_type: "short_story",
    passage_text: "私は先月から本屋でアルバイトを始めました。仕事は火曜日と木曜日の午後五時から八時までです。本屋の人はみんな親切です。お客さんは毎日たくさん来ますが、仕事はとても面白いです。給料で新しい日本語の辞書を買いたいです。",
    furigana_text: "私(わたし)は先(せん)月(げつ)から本(ほん)屋(や)でアルバイトを始(はじ)めました。仕(し)事(ごと)は火(か)曜(よう)日(び)と木(もく)曜(よう)日(び)の午(ご)後(ご)五(ご)時(じ)から八(はち)時(じ)までです。本(ほん)屋(や)の人(ひと)はみんな親(しん)切(せつ)です。お(お)客(きゃく)さんは毎(まい)日(にち)たくさん来(き)ますが、仕(し)事(ごと)はとても面(おも)白(しろ)いです。給(きゅう)料(りょう)で新(あたら)しい日(に)本(ほん)語(ご)の辞(じ)書(しょ)を買(か)いたいです。",
    english_translation: "Last month I started a part-time job at a bookstore. I work Tuesdays and Thursdays from 5:00 to 8:00 PM. Everyone is kind. Many customers come every day, and the job is very interesting. I want to buy a new Japanese dictionary with my pay.",
    questions: [
      {
        question_id: "r_020_q1",
        question_text: "この人は一週間に何時間アルバイトをしますか。",
        question_furigana: "この人(ひと)は一(いっ)週(しゅう)間(かん)に何(なん)時(じ)間(かん)アルバイトをしますか。",
        options: ["三時間", "五時間", "六時間", "八時間"],
        options_furigana: ["三(さん)時(じ)間(かん)", "五(ご)時(じ)間(かん)", "六(ろく)時(じ)間(かん)", "八(はち)時(じ)間(かん)"],
        correct_option_index: 2,
        explanation: "Two days a week (Tue & Thu) for 3 hours each (5–8 PM) equals 6 hours per week."
      },
      {
        question_id: "r_020_q2",
        question_text: "この人はもらったお金で何を買いたいですか。",
        question_furigana: "この人(ひと)はもらったお金(かね)で何(なに)を買(か)いたいですか。",
        options: ["新しい自転車", "日本語の辞書", "大きいテレビ", "暖かいコート"],
        options_furigana: [
          "新(あたら)しい自(じ)転(てん)車(しゃ)",
          "日(に)本(ほん)語(ご)の辞(じ)書(しょ)",
          "大(おお)きいテレビ",
          "暖(あたた)かいコート"
        ],
        correct_option_index: 1,
        explanation: "The passage ends with '新しい日本語の辞書を買いたいです'."
      }
    ]
  }
];
