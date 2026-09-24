import { DokkaiData } from '../types';

export const N5_DOKKAI_LIST: DokkaiData[] = [
  // Type 1: Short Passages (30-50 words: notes, memos, short emails)
  {
    exercise_id: "d_n5_001",
    title: "Tanaka-san's Desk Memo",
    passage_type: "short_memo",
    passage_text: "山田さんへ。今日、午後二時に銀行へ行きます。二時半に会社へ戻ります。もし電話があったら、私の机の上にメモを置いてください。よろしくお願いします。田中より",
    furigana_text: "山(やま)田(だ)さんへ。今(きょう)日(は)、午(ご)後(ご)二(に)時(じ)に銀(ぎん)行(こう)へ行(い)きます。二(に)時(じ)半(はん)に会(かい)社(しゃ)へ戻(もど)ります。もし電(でん)話(わ)があったら、私(わたし)の机(つくえ)の上(うえ)にメモを置(お)いてください。よろしくお願(ねが)いします。田(た)中(なか)より",
    questions: [
      {
        question_id: "q1",
        question_text: "田中さんは何時に会社へ戻りますか。",
        options: [
          "午後二時",
          "午後二時半",
          "午後三時",
          "午後三時半"
        ],
        correct_option_index: 1,
        explanation: "Correct: The memo clearly states '二時半に会社へ戻ります' (I will return to the company at 2:30). Distractor analysis: Option 0 (2:00) is when Tanaka leaves for the bank; Options 2 and 3 are not mentioned."
      },
      {
        question_id: "q2",
        question_text: "もし電話があったら、山田さんは何をしますか。",
        options: [
          "田中さんの携帯に電話をかけます。",
          "銀行へメモを持って行きます。",
          "田中さんの机の上にメモを置きます。",
          "何も書かないで帰ります。"
        ],
        correct_option_index: 2,
        explanation: "Correct: The memo requests 'もし電話があったら、私の机の上にメモを置いてください' (If there is a call, please put a note on my desk). Distractor analysis: Option 0 and 1 are never requested in the text; Option 3 contradicts the polite instruction."
      }
    ]
  },
  {
    exercise_id: "d_n5_002",
    title: "Email to Sensei",
    passage_type: "short_memo",
    passage_text: "先生、こんにちは。スミスです。昨日の夜から熱があって、頭も痛いです。今日は病院へ行きますから、日本語の授業を休みます。宿題は明日出します。すみません。",
    furigana_text: "先(せん)生(せい)、こんにちは。スミスです。昨(きのう)の夜(よる)から熱(ねつ)があって、頭(あたま)も痛(いた)いです。今(きょう)日(は)病(びょう)院(いん)へ行(い)きますから、日(に)本(ほん)語(ご)の授(じゅ)業(ぎょう)を休(やす)みます。宿(しゅく)題(だい)は明(あ)日(した)出(だ)します。すみません。",
    questions: [
      {
        question_id: "q1",
        question_text: "スミスさんはなぜ授業を休みますか。",
        options: [
          "宿題が終わらなかったからです。",
          "熱があって、病院へ行くからです。",
          "友達と映画を見に行くからです。",
          "先生が休むと言ったからです。"
        ],
        correct_option_index: 1,
        explanation: "Correct: Smith writes '熱があって、頭も痛いです。今日は病院へ行きますから、日本語の授業を休みます' (I have a fever, headache, and am going to the hospital). Distractor analysis: Options 0, 2, and 3 are completely incorrect explanations."
      }
    ]
  },

  // Type 2: Mid-length Passages (80-120 words: simple stories, daily routines)
  {
    exercise_id: "d_n5_003",
    title: "Tanaka-san's Sunday",
    passage_type: "short_story",
    passage_text: "田中さんは日曜日、午前九時に起きました。朝ご飯を食べませんでした。図書館へ行って、本を三冊借りました。昼ご飯は駅の近くのレストランでカレーを食べました。とても美味しかったです。午後は公園を散歩して、六時に家へ帰りました。夜はテレビを見ました。",
    furigana_text: "田(た)中(なか)さんは日(にち)曜(よう)日(び)、午(ご)前(ぜん)九(く)時(じ)に起(お)きました。朝(あさ)ご飯(はん)を食(た)べませんでした。図(と)書(しょ)館(かん)へ行(い)って、本(ほん)を三(さん)冊(さつ)借(か)りました。昼(ひる)ご飯(はん)は駅(えき)の近(ちか)くのレストランでカレーを食(た)べました。とても美(おい)味(し)かったです。午(ご)後(ご)は公(こう)園(えん)を散(さん)歩(ぽ)して、六(ろく)時(じ)に家(うち)へ帰(かえ)りました。夜(よる)はテレビを見(み)ました。",
    questions: [
      {
        question_id: "q1",
        question_text: "田中さんは朝ご飯を食べましたか。",
        options: [
          "はい、食べました。",
          "いいえ、食べませんでした。",
          "図書館で食べました。",
          "六時に食べました。"
        ],
        correct_option_index: 1,
        explanation: "Correct: The text explicitly states '朝ご飯を食べませんでした' (Did not eat breakfast). Distractor analysis: Options 0, 2, and 3 contradict the plain past negative sentence."
      },
      {
        question_id: "q2",
        question_text: "田中さんは昼ご飯に何を食べましたか。",
        options: [
          "パンと卵",
          "本を三冊",
          "カレー",
          "ラーメン"
        ],
        correct_option_index: 2,
        explanation: "Correct: The text says 'レストランでカレーを食べました' (Ate curry at a restaurant). Distractor analysis: Option 1 is not mentioned; Option 2 is the books borrowed at the library; Option 3 is ramen which is not in the text."
      }
    ]
  },
  {
    exercise_id: "d_n5_004",
    title: "My Room in Tokyo",
    passage_type: "short_story",
    passage_text: "私の部屋はアパートの二階にあります。広くないですが、新しくて静かです。部屋の中にベッドと机と椅子があります。机の上にパソコンと日本語の辞書があります。窓から大きい公園が見えます。毎朝、鳥の声を聞きながらコーヒーを飲みます。",
    furigana_text: "私(わたし)の部(へ)屋(や)はアパートの二(に)階(かい)にあります。広(ひろ)くないですが、新(あたら)しくて静(しず)かです。部(へ)屋(や)の中(なか)にベッドと机(つくえ)と椅(い)子(す)があります。机(つくえ)の上(うえ)にパソコンと日(に)本(ほん)語(ご)の辞(じ)書(しょ)があります。窓(まど)から大(おお)きい公(こう)園(えん)が見(み)えます。毎(まい)朝(あさ)、鳥(とり)の声(こえ)を聞(き)きながらコーヒーを飲(の)みます。",
    questions: [
      {
        question_id: "q1",
        question_text: "この人の部屋はどんな部屋ですか。",
        options: [
          "広くて古いです。",
          "広くて賑やかです。",
          "広くないですが、新しくて静かです。",
          "アパートの一階にあって暗いです。"
        ],
        correct_option_index: 2,
        explanation: "Correct: The passage states '広くないですが、新しくて静かです' (It is not spacious, but new and quiet). Distractor analysis: Option 0 and 1 contradict the text; Option 3 states 1st floor, while the passage states 2nd floor (二階)."
      },
      {
        question_id: "q2",
        question_text: "机の上には何がありますか。",
        options: [
          "ベッドと椅子",
          "パソコンと辞書",
          "コーヒーとパン",
          "テレビと電話"
        ],
        correct_option_index: 1,
        explanation: "Correct: '机の上にパソコンと日本語の辞書があります' (On top of the desk are a PC and Japanese dictionary). Distractor analysis: Option 0 are items inside the room, not on the desk; Options 2 and 3 do not match the text."
      }
    ]
  },

  // Type 3: Information Retrieval (Notices, timetables, store hours)
  {
    exercise_id: "d_n5_005",
    title: "Midori Library Opening Notice",
    passage_type: "info_retrieval",
    passage_text: "【みどり図書館からのおしらせ】\n・開館時間：火曜日〜土曜日 午前九時〜午後七時\n・日曜日・祝日：午前九時〜午後五時\n・休館日：月曜日（月曜日が祝日のときは火曜日がお休みです）\n・本を借りる：一人五冊まで、二週間借りることができます。",
    furigana_text: "【みどり図(と)書(しょ)館(かん)からのおしらせ】\n・開(かい)館(かん)時(じ)間(かん)：火(か)曜(よう)日(び)〜土(ど)曜(よう)日(び) 午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)七(しち)時(じ)\n・日(にち)曜(よう)日(び)・祝(しゅく)日(じつ)：午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)五(ご)時(じ)\n・休(きゅう)館(かん)日(び)：月(げつ)曜(よう)日(び)（月(げつ)曜(よう)日(び)が祝(しゅく)日(じつ)のときは火(か)曜(よう)日(び)がお休(やす)みです）\n・本(ほん)を借(か)りる：一(ひとり)人(にん)五(ご)冊(さつ)まで、二(に)週(しゅう)間(かん)借(か)りることができます。",
    questions: [
      {
        question_id: "q1",
        question_text: "図書館は何曜日に休みですか。",
        options: [
          "日曜日",
          "月曜日",
          "水曜日",
          "土曜日"
        ],
        correct_option_index: 1,
        explanation: "Correct: The notice lists '休館日：月曜日' (Closed day: Monday). Distractor analysis: Sunday and Saturday have defined opening hours."
      },
      {
        question_id: "q2",
        question_text: "一回に本を何冊、何週間借りることができますか。",
        options: [
          "三冊、一週間",
          "五冊、二週間",
          "五冊、一か月",
          "十冊、二週間"
        ],
        correct_option_index: 1,
        explanation: "Correct: Under '本を借りる', it says '一人五冊まで、二週間借りることができます' (Up to 5 books per person, for 2 weeks). Distractor analysis: Other options have incorrect book counts or loan durations."
      }
    ]
  },
  {
    exercise_id: "d_n5_006",
    title: "Sakura Supermarket Weekend Sale Flyer",
    passage_type: "info_retrieval",
    passage_text: "【さくらスーパー 週末セール】\n・りんご（一個）：百円\n・たまご（十個）：百八十円\n・牛乳（一本）：百五十円\n※土曜日と日曜日は午前十時前に買い物をすると、ポイントが二倍になります！営業時間：午前九時〜午後十時",
    furigana_text: "【さくらスーパー 週(しゅう)末(まつ)セール】\n・りんご（一(いっ)個(こ)）：百(ひゃく)円(えん)\n・たまご（十(じゅっ)個(こ)）：百(ひゃく)八(はち)十(じゅう)円(えん)\n・牛(ぎゅう)乳(にゅう)（一(いっ)本(ぽん)）：百(ひゃく)五(ご)十(じゅう)円(えん)\n※土(ど)曜(よう)日(び)と日(にち)曜(よう)日(び)は午(ご)前(ぜん)十(じゅう)時(じ)前(まえ)に買(か)い物(もの)をすると、ポイントが二(に)倍(ばい)になります！営(えい)業(ぎょう)時(じ)間(かん)：午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)十(じゅう)時(じ)",
    questions: [
      {
        question_id: "q1",
        question_text: "ポイントが二倍になるのはいつですか。",
        options: [
          "毎日午後十時以降",
          "月曜日の午前中",
          "土曜日と日曜日の午前十時前",
          "水曜日の午後"
        ],
        correct_option_index: 2,
        explanation: "Correct: The note states '※土曜日と日曜日は午前十時前に買い物をすると、ポイントが二倍になります！' (Points are doubled if you shop before 10 a.m. on Saturday and Sunday). Distractor analysis: All other timings do not match the flyer."
      }
    ]
  }
];
