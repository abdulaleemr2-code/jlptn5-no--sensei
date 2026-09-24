import { KanjiData } from '../types';

export const N5_KANJI_LIST: KanjiData[] = [
  // Numbers & Counters
  {
    kanji_id: "k_n5_001",
    character: "一",
    stroke_count: 1,
    onyomi: ["イチ", "イツ"],
    kunyomi: ["ひと", "ひと.つ"],
    english_meaning: "one",
    radical: "一 (one)",
    mnemonic: "A single horizontal stroke representing the number one.",
    category: "Numbers",
    compounds: [
      { word: "一日", reading: "ついたち", meaning: "first day of the month" },
      { word: "一人", reading: "ひとり", meaning: "one person, alone" }
    ]
  },
  {
    kanji_id: "k_n5_002",
    character: "二",
    stroke_count: 2,
    onyomi: ["ニ"],
    kunyomi: ["ふた", "ふた.つ"],
    english_meaning: "two",
    radical: "二 (two)",
    mnemonic: "Two horizontal parallel lines representing the number two.",
    category: "Numbers",
    compounds: [
      { word: "二日", reading: "ふつか", meaning: "second day of the month" },
      { word: "二人", reading: "ふたり", meaning: "two people, pair" }
    ]
  },
  {
    kanji_id: "k_n5_003",
    character: "三",
    stroke_count: 3,
    onyomi: ["サン"],
    kunyomi: ["み", "み.つ", "みっ.つ"],
    english_meaning: "three",
    radical: "一 (one)",
    mnemonic: "Three stacked horizontal lines representing three.",
    category: "Numbers",
    compounds: [
      { word: "三日", reading: "みっか", meaning: "third day of the month" },
      { word: "三月", reading: "さんがつ", meaning: "March" }
    ]
  },
  {
    kanji_id: "k_n5_004",
    character: "四",
    stroke_count: 5,
    onyomi: ["シ"],
    kunyomi: ["よ", "よ.つ", "よっ.つ", "よん"],
    english_meaning: "four",
    radical: "囗 (enclosure)",
    mnemonic: "A square window frame with two drawn curtains showing four quarters.",
    category: "Numbers",
    compounds: [
      { word: "四日", reading: "よっか", meaning: "fourth day of the month" },
      { word: "四季", reading: "しき", meaning: "four seasons" }
    ]
  },
  {
    kanji_id: "k_n5_005",
    character: "五",
    stroke_count: 4,
    onyomi: ["ゴ"],
    kunyomi: ["いつ", "いつ.つ"],
    english_meaning: "five",
    radical: "二 (two)",
    mnemonic: "Five tally strokes interconnected into an hourglass shape.",
    category: "Numbers",
    compounds: [
      { word: "五日", reading: "いつか", meaning: "fifth day of the month" },
      { word: "五月", reading: "ごがつ", meaning: "May" }
    ]
  },
  {
    kanji_id: "k_n5_006",
    character: "六",
    stroke_count: 4,
    onyomi: ["ロク"],
    kunyomi: ["む", "む.つ", "むっ.つ", "むい"],
    english_meaning: "six",
    radical: "八 (eight)",
    mnemonic: "A person with arms spread wide standing on two legs, showing six points.",
    category: "Numbers",
    compounds: [
      { word: "六日", reading: "むいか", meaning: "sixth day of the month" },
      { word: "六角形", reading: "ろっかくけい", meaning: "hexagon" }
    ]
  },
  {
    kanji_id: "k_n5_007",
    character: "七",
    stroke_count: 2,
    onyomi: ["シチ"],
    kunyomi: ["なな", "なな.つ", "なの"],
    english_meaning: "seven",
    radical: "一 (one)",
    mnemonic: "An upside-down number 7 sliced with a sword cut.",
    category: "Numbers",
    compounds: [
      { word: "七日", reading: "なのか", meaning: "seventh day of the month" },
      { word: "七夕", reading: "たなばた", meaning: "Star Festival" }
    ]
  },
  {
    kanji_id: "k_n5_008",
    character: "八",
    stroke_count: 2,
    onyomi: ["ハチ"],
    kunyomi: ["や", "や.つ", "やっ.つ", "よう"],
    english_meaning: "eight",
    radical: "八 (eight)",
    mnemonic: "Two strokes parting outwards, representing widening abundance.",
    category: "Numbers",
    compounds: [
      { word: "八日", reading: "ようか", meaning: "eighth day of the month" },
      { word: "八百屋", reading: "やおや", meaning: "greengrocer" }
    ]
  },
  {
    kanji_id: "k_n5_009",
    character: "九",
    stroke_count: 2,
    onyomi: ["キュウ", "ク"],
    kunyomi: ["ここの", "ここの.つ"],
    english_meaning: "nine",
    radical: "乙 (second)",
    mnemonic: "An arm bending to show strength, reaching almost ten.",
    category: "Numbers",
    compounds: [
      { word: "九日", reading: "ここのか", meaning: "ninth day of the month" },
      { word: "九月", reading: "くがつ", meaning: "September" }
    ]
  },
  {
    kanji_id: "k_n5_010",
    character: "十",
    stroke_count: 2,
    onyomi: ["ジュウ", "ジッ"],
    kunyomi: ["とお", "と"],
    english_meaning: "ten",
    radical: "十 (ten)",
    mnemonic: "A cross showing the intersection of ten tally marks.",
    category: "Numbers",
    compounds: [
      { word: "十日", reading: "とおか", meaning: "tenth day of the month" },
      { word: "十分", reading: "じゅうぶん", meaning: "sufficient, enough" }
    ]
  },
  {
    kanji_id: "k_n5_011",
    character: "百",
    stroke_count: 6,
    onyomi: ["ヒャク"],
    kunyomi: ["もも"],
    english_meaning: "hundred",
    radical: "白 (white)",
    mnemonic: "One (一) line placed atop white (白) signifies one hundred.",
    category: "Numbers",
    compounds: [
      { word: "百円", reading: "ひゃくえん", meaning: "100 yen" },
      { word: "百科事典", reading: "ひゃっかじてん", meaning: "encyclopedia" }
    ]
  },
  {
    kanji_id: "k_n5_012",
    character: "千",
    stroke_count: 3,
    onyomi: ["セン"],
    kunyomi: ["ち"],
    english_meaning: "thousand",
    radical: "十 (ten)",
    mnemonic: "A person (亻) walking past ten (十) counting posts: one thousand.",
    category: "Numbers",
    compounds: [
      { word: "千円", reading: "せんえん", meaning: "1,000 yen" },
      { word: "千葉", reading: "ちば", meaning: "Chiba prefecture" }
    ]
  },
  {
    kanji_id: "k_n5_013",
    character: "万",
    stroke_count: 3,
    onyomi: ["マン", "バン"],
    kunyomi: ["よろず"],
    english_meaning: "ten thousand",
    radical: "一 (one)",
    mnemonic: "A huge number covered under a wide shelter.",
    category: "Numbers",
    compounds: [
      { word: "一万円", reading: "いちまんえん", meaning: "10,000 yen" },
      { word: "万歳", reading: "ばんざい", meaning: "hurrah, long life" }
    ]
  },
  {
    kanji_id: "k_n5_014",
    character: "円",
    stroke_count: 4,
    onyomi: ["エン"],
    kunyomi: ["まる.い"],
    english_meaning: "yen, circle, round",
    radical: "冂 (down box)",
    mnemonic: "A circular coin enclosed within safe borders.",
    category: "Numbers",
    compounds: [
      { word: "円高", reading: "えんだか", meaning: "strong yen" },
      { word: "円形", reading: "えんけい", meaning: "round shape" }
    ]
  },

  // Time & Calendar
  {
    kanji_id: "k_n5_015",
    character: "日",
    stroke_count: 4,
    onyomi: ["ニチ", "ジツ"],
    kunyomi: ["ひ", "-び", "-か"],
    english_meaning: "sun, day",
    radical: "日 (sun)",
    mnemonic: "A drawing of the sun with a solar spot in the center.",
    category: "Time",
    compounds: [
      { word: "日曜日", reading: "にちようび", meaning: "Sunday" },
      { word: "日本", reading: "にほん", meaning: "Japan" }
    ]
  },
  {
    kanji_id: "k_n5_016",
    character: "月",
    stroke_count: 4,
    onyomi: ["ゲツ", "ガツ"],
    kunyomi: ["つき"],
    english_meaning: "moon, month",
    radical: "月 (moon)",
    mnemonic: "A crescent moon with clouds drifting across it.",
    category: "Time",
    compounds: [
      { word: "月曜日", reading: "げつようび", meaning: "Monday" },
      { word: "今月", reading: "こんげつ", meaning: "this month" }
    ]
  },
  {
    kanji_id: "k_n5_017",
    character: "火",
    stroke_count: 4,
    onyomi: ["カ"],
    kunyomi: ["ひ", "-び", "ほ-"],
    english_meaning: "fire",
    radical: "火 (fire)",
    mnemonic: "Sparks leaping upwards from a campfire.",
    category: "Nature",
    compounds: [
      { word: "火曜日", reading: "かようび", meaning: "Tuesday" },
      { word: "花火", reading: "はなび", meaning: "fireworks" }
    ]
  },
  {
    kanji_id: "k_n5_018",
    character: "水",
    stroke_count: 4,
    onyomi: ["スイ"],
    kunyomi: ["みず"],
    english_meaning: "water",
    radical: "水 (water)",
    mnemonic: "A central river current flanked by splashing droplets.",
    category: "Nature",
    compounds: [
      { word: "水曜日", reading: "すいようび", meaning: "Wednesday" },
      { word: "水泳", reading: "すいえい", meaning: "swimming" }
    ]
  },
  {
    kanji_id: "k_n5_019",
    character: "木",
    stroke_count: 4,
    onyomi: ["モク", "ボク"],
    kunyomi: ["き", "こ-"],
    english_meaning: "tree, wood",
    radical: "木 (tree)",
    mnemonic: "A tree trunk with branches reaching up and roots anchored below.",
    category: "Nature",
    compounds: [
      { word: "木曜日", reading: "もくようび", meaning: "Thursday" },
      { word: "木造", reading: "もくぞう", meaning: "wooden construction" }
    ]
  },
  {
    kanji_id: "k_n5_020",
    character: "金",
    stroke_count: 8,
    onyomi: ["キン", "コン"],
    kunyomi: ["かね", "かな-"],
    english_meaning: "gold, money, metal",
    radical: "金 (metal)",
    mnemonic: "Gold nuggets buried deep inside a mountain under a shelter.",
    category: "Nature",
    compounds: [
      { word: "金曜日", reading: "きんようび", meaning: "Friday" },
      { word: "お金", reading: "おかね", meaning: "money" }
    ]
  },
  {
    kanji_id: "k_n5_021",
    character: "土",
    stroke_count: 3,
    onyomi: ["ド", "ト"],
    kunyomi: ["つち"],
    english_meaning: "earth, soil, ground",
    radical: "土 (earth)",
    mnemonic: "A sprout pushing upwards from the flat ground.",
    category: "Nature",
    compounds: [
      { word: "土曜日", reading: "どようび", meaning: "Saturday" },
      { word: "土地", reading: "とち", meaning: "plot of land" }
    ]
  },
  {
    kanji_id: "k_n5_022",
    character: "年",
    stroke_count: 6,
    onyomi: ["ネン"],
    kunyomi: ["とし"],
    english_meaning: "year",
    radical: "干 (dry)",
    mnemonic: "Harvesting grain crops marking the passage of one full year.",
    category: "Time",
    compounds: [
      { word: "今年", reading: "ことし", meaning: "this year" },
      { word: "来年", reading: "らいねん", meaning: "next year" }
    ]
  },
  {
    kanji_id: "k_n5_023",
    character: "時",
    stroke_count: 10,
    onyomi: ["ジ"],
    kunyomi: ["とき", "-どき"],
    english_meaning: "time, hour",
    radical: "日 (sun)",
    mnemonic: "The sun (日) marks the temple (寺) bells ringing at each hour.",
    category: "Time",
    compounds: [
      { word: "時間", reading: "じかん", meaning: "time, duration" },
      { word: "時計", reading: "とけい", meaning: "clock, watch" }
    ]
  },
  {
    kanji_id: "k_n5_024",
    character: "分",
    stroke_count: 4,
    onyomi: ["フン", "ブン", "ブ"],
    kunyomi: ["わ.ける", "わ.かる"],
    english_meaning: "minute, part, understand",
    radical: "刀 (sword)",
    mnemonic: "A sword (刀) dividing (八) an object into precise parts and minutes.",
    category: "Time",
    compounds: [
      { word: "五分", reading: "ごふん", meaning: "five minutes" },
      { word: "分かる", reading: "わかる", meaning: "to understand" }
    ]
  },
  {
    kanji_id: "k_n5_025",
    character: "週",
    stroke_count: 11,
    onyomi: ["シュウ"],
    kunyomi: [],
    english_meaning: "week",
    radical: "辶 (walk)",
    mnemonic: "A cyclical cycle (周) moving forward (辶) week by week.",
    category: "Time",
    compounds: [
      { word: "今週", reading: "こんしゅう", meaning: "this week" },
      { word: "週末", reading: "しゅうまつ", meaning: "weekend" }
    ]
  },
  {
    kanji_id: "k_n5_026",
    character: "間",
    stroke_count: 12,
    onyomi: ["カン", "ケン"],
    kunyomi: ["あいだ", "ま"],
    english_meaning: "interval, space, between",
    radical: "門 (gate)",
    mnemonic: "The sun (日) shining through the gap in the double gate (門).",
    category: "Time",
    compounds: [
      { word: "人間", reading: "にんげん", meaning: "human being" },
      { word: "時間", reading: "じかん", meaning: "time" }
    ]
  },
  {
    kanji_id: "k_n5_027",
    character: "今",
    stroke_count: 4,
    onyomi: ["コン", "キン"],
    kunyomi: ["いま"],
    english_meaning: "now, present",
    radical: "人 (person)",
    mnemonic: "A clock shelter bringing your attention to the current instant.",
    category: "Time",
    compounds: [
      { word: "今日", reading: "きょう", meaning: "today" },
      { word: "今晩", reading: "こんばん", meaning: "this evening" }
    ]
  },
  {
    kanji_id: "k_n5_028",
    character: "先",
    stroke_count: 6,
    onyomi: ["セン"],
    kunyomi: ["さき", "ま.ず"],
    english_meaning: "previous, ahead, former",
    radical: "儿 (legs)",
    mnemonic: "Feet stepping forward to guide those who follow behind.",
    category: "Time",
    compounds: [
      { word: "先生", reading: "せんせい", meaning: "teacher, master" },
      { word: "先週", reading: "せんしゅう", meaning: "last week" }
    ]
  },
  {
    kanji_id: "k_n5_029",
    character: "毎",
    stroke_count: 6,
    onyomi: ["マイ"],
    kunyomi: ["ごと"],
    english_meaning: "every",
    radical: "毋 (mother)",
    mnemonic: "A mother wearing a bonnet greeting her children each and every day.",
    category: "Time",
    compounds: [
      { word: "毎日", reading: "まいにち", meaning: "every day" },
      { word: "毎週", reading: "まいしゅう", meaning: "every week" }
    ]
  },
  {
    kanji_id: "k_n5_030",
    character: "午",
    stroke_count: 4,
    onyomi: ["ゴ"],
    kunyomi: ["うま"],
    english_meaning: "noon, sign of the horse",
    radical: "十 (ten)",
    mnemonic: "A pestle standing upright at high midday noon.",
    category: "Time",
    compounds: [
      { word: "午前", reading: "ごぜん", meaning: "morning, a.m." },
      { word: "午後", reading: "ごご", meaning: "afternoon, p.m." }
    ]
  },

  // Directions & Positions
  {
    kanji_id: "k_n5_031",
    character: "上",
    stroke_count: 3,
    onyomi: ["ジョウ", "ショウ"],
    kunyomi: ["うえ", "あ.がる", "のぼ.る"],
    english_meaning: "up, above",
    radical: "一 (one)",
    mnemonic: "A marker standing upright above the horizontal baseline.",
    category: "Directions",
    compounds: [
      { word: "上手", reading: "じょうず", meaning: "skillful, good at" },
      { word: "屋上", reading: "おくじょう", meaning: "rooftop" }
    ]
  },
  {
    kanji_id: "k_n5_032",
    character: "下",
    stroke_count: 3,
    onyomi: ["カ", "ゲ"],
    kunyomi: ["した", "さ.がる", "くだ.る"],
    english_meaning: "down, below",
    radical: "一 (one)",
    mnemonic: "A point hanging downwards beneath the horizon.",
    category: "Directions",
    compounds: [
      { word: "下手", reading: "へた", meaning: "unskillful, poor at" },
      { word: "地下鉄", reading: "ちかてつ", meaning: "subway" }
    ]
  },
  {
    kanji_id: "k_n5_033",
    character: "前",
    stroke_count: 9,
    onyomi: ["ゼン"],
    kunyomi: ["まえ"],
    english_meaning: "front, before",
    radical: "刀 (sword)",
    mnemonic: "Moving forward on a boat with cutting shears ahead.",
    category: "Directions",
    compounds: [
      { word: "名前", reading: "なまえ", meaning: "name" },
      { word: "午前", reading: "ごぜん", meaning: "morning" }
    ]
  },
  {
    kanji_id: "k_n5_034",
    character: "後",
    stroke_count: 9,
    onyomi: ["ゴ", "コウ"],
    kunyomi: ["のち", "うし.ろ", "あと", "おく.れる"],
    english_meaning: "behind, after, later",
    radical: "彳 (step)",
    mnemonic: "Walking slowly step by step, trailing behind the group.",
    category: "Directions",
    compounds: [
      { word: "午後", reading: "ごご", meaning: "afternoon, p.m." },
      { word: "後ろ", reading: "うしろ", meaning: "back, behind" }
    ]
  },
  {
    kanji_id: "k_n5_035",
    character: "左",
    stroke_count: 5,
    onyomi: ["サ"],
    kunyomi: ["ひだり"],
    english_meaning: "left",
    radical: "工 (craft)",
    mnemonic: "A hand holding a craftsman's square (工) to the left side.",
    category: "Directions",
    compounds: [
      { word: "左手", reading: "ひだりて", meaning: "left hand" },
      { word: "左右", reading: "さゆう", meaning: "left and right" }
    ]
  },
  {
    kanji_id: "k_n5_036",
    character: "右",
    stroke_count: 5,
    onyomi: ["ウ", "ユウ"],
    kunyomi: ["みぎ"],
    english_meaning: "right",
    radical: "口 (mouth)",
    mnemonic: "The right hand that brings food to the mouth (口).",
    category: "Directions",
    compounds: [
      { word: "右手", reading: "みぎて", meaning: "right hand" },
      { word: "右側", reading: "みぎがわ", meaning: "right side" }
    ]
  },
  {
    kanji_id: "k_n5_037",
    character: "中",
    stroke_count: 4,
    onyomi: ["チュウ"],
    kunyomi: ["なか"],
    english_meaning: "middle, inside, center",
    radical: "丨 (stick)",
    mnemonic: "An arrow piercing right through the exact center of a target.",
    category: "Directions",
    compounds: [
      { word: "中国", reading: "ちゅうごく", meaning: "China" },
      { word: "一日中", reading: "いちにちじゅう", meaning: "all day long" }
    ]
  },
  {
    kanji_id: "k_n5_038",
    character: "東",
    stroke_count: 8,
    onyomi: ["トウ"],
    kunyomi: ["ひがし"],
    english_meaning: "east",
    radical: "木 (tree)",
    mnemonic: "The sun (日) rising behind the eastern trees (木).",
    category: "Directions",
    compounds: [
      { word: "東京", reading: "とうきょう", meaning: "Tokyo" },
      { word: "東口", reading: "ひがしぐち", meaning: "east exit" }
    ]
  },
  {
    kanji_id: "k_n5_039",
    character: "西",
    stroke_count: 6,
    onyomi: ["セイ", "サイ"],
    kunyomi: ["にし"],
    english_meaning: "west",
    radical: "覀 (west)",
    mnemonic: "A bird returning to its roost as the sun sets in the west.",
    category: "Directions",
    compounds: [
      { word: "東西", reading: "とうざい", meaning: "east and west" },
      { word: "西口", reading: "にしぐち", meaning: "west exit" }
    ]
  },
  {
    kanji_id: "k_n5_040",
    character: "南",
    stroke_count: 9,
    onyomi: ["ナン"],
    kunyomi: ["みなみ"],
    english_meaning: "south",
    radical: "十 (ten)",
    mnemonic: "A warm southern house surrounded by lush vegetation.",
    category: "Directions",
    compounds: [
      { word: "南口", reading: "みなみぐち", meaning: "south exit" },
      { word: "東南アジア", reading: "とうなんあじあ", meaning: "Southeast Asia" }
    ]
  },
  {
    kanji_id: "k_n5_041",
    character: "北",
    stroke_count: 5,
    onyomi: ["ホク"],
    kunyomi: ["きた"],
    english_meaning: "north",
    radical: "匕 (spoon)",
    mnemonic: "Two people back-to-back shivering against the freezing north wind.",
    category: "Directions",
    compounds: [
      { word: "北海道", reading: "ほっかいどう", meaning: "Hokkaido" },
      { word: "北口", reading: "きたぐち", meaning: "north exit" }
    ]
  },
  {
    kanji_id: "k_n5_042",
    character: "外",
    stroke_count: 5,
    onyomi: ["ガイ", "ゲ"],
    kunyomi: ["そと", "ほか", "はず.す"],
    english_meaning: "outside, foreign",
    radical: "夕 (evening)",
    mnemonic: "Divining by the evening moon out in the open air.",
    category: "Directions",
    compounds: [
      { word: "外国", reading: "がいこく", meaning: "foreign country" },
      { word: "外国人", reading: "がいこくじん", meaning: "foreign person" }
    ]
  },

  // People & Body
  {
    kanji_id: "k_n5_043",
    character: "人",
    stroke_count: 2,
    onyomi: ["ジン", "ニン"],
    kunyomi: ["ひと"],
    english_meaning: "person, human",
    radical: "人 (person)",
    mnemonic: "A side-profile depiction of a human standing with two legs.",
    category: "People",
    compounds: [
      { word: "日本人", reading: "にほんじん", meaning: "Japanese person" },
      { word: "大人", reading: "おとな", meaning: "adult" }
    ]
  },
  {
    kanji_id: "k_n5_044",
    character: "男",
    stroke_count: 7,
    onyomi: ["ダン", "ナン"],
    kunyomi: ["おとこ"],
    english_meaning: "man, male",
    radical: "田 (rice field)",
    mnemonic: "Power (力) working in the rice field (田) represents a man.",
    category: "People",
    compounds: [
      { word: "男の子", reading: "おとこのこ", meaning: "boy" },
      { word: "男性", reading: "だんせい", meaning: "male, man" }
    ]
  },
  {
    kanji_id: "k_n5_045",
    character: "女",
    stroke_count: 3,
    onyomi: ["ジョ", "ニョ"],
    kunyomi: ["おんな", "め"],
    english_meaning: "woman, female",
    radical: "女 (woman)",
    mnemonic: "A graceful figure sitting with legs crossed and arms folded.",
    category: "People",
    compounds: [
      { word: "女の子", reading: "おんなのこ", meaning: "girl" },
      { word: "女性", reading: "じょせい", meaning: "female, woman" }
    ]
  },
  {
    kanji_id: "k_n5_046",
    character: "子",
    stroke_count: 3,
    onyomi: ["シ", "ス"],
    kunyomi: ["こ"],
    english_meaning: "child",
    radical: "子 (child)",
    mnemonic: "An infant swaddled in blankets waving small arms.",
    category: "People",
    compounds: [
      { word: "子供", reading: "こども", meaning: "children" },
      { word: "女子", reading: "じょし", meaning: "young girl / woman" }
    ]
  },
  {
    kanji_id: "k_n5_047",
    character: "父",
    stroke_count: 4,
    onyomi: ["フ"],
    kunyomi: ["ちち", "とう"],
    english_meaning: "father",
    radical: "父 (father)",
    mnemonic: "A father holding a staff of authority in his hand.",
    category: "People",
    compounds: [
      { word: "お父さん", reading: "おとうさん", meaning: "father (polite)" },
      { word: "父母", reading: "ふぼ", meaning: "parents" }
    ]
  },
  {
    kanji_id: "k_n5_048",
    character: "母",
    stroke_count: 5,
    onyomi: ["ボ"],
    kunyomi: ["はは", "かあ"],
    english_meaning: "mother",
    radical: "母 (mother)",
    mnemonic: "A loving mother embracing and nursing her baby.",
    category: "People",
    compounds: [
      { word: "お母さん", reading: "おかあさん", meaning: "mother (polite)" },
      { word: "母国", reading: "ぼこく", meaning: "home country" }
    ]
  },
  {
    kanji_id: "k_n5_049",
    character: "目",
    stroke_count: 5,
    onyomi: ["モク", "ボク"],
    kunyomi: ["め", "ま-"],
    english_meaning: "eye",
    radical: "目 (eye)",
    mnemonic: "An upright drawing of the pupil and eyelids of an eye.",
    category: "Body",
    compounds: [
      { word: "目薬", reading: "めぐすり", meaning: "eye drops" },
      { word: "目的", reading: "もくてき", meaning: "purpose, objective" }
    ]
  },
  {
    kanji_id: "k_n5_050",
    character: "口",
    stroke_count: 3,
    onyomi: ["コウ", "ク"],
    kunyomi: ["くち"],
    english_meaning: "mouth, entrance",
    radical: "口 (mouth)",
    mnemonic: "An open mouth or square entryway.",
    category: "Body",
    compounds: [
      { word: "入口", reading: "いりぐち", meaning: "entrance" },
      { word: "出口", reading: "でぐち", meaning: "exit" }
    ]
  },
  {
    kanji_id: "k_n5_051",
    character: "耳",
    stroke_count: 6,
    onyomi: ["ジ"],
    kunyomi: ["みみ"],
    english_meaning: "ear",
    radical: "耳 (ear)",
    mnemonic: "The outer folds and lobes of a human ear.",
    category: "Body",
    compounds: [
      { word: "耳鳴り", reading: "みみなり", meaning: "ringing in ears" },
      { word: "耳鼻科", reading: "じびか", meaning: "ENT department" }
    ]
  },
  {
    kanji_id: "k_n5_052",
    character: "手",
    stroke_count: 4,
    onyomi: ["シュ"],
    kunyomi: ["て", "た-"],
    english_meaning: "hand",
    radical: "手 (hand)",
    mnemonic: "A hand showing the palm and five spread fingers.",
    category: "Body",
    compounds: [
      { word: "手紙", reading: "てがみ", meaning: "letter" },
      { word: "切手", reading: "きって", meaning: "postage stamp" }
    ]
  },
  {
    kanji_id: "k_n5_053",
    character: "足",
    stroke_count: 7,
    onyomi: ["ソク"],
    kunyomi: ["あし", "た.りる"],
    english_meaning: "foot, leg, sufficient",
    radical: "足 (foot)",
    mnemonic: "A knee and foot walking forward steadily.",
    category: "Body",
    compounds: [
      { word: "足りる", reading: "たりる", meaning: "to be enough" },
      { word: "遠足", reading: "えんそく", meaning: "excursion, field trip" }
    ]
  },

  // Actions & Verbs
  {
    kanji_id: "k_n5_054",
    character: "行",
    stroke_count: 6,
    onyomi: ["コウ", "ギョウ"],
    kunyomi: ["い.く", "ゆ.く", "おこな.う"],
    english_meaning: "go, conduct, travel",
    radical: "行 (walk)",
    mnemonic: "A crossroads showing the intersection where travelers walk.",
    category: "Actions",
    compounds: [
      { word: "銀行", reading: "ぎんこう", meaning: "bank" },
      { word: "旅行", reading: "りょこう", meaning: "travel" }
    ]
  },
  {
    kanji_id: "k_n5_055",
    character: "来",
    stroke_count: 7,
    onyomi: ["ライ"],
    kunyomi: ["く.る", "きた.る"],
    english_meaning: "come, next",
    radical: "木 (tree)",
    mnemonic: "Ripe wheat ears arriving from afar into the storehouse.",
    category: "Actions",
    compounds: [
      { word: "来週", reading: "らいしゅう", meaning: "next week" },
      { word: "未来", reading: "みらい", meaning: "distant future" }
    ]
  },
  {
    kanji_id: "k_n5_056",
    character: "帰",
    stroke_count: 10,
    onyomi: ["キ"],
    kunyomi: ["かえ.る", "かえ.す"],
    english_meaning: "return home",
    radical: "巾 (turban)",
    mnemonic: "Waving a broom cloth cleaning the house upon returning home.",
    category: "Actions",
    compounds: [
      { word: "帰国", reading: "きこく", meaning: "return to home country" },
      { word: "帰り道", reading: "かえりみち", meaning: "way home" }
    ]
  },
  {
    kanji_id: "k_n5_057",
    character: "食",
    stroke_count: 9,
    onyomi: ["ショク", "ジキ"],
    kunyomi: ["た.べる", "く.う"],
    english_meaning: "eat, food",
    radical: "人 (person)",
    mnemonic: "A person under a roof sitting down to eat a meal.",
    category: "Actions",
    compounds: [
      { word: "食事", reading: "しょくじ", meaning: "meal" },
      { word: "食べ物", reading: "たべもの", meaning: "food" }
    ]
  },
  {
    kanji_id: "k_n5_058",
    character: "飲",
    stroke_count: 12,
    onyomi: ["イン"],
    kunyomi: ["の.む"],
    english_meaning: "drink",
    radical: "飠 (eat)",
    mnemonic: "A person leaning forward with an open mouth to drink liquids.",
    category: "Actions",
    compounds: [
      { word: "飲み物", reading: "のみもの", meaning: "beverage, drink" },
      { word: "飲食店", reading: "いんしょくてん", meaning: "restaurant" }
    ]
  },
  {
    kanji_id: "k_n5_059",
    character: "見",
    stroke_count: 7,
    onyomi: ["ケン"],
    kunyomi: ["み.る", "み.える", "み.せる"],
    english_meaning: "see, look, visible",
    radical: "見 (see)",
    mnemonic: "A large watchful eye (目) atop walking legs (儿).",
    category: "Actions",
    compounds: [
      { word: "見学", reading: "けんがく", meaning: "field study / tour" },
      { word: "花見", reading: "はなみ", meaning: "cherry blossom viewing" }
    ]
  },
  {
    kanji_id: "k_n5_060",
    character: "聞",
    stroke_count: 14,
    onyomi: ["ブン", "モン"],
    kunyomi: ["き.く", "き.こえる"],
    english_meaning: "hear, listen, ask",
    radical: "耳 (ear)",
    mnemonic: "Placing an ear (耳) against the door gate (門) to listen carefully.",
    category: "Actions",
    compounds: [
      { word: "新聞", reading: "しんぶん", meaning: "newspaper" },
      { word: "聞き取り", reading: "ききとり", meaning: "listening comprehension" }
    ]
  },
  {
    kanji_id: "k_n5_061",
    character: "読",
    stroke_count: 14,
    onyomi: ["ドク", "トク"],
    kunyomi: ["よ.む"],
    english_meaning: "read",
    radical: "言 (words)",
    mnemonic: "Speaking words (言) while selling (売) understanding of books.",
    category: "Actions",
    compounds: [
      { word: "読書", reading: "どくしょ", meaning: "reading books" },
      { word: "読解", reading: "どっかい", meaning: "reading comprehension" }
    ]
  },
  {
    kanji_id: "k_n5_062",
    character: "書",
    stroke_count: 10,
    onyomi: ["ショ"],
    kunyomi: ["か.く"],
    english_meaning: "write, book",
    radical: "曰 (say)",
    mnemonic: "A hand holding a brush ink pen writing down words onto parchment.",
    category: "Actions",
    compounds: [
      { word: "図書館", reading: "としょかん", meaning: "library" },
      { word: "辞書", reading: "じしょ", meaning: "dictionary" }
    ]
  },
  {
    kanji_id: "k_n5_063",
    character: "話",
    stroke_count: 13,
    onyomi: ["ワ"],
    kunyomi: ["はな.す", "はなし"],
    english_meaning: "talk, speak, conversation",
    radical: "言 (words)",
    mnemonic: "Words (言) formed with the tongue (舌) to tell stories.",
    category: "Actions",
    compounds: [
      { word: "電話", reading: "でんわ", meaning: "telephone" },
      { word: "会話", reading: "かいわ", meaning: "conversation" }
    ]
  },
  {
    kanji_id: "k_n5_064",
    character: "買",
    stroke_count: 12,
    onyomi: ["バイ"],
    kunyomi: ["か.う"],
    english_meaning: "buy, purchase",
    radical: "貝 (shellfish/money)",
    mnemonic: "Carrying shells/currency (貝) through the market to purchase goods.",
    category: "Actions",
    compounds: [
      { word: "買い物", reading: "かいもの", meaning: "shopping" },
      { word: "売買", reading: "ばいばい", meaning: "buying and selling" }
    ]
  },
  {
    kanji_id: "k_n5_065",
    character: "立",
    stroke_count: 5,
    onyomi: ["リツ"],
    kunyomi: ["た.つ", "た.てる"],
    english_meaning: "stand up, establish",
    radical: "立 (stand)",
    mnemonic: "A person standing resolutely upright on the solid ground.",
    category: "Actions",
    compounds: [
      { word: "起立", reading: "きりつ", meaning: "stand up (at attention)" },
      { word: "国立", reading: "こくりつ", meaning: "national / state-run" }
    ]
  },
  {
    kanji_id: "k_n5_066",
    character: "休",
    stroke_count: 6,
    onyomi: ["キュウ"],
    kunyomi: ["やす.む", "やす.まる"],
    english_meaning: "rest, day off",
    radical: "人 (person)",
    mnemonic: "A person (亻) leaning against a shady tree (木) to take a rest.",
    category: "Actions",
    compounds: [
      { word: "夏休み", reading: "なつやすみ", meaning: "summer vacation" },
      { word: "休日", reading: "きゅうじつ", meaning: "holiday, day off" }
    ]
  },
  {
    kanji_id: "k_n5_067",
    character: "出",
    stroke_count: 5,
    onyomi: ["シュツ"],
    kunyomi: ["で.る", "だ.す"],
    english_meaning: "exit, go out, emerge",
    radical: "凵 (open box)",
    mnemonic: "Two mountains stacked atop one another, rising out of the earth.",
    category: "Actions",
    compounds: [
      { word: "出口", reading: "でぐち", meaning: "exit" },
      { word: "出発", reading: "しゅっぱつ", meaning: "departure" }
    ]
  },
  {
    kanji_id: "k_n5_068",
    character: "入",
    stroke_count: 2,
    onyomi: ["ニュウ"],
    kunyomi: ["はい.る", "い.れる"],
    english_meaning: "enter, insert",
    radical: "入 (enter)",
    mnemonic: "A stream or spearhead pushing its way inside an entrance.",
    category: "Actions",
    compounds: [
      { word: "入口", reading: "いりぐち", meaning: "entrance" },
      { word: "入学", reading: "にゅうがく", meaning: "school enrollment" }
    ]
  },
  {
    kanji_id: "k_n5_069",
    character: "会",
    stroke_count: 6,
    onyomi: ["カイ", "エ"],
    kunyomi: ["あ.う"],
    english_meaning: "meet, association",
    radical: "人 (person)",
    mnemonic: "People gathering together under one meeting roof.",
    category: "Society",
    compounds: [
      { word: "会社", reading: "かいしゃ", meaning: "company" },
      { word: "会話", reading: "かいわ", meaning: "conversation" }
    ]
  },
  {
    kanji_id: "k_n5_070",
    character: "社",
    stroke_count: 7,
    onyomi: ["シャ"],
    kunyomi: ["やしろ"],
    english_meaning: "company, shrine, society",
    radical: "礻 (altar)",
    mnemonic: "An altar (示) honoring local earth spirits for community society.",
    category: "Society",
    compounds: [
      { word: "社員", reading: "しゃいん", meaning: "company employee" },
      { word: "神社", reading: "じんじゃ", meaning: "Shinto shrine" }
    ]
  },
  {
    kanji_id: "k_n5_071",
    character: "店",
    stroke_count: 8,
    onyomi: ["テン"],
    kunyomi: ["みせ"],
    english_meaning: "shop, store",
    radical: "广 (roof)",
    mnemonic: "Goods placed under a building canopy roof for shoppers.",
    category: "Society",
    compounds: [
      { word: "喫茶店", reading: "きっさてん", meaning: "coffee shop / cafe" },
      { word: "店員", reading: "てんいん", meaning: "shop clerk" }
    ]
  },
  {
    kanji_id: "k_n5_072",
    character: "校",
    stroke_count: 10,
    onyomi: ["コウ"],
    kunyomi: [],
    english_meaning: "school",
    radical: "木 (tree)",
    mnemonic: "A wooden building (木) where children gather (交) to study.",
    category: "School",
    compounds: [
      { word: "学校", reading: "がっこう", meaning: "school" },
      { word: "小学校", reading: "しょうがっこう", meaning: "elementary school" }
    ]
  },
  {
    kanji_id: "k_n5_073",
    character: "学",
    stroke_count: 8,
    onyomi: ["ガク"],
    kunyomi: ["まな.ぶ"],
    english_meaning: "study, learning, science",
    radical: "子 (child)",
    mnemonic: "A child (子) studying under a roof with flying sparks of ideas.",
    category: "School",
    compounds: [
      { word: "学生", reading: "がくせい", meaning: "student" },
      { word: "大学", reading: "だいがく", meaning: "university" }
    ]
  },
  {
    kanji_id: "k_n5_074",
    character: "生",
    stroke_count: 5,
    onyomi: ["セイ", "ショウ"],
    kunyomi: ["い.きる", "う.まれる", "なま"],
    english_meaning: "life, birth, raw",
    radical: "生 (life)",
    mnemonic: "A plant shoot sprouting fresh life out from the fertile soil.",
    category: "School",
    compounds: [
      { word: "先生", reading: "せんせい", meaning: "teacher" },
      { word: "誕生日", reading: "たんじょうび", meaning: "birthday" }
    ]
  },
  {
    kanji_id: "k_n5_075",
    character: "国",
    stroke_count: 8,
    onyomi: ["コク"],
    kunyomi: ["くに"],
    english_meaning: "country, nation",
    radical: "囗 (enclosure)",
    mnemonic: "Jade jewels (玉) protected within sovereign national borders (囗).",
    category: "Society",
    compounds: [
      { word: "外国", reading: "がいこく", meaning: "foreign country" },
      { word: "国旗", reading: "こっき", meaning: "national flag" }
    ]
  },
  {
    kanji_id: "k_n5_076",
    character: "車",
    stroke_count: 7,
    onyomi: ["シャ"],
    kunyomi: ["くるま"],
    english_meaning: "car, vehicle, wheel",
    radical: "車 (cart)",
    mnemonic: "Top-down view of a wooden wheeled carriage with an axle and cart body.",
    category: "Society",
    compounds: [
      { word: "電車", reading: "でんしゃ", meaning: "electric train" },
      { word: "自転車", reading: "じてんしゃ", meaning: "bicycle" }
    ]
  },
  {
    kanji_id: "k_n5_077",
    character: "駅",
    stroke_count: 14,
    onyomi: ["エキ"],
    kunyomi: [],
    english_meaning: "station",
    radical: "馬 (horse)",
    mnemonic: "Horses (馬) tethered neatly in stalls (尺) at the post relay station.",
    category: "Society",
    compounds: [
      { word: "駅前", reading: "えきまえ", meaning: "in front of the station" },
      { word: "東京駅", reading: "とうきょうえき", meaning: "Tokyo Station" }
    ]
  },
  {
    kanji_id: "k_n5_078",
    character: "道",
    stroke_count: 12,
    onyomi: ["ドウ", "トウ"],
    kunyomi: ["みち"],
    english_meaning: "road, path, way",
    radical: "辶 (road)",
    mnemonic: "A head (首) looking forward following a winding roadway (辶).",
    category: "Society",
    compounds: [
      { word: "茶道", reading: "さどう", meaning: "tea ceremony" },
      { word: "柔道", reading: "じゅうどう", meaning: "judo" }
    ]
  },

  // Nature & Environment
  {
    kanji_id: "k_n5_079",
    character: "山",
    stroke_count: 3,
    onyomi: ["サン"],
    kunyomi: ["やま"],
    english_meaning: "mountain",
    radical: "山 (mountain)",
    mnemonic: "Three majestic mountain peaks side by side.",
    category: "Nature",
    compounds: [
      { word: "富士山", reading: "ふじさん", meaning: "Mt. Fuji" },
      { word: "山登り", reading: "やまのぼり", meaning: "mountain climbing" }
    ]
  },
  {
    kanji_id: "k_n5_080",
    character: "川",
    stroke_count: 3,
    onyomi: ["セン"],
    kunyomi: ["かわ"],
    english_meaning: "river, stream",
    radical: "川 (river)",
    mnemonic: "Three streams of flowing water coursing down a river bed.",
    category: "Nature",
    compounds: [
      { word: "川岸", reading: "かわぎし", meaning: "riverbank" },
      { word: "小川", reading: "おがわ", meaning: "brook, creek" }
    ]
  },
  {
    kanji_id: "k_n5_081",
    character: "天",
    stroke_count: 4,
    onyomi: ["テン"],
    kunyomi: ["あめ", "あま"],
    english_meaning: "heaven, sky",
    radical: "大 (big)",
    mnemonic: "The expansive canopy sky arching high above a person (大).",
    category: "Nature",
    compounds: [
      { word: "天気", reading: "てんき", meaning: "weather" },
      { word: "天ぷら", reading: "てんぷら", meaning: "tempura" }
    ]
  },
  {
    kanji_id: "k_n5_082",
    character: "気",
    stroke_count: 6,
    onyomi: ["キ", "ケ"],
    kunyomi: ["いき"],
    english_meaning: "spirit, energy, air",
    radical: "气 (steam)",
    mnemonic: "Rising vapors of steam holding inner vital life force.",
    category: "Nature",
    compounds: [
      { word: "元気", reading: "げんき", meaning: "energetic, healthy" },
      { word: "気持ち", reading: "きもち", meaning: "feeling" }
    ]
  },
  {
    kanji_id: "k_n5_083",
    character: "雨",
    stroke_count: 8,
    onyomi: ["ウ"],
    kunyomi: ["あめ", "あま"],
    english_meaning: "rain",
    radical: "雨 (rain)",
    mnemonic: "Clouds overhead dropping four clear raindrops to the earth.",
    category: "Nature",
    compounds: [
      { word: "大雨", reading: "おおあめ", meaning: "heavy rain" },
      { word: "雨季", reading: "うき", meaning: "rainy season" }
    ]
  },
  {
    kanji_id: "k_n5_084",
    character: "花",
    stroke_count: 7,
    onyomi: ["カ"],
    kunyomi: ["はな"],
    english_meaning: "flower, blossom",
    radical: "艹 (grass)",
    mnemonic: "Plant stems (艹) that change and transform (化) into fragrant blossoms.",
    category: "Nature",
    compounds: [
      { word: "花見", reading: "はなみ", meaning: "flower viewing" },
      { word: "花屋", reading: "はなや", meaning: "florist shop" }
    ]
  },
  {
    kanji_id: "k_n5_085",
    character: "魚",
    stroke_count: 11,
    onyomi: ["ギョ"],
    kunyomi: ["さかな", "うお"],
    english_meaning: "fish",
    radical: "魚 (fish)",
    mnemonic: "A fish showing its head, scaled body, and tail fin swimming.",
    category: "Nature",
    compounds: [
      { word: "金魚", reading: "きんぎょ", meaning: "goldfish" },
      { word: "魚屋", reading: "さかなや", meaning: "fish shop" }
    ]
  },
  {
    kanji_id: "k_n5_086",
    character: "空",
    stroke_count: 8,
    onyomi: ["クウ"],
    kunyomi: ["そら", "あ.く", "から"],
    english_meaning: "sky, empty",
    radical: "穴 (cave)",
    mnemonic: "A cave opening looking up into empty open sky.",
    category: "Nature",
    compounds: [
      { word: "青空", reading: "あおぞら", meaning: "blue sky" },
      { word: "空気", reading: "くうき", meaning: "air, atmosphere" }
    ]
  },

  // Adjectives & Descriptions
  {
    kanji_id: "k_n5_087",
    character: "大",
    stroke_count: 3,
    onyomi: ["ダイ", "タイ"],
    kunyomi: ["おお", "おお.きい"],
    english_meaning: "big, large",
    radical: "大 (big)",
    mnemonic: "A person standing with arms and legs outstretched as wide as possible.",
    category: "Adjectives",
    compounds: [
      { word: "大学", reading: "だいがく", meaning: "university" },
      { word: "大変", reading: "たいへん", meaning: "tough, very" }
    ]
  },
  {
    kanji_id: "k_n5_088",
    character: "小",
    stroke_count: 3,
    onyomi: ["ショウ"],
    kunyomi: ["ちい.さい", "こ-", "お-"],
    english_meaning: "small, little",
    radical: "小 (small)",
    mnemonic: "A central line divided into tiny droplets on both sides.",
    category: "Adjectives",
    compounds: [
      { word: "小学校", reading: "しょうがっこう", meaning: "elementary school" },
      { word: "小包", reading: "こづつみ", meaning: "parcel, package" }
    ]
  },
  {
    kanji_id: "k_n5_089",
    character: "高",
    stroke_count: 10,
    onyomi: ["コウ"],
    kunyomi: ["たか.い"],
    english_meaning: "tall, high, expensive",
    radical: "高 (tall)",
    mnemonic: "A tall pagoda watchtower reaching high above castle walls.",
    category: "Adjectives",
    compounds: [
      { word: "高校生", reading: "こうこうせい", meaning: "high school student" },
      { word: "円高", reading: "えんだか", meaning: "strong yen" }
    ]
  },
  {
    kanji_id: "k_n5_090",
    character: "安",
    stroke_count: 6,
    onyomi: ["アン"],
    kunyomi: ["やす.い"],
    english_meaning: "cheap, peaceful, safe",
    radical: "宀 (roof)",
    mnemonic: "A woman (女) peacefully resting under her secure home roof (宀).",
    category: "Adjectives",
    compounds: [
      { word: "安心", reading: "あんしん", meaning: "relief, peace of mind" },
      { word: "安全", reading: "あんぜん", meaning: "safety" }
    ]
  },
  {
    kanji_id: "k_n5_091",
    character: "新",
    stroke_count: 13,
    onyomi: ["シン"],
    kunyomi: ["あたら.しい", "あら.た"],
    english_meaning: "new, fresh",
    radical: "斤 (axe)",
    mnemonic: "Chopping fresh timber (木) with an axe (斤) to build something new.",
    category: "Adjectives",
    compounds: [
      { word: "新聞", reading: "しんぶん", meaning: "newspaper" },
      { word: "新年", reading: "しんねん", meaning: "New Year" }
    ]
  },
  {
    kanji_id: "k_n5_092",
    character: "古",
    stroke_count: 5,
    onyomi: ["コ"],
    kunyomi: ["ふる.い"],
    english_meaning: "old, ancient",
    radical: "口 (mouth)",
    mnemonic: "Stories handed down through ten (十) mouths (口) become ancient.",
    category: "Adjectives",
    compounds: [
      { word: "中古", reading: "ちゅうこ", meaning: "second-hand, used" },
      { word: "古代", reading: "こだい", meaning: "ancient times" }
    ]
  },
  {
    kanji_id: "k_n5_093",
    character: "長",
    stroke_count: 8,
    onyomi: ["チョウ"],
    kunyomi: ["なが.い"],
    english_meaning: "long, leader",
    radical: "長 (long)",
    mnemonic: "An elder with long flowing hair and a walking cane.",
    category: "Adjectives",
    compounds: [
      { word: "社長", reading: "しゃちょう", meaning: "company president" },
      { word: "校長", reading: "こうちょう", meaning: "school principal" }
    ]
  },
  {
    kanji_id: "k_n5_094",
    character: "多",
    stroke_count: 6,
    onyomi: ["タ"],
    kunyomi: ["おお.い"],
    english_meaning: "many, frequent, much",
    radical: "夕 (evening)",
    mnemonic: "Two evening moons (夕) stacked together: many nights.",
    category: "Adjectives",
    compounds: [
      { word: "多少", reading: "たしょう", meaning: "more or less, somewhat" },
      { word: "多数", reading: "たすう", meaning: "large number, majority" }
    ]
  },
  {
    kanji_id: "k_n5_095",
    character: "少",
    stroke_count: 4,
    onyomi: ["ショウ"],
    kunyomi: ["すく.ない", "すこ.し"],
    english_meaning: "few, little",
    radical: "小 (small)",
    mnemonic: "Taking small (小) and cutting a drop off leaves only a little.",
    category: "Adjectives",
    compounds: [
      { word: "少年", reading: "しょうねん", meaning: "boy, youth" },
      { word: "少女", reading: "しょうじょ", meaning: "young girl" }
    ]
  },
  {
    kanji_id: "k_n5_096",
    character: "早",
    stroke_count: 6,
    onyomi: ["ソウ", "サッ"],
    kunyomi: ["はや.い"],
    english_meaning: "early, fast",
    radical: "日 (sun)",
    mnemonic: "The sun (日) rising early over the fields like a cross (十).",
    category: "Adjectives",
    compounds: [
      { word: "早朝", reading: "そうちょう", meaning: "early morning" },
      { word: "早起き", reading: "はやおき", meaning: "waking up early" }
    ]
  },
  {
    kanji_id: "k_n5_097",
    character: "白",
    stroke_count: 5,
    onyomi: ["ハク", "ビャク"],
    kunyomi: ["しろ", "しろ.い"],
    english_meaning: "white",
    radical: "白 (white)",
    mnemonic: "A pure single ray of sunlight reflecting bright white off a polished pearl.",
    category: "Adjectives",
    compounds: [
      { word: "白黒", reading: "しろくろ", meaning: "black and white" },
      { word: "白鳥", reading: "はくちょう", meaning: "swan" }
    ]
  },
  {
    kanji_id: "k_n5_098",
    character: "赤",
    stroke_count: 7,
    onyomi: ["セキ", "シャク"],
    kunyomi: ["あか", "あか.い"],
    english_meaning: "red",
    radical: "赤 (red)",
    mnemonic: "Soil (土) heated red-hot by glowing fires (火) beneath.",
    category: "Adjectives",
    compounds: [
      { word: "赤ちゃん", reading: "あかちゃん", meaning: "baby" },
      { word: "赤字", reading: "あかじ", meaning: "financial deficit" }
    ]
  },
  {
    kanji_id: "k_n5_099",
    character: "青",
    stroke_count: 8,
    onyomi: ["セイ", "ショウ"],
    kunyomi: ["あお", "あお.い"],
    english_meaning: "blue, green",
    radical: "青 (blue)",
    mnemonic: "Fresh green sprouts growing clear under the blue sky and moon.",
    category: "Adjectives",
    compounds: [
      { word: "青空", reading: "あおぞら", meaning: "blue sky" },
      { word: "青年", reading: "せいねん", meaning: "youth, young man" }
    ]
  },
  {
    kanji_id: "k_n5_100",
    character: "黒",
    stroke_count: 11,
    onyomi: ["コク"],
    kunyomi: ["くろ", "くろ.い"],
    english_meaning: "black",
    radical: "黒 (black)",
    mnemonic: "Soot collecting in a chimney fireplace from cooking fires.",
    category: "Adjectives",
    compounds: [
      { word: "黒板", reading: "こくばん", meaning: "blackboard" },
      { word: "黒髪", reading: "くろかみ", meaning: "black hair" }
    ]
  },
  {
    kanji_id: "k_n5_101",
    character: "半",
    stroke_count: 5,
    onyomi: ["ハン"],
    kunyomi: ["なか.ば"],
    english_meaning: "half",
    radical: "十 (ten)",
    mnemonic: "Dividing eight (八) in half right down the center post (十).",
    category: "Time",
    compounds: [
      { word: "半分", reading: "はんぶん", meaning: "half" },
      { word: "九時半", reading: "くじはん", meaning: "9:30" }
    ]
  },
  {
    kanji_id: "k_n5_102",
    character: "本",
    stroke_count: 5,
    onyomi: ["ホン"],
    kunyomi: ["もと"],
    english_meaning: "book, origin, main",
    radical: "木 (tree)",
    mnemonic: "A horizontal slash marking the base roots of a tree: the origin.",
    category: "Society",
    compounds: [
      { word: "日本", reading: "にほん", meaning: "Japan" },
      { word: "本屋", reading: "ほんや", meaning: "bookstore" }
    ]
  },
  {
    kanji_id: "k_n5_103",
    character: "名",
    stroke_count: 6,
    onyomi: ["メイ", "ミョウ"],
    kunyomi: ["な"],
    english_meaning: "name, reputation",
    radical: "口 (mouth)",
    mnemonic: "Calling out your name with your mouth (口) in the evening dusk (夕).",
    category: "Society",
    compounds: [
      { word: "名前", reading: "なまえ", meaning: "name" },
      { word: "有名", reading: "ゆうめい", meaning: "famous" }
    ]
  }
];
