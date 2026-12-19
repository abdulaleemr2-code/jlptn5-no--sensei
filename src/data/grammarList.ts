import { GrammarData } from '../types';

export const N5_GRAMMAR_LIST: GrammarData[] = [
  {
    "grammar_id": "g_n5_001",
    "pattern": "〜は〜です",
    "meaning": "A is B (Topic and Copula)",
    "formation_rule": "Noun A + は (wa) + Noun B + です",
    "explanation": "The fundamental identity sentence structure in Japanese. は marks the topic, and です serves as the polite copula.",
    "formality_level": "Polite (Desu)",
    "common_pitfalls": "Topic particle は is written with the hiragana 'ha' but pronounced 'wa'. Do not confuse topic は with subject が.",
    "category": "Polite Copula & Identity",
    "example_sentences": [
      {
        "japanese": "わたしは学生です。",
        "furigana": "わたしは学(がく)生(せい)です。",
        "english": "I am a student."
      },
      {
        "japanese": "田中さんは日本人です。",
        "furigana": "田(た)中(なか)さんは日(に)本(ほん)人(じん)です。",
        "english": "Mr. Tanaka is Japanese."
      },
      {
        "japanese": "これは辞書です。",
        "furigana": "これは辞(じ)書(しょ)です。",
        "english": "This is a dictionary."
      }
    ]
  },
  {
    "grammar_id": "g_n5_002",
    "pattern": "〜じゃありません / ではありません",
    "meaning": "A is not B (Negative Copula)",
    "formation_rule": "Noun + じゃありません / ではありません",
    "explanation": "The polite negative form of です. ではありません is slightly more formal and often used in writing.",
    "formality_level": "Polite (Negative)",
    "common_pitfalls": "Use じゃありません for nouns and na-adjectives; never attach it directly to i-adjectives.",
    "category": "Polite Copula & Identity",
    "example_sentences": [
      {
        "japanese": "わたしは先生じゃありません。",
        "furigana": "わたしは先(せん)生(せい)じゃありません。",
        "english": "I am not a teacher."
      },
      {
        "japanese": "あそこは図書館ではありません。",
        "furigana": "あそこは図(と)書(しょ)館(かん)ではありません。",
        "english": "Over there is not the library."
      },
      {
        "japanese": "今日は日曜日じゃありません。",
        "furigana": "今(きょう)日(は)は日(にち)曜(よう)日(び)じゃありません。",
        "english": "Today is not Sunday."
      }
    ]
  },
  {
    "grammar_id": "g_n5_003",
    "pattern": "〜ですか",
    "meaning": "Is A B? (Question Marker)",
    "formation_rule": "Sentence + か",
    "explanation": "Placing the question particle か at the end of a sentence turns it into a question without changing word order.",
    "formality_level": "Polite (Question)",
    "common_pitfalls": "Do not add a question mark (?) in traditional Japanese writing; particle か already functions as the question mark.",
    "category": "Polite Copula & Identity",
    "example_sentences": [
      {
        "japanese": "あなたは会社員ですか。",
        "furigana": "あなたは会(かい)社(しゃ)員(いん)ですか。",
        "english": "Are you an office worker?"
      },
      {
        "japanese": "明日は休みですか。",
        "furigana": "明(あ)日(した)は休(やす)みですか。",
        "english": "Is tomorrow a day off?"
      },
      {
        "japanese": "あれはあなたの傘ですか。",
        "furigana": "あれはあなたの傘(かさ)ですか。",
        "english": "Is that your umbrella?"
      }
    ]
  },
  {
    "grammar_id": "g_n5_004",
    "pattern": "〜も",
    "meaning": "Also, too, as well",
    "formation_rule": "Noun + も",
    "explanation": "Replaces topic particle は or object particle を to indicate that the same predicate applies to this noun too.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Never say 'はも'; も completely replaces は or を.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "わたしも学生です。",
        "furigana": "わたしも学(がく)生(せい)です。",
        "english": "I am also a student."
      },
      {
        "japanese": "田中さんも来ます。",
        "furigana": "田(た)中(なか)さんも来(き)ます。",
        "english": "Mr. Tanaka will come too."
      },
      {
        "japanese": "お茶も飲みます。",
        "furigana": "お茶(ちゃ)も飲(の)みます。",
        "english": "I drink green tea as well."
      }
    ]
  },
  {
    "grammar_id": "g_n5_005",
    "pattern": "〜の",
    "meaning": "Possessive / Modifier (of / 's)",
    "formation_rule": "Noun 1 + の + Noun 2",
    "explanation": "Connects two nouns together. Noun 1 modifies, specifies, or possesses Noun 2.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "The order is modifier first: 'My book' is わたしの本, not 本のわたし.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "これは日本語の本です。",
        "furigana": "これは日(に)本(ほん)語(ご)の本(ほん)です。",
        "english": "This is a Japanese language book."
      },
      {
        "japanese": "わたしの車は青いです。",
        "furigana": "わたしの車(くるま)は青(あお)いです。",
        "english": "My car is blue."
      },
      {
        "japanese": "東京の大学に通っています。",
        "furigana": "東(とう)京(きょう)の大(だい)学(がく)に通(かよ)っています。",
        "english": "I attend a university in Tokyo."
      }
    ]
  },
  {
    "grammar_id": "g_n5_006",
    "pattern": "これ / それ / あれ / どれ",
    "meaning": "This / That / That over there / Which (Pronouns)",
    "formation_rule": "これ / それ / あれ / どれ (+ は / を / が)",
    "explanation": "Independent demonstrative pronouns based on proximity to speaker (これ), listener (それ), distance from both (あれ), or inquiry (どれ).",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "These stand alone as pronouns. Never put a noun directly after これ; use この instead.",
    "category": "Demonstratives",
    "example_sentences": [
      {
        "japanese": "これはペンです。",
        "furigana": "これはペンです。",
        "english": "This is a pen."
      },
      {
        "japanese": "それは何ですか。",
        "furigana": "それは何(なん)ですか。",
        "english": "What is that near you?"
      },
      {
        "japanese": "どれがあなたのかぎですか。",
        "furigana": "どれがあなたのかぎですか。",
        "english": "Which one is your key?"
      }
    ]
  },
  {
    "grammar_id": "g_n5_007",
    "pattern": "この / その / あの / どの",
    "meaning": "This / That / That over there / Which (Noun Modifiers)",
    "formation_rule": "この / その / あの / どの + Noun",
    "explanation": "Demonstrative determiners that must be immediately followed by a noun.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Cannot stand alone without a noun.",
    "category": "Demonstratives",
    "example_sentences": [
      {
        "japanese": "この本はとても面白いです。",
        "furigana": "この本(ほん)はとても面(おも)白(しろ)いです。",
        "english": "This book is very interesting."
      },
      {
        "japanese": "その時計は高いですか。",
        "furigana": "その時(と)計(けい)は高(たか)いですか。",
        "english": "Is that watch expensive?"
      },
      {
        "japanese": "あの人は誰ですか。",
        "furigana": "あの人(ひと)は誰(だれ)ですか。",
        "english": "Who is that person over there?"
      }
    ]
  },
  {
    "grammar_id": "g_n5_008",
    "pattern": "ここ / そこ / あそこ / どこ",
    "meaning": "Here / There / Over there / Where (Place Demonstratives)",
    "formation_rule": "ここ / そこ / あそこ / どこ (+ は / に / で)",
    "explanation": "Demonstrative nouns referring to physical locations relative to speaker and listener.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Notice the irregular phonetic form: あそこ (not あこ).",
    "category": "Demonstratives",
    "example_sentences": [
      {
        "japanese": "ここは教室です。",
        "furigana": "ここは教(きょう)室(しつ)です。",
        "english": "Here is the classroom."
      },
      {
        "japanese": "トイレはどこですか。",
        "furigana": "トイレはどこですか。",
        "english": "Where is the restroom?"
      },
      {
        "japanese": "あそこに売店があります。",
        "furigana": "あそこに売(ばい)店(てん)があります。",
        "english": "Over there is a kiosk shop."
      }
    ]
  },
  {
    "grammar_id": "g_n5_009",
    "pattern": "こちら / そちら / あちら / どちら",
    "meaning": "This way / That way / Which way (Polite Direction / Person)",
    "formation_rule": "こちら / そちら / あちら / どちら",
    "explanation": "Polite variants for directions, locations, or introducing another person courteously.",
    "formality_level": "Polite / Formal",
    "common_pitfalls": "Can refer to a person (e.g., こちらは田中さんです) with high respect.",
    "category": "Demonstratives",
    "example_sentences": [
      {
        "japanese": "こちらは佐藤さんです。",
        "furigana": "こちらは佐(さ)藤(とう)さんです。",
        "english": "This is Mr. Sato."
      },
      {
        "japanese": "受付はどちらですか。",
        "furigana": "受(うけ)付(つけ)はどちらですか。",
        "english": "Which way is the reception desk?"
      },
      {
        "japanese": "あちらへどうぞ。",
        "furigana": "あちらへどうぞ。",
        "english": "Please proceed that way."
      }
    ]
  },
  {
    "grammar_id": "g_n5_010",
    "pattern": "〜があります",
    "meaning": "There is / are (Inanimate Existence)",
    "formation_rule": "Inanimate Noun + があります",
    "explanation": "States the presence or existence of non-living things, plants, and events.",
    "formality_level": "Polite",
    "common_pitfalls": "Do not use あります for humans or animals; use います instead.",
    "category": "Existence",
    "example_sentences": [
      {
        "japanese": "机の上に本があります。",
        "furigana": "机(つくえ)の上(うえ)に本(ほん)があります。",
        "english": "There is a book on the desk."
      },
      {
        "japanese": "明日はテストがあります。",
        "furigana": "明(あ)日(した)はテストがあります。",
        "english": "There is an exam tomorrow."
      },
      {
        "japanese": "公園にきれいな花があります。",
        "furigana": "公(こう)園(えん)にきれいな花(はな)があります。",
        "english": "There are pretty flowers in the park."
      }
    ]
  },
  {
    "grammar_id": "g_n5_011",
    "pattern": "〜がいます",
    "meaning": "There is / are (Living Animate Existence)",
    "formation_rule": "Animate Noun + がいます",
    "explanation": "States the presence or existence of living beings capable of independent motion (people, pets, animals).",
    "formality_level": "Polite",
    "common_pitfalls": "Use が (subject particle) with います, not を.",
    "category": "Existence",
    "example_sentences": [
      {
        "japanese": "庭に猫がいます。",
        "furigana": "庭(にわ)に猫(ねこ)がいます。",
        "english": "There is a cat in the garden."
      },
      {
        "japanese": "教室に先生がいます。",
        "furigana": "教(きょう)室(しつ)に先(せん)生(せい)がいます。",
        "english": "The teacher is in the classroom."
      },
      {
        "japanese": "男の子が池のそばにいます。",
        "furigana": "男(おとこ)の子(こ)が池(いけ)のそばにいます。",
        "english": "A boy is by the pond."
      }
    ]
  },
  {
    "grammar_id": "g_n5_012",
    "pattern": "〜に〜があります / います",
    "meaning": "In / At [Place], there is [Noun]",
    "formation_rule": "Place + に + Noun + が + あります/います",
    "explanation": "Specifies the physical location of existence using location particle に.",
    "formality_level": "Polite",
    "common_pitfalls": "Use に for location of existence, but で for location where an action takes place.",
    "category": "Existence",
    "example_sentences": [
      {
        "japanese": "部屋にテレビがあります。",
        "furigana": "部(へ)屋(や)にテレビがあります。",
        "english": "There is a TV in the room."
      },
      {
        "japanese": "駅の前にタクシーがいます。",
        "furigana": "駅(えき)の前(まえ)にタクシーがいます。",
        "english": "There is a taxi in front of the station."
      },
      {
        "japanese": "冷蔵庫に牛乳があります。",
        "furigana": "冷(れい)蔵(ぞう)庫(こ)に牛(ぎゅう)乳(にゅう)があります。",
        "english": "There is milk in the refrigerator."
      }
    ]
  },
  {
    "grammar_id": "g_n5_013",
    "pattern": "〜で (Location of Action)",
    "meaning": "At / In [Place where an action happens]",
    "formation_rule": "Place + で + Action Verb",
    "explanation": "Particle で marks the location where a dynamic action occurs.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Do not confuse with に. 図書館で勉強します (action: で) vs 図書館に本があります (existence: に).",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "図書館で日本語を勉強します。",
        "furigana": "図(と)書(しょ)館(かん)で日(に)本(ほん)語(ご)を勉(べん)強(きょう)します。",
        "english": "I study Japanese at the library."
      },
      {
        "japanese": "レストランで昼ご飯を食べました。",
        "furigana": "レストランで昼(ひる)ご飯(はん)を食(た)べました。",
        "english": "I ate lunch at a restaurant."
      },
      {
        "japanese": "デパートで靴を買います。",
        "furigana": "デパートで靴(くつ)を買(か)います。",
        "english": "I will buy shoes at the department store."
      }
    ]
  },
  {
    "grammar_id": "g_n5_014",
    "pattern": "〜で (Means, Tool, Method)",
    "meaning": "By means of / With / By [Method, Transport, Language]",
    "formation_rule": "Means/Vehicle/Language + で",
    "explanation": "Indicates the tool, vehicle, language, or method used to perform an act.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "When walking on foot, say 歩いて (aruite), not 歩きで.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "電車で学校へ行きます。",
        "furigana": "電(でん)車(しゃ)で学(がっ)校(こう)へ行(い)きます。",
        "english": "I go to school by train."
      },
      {
        "japanese": "はしでご飯を食べます。",
        "furigana": "はしでご飯(はん)を食(た)べます。",
        "english": "I eat rice with chopsticks."
      },
      {
        "japanese": "日本語で手紙を書きました。",
        "furigana": "日(に)本(ほん)語(ご)で手(て)紙(がみ)を書(か)きました。",
        "english": "I wrote a letter in Japanese."
      }
    ]
  },
  {
    "grammar_id": "g_n5_015",
    "pattern": "〜へ",
    "meaning": "To, toward (Direction of Movement)",
    "formation_rule": "Destination + へ (e) + Motion Verb",
    "explanation": "Marks the destination or direction of motion verbs (行く, 来る, 帰る). Written 'he' but pronounced 'e'.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Pronounced 'e', never 'he'.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "京都へ旅行に行きます。",
        "furigana": "京(きょう)都(と)へ旅(りょ)行(こう)に行(い)きます。",
        "english": "I am going on a trip to Kyoto."
      },
      {
        "japanese": "午後うちに帰ります。",
        "furigana": "午(ご)後(ご)うちに帰(かえ)ります。",
        "english": "I will return home in the afternoon."
      },
      {
        "japanese": "日本へようこそ。",
        "furigana": "日(に)本(ほん)へようこそ。",
        "english": "Welcome to Japan."
      }
    ]
  },
  {
    "grammar_id": "g_n5_016",
    "pattern": "〜に (Specific Time)",
    "meaning": "At, on [Specific Clock Time / Day of Week]",
    "formation_rule": "Specific Time + に + Verb",
    "explanation": "Marks exact, numerical times (7:00, Monday, May 5th). Relative times (today, tomorrow, next week) do not take に.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Do not put に after 今日 (today), 明日 (tomorrow), 毎朝 (every morning).",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "毎朝七時に起きます。",
        "furigana": "毎(まい)朝(あさ)七(しち)時(じ)に起(お)きます。",
        "english": "I wake up at seven o'clock every morning."
      },
      {
        "japanese": "日曜日に友達と会います。",
        "furigana": "日(にち)曜(よう)日(び)に友(とも)達(だち)と会(あ)います。",
        "english": "I meet my friend on Sunday."
      },
      {
        "japanese": "夜十時半に寝ます。",
        "furigana": "夜(よる)十(じゅう)時(じ)半(はん)に寝(ね)ます。",
        "english": "I go to bed at 10:30 PM."
      }
    ]
  },
  {
    "grammar_id": "g_n5_017",
    "pattern": "〜に (Goal / Destination)",
    "meaning": "To, into (Arrival point or Goal)",
    "formation_rule": "Place + に + Motion Verb / 到着する",
    "explanation": "Particle に can mark the exact landing point or arrival destination of a movement.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Both へ and に work with 行く, but に emphasizes the final destination point.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "成田空港に着きました。",
        "furigana": "成(なり)田(た)空(くう)港(こう)に着(つ)きました。",
        "english": "I arrived at Narita Airport."
      },
      {
        "japanese": "病院に行きます。",
        "furigana": "病(びょう)院(いん)に行(い)きます。",
        "english": "I am going to the hospital."
      },
      {
        "japanese": "お風呂に入ります。",
        "furigana": "お風(ふ)呂(ろ)に入(はい)ります。",
        "english": "I will take a bath."
      }
    ]
  },
  {
    "grammar_id": "g_n5_018",
    "pattern": "〜を",
    "meaning": "Direct Object Marker",
    "formation_rule": "Noun + を (o) + Transitive Verb",
    "explanation": "Marks the direct object of a transitive verb. Written with hiragana 'wo' but pronounced 'o'.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Pronounced 'o'. Also used for spaces traversed with motion verbs (道を渡る, 公園を散歩する).",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "水を飲みます。",
        "furigana": "水(みず)を飲(の)みます。",
        "english": "I drink water."
      },
      {
        "japanese": "朝ご飯を食べました。",
        "furigana": "朝(あさ)ご飯(はん)を食(た)べました。",
        "english": "I ate breakfast."
      },
      {
        "japanese": "音楽を聞きます。",
        "furigana": "音(おん)楽(がく)を聞(き)きます。",
        "english": "I listen to music."
      }
    ]
  },
  {
    "grammar_id": "g_n5_019",
    "pattern": "〜と",
    "meaning": "Together with (Companion) / And (Exhaustive listing)",
    "formation_rule": "Noun + と (+ Noun / Verb)",
    "explanation": "Connects nouns exhaustively (A and B), or marks the person/companion with whom you do an action.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Only connects nouns. Do not use と to connect full sentences; use そして instead.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "友達と映画を見ました。",
        "furigana": "友(とも)達(だち)と映(えい)画(が)を見(み)ました。",
        "english": "I watched a movie with my friend."
      },
      {
        "japanese": "机の上にペンとノートがあります。",
        "furigana": "机(つくえ)の上(うえ)にペンとノートがあります。",
        "english": "There are a pen and a notebook on the desk."
      },
      {
        "japanese": "家族と日本へ来ました。",
        "furigana": "家(か)族(ぞく)と日(に)本(ほん)へ来(き)ました。",
        "english": "I came to Japan with my family."
      }
    ]
  },
  {
    "grammar_id": "g_n5_020",
    "pattern": "〜から",
    "meaning": "From (Starting point in Time or Space)",
    "formation_rule": "Time / Place + から",
    "explanation": "Marks the starting point in time (from 9:00) or origin in physical space (from Tokyo).",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Do not confuse starting point から with reason clause から (because).",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "授業は九時から始まります。",
        "furigana": "授(じゅ)業(ぎょう)は九(く)時(じ)から始(はじ)まります。",
        "english": "Class starts from nine o'clock."
      },
      {
        "japanese": "アメリカから来ました。",
        "furigana": "アメリカから来(き)ました。",
        "english": "I came from America."
      },
      {
        "japanese": "駅から歩いて十分です。",
        "furigana": "駅(えき)から歩(ある)いて十(じゅっ)分(ぷん)です。",
        "english": "It is a ten-minute walk from the station."
      }
    ]
  },
  {
    "grammar_id": "g_n5_021",
    "pattern": "〜まで",
    "meaning": "Until, to (Ending limit in Time or Space)",
    "formation_rule": "Time / Place + まで",
    "explanation": "Marks the boundary, limit, or ending point in time or location.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "まで means 'until'; do not confuse with までに which means 'by / before a deadline'.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "銀行は三時まで開いています。",
        "furigana": "銀(ぎん)行(こう)は三(さん)時(じ)まで開(あ)いています。",
        "english": "The bank is open until three o'clock."
      },
      {
        "japanese": "東京駅から新宿駅まで乗ります。",
        "furigana": "東(とう)京(きょう)駅(えき)から新(しん)宿(じゅく)駅(えき)まで乗(の)ります。",
        "english": "I ride from Tokyo Station to Shinjuku Station."
      },
      {
        "japanese": "昨日夜十二時まで勉強しました。",
        "furigana": "昨日(きのう)夜(よる)十(じゅう)二(に)時(じ)まで勉(べん)強(きょう)しました。",
        "english": "I studied until midnight yesterday."
      }
    ]
  },
  {
    "grammar_id": "g_n5_022",
    "pattern": "〜から〜まで",
    "meaning": "From [A] to / until [B]",
    "formation_rule": "Point A + から + Point B + まで",
    "explanation": "Combines starting and ending bounds for time spans, working hours, and journeys.",
    "formality_level": "Neutral / Polite",
    "common_pitfalls": "Can be followed directly by です (e.g., 会議は一時から二時までです).",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "月曜日から金曜日まで働きます。",
        "furigana": "月(げつ)曜(よう)日(び)から金(きん)曜(よう)日(び)まで働(はたら)きます。",
        "english": "I work from Monday to Friday."
      },
      {
        "japanese": "東京から大阪まで新幹線で行きます。",
        "furigana": "東(とう)京(きょう)から大(おお)阪(さか)まで新(しん)幹(かん)線(せん)で行(い)きます。",
        "english": "I go from Tokyo to Osaka by bullet train."
      },
      {
        "japanese": "昼休みは十二時から一時までです。",
        "furigana": "昼(ひる)休(やす)みは十(じゅう)二(に)時(じ)から一(いち)時(じ)までです。",
        "english": "Lunch break is from 12:00 to 1:00."
      }
    ]
  },
  {
    "grammar_id": "g_n5_023",
    "pattern": "Verb-ます / 〜ません",
    "meaning": "Polite Present/Future Positive & Negative",
    "formation_rule": "Verb Stem + ます / ません",
    "explanation": "Standard polite verbal predicate for non-past habitual actions or scheduled future acts.",
    "formality_level": "Polite (Masu)",
    "common_pitfalls": "Applies to both present habitual acts and future promises.",
    "category": "Verb Conjugations",
    "example_sentences": [
      {
        "japanese": "毎日新聞を読みます。",
        "furigana": "毎(まい)日(にち)新(しん)聞(ぶん)を読(よ)みます。",
        "english": "I read the newspaper every day."
      },
      {
        "japanese": "お酒は飲みません。",
        "furigana": "お酒(さけ)は飲(の)みません。",
        "english": "I do not drink alcohol."
      },
      {
        "japanese": "明日テニスをします。",
        "furigana": "明(あ)日(した)テニスをします。",
        "english": "I will play tennis tomorrow."
      }
    ]
  },
  {
    "grammar_id": "g_n5_024",
    "pattern": "Verb-ました / 〜ませんでした",
    "meaning": "Polite Past Positive & Negative",
    "formation_rule": "Verb Stem + ました / ませんでした",
    "explanation": "Expresses completed past actions in the polite style.",
    "formality_level": "Polite Past",
    "common_pitfalls": "Make sure not to double past markers (e.g. ありませんでした is correct).",
    "category": "Verb Conjugations",
    "example_sentences": [
      {
        "japanese": "昨日たくさん歩きました。",
        "furigana": "昨日(きのう)たくさん歩(ある)きました。",
        "english": "I walked a lot yesterday."
      },
      {
        "japanese": "朝ご飯を食べませんでした。",
        "furigana": "朝(あさ)ご飯(はん)を食(た)べませんでした。",
        "english": "I did not eat breakfast."
      },
      {
        "japanese": "先週手紙を書きました。",
        "furigana": "先(せん)週(しゅう)手(て)紙(がみ)を書(か)きました。",
        "english": "I wrote a letter last week."
      }
    ]
  },
  {
    "grammar_id": "g_n5_025",
    "pattern": "〜ませんか",
    "meaning": "Won't you? (Polite Invitation)",
    "formation_rule": "Verb Stem + ませんか",
    "explanation": "Invites or proposes an activity politely, giving the listener easy room to decline.",
    "formality_level": "Polite Invitation",
    "common_pitfalls": "More polite than 〜ましょう because it sounds less presumptuous.",
    "category": "Invitations & Proposals",
    "example_sentences": [
      {
        "japanese": "いっしょにお茶を飲みませんか。",
        "furigana": "いっしょにお茶(ちゃ)を飲(の)みませんか。",
        "english": "Won't you have some tea with me?"
      },
      {
        "japanese": "今晩映画を見に行きませんか。",
        "furigana": "今(こん)晩(ばん)映(えい)画(が)を見(み)に行(い)きませんか。",
        "english": "Won't you go see a movie with me tonight?"
      },
      {
        "japanese": "明日京都へ行きませんか。",
        "furigana": "明(あ)日(した)京(きょう)都(と)へ行(い)きませんか。",
        "english": "Won't you go to Kyoto tomorrow?"
      }
    ]
  },
  {
    "grammar_id": "g_n5_026",
    "pattern": "〜ましょう",
    "meaning": "Let's do ~",
    "formation_rule": "Verb Stem + ましょう",
    "explanation": "Proposes an affirmative joint action enthusiastically, or accepts an invitation.",
    "formality_level": "Polite Proposal",
    "common_pitfalls": "Use when both parties already agree, or when making an energetic suggestion.",
    "category": "Invitations & Proposals",
    "example_sentences": [
      {
        "japanese": "ちょっと休みましょう。",
        "furigana": "ちょっと休(やす)みましょう。",
        "english": "Let's take a short rest."
      },
      {
        "japanese": "そろそろ帰りましょう。",
        "furigana": "そろそろ帰(かえ)りましょう。",
        "english": "Let's head home soon."
      },
      {
        "japanese": "写真を撮りましょう。",
        "furigana": "写(しゃ)真(しん)を撮(と)りましょう。",
        "english": "Let's take a photo."
      }
    ]
  },
  {
    "grammar_id": "g_n5_027",
    "pattern": "〜ましょうか",
    "meaning": "Shall I help? / Shall we do ~?",
    "formation_rule": "Verb Stem + ましょうか",
    "explanation": "Offers assistance (Shall I do it for you?) or checks mutual consensus (Shall we start?).",
    "formality_level": "Polite Offer",
    "common_pitfalls": "When offering help, if the other person agrees they usually reply 'お願いします'.",
    "category": "Invitations & Proposals",
    "example_sentences": [
      {
        "japanese": "窓を開けましょうか。",
        "furigana": "窓(まど)を開(あ)けましょうか。",
        "english": "Shall I open the window?"
      },
      {
        "japanese": "荷物を持ちましょうか。",
        "furigana": "荷(に)物(もつ)を持(も)ちましょうか。",
        "english": "Shall I carry your luggage?"
      },
      {
        "japanese": "会議を始めましょうか。",
        "furigana": "会(かい)議(ぎ)を始(はじ)めましょうか。",
        "english": "Shall we begin the meeting?"
      }
    ]
  },
  {
    "grammar_id": "g_n5_028",
    "pattern": "Verb-てください",
    "meaning": "Please do ~",
    "formation_rule": "Verb [Te-form] + ください",
    "explanation": "Polite standard request asking someone to perform an action.",
    "formality_level": "Polite Request",
    "common_pitfalls": "Never use てください toward a high-status superior in formal business; it is for general polite daily requests.",
    "category": "Te-form Usages",
    "example_sentences": [
      {
        "japanese": "ここに名前を書いてください。",
        "furigana": "ここに名(な)前(まえ)を書(か)いてください。",
        "english": "Please write your name here."
      },
      {
        "japanese": "ゆっくり話してください。",
        "furigana": "ゆっくり話(はな)してください。",
        "english": "Please speak slowly."
      },
      {
        "japanese": "本を読んでください。",
        "furigana": "本(ほん)を読(よ)んでください。",
        "english": "Please read the book."
      }
    ]
  },
  {
    "grammar_id": "g_n5_029",
    "pattern": "Verb-ています",
    "meaning": "Is doing (Progressive) / State of being",
    "formation_rule": "Verb [Te-form] + います",
    "explanation": "Represents an ongoing action in progress, or a continuous state resulting from a past change (married, living, knowing).",
    "formality_level": "Polite Progressive",
    "common_pitfalls": "結婚しています (is married), 知っています (knows), and 住んでいます (lives in) express ongoing states, not current actions.",
    "category": "Te-form Usages",
    "example_sentences": [
      {
        "japanese": "今日本語を勉強しています。",
        "furigana": "今(いま)日(に)本(ほん)語(ご)を勉(べん)強(きょう)しています。",
        "english": "I am studying Japanese right now."
      },
      {
        "japanese": "東京に住んでいます。",
        "furigana": "東(とう)京(きょう)に住(す)んでいます。",
        "english": "I live in Tokyo."
      },
      {
        "japanese": "雨が降っています。",
        "furigana": "雨(あめ)が降(ふ)っています。",
        "english": "It is raining."
      }
    ]
  },
  {
    "grammar_id": "g_n5_030",
    "pattern": "Verb-てもいいです",
    "meaning": "You may do ~ / May I do ~?",
    "formation_rule": "Verb [Te-form] + もいいです (か)",
    "explanation": "Gives permission, or asks for permission with か.",
    "formality_level": "Polite Permission",
    "common_pitfalls": "To answer affirmatively to 〜てもいいですか, say 'はい、いいですよ' or 'どうぞ'.",
    "category": "Te-form Usages",
    "example_sentences": [
      {
        "japanese": "ここで写真を撮ってもいいですか。",
        "furigana": "ここで写(しゃ)真(しん)を撮(と)ってもいいですか。",
        "english": "May I take photos here?"
      },
      {
        "japanese": "辞書を使ってもいいです。",
        "furigana": "辞(じ)書(しょ)を使(つか)ってもいいです。",
        "english": "You may use a dictionary."
      },
      {
        "japanese": "この席に座ってもいいですか。",
        "furigana": "この席(せき)に座(すわ)ってもいいですか。",
        "english": "May I sit in this seat?"
      }
    ]
  },
  {
    "grammar_id": "g_n5_031",
    "pattern": "Verb-てはいけません",
    "meaning": "You must not do ~ (Prohibition)",
    "formation_rule": "Verb [Te-form] + はいけません",
    "explanation": "Essential N5 grammar point for you must not do ~ (prohibition). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-てはいけません.",
    "category": "Te-form Usages",
    "example_sentences": [
      {
        "japanese": "ここでたばこを吸ってはいけません。",
        "furigana": "ここでたばこを吸(す)ってはいけません。",
        "english": "Example sentence for You must not do ~ (Prohibition)."
      },
      {
        "japanese": "毎日ここでたばこを吸ってはいけません。",
        "furigana": "毎(まい)日(にち)ここでたばこを吸(す)ってはいけません。",
        "english": "Daily application of You must not do ~ (Prohibition)."
      },
      {
        "japanese": "ぜひここでたばこを吸ってはいけません。",
        "furigana": "ぜひここでたばこを吸(す)ってはいけません。",
        "english": "Polite communicative use of You must not do ~ (Prohibition)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_032",
    "pattern": "Verb-てから",
    "meaning": "After doing ~",
    "formation_rule": "Verb [Te-form] + から",
    "explanation": "Essential N5 grammar point for after doing ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-てから.",
    "category": "Te-form Usages",
    "example_sentences": [
      {
        "japanese": "手を洗ってからご飯を食べます。",
        "furigana": "手(て)を洗(あら)ってからご飯(はん)を食(た)べます。",
        "english": "Example sentence for After doing ~."
      },
      {
        "japanese": "毎日手を洗ってからご飯を食べます。",
        "furigana": "毎(まい)日(にち)手(て)を洗(あら)ってからご飯(はん)を食(た)べます。",
        "english": "Daily application of After doing ~."
      },
      {
        "japanese": "ぜひ手を洗ってからご飯を食べます。",
        "furigana": "ぜひ手(て)を洗(あら)ってからご飯(はん)を食(た)べます。",
        "english": "Polite communicative use of After doing ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_033",
    "pattern": "Verb-ないでください",
    "meaning": "Please do not do ~",
    "formation_rule": "Verb [Nai-form] + でください",
    "explanation": "Essential N5 grammar point for please do not do ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-ないでください.",
    "category": "Nai-form Usages",
    "example_sentences": [
      {
        "japanese": "ここで写真を撮らないでください。",
        "furigana": "ここで写(しゃ)真(しん)を撮(と)らないでください。",
        "english": "Example sentence for Please do not do ~."
      },
      {
        "japanese": "毎日ここで写真を撮らないでください。",
        "furigana": "毎(まい)日(にち)ここで写(しゃ)真(しん)を撮(と)らないでください。",
        "english": "Daily application of Please do not do ~."
      },
      {
        "japanese": "ぜひここで写真を撮らないでください。",
        "furigana": "ぜひここで写(しゃ)真(しん)を撮(と)らないでください。",
        "english": "Polite communicative use of Please do not do ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_034",
    "pattern": "Verb-なければなりません",
    "meaning": "Must do ~ (Obligation)",
    "formation_rule": "Verb [Nai-form without い] + ければなりません",
    "explanation": "Essential N5 grammar point for must do ~ (obligation). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-なければなりません.",
    "category": "Obligation & Permission",
    "example_sentences": [
      {
        "japanese": "毎日薬を飲まなければなりません。",
        "furigana": "毎(まい)日(にち)薬(くすり)を飲(の)まなければなりません。",
        "english": "Example sentence for Must do ~ (Obligation)."
      },
      {
        "japanese": "毎日毎日薬を飲まなければなりません。",
        "furigana": "毎(まい)日(にち)毎(まい)日(にち)薬(くすり)を飲(の)まなければなりません。",
        "english": "Daily application of Must do ~ (Obligation)."
      },
      {
        "japanese": "ぜひ毎日薬を飲まなければなりません。",
        "furigana": "ぜひ毎(まい)日(にち)薬(くすり)を飲(の)まなければなりません。",
        "english": "Polite communicative use of Must do ~ (Obligation)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_035",
    "pattern": "Verb-なくてもいいです",
    "meaning": "Need not do ~ / Don't have to",
    "formation_rule": "Verb [Nai-form without い] + くてもいいです",
    "explanation": "Essential N5 grammar point for need not do ~ / don't have to. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-なくてもいいです.",
    "category": "Obligation & Permission",
    "example_sentences": [
      {
        "japanese": "明日は早く起きなくてもいいです。",
        "furigana": "明日(あした)は早(はや)く起(お)きなくてもいいです。",
        "english": "Example sentence for Need not do ~ / Don't have to."
      },
      {
        "japanese": "毎日明日は早く起きなくてもいいです。",
        "furigana": "毎(まい)日(にち)明日(あした)は早(はや)く起(お)きなくてもいいです。",
        "english": "Daily application of Need not do ~ / Don't have to."
      },
      {
        "japanese": "ぜひ明日は早く起きなくてもいいです。",
        "furigana": "ぜひ明日(あした)は早(はや)く起(お)きなくてもいいです。",
        "english": "Polite communicative use of Need not do ~ / Don't have to."
      }
    ]
  },
  {
    "grammar_id": "g_n5_036",
    "pattern": "Verb-たいです",
    "meaning": "Want to do ~ (Personal Desire)",
    "formation_rule": "Verb Stem + たいです",
    "explanation": "Essential N5 grammar point for want to do ~ (personal desire). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-たいです.",
    "category": "Desires",
    "example_sentences": [
      {
        "japanese": "日本へ行きたいです。",
        "furigana": "日(に)本(ほん)へ行(い)きたいです。",
        "english": "Example sentence for Want to do ~ (Personal Desire)."
      },
      {
        "japanese": "毎日日本へ行きたいです。",
        "furigana": "毎(まい)日(にち)日(に)本(ほん)へ行(い)きたいです。",
        "english": "Daily application of Want to do ~ (Personal Desire)."
      },
      {
        "japanese": "ぜひ日本へ行きたいです。",
        "furigana": "ぜひ日(に)本(ほん)へ行(い)きたいです。",
        "english": "Polite communicative use of Want to do ~ (Personal Desire)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_037",
    "pattern": "Verb-たくないです",
    "meaning": "Do not want to do ~",
    "formation_rule": "Verb Stem + たくないです",
    "explanation": "Essential N5 grammar point for do not want to do ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-たくないです.",
    "category": "Desires",
    "example_sentences": [
      {
        "japanese": "辛い料理は食べたくないです。",
        "furigana": "辛(から)い料(りょう)理(り)は食(た)べたくないです。",
        "english": "Example sentence for Do not want to do ~."
      },
      {
        "japanese": "毎日辛い料理は食べたくないです。",
        "furigana": "毎(まい)日(にち)辛(から)い料(りょう)理(り)は食(た)べたくないです。",
        "english": "Daily application of Do not want to do ~."
      },
      {
        "japanese": "ぜひ辛い料理は食べたくないです。",
        "furigana": "ぜひ辛(から)い料(りょう)理(り)は食(た)べたくないです。",
        "english": "Polite communicative use of Do not want to do ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_038",
    "pattern": "Noun が ほしいです",
    "meaning": "Want [an object]",
    "formation_rule": "Noun + が + ほしいです",
    "explanation": "Essential N5 grammar point for want [an object]. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Noun が ほしいです.",
    "category": "Desires",
    "example_sentences": [
      {
        "japanese": "新しいパソコンがほしいです。",
        "furigana": "新(あたら)しいパソコンがほしいです。",
        "english": "Example sentence for Want [an object]."
      },
      {
        "japanese": "毎日新しいパソコンがほしいです。",
        "furigana": "毎(まい)日(にち)新(あたら)しいパソコンがほしいです。",
        "english": "Daily application of Want [an object]."
      },
      {
        "japanese": "ぜひ新しいパソコンがほしいです。",
        "furigana": "ぜひ新(あたら)しいパソコンがほしいです。",
        "english": "Polite communicative use of Want [an object]."
      }
    ]
  },
  {
    "grammar_id": "g_n5_039",
    "pattern": "Verb[stem] に 行きます / 来ます",
    "meaning": "Go / Come in order to do ~",
    "formation_rule": "Verb Stem + に + 行きます/来ます",
    "explanation": "Essential N5 grammar point for go / come in order to do ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb[stem] に 行きます / 来ます.",
    "category": "Purpose of Movement",
    "example_sentences": [
      {
        "japanese": "図書館へ本を借りに行きます。",
        "furigana": "図(と)書(しょ)館(かん)へ本(ほん)を借(か)りに行(い)きます。",
        "english": "Example sentence for Go / Come in order to do ~."
      },
      {
        "japanese": "毎日図書館へ本を借りに行きます。",
        "furigana": "毎(まい)日(にち)図(と)書(しょ)館(かん)へ本(ほん)を借(か)りに行(い)きます。",
        "english": "Daily application of Go / Come in order to do ~."
      },
      {
        "japanese": "ぜひ図書館へ本を借りに行きます。",
        "furigana": "ぜひ図(と)書(しょ)館(かん)へ本(ほん)を借(か)りに行(い)きます。",
        "english": "Polite communicative use of Go / Come in order to do ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_040",
    "pattern": "Verb-たことがあります",
    "meaning": "Have the experience of doing ~",
    "formation_rule": "Verb [Ta-form] + ことがあります",
    "explanation": "Essential N5 grammar point for have the experience of doing ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-たことがあります.",
    "category": "Experience",
    "example_sentences": [
      {
        "japanese": "富士山に登ったことがあります。",
        "furigana": "富(ふ)士(じ)山(さん)に登(のぼ)ったことがあります。",
        "english": "Example sentence for Have the experience of doing ~."
      },
      {
        "japanese": "毎日富士山に登ったことがあります。",
        "furigana": "毎(まい)日(にち)富(ふ)士(じ)山(さん)に登(のぼ)ったことがあります。",
        "english": "Daily application of Have the experience of doing ~."
      },
      {
        "japanese": "ぜひ富士山に登ったことがあります。",
        "furigana": "ぜひ富(ふ)士(じ)山(さん)に登(のぼ)ったことがあります。",
        "english": "Polite communicative use of Have the experience of doing ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_041",
    "pattern": "Verb-たり、Verb-たりします",
    "meaning": "Do things like A and B",
    "formation_rule": "Verb [Ta-form] + り、Verb [Ta-form] + りします",
    "explanation": "Essential N5 grammar point for do things like a and b. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb-たり、Verb-たりします.",
    "category": "Listing Actions",
    "example_sentences": [
      {
        "japanese": "休みの日は本を読んだり、散歩したりします。",
        "furigana": "休(やす)みの日(ひ)は本(ほん)を読(よ)んだり、散(さん)歩(ぽ)したりします。",
        "english": "Example sentence for Do things like A and B."
      },
      {
        "japanese": "毎日休みの日は本を読んだり、散歩したりします。",
        "furigana": "毎(まい)日(にち)休(やす)みの日(ひ)は本(ほん)を読(よ)んだり、散(さん)歩(ぽ)したりします。",
        "english": "Daily application of Do things like A and B."
      },
      {
        "japanese": "ぜひ休みの日は本を読んだり、散歩したりします。",
        "furigana": "ぜひ休(やす)みの日(ひ)は本(ほん)を読(よ)んだり、散(さん)歩(ぽ)したりします。",
        "english": "Polite communicative use of Do things like A and B."
      }
    ]
  },
  {
    "grammar_id": "g_n5_042",
    "pattern": "い-Adj: 〜いです / 〜くないです",
    "meaning": "i-Adjective Present Positive & Negative",
    "formation_rule": "い-Adj + です / [drop い] + くないです",
    "explanation": "Essential N5 grammar point for i-adjective present positive & negative. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before い-Adj: 〜いです / 〜くないです.",
    "category": "Adjectives",
    "example_sentences": [
      {
        "japanese": "この本は面白いです。高くないです。",
        "furigana": "この本(ほん)は面(おも)白(しろ)いです。高(たか)くないです。",
        "english": "Example sentence for i-Adjective Present Positive & Negative."
      },
      {
        "japanese": "毎日この本は面白いです。高くないです。",
        "furigana": "毎(まい)日(にち)この本(ほん)は面(おも)白(しろ)いです。高(たか)くないです。",
        "english": "Daily application of i-Adjective Present Positive & Negative."
      },
      {
        "japanese": "ぜひこの本は面白いです。高くないです。",
        "furigana": "ぜひこの本(ほん)は面(おも)白(しろ)いです。高(たか)くないです。",
        "english": "Polite communicative use of i-Adjective Present Positive & Negative."
      }
    ]
  },
  {
    "grammar_id": "g_n5_043",
    "pattern": "い-Adj: 〜かったです / 〜くなかったです",
    "meaning": "i-Adjective Past Positive & Negative",
    "formation_rule": "い-Adj [drop い] + かったです / くなかったです",
    "explanation": "Essential N5 grammar point for i-adjective past positive & negative. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before い-Adj: 〜かったです / 〜くなかったです.",
    "category": "Adjectives",
    "example_sentences": [
      {
        "japanese": "昨日はとても寒かったです。",
        "furigana": "昨日(きのう)はとても寒(さむ)かったです。",
        "english": "Example sentence for i-Adjective Past Positive & Negative."
      },
      {
        "japanese": "毎日昨日はとても寒かったです。",
        "furigana": "毎(まい)日(にち)昨日(きのう)はとても寒(さむ)かったです。",
        "english": "Daily application of i-Adjective Past Positive & Negative."
      },
      {
        "japanese": "ぜひ昨日はとても寒かったです。",
        "furigana": "ぜひ昨日(きのう)はとても寒(さむ)かったです。",
        "english": "Polite communicative use of i-Adjective Past Positive & Negative."
      }
    ]
  },
  {
    "grammar_id": "g_n5_044",
    "pattern": "な-Adj: 〜です / 〜じゃありません",
    "meaning": "na-Adjective Present Positive & Negative",
    "formation_rule": "na-Adj stem + です / じゃありません",
    "explanation": "Essential N5 grammar point for na-adjective present positive & negative. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before な-Adj: 〜です / 〜じゃありません.",
    "category": "Adjectives",
    "example_sentences": [
      {
        "japanese": "この町は静かです。にぎやかじゃありません。",
        "furigana": "この町(まち)は静(しず)かです。にぎやかじゃありません。",
        "english": "Example sentence for na-Adjective Present Positive & Negative."
      },
      {
        "japanese": "毎日この町は静かです。にぎやかじゃありません。",
        "furigana": "毎(まい)日(にち)この町(まち)は静(しず)かです。にぎやかじゃありません。",
        "english": "Daily application of na-Adjective Present Positive & Negative."
      },
      {
        "japanese": "ぜひこの町は静かです。にぎやかじゃありません。",
        "furigana": "ぜひこの町(まち)は静(しず)かです。にぎやかじゃありません。",
        "english": "Polite communicative use of na-Adjective Present Positive & Negative."
      }
    ]
  },
  {
    "grammar_id": "g_n5_045",
    "pattern": "な-Adj: 〜でした / 〜じゃありませんでした",
    "meaning": "na-Adjective Past Positive & Negative",
    "formation_rule": "na-Adj stem + でした / じゃありませんでした",
    "explanation": "Essential N5 grammar point for na-adjective past positive & negative. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before な-Adj: 〜でした / 〜じゃありませんでした.",
    "category": "Adjectives",
    "example_sentences": [
      {
        "japanese": "昨日は暇でした。有名じゃありませんでした。",
        "furigana": "昨日(きのう)は暇(ひま)でした。有(ゆう)名(めい)じゃありませんでした。",
        "english": "Example sentence for na-Adjective Past Positive & Negative."
      },
      {
        "japanese": "毎日昨日は暇でした。有名じゃありませんでした。",
        "furigana": "毎(まい)日(にち)昨日(きのう)は暇(ひま)でした。有(ゆう)名(めい)じゃありませんでした。",
        "english": "Daily application of na-Adjective Past Positive & Negative."
      },
      {
        "japanese": "ぜひ昨日は暇でした。有名じゃありませんでした。",
        "furigana": "ぜひ昨日(きのう)は暇(ひま)でした。有(ゆう)名(めい)じゃありませんでした。",
        "english": "Polite communicative use of na-Adjective Past Positive & Negative."
      }
    ]
  },
  {
    "grammar_id": "g_n5_046",
    "pattern": "い-Adj + くて",
    "meaning": "Connecting i-Adjectives (and, so)",
    "formation_rule": "い-Adj [drop い] + くて",
    "explanation": "Essential N5 grammar point for connecting i-adjectives (and, so). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before い-Adj + くて.",
    "category": "Connecting Adjectives",
    "example_sentences": [
      {
        "japanese": "安くて美味しい料理です。",
        "furigana": "安(やす)くて美味(おい)しい料(りょう)理(り)です。",
        "english": "Example sentence for Connecting i-Adjectives (and, so)."
      },
      {
        "japanese": "毎日安くて美味しい料理です。",
        "furigana": "毎(まい)日(にち)安(やす)くて美味(おい)しい料(りょう)理(り)です。",
        "english": "Daily application of Connecting i-Adjectives (and, so)."
      },
      {
        "japanese": "ぜひ安くて美味しい料理です。",
        "furigana": "ぜひ安(やす)くて美味(おい)しい料(りょう)理(り)です。",
        "english": "Polite communicative use of Connecting i-Adjectives (and, so)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_047",
    "pattern": "な-Adj + で",
    "meaning": "Connecting na-Adjectives (and)",
    "formation_rule": "na-Adj stem + で",
    "explanation": "Essential N5 grammar point for connecting na-adjectives (and). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before な-Adj + で.",
    "category": "Connecting Adjectives",
    "example_sentences": [
      {
        "japanese": "親切で優しい人です。",
        "furigana": "親(しん)切(せつ)で優(やさ)しい人(ひと)です。",
        "english": "Example sentence for Connecting na-Adjectives (and)."
      },
      {
        "japanese": "毎日親切で優しい人です。",
        "furigana": "毎(まい)日(にち)親(しん)切(せつ)で優(やさ)しい人(ひと)です。",
        "english": "Daily application of Connecting na-Adjectives (and)."
      },
      {
        "japanese": "ぜひ親切で優しい人です。",
        "furigana": "ぜひ親(しん)切(せつ)で優(やさ)しい人(ひと)です。",
        "english": "Polite communicative use of Connecting na-Adjectives (and)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_048",
    "pattern": "い-Adj + く なります",
    "meaning": "Becoming ~ (i-adjective change of state)",
    "formation_rule": "い-Adj [drop い] + くなります",
    "explanation": "Essential N5 grammar point for becoming ~ (i-adjective change of state). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before い-Adj + く なります.",
    "category": "Change of State",
    "example_sentences": [
      {
        "japanese": "春になって、暖かくなりました。",
        "furigana": "春(はる)になって、暖(あたた)かくなりました。",
        "english": "Example sentence for Becoming ~ (i-adjective change of state)."
      },
      {
        "japanese": "毎日春になって、暖かくなりました。",
        "furigana": "毎(まい)日(にち)春(はる)になって、暖(あたた)かくなりました。",
        "english": "Daily application of Becoming ~ (i-adjective change of state)."
      },
      {
        "japanese": "ぜひ春になって、暖かくなりました。",
        "furigana": "ぜひ春(はる)になって、暖(あたた)かくなりました。",
        "english": "Polite communicative use of Becoming ~ (i-adjective change of state)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_049",
    "pattern": "な-Adj / Noun + に なります",
    "meaning": "Becoming ~ (na-adj / noun change of state)",
    "formation_rule": "na-Adj stem / Noun + になります",
    "explanation": "Essential N5 grammar point for becoming ~ (na-adj / noun change of state). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before な-Adj / Noun + に なります.",
    "category": "Change of State",
    "example_sentences": [
      {
        "japanese": "将来医者になりたいです。",
        "furigana": "将(しょう)来(らい)医(い)者(しゃ)になりたいです。",
        "english": "Example sentence for Becoming ~ (na-adj / noun change of state)."
      },
      {
        "japanese": "毎日将来医者になりたいです。",
        "furigana": "毎(まい)日(にち)将(しょう)来(らい)医(い)者(しゃ)になりたいです。",
        "english": "Daily application of Becoming ~ (na-adj / noun change of state)."
      },
      {
        "japanese": "ぜひ将来医者になりたいです。",
        "furigana": "ぜひ将(しょう)来(らい)医(い)者(しゃ)になりたいです。",
        "english": "Polite communicative use of Becoming ~ (na-adj / noun change of state)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_050",
    "pattern": "Noun が 好きです / 嫌いです",
    "meaning": "Like / Dislike [Noun]",
    "formation_rule": "Noun + が + 好きです / 嫌いです",
    "explanation": "Essential N5 grammar point for like / dislike [noun]. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Noun が 好きです / 嫌いです.",
    "category": "Preferences & Abilities",
    "example_sentences": [
      {
        "japanese": "わたしは猫が好きです。",
        "furigana": "わたしは猫(ねこ)が好(す)きです。",
        "english": "Example sentence for Like / Dislike [Noun]."
      },
      {
        "japanese": "毎日わたしは猫が好きです。",
        "furigana": "毎(まい)日(にち)わたしは猫(ねこ)が好(す)きです。",
        "english": "Daily application of Like / Dislike [Noun]."
      },
      {
        "japanese": "ぜひわたしは猫が好きです。",
        "furigana": "ぜひわたしは猫(ねこ)が好(す)きです。",
        "english": "Polite communicative use of Like / Dislike [Noun]."
      }
    ]
  },
  {
    "grammar_id": "g_n5_051",
    "pattern": "Noun が 上手です / 下手です",
    "meaning": "Skilled at / Poor at [Noun]",
    "formation_rule": "Noun + が + 上手です / 下手です",
    "explanation": "Essential N5 grammar point for skilled at / poor at [noun]. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Noun が 上手です / 下手です.",
    "category": "Preferences & Abilities",
    "example_sentences": [
      {
        "japanese": "田中さんはテニスが上手です。",
        "furigana": "田(た)中(なか)さんはテニスが上(じょう)手(ず)です。",
        "english": "Example sentence for Skilled at / Poor at [Noun]."
      },
      {
        "japanese": "毎日田中さんはテニスが上手です。",
        "furigana": "毎(まい)日(にち)田(た)中(なか)さんはテニスが上(じょう)手(ず)です。",
        "english": "Daily application of Skilled at / Poor at [Noun]."
      },
      {
        "japanese": "ぜひ田中さんはテニスが上手です。",
        "furigana": "ぜひ田(た)中(なか)さんはテニスが上(じょう)手(ず)です。",
        "english": "Polite communicative use of Skilled at / Poor at [Noun]."
      }
    ]
  },
  {
    "grammar_id": "g_n5_052",
    "pattern": "Noun が わかります / できます",
    "meaning": "Understand / Can do [Noun]",
    "formation_rule": "Noun + が + わかります / できます",
    "explanation": "Essential N5 grammar point for understand / can do [noun]. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Noun が わかります / できます.",
    "category": "Preferences & Abilities",
    "example_sentences": [
      {
        "japanese": "日本語が少しわかります。",
        "furigana": "日(に)本(ほん)語(ご)が少(すこ)しわかります。",
        "english": "Example sentence for Understand / Can do [Noun]."
      },
      {
        "japanese": "毎日日本語が少しわかります。",
        "furigana": "毎(まい)日(にち)日(に)本(ほん)語(ご)が少(すこ)しわかります。",
        "english": "Daily application of Understand / Can do [Noun]."
      },
      {
        "japanese": "ぜひ日本語が少しわかります。",
        "furigana": "ぜひ日(に)本(ほん)語(ご)が少(すこ)しわかります。",
        "english": "Polite communicative use of Understand / Can do [Noun]."
      }
    ]
  },
  {
    "grammar_id": "g_n5_053",
    "pattern": "〜より〜のほうが",
    "meaning": "A is more [Adj] than B (Comparison)",
    "formation_rule": "Noun B + より + Noun A + のほうが + Adj",
    "explanation": "Essential N5 grammar point for a is more [adj] than b (comparison). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜より〜のほうが.",
    "category": "Comparisons",
    "example_sentences": [
      {
        "japanese": "電車より新幹線のほうが速いです。",
        "furigana": "電(でん)車(しゃ)より新(しん)幹(かん)線(せん)のほうが速(はや)いです。",
        "english": "Example sentence for A is more [Adj] than B (Comparison)."
      },
      {
        "japanese": "毎日電車より新幹線のほうが速いです。",
        "furigana": "毎(まい)日(にち)電(でん)車(しゃ)より新(しん)幹(かん)線(せん)のほうが速(はや)いです。",
        "english": "Daily application of A is more [Adj] than B (Comparison)."
      },
      {
        "japanese": "ぜひ電車より新幹線のほうが速いです。",
        "furigana": "ぜひ電(でん)車(しゃ)より新(しん)幹(かん)線(せん)のほうが速(はや)いです。",
        "english": "Polite communicative use of A is more [Adj] than B (Comparison)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_054",
    "pattern": "〜の中で〜が一番",
    "meaning": "Among [Category], [Noun] is the most (Superlative)",
    "formation_rule": "Category + の中で + Noun + が一番 + Adj",
    "explanation": "Essential N5 grammar point for among [category], [noun] is the most (superlative). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜の中で〜が一番.",
    "category": "Comparisons",
    "example_sentences": [
      {
        "japanese": "果物の中でりんごが一番好きです。",
        "furigana": "果物(くだもの)の中(なか)でりんごが一(いち)番(ばん)好(す)きです。",
        "english": "Example sentence for Among [Category], [Noun] is the most (Superlative)."
      },
      {
        "japanese": "毎日果物の中でりんごが一番好きです。",
        "furigana": "毎(まい)日(にち)果物(くだもの)の中(なか)でりんごが一(いち)番(ばん)好(す)きです。",
        "english": "Daily application of Among [Category], [Noun] is the most (Superlative)."
      },
      {
        "japanese": "ぜひ果物の中でりんごが一番好きです。",
        "furigana": "ぜひ果物(くだもの)の中(なか)でりんごが一(いち)番(ばん)好(す)きです。",
        "english": "Polite communicative use of Among [Category], [Noun] is the most (Superlative)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_055",
    "pattern": "〜と〜とどちらが",
    "meaning": "Between A and B, which is more ~?",
    "formation_rule": "Noun A + と + Noun B + と + どちらが + Adj",
    "explanation": "Essential N5 grammar point for between a and b, which is more ~?. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜と〜とどちらが.",
    "category": "Comparisons",
    "example_sentences": [
      {
        "japanese": "肉と魚とどちらが好きですか。",
        "furigana": "肉(にく)と魚(さかな)とどちらが好(す)きですか。",
        "english": "Example sentence for Between A and B, which is more ~?."
      },
      {
        "japanese": "毎日肉と魚とどちらが好きですか。",
        "furigana": "毎(まい)日(にち)肉(にく)と魚(さかな)とどちらが好(す)きですか。",
        "english": "Daily application of Between A and B, which is more ~?."
      },
      {
        "japanese": "ぜひ肉と魚とどちらが好きですか。",
        "furigana": "ぜひ肉(にく)と魚(さかな)とどちらが好(す)きですか。",
        "english": "Polite communicative use of Between A and B, which is more ~?."
      }
    ]
  },
  {
    "grammar_id": "g_n5_056",
    "pattern": "もう + Verb-ました",
    "meaning": "Already done ~",
    "formation_rule": "もう + Verb [Past / ました]",
    "explanation": "Essential N5 grammar point for already done ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before もう + Verb-ました.",
    "category": "Aspect & Completion",
    "example_sentences": [
      {
        "japanese": "もう宿題を終わりました。",
        "furigana": "もう宿(しゅく)題(だい)を終(お)わりました。",
        "english": "Example sentence for Already done ~."
      },
      {
        "japanese": "毎日もう宿題を終わりました。",
        "furigana": "毎(まい)日(にち)もう宿(しゅく)題(だい)を終(お)わりました。",
        "english": "Daily application of Already done ~."
      },
      {
        "japanese": "ぜひもう宿題を終わりました。",
        "furigana": "ぜひもう宿(しゅく)題(だい)を終(お)わりました。",
        "english": "Polite communicative use of Already done ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_057",
    "pattern": "まだ + Verb-ていません",
    "meaning": "Have not yet done ~",
    "formation_rule": "まだ + Verb [Te-form] + いません",
    "explanation": "Essential N5 grammar point for have not yet done ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before まだ + Verb-ていません.",
    "category": "Aspect & Completion",
    "example_sentences": [
      {
        "japanese": "まだ昼ご飯を食べていません。",
        "furigana": "まだ昼(ひる)ご飯(はん)を食(た)べていません。",
        "english": "Example sentence for Have not yet done ~."
      },
      {
        "japanese": "毎日まだ昼ご飯を食べていません。",
        "furigana": "毎(まい)日(にち)まだ昼(ひる)ご飯(はん)を食(た)べていません。",
        "english": "Daily application of Have not yet done ~."
      },
      {
        "japanese": "ぜひまだ昼ご飯を食べていません。",
        "furigana": "ぜひまだ昼(ひる)ご飯(はん)を食(た)べていません。",
        "english": "Polite communicative use of Have not yet done ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_058",
    "pattern": "〜まえに",
    "meaning": "Before doing [Verb] / Before [Noun]",
    "formation_rule": "Verb [Dict form] + まえに / Noun + の + まえに",
    "explanation": "Essential N5 grammar point for before doing [verb] / before [noun]. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜まえに.",
    "category": "Time & Sequence",
    "example_sentences": [
      {
        "japanese": "寝るまえに日記を書きます。",
        "furigana": "寝(ね)るまえに日(にっ)記(き)を書(か)きます。",
        "english": "Example sentence for Before doing [Verb] / Before [Noun]."
      },
      {
        "japanese": "毎日寝るまえに日記を書きます。",
        "furigana": "毎(まい)日(にち)寝(ね)るまえに日(にっ)記(き)を書(か)きます。",
        "english": "Daily application of Before doing [Verb] / Before [Noun]."
      },
      {
        "japanese": "ぜひ寝るまえに日記を書きます。",
        "furigana": "ぜひ寝(ね)るまえに日(にっ)記(き)を書(か)きます。",
        "english": "Polite communicative use of Before doing [Verb] / Before [Noun]."
      }
    ]
  },
  {
    "grammar_id": "g_n5_059",
    "pattern": "〜あとで",
    "meaning": "After doing [Verb] / After [Noun]",
    "formation_rule": "Verb [Ta-form] + あとで / Noun + の + あとで",
    "explanation": "Essential N5 grammar point for after doing [verb] / after [noun]. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜あとで.",
    "category": "Time & Sequence",
    "example_sentences": [
      {
        "japanese": "ご飯を食べたあとで散歩します。",
        "furigana": "ご飯(はん)を食(た)べたあとで散(さん)歩(ぽ)します。",
        "english": "Example sentence for After doing [Verb] / After [Noun]."
      },
      {
        "japanese": "毎日ご飯を食べたあとで散歩します。",
        "furigana": "毎(まい)日(にち)ご飯(はん)を食(た)べたあとで散(さん)歩(ぽ)します。",
        "english": "Daily application of After doing [Verb] / After [Noun]."
      },
      {
        "japanese": "ぜひご飯を食べたあとで散歩します。",
        "furigana": "ぜひご飯(はん)を食(た)べたあとで散(さん)歩(ぽ)します。",
        "english": "Polite communicative use of After doing [Verb] / After [Noun]."
      }
    ]
  },
  {
    "grammar_id": "g_n5_060",
    "pattern": "〜とき",
    "meaning": "When ~ / At the time when ~",
    "formation_rule": "Plain form / Noun + の + とき",
    "explanation": "Essential N5 grammar point for when ~ / at the time when ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜とき.",
    "category": "Time & Sequence",
    "example_sentences": [
      {
        "japanese": "暇なとき、音楽を聞きます。",
        "furigana": "暇(ひま)なとき、音(おん)楽(がく)を聞(き)きます。",
        "english": "Example sentence for When ~ / At the time when ~."
      },
      {
        "japanese": "毎日暇なとき、音楽を聞きます。",
        "furigana": "毎(まい)日(にち)暇(ひま)なとき、音(おん)楽(がく)を聞(き)きます。",
        "english": "Daily application of When ~ / At the time when ~."
      },
      {
        "japanese": "ぜひ暇なとき、音楽を聞きます。",
        "furigana": "ぜひ暇(ひま)なとき、音(おん)楽(がく)を聞(き)きます。",
        "english": "Polite communicative use of When ~ / At the time when ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_061",
    "pattern": "〜から (Reason)",
    "meaning": "Because / Since (Subjective reason)",
    "formation_rule": "Clause + から",
    "explanation": "Essential N5 grammar point for because / since (subjective reason). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜から (Reason).",
    "category": "Reasons & Causes",
    "example_sentences": [
      {
        "japanese": "時間がないから急ぎましょう。",
        "furigana": "時(じ)間(かん)がないから急(いそ)ぎましょう。",
        "english": "Example sentence for Because / Since (Subjective reason)."
      },
      {
        "japanese": "毎日時間がないから急ぎましょう。",
        "furigana": "毎(まい)日(にち)時(じ)間(かん)がないから急(いそ)ぎましょう。",
        "english": "Daily application of Because / Since (Subjective reason)."
      },
      {
        "japanese": "ぜひ時間がないから急ぎましょう。",
        "furigana": "ぜひ時(じ)間(かん)がないから急(いそ)ぎましょう。",
        "english": "Polite communicative use of Because / Since (Subjective reason)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_062",
    "pattern": "〜ので",
    "meaning": "Because / Since (Polite, objective reason)",
    "formation_rule": "Clause (Plain / な for na-adj) + ので",
    "explanation": "Essential N5 grammar point for because / since (polite, objective reason). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜ので.",
    "category": "Reasons & Causes",
    "example_sentences": [
      {
        "japanese": "雨が降っているので傘を持っていきます。",
        "furigana": "雨(あめ)が降(ふ)っているので傘(かさ)を持(も)っていきます。",
        "english": "Example sentence for Because / Since (Polite, objective reason)."
      },
      {
        "japanese": "毎日雨が降っているので傘を持っていきます。",
        "furigana": "毎(まい)日(にち)雨(あめ)が降(ふ)っているので傘(かさ)を持(も)っていきます。",
        "english": "Daily application of Because / Since (Polite, objective reason)."
      },
      {
        "japanese": "ぜひ雨が降っているので傘を持っていきます。",
        "furigana": "ぜひ雨(あめ)が降(ふ)っているので傘(かさ)を持(も)っていきます。",
        "english": "Polite communicative use of Because / Since (Polite, objective reason)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_063",
    "pattern": "〜が (Conjunction)",
    "meaning": "But, however (Formal / Polite)",
    "formation_rule": "Sentence + が",
    "explanation": "Essential N5 grammar point for but, however (formal / polite). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜が (Conjunction).",
    "category": "Conjunctions",
    "example_sentences": [
      {
        "japanese": "日本の食べ物は美味しいですが、高いです。",
        "furigana": "日(に)本(ほん)の食(た)べ物(もの)は美味(おい)しいですが、高(たか)いです。",
        "english": "Example sentence for But, however (Formal / Polite)."
      },
      {
        "japanese": "毎日日本の食べ物は美味しいですが、高いです。",
        "furigana": "毎(まい)日(にち)日(に)本(ほん)の食(た)べ物(もの)は美味(おい)しいですが、高(たか)いです。",
        "english": "Daily application of But, however (Formal / Polite)."
      },
      {
        "japanese": "ぜひ日本の食べ物は美味しいですが、高いです。",
        "furigana": "ぜひ日(に)本(ほん)の食(た)べ物(もの)は美味(おい)しいですが、高(たか)いです。",
        "english": "Polite communicative use of But, however (Formal / Polite)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_064",
    "pattern": "〜けど / けれども",
    "meaning": "Although / But (Conversational)",
    "formation_rule": "Sentence + けど",
    "explanation": "Essential N5 grammar point for although / but (conversational). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜けど / けれども.",
    "category": "Conjunctions",
    "example_sentences": [
      {
        "japanese": "行きたいですけど、忙しいです。",
        "furigana": "行(い)きたいですけど、忙(いそが)しいです。",
        "english": "Example sentence for Although / But (Conversational)."
      },
      {
        "japanese": "毎日行きたいですけど、忙しいです。",
        "furigana": "毎(まい)日(にち)行(い)きたいですけど、忙(いそが)しいです。",
        "english": "Daily application of Although / But (Conversational)."
      },
      {
        "japanese": "ぜひ行きたいですけど、忙しいです。",
        "furigana": "ぜひ行(い)きたいですけど、忙(いそが)しいです。",
        "english": "Polite communicative use of Although / But (Conversational)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_065",
    "pattern": "Verb[dict] ことができます",
    "meaning": "Can do ~ (Potential Ability)",
    "formation_rule": "Verb [Dict form] + ことができます",
    "explanation": "Essential N5 grammar point for can do ~ (potential ability). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb[dict] ことができます.",
    "category": "Potential & Ability",
    "example_sentences": [
      {
        "japanese": "漢字を百個書くことができます。",
        "furigana": "漢(かん)字(じ)を百(ひゃっ)個(こ)書(か)くことができます。",
        "english": "Example sentence for Can do ~ (Potential Ability)."
      },
      {
        "japanese": "毎日漢字を百個書くことができます。",
        "furigana": "毎(まい)日(にち)漢(かん)字(じ)を百(ひゃっ)個(こ)書(か)くことができます。",
        "english": "Daily application of Can do ~ (Potential Ability)."
      },
      {
        "japanese": "ぜひ漢字を百個書くことができます。",
        "furigana": "ぜひ漢(かん)字(じ)を百(ひゃっ)個(こ)書(か)くことができます。",
        "english": "Polite communicative use of Can do ~ (Potential Ability)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_066",
    "pattern": "Noun / Verb[dict] こと",
    "meaning": "Nominalization (The act of doing)",
    "formation_rule": "Verb [Dict form] + こと",
    "explanation": "Essential N5 grammar point for nominalization (the act of doing). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Noun / Verb[dict] こと.",
    "category": "Nominalization",
    "example_sentences": [
      {
        "japanese": "わたしの趣味は歌を歌うことです。",
        "furigana": "わたしの趣(しゅ)味(み)は歌(うた)を歌(うた)うことです。",
        "english": "Example sentence for Nominalization (The act of doing)."
      },
      {
        "japanese": "毎日わたしの趣味は歌を歌うことです。",
        "furigana": "毎(まい)日(にち)わたしの趣(しゅ)味(み)は歌(うた)を歌(うた)うことです。",
        "english": "Daily application of Nominalization (The act of doing)."
      },
      {
        "japanese": "ぜひわたしの趣味は歌を歌うことです。",
        "furigana": "ぜひわたしの趣(しゅ)味(み)は歌(うた)を歌(うた)うことです。",
        "english": "Polite communicative use of Nominalization (The act of doing)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_067",
    "pattern": "〜でしょう / だろう",
    "meaning": "Probably / Right? (Conjecture)",
    "formation_rule": "Plain form / Noun + でしょう",
    "explanation": "Essential N5 grammar point for probably / right? (conjecture). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜でしょう / だろう.",
    "category": "Conjecture",
    "example_sentences": [
      {
        "japanese": "明日は雨が降るでしょう。",
        "furigana": "明日(あした)は雨(あめ)が降(ふ)るでしょう。",
        "english": "Example sentence for Probably / Right? (Conjecture)."
      },
      {
        "japanese": "毎日明日は雨が降るでしょう。",
        "furigana": "毎(まい)日(にち)明日(あした)は雨(あめ)が降(ふ)るでしょう。",
        "english": "Daily application of Probably / Right? (Conjecture)."
      },
      {
        "japanese": "ぜひ明日は雨が降るでしょう。",
        "furigana": "ぜひ明日(あした)は雨(あめ)が降(ふ)るでしょう。",
        "english": "Polite communicative use of Probably / Right? (Conjecture)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_068",
    "pattern": "〜とおもいます",
    "meaning": "I think that ~ (Opinion)",
    "formation_rule": "Plain form clause + とおもいます",
    "explanation": "Essential N5 grammar point for i think that ~ (opinion). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜とおもいます.",
    "category": "Quotes & Opinions",
    "example_sentences": [
      {
        "japanese": "この映画は面白いとおもいます。",
        "furigana": "この映(えい)画(が)は面(おも)白(しろ)いとおもいます。",
        "english": "Example sentence for I think that ~ (Opinion)."
      },
      {
        "japanese": "毎日この映画は面白いとおもいます。",
        "furigana": "毎(まい)日(にち)この映(えい)画(が)は面(おも)白(しろ)いとおもいます。",
        "english": "Daily application of I think that ~ (Opinion)."
      },
      {
        "japanese": "ぜひこの映画は面白いとおもいます。",
        "furigana": "ぜひこの映(えい)画(が)は面(おも)白(しろ)いとおもいます。",
        "english": "Polite communicative use of I think that ~ (Opinion)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_069",
    "pattern": "〜といいました",
    "meaning": "Said that ~ (Quotation)",
    "formation_rule": "Plain form clause + といいました",
    "explanation": "Essential N5 grammar point for said that ~ (quotation). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜といいました.",
    "category": "Quotes & Opinions",
    "example_sentences": [
      {
        "japanese": "先生は明日テストがあると言いました。",
        "furigana": "先(せん)生(せい)は明日(あした)テストがあると言(い)いました。",
        "english": "Example sentence for Said that ~ (Quotation)."
      },
      {
        "japanese": "毎日先生は明日テストがあると言いました。",
        "furigana": "毎(まい)日(にち)先(せん)生(せい)は明日(あした)テストがあると言(い)いました。",
        "english": "Daily application of Said that ~ (Quotation)."
      },
      {
        "japanese": "ぜひ先生は明日テストがあると言いました。",
        "furigana": "ぜひ先(せん)生(せい)は明日(あした)テストがあると言(い)いました。",
        "english": "Polite communicative use of Said that ~ (Quotation)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_070",
    "pattern": "〜ね (Particle)",
    "meaning": "Isn't it? (Seeking agreement)",
    "formation_rule": "Sentence + ね",
    "explanation": "Essential N5 grammar point for isn't it? (seeking agreement). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜ね (Particle).",
    "category": "Sentence Particles",
    "example_sentences": [
      {
        "japanese": "今日はいい天気ですね。",
        "furigana": "今日(きょう)はいい天(てん)気(き)ですね。",
        "english": "Example sentence for Isn't it? (Seeking agreement)."
      },
      {
        "japanese": "毎日今日はいい天気ですね。",
        "furigana": "毎(まい)日(にち)今日(きょう)はいい天(てん)気(き)ですね。",
        "english": "Daily application of Isn't it? (Seeking agreement)."
      },
      {
        "japanese": "ぜひ今日はいい天気ですね。",
        "furigana": "ぜひ今日(きょう)はいい天(てん)気(き)ですね。",
        "english": "Polite communicative use of Isn't it? (Seeking agreement)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_071",
    "pattern": "〜よ (Particle)",
    "meaning": "You know / Informing (Emphasis)",
    "formation_rule": "Sentence + よ",
    "explanation": "Essential N5 grammar point for you know / informing (emphasis). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜よ (Particle).",
    "category": "Sentence Particles",
    "example_sentences": [
      {
        "japanese": "あの店のパンは美味しいですよ。",
        "furigana": "あの店(みせ)のパンは美味(おい)しいですよ。",
        "english": "Example sentence for You know / Informing (Emphasis)."
      },
      {
        "japanese": "毎日あの店のパンは美味しいですよ。",
        "furigana": "毎(まい)日(にち)あの店(みせ)のパンは美味(おい)しいですよ。",
        "english": "Daily application of You know / Informing (Emphasis)."
      },
      {
        "japanese": "ぜひあの店のパンは美味しいですよ。",
        "furigana": "ぜひあの店(みせ)のパンは美味(おい)しいですよ。",
        "english": "Polite communicative use of You know / Informing (Emphasis)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_072",
    "pattern": "〜よね (Particle)",
    "meaning": "Right? (Confirming mutual knowledge)",
    "formation_rule": "Sentence + よね",
    "explanation": "Essential N5 grammar point for right? (confirming mutual knowledge). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜よね (Particle).",
    "category": "Sentence Particles",
    "example_sentences": [
      {
        "japanese": "明日は休みですよね。",
        "furigana": "明日(あした)は休(やす)みですよね。",
        "english": "Example sentence for Right? (Confirming mutual knowledge)."
      },
      {
        "japanese": "毎日明日は休みですよね。",
        "furigana": "毎(まい)日(にち)明日(あした)は休(やす)みですよね。",
        "english": "Daily application of Right? (Confirming mutual knowledge)."
      },
      {
        "japanese": "ぜひ明日は休みですよね。",
        "furigana": "ぜひ明日(あした)は休(やす)みですよね。",
        "english": "Polite communicative use of Right? (Confirming mutual knowledge)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_073",
    "pattern": "〜や (Particle)",
    "meaning": "And (Non-exhaustive listing of nouns)",
    "formation_rule": "Noun A + や + Noun B",
    "explanation": "Essential N5 grammar point for and (non-exhaustive listing of nouns). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜や (Particle).",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "かばんの中に財布や携帯があります。",
        "furigana": "かばんの中(なか)に財(さい)布(ふ)や携(けい)帯(たい)があります。",
        "english": "Example sentence for And (Non-exhaustive listing of nouns)."
      },
      {
        "japanese": "毎日かばんの中に財布や携帯があります。",
        "furigana": "毎(まい)日(にち)かばんの中(なか)に財(さい)布(ふ)や携(けい)帯(たい)があります。",
        "english": "Daily application of And (Non-exhaustive listing of nouns)."
      },
      {
        "japanese": "ぜひかばんの中に財布や携帯があります。",
        "furigana": "ぜひかばんの中(なか)に財(さい)布(ふ)や携(けい)帯(たい)があります。",
        "english": "Polite communicative use of And (Non-exhaustive listing of nouns)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_074",
    "pattern": "〜など",
    "meaning": "Etc., and so on",
    "formation_rule": "Noun + など",
    "explanation": "Essential N5 grammar point for etc., and so on. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜など.",
    "category": "Particles",
    "example_sentences": [
      {
        "japanese": "りんごやみかんなどを買いました。",
        "furigana": "りんごやみかんなどを買(か)いました。",
        "english": "Example sentence for Etc., and so on."
      },
      {
        "japanese": "毎日りんごやみかんなどを買いました。",
        "furigana": "毎(まい)日(にち)りんごやみかんなどを買(か)いました。",
        "english": "Daily application of Etc., and so on."
      },
      {
        "japanese": "ぜひりんごやみかんなどを買いました。",
        "furigana": "ぜひりんごやみかんなどを買(か)いました。",
        "english": "Polite communicative use of Etc., and so on."
      }
    ]
  },
  {
    "grammar_id": "g_n5_075",
    "pattern": "〜だけ",
    "meaning": "Only, just",
    "formation_rule": "Noun / Counter + だけ",
    "explanation": "Essential N5 grammar point for only, just. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜だけ.",
    "category": "Quantifiers & Limits",
    "example_sentences": [
      {
        "japanese": "十分だけ休みましょう。",
        "furigana": "十(じゅっ)分(ぷん)だけ休(やす)みましょう。",
        "english": "Example sentence for Only, just."
      },
      {
        "japanese": "毎日十分だけ休みましょう。",
        "furigana": "毎(まい)日(にち)十(じゅっ)分(ぷん)だけ休(やす)みましょう。",
        "english": "Daily application of Only, just."
      },
      {
        "japanese": "ぜひ十分だけ休みましょう。",
        "furigana": "ぜひ十(じゅっ)分(ぷん)だけ休(やす)みましょう。",
        "english": "Polite communicative use of Only, just."
      }
    ]
  },
  {
    "grammar_id": "g_n5_076",
    "pattern": "〜しか〜ない",
    "meaning": "Only, nothing but (Takes negative verb)",
    "formation_rule": "Noun + しか + Negative Verb",
    "explanation": "Essential N5 grammar point for only, nothing but (takes negative verb). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜しか〜ない.",
    "category": "Quantifiers & Limits",
    "example_sentences": [
      {
        "japanese": "財布に千円しかありません。",
        "furigana": "財(さい)布(ふ)に千(せん)円(えん)しかありません。",
        "english": "Example sentence for Only, nothing but (Takes negative verb)."
      },
      {
        "japanese": "毎日財布に千円しかありません。",
        "furigana": "毎(まい)日(にち)財(さい)布(ふ)に千(せん)円(えん)しかありません。",
        "english": "Daily application of Only, nothing but (Takes negative verb)."
      },
      {
        "japanese": "ぜひ財布に千円しかありません。",
        "furigana": "ぜひ財(さい)布(ふ)に千(せん)円(えん)しかありません。",
        "english": "Polite communicative use of Only, nothing but (Takes negative verb)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_077",
    "pattern": "〜くらい / ぐらい",
    "meaning": "Approximately, about (Quantity, duration)",
    "formation_rule": "Quantity / Duration + ぐらい",
    "explanation": "Essential N5 grammar point for approximately, about (quantity, duration). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜くらい / ぐらい.",
    "category": "Quantifiers & Limits",
    "example_sentences": [
      {
        "japanese": "駅まで歩いて十五分ぐらいです。",
        "furigana": "駅(えき)まで歩(ある)いて十(じゅう)五(ご)分(ふん)ぐらいです。",
        "english": "Example sentence for Approximately, about (Quantity, duration)."
      },
      {
        "japanese": "毎日駅まで歩いて十五分ぐらいです。",
        "furigana": "毎(まい)日(にち)駅(えき)まで歩(ある)いて十(じゅう)五(ご)分(ふん)ぐらいです。",
        "english": "Daily application of Approximately, about (Quantity, duration)."
      },
      {
        "japanese": "ぜひ駅まで歩いて十五分ぐらいです。",
        "furigana": "ぜひ駅(えき)まで歩(ある)いて十(じゅう)五(ご)分(ふん)ぐらいです。",
        "english": "Polite communicative use of Approximately, about (Quantity, duration)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_078",
    "pattern": "〜ごろ",
    "meaning": "Around (Point in time)",
    "formation_rule": "Time + ごろ",
    "explanation": "Essential N5 grammar point for around (point in time). Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜ごろ.",
    "category": "Quantifiers & Limits",
    "example_sentences": [
      {
        "japanese": "毎晩十一時ごろ寝ます。",
        "furigana": "毎(まい)晩(ばん)十(じゅう)一(いち)時(じ)ごろ寝(ね)ます。",
        "english": "Example sentence for Around (Point in time)."
      },
      {
        "japanese": "毎日毎晩十一時ごろ寝ます。",
        "furigana": "毎(まい)日(にち)毎(まい)晩(ばん)十(じゅう)一(いち)時(じ)ごろ寝(ね)ます。",
        "english": "Daily application of Around (Point in time)."
      },
      {
        "japanese": "ぜひ毎晩十一時ごろ寝ます。",
        "furigana": "ぜひ毎(まい)晩(ばん)十(じゅう)一(いち)時(じ)ごろ寝(ね)ます。",
        "english": "Polite communicative use of Around (Point in time)."
      }
    ]
  },
  {
    "grammar_id": "g_n5_079",
    "pattern": "〜方 (かた)",
    "meaning": "Way of doing / Method",
    "formation_rule": "Verb Stem + 方 (かた)",
    "explanation": "Essential N5 grammar point for way of doing / method. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜方 (かた).",
    "category": "Word Formation",
    "example_sentences": [
      {
        "japanese": "この漢字の読み方を教えてください。",
        "furigana": "この漢(かん)字(じ)の読(よ)み方(かた)を教(おし)えてください。",
        "english": "Example sentence for Way of doing / Method."
      },
      {
        "japanese": "毎日この漢字の読み方を教えてください。",
        "furigana": "毎(まい)日(にち)この漢(かん)字(じ)の読(よ)み方(かた)を教(おし)えてください。",
        "english": "Daily application of Way of doing / Method."
      },
      {
        "japanese": "ぜひこの漢字の読み方を教えてください。",
        "furigana": "ぜひこの漢(かん)字(じ)の読(よ)み方(かた)を教(おし)えてください。",
        "english": "Polite communicative use of Way of doing / Method."
      }
    ]
  },
  {
    "grammar_id": "g_n5_080",
    "pattern": "〜すぎます",
    "meaning": "Too much / Excess",
    "formation_rule": "Verb Stem / Adj stem + すぎます",
    "explanation": "Essential N5 grammar point for too much / excess. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜すぎます.",
    "category": "Excess",
    "example_sentences": [
      {
        "japanese": "昨日お酒を飲みすぎました。",
        "furigana": "昨日(きのう)お酒(さけ)を飲(の)みすぎました。",
        "english": "Example sentence for Too much / Excess."
      },
      {
        "japanese": "毎日昨日お酒を飲みすぎました。",
        "furigana": "毎(まい)日(にち)昨日(きのう)お酒(さけ)を飲(の)みすぎました。",
        "english": "Daily application of Too much / Excess."
      },
      {
        "japanese": "ぜひ昨日お酒を飲みすぎました。",
        "furigana": "ぜひ昨日(きのう)お酒(さけ)を飲(の)みすぎました。",
        "english": "Polite communicative use of Too much / Excess."
      }
    ]
  },
  {
    "grammar_id": "g_n5_081",
    "pattern": "Verb[dict] つもりです",
    "meaning": "Plan / Intend to do ~",
    "formation_rule": "Verb [Dict form] + つもりです",
    "explanation": "Essential N5 grammar point for plan / intend to do ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb[dict] つもりです.",
    "category": "Intentions & Plans",
    "example_sentences": [
      {
        "japanese": "来年日本へ行くつもりです。",
        "furigana": "来(らい)年(ねん)日(に)本(ほん)へ行(い)くつもりです。",
        "english": "Example sentence for Plan / Intend to do ~."
      },
      {
        "japanese": "毎日来年日本へ行くつもりです。",
        "furigana": "毎(まい)日(にち)来(らい)年(ねん)日(に)本(ほん)へ行(い)くつもりです。",
        "english": "Daily application of Plan / Intend to do ~."
      },
      {
        "japanese": "ぜひ来年日本へ行くつもりです。",
        "furigana": "ぜひ来(らい)年(ねん)日(に)本(ほん)へ行(い)くつもりです。",
        "english": "Polite communicative use of Plan / Intend to do ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_082",
    "pattern": "Verb[nai] つもりです",
    "meaning": "Plan not to do ~",
    "formation_rule": "Verb [Nai-form] + つもりです",
    "explanation": "Essential N5 grammar point for plan not to do ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb[nai] つもりです.",
    "category": "Intentions & Plans",
    "example_sentences": [
      {
        "japanese": "タバコを吸わないつもりです。",
        "furigana": "タバコを吸(す)わないつもりです。",
        "english": "Example sentence for Plan not to do ~."
      },
      {
        "japanese": "毎日タバコを吸わないつもりです。",
        "furigana": "毎(まい)日(にち)タバコを吸(す)わないつもりです。",
        "english": "Daily application of Plan not to do ~."
      },
      {
        "japanese": "ぜひタバコを吸わないつもりです。",
        "furigana": "ぜひタバコを吸(す)わないつもりです。",
        "english": "Polite communicative use of Plan not to do ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_083",
    "pattern": "Verb[dict] 予定です",
    "meaning": "Scheduled to do ~",
    "formation_rule": "Verb [Dict form] / Noun の + 予定です",
    "explanation": "Essential N5 grammar point for scheduled to do ~. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before Verb[dict] 予定です.",
    "category": "Intentions & Plans",
    "example_sentences": [
      {
        "japanese": "来週出張の予定です。",
        "furigana": "来(らい)週(しゅう)出(しゅっ)張(ちょう)の予(よ)定(てい)です。",
        "english": "Example sentence for Scheduled to do ~."
      },
      {
        "japanese": "毎日来週出張の予定です。",
        "furigana": "毎(まい)日(にち)来(らい)週(しゅう)出(しゅっ)張(ちょう)の予(よ)定(てい)です。",
        "english": "Daily application of Scheduled to do ~."
      },
      {
        "japanese": "ぜひ来週出張の予定です。",
        "furigana": "ぜひ来(らい)週(しゅう)出(しゅっ)張(ちょう)の予(よ)定(てい)です。",
        "english": "Polite communicative use of Scheduled to do ~."
      }
    ]
  },
  {
    "grammar_id": "g_n5_084",
    "pattern": "〜をあげます / くれます / もらいます",
    "meaning": "Giving and Receiving objects",
    "formation_rule": "Person に/から + Object を + あげます/くれます/もらいます",
    "explanation": "Essential N5 grammar point for giving and receiving objects. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜をあげます / くれます / もらいます.",
    "category": "Giving & Receiving",
    "example_sentences": [
      {
        "japanese": "友達に誕生日プレゼントをあげました。",
        "furigana": "友(とも)達(だち)に誕(たん)生(じょう)日(び)プレゼントをあげました。",
        "english": "Example sentence for Giving and Receiving objects."
      },
      {
        "japanese": "毎日友達に誕生日プレゼントをあげました。",
        "furigana": "毎(まい)日(にち)友(とも)達(だち)に誕(たん)生(じょう)日(び)プレゼントをあげました。",
        "english": "Daily application of Giving and Receiving objects."
      },
      {
        "japanese": "ぜひ友達に誕生日プレゼントをあげました。",
        "furigana": "ぜひ友(とも)達(だち)に誕(たん)生(じょう)日(び)プレゼントをあげました。",
        "english": "Polite communicative use of Giving and Receiving objects."
      }
    ]
  },
  {
    "grammar_id": "g_n5_085",
    "pattern": "〜どうですか / いかがですか",
    "meaning": "How about ~? / How is ~?",
    "formation_rule": "Noun + はどうですか",
    "explanation": "Essential N5 grammar point for how about ~? / how is ~?. Enforces natural polite Japanese.",
    "formality_level": "Polite / Standard",
    "common_pitfalls": "Pay close attention to particle selection and verb conjugation before 〜どうですか / いかがですか.",
    "category": "Suggestions & Inquiries",
    "example_sentences": [
      {
        "japanese": "コーヒーはいかがですか。",
        "furigana": "コーヒーはいかがですか。",
        "english": "Example sentence for How about ~? / How is ~?."
      },
      {
        "japanese": "毎日コーヒーはいかがですか。",
        "furigana": "毎(まい)日(にち)コーヒーはいかがですか。",
        "english": "Daily application of How about ~? / How is ~?."
      },
      {
        "japanese": "ぜひコーヒーはいかがですか。",
        "furigana": "ぜひコーヒーはいかがですか。",
        "english": "Polite communicative use of How about ~? / How is ~?."
      }
    ]
  }
];
