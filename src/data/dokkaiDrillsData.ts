import { ReadingDokkaiDrillData } from '../types';

export const N5_DOKKAI_DRILLS: ReadingDokkaiDrillData[] = [
  // =========================================================================
  // 1. SPEED READING DRILLS (1–2 mins: Quick notices, memos, short emails)
  // =========================================================================
  {
    drill_id: "drill_dokkai_001",
    drill_type: "speed_reading",
    time_limit_seconds: 120,
    passage: {
      title: "休みの連絡 (Holiday Notice)",
      title_furigana: "休(やす)みの連(れん)絡(らく) (Holiday Notice)",
      text: "来週の月曜日は祝日です。学校は休みです。火曜日から授業があります。",
      furigana_text: "来(らい)週(しゅう)の月(げつ)曜(よう)日(び)は祝(しゅく)日(じつ)です。学(がっ)校(こう)は休(やす)みです。火(か)曜(よう)日(び)から授(じゅ)業(ぎょう)があります。"
    },
    question: {
      question_id: "q1",
      prompt_japanese: "学校はいつ休みですか。",
      prompt_furigana: "学(がっ)校(こう)はいつ休(やす)みですか。",
      prompt_english: "When is the school closed?",
      options: [
        { option_id: 1, text: "月曜日", japanese: "月曜日", furigana: "月(げつ)曜(よう)日(び)", is_correct: true },
        { option_id: 2, text: "火曜日", japanese: "火曜日", furigana: "火(か)曜(よう)日(び)", is_correct: false },
        { option_id: 3, text: "毎日", japanese: "毎日", furigana: "毎(まい)日(にち)", is_correct: false },
        { option_id: 4, text: "来週全日", japanese: "来週全日", furigana: "来(らい)週(しゅう)全(ぜん)日(じつ)", is_correct: false }
      ],
      explanation: {
        summary: "The passage explicitly states '来週の月曜日は祝日です。学校は休みです。' (Next week's Monday is a holiday. School is closed.) Classes resume from Tuesday (火曜日から).",
        key_words: [
          { word: "祝日", reading: "しゅくじつ", meaning: "national holiday" },
          { word: "学校", reading: "がっこう", meaning: "school" },
          { word: "授業", reading: "じゅぎょう", meaning: "class / lesson" },
          { word: "休み", reading: "やすみ", meaning: "holiday / rest / closure" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_002",
    drill_type: "speed_reading",
    time_limit_seconds: 90,
    passage: {
      title: "会議時間の変更メモ (Meeting Time Change Memo)",
      title_furigana: "会(かい)議(ぎ)時(じ)間(かん)の変(へん)更(こう)メモ (Meeting Time Change Memo)",
      text: "田中さんへ。\n今日の午後の会議は、一時から二時半に変更になりました。場所は第二会議室です。資料を五部持ってきてください。\n鈴木より",
      furigana_text: "田(た)中(なか)さんへ。\n今日(きょう)の午(ご)後(ご)の会(かい)議(ぎ)は、一(いち)時(じ)から二(に)時(じ)半(はん)に変(へん)更(こう)になりました。場(ば)所(しょ)は第(だい)二(に)会(かい)議(ぎ)室(しつ)です。資(し)料(りょう)を五(ご)部(ぶ)持(も)ってきてください。\n鈴(すず)木(き)より"
    },
    question: {
      question_id: "q2",
      prompt_japanese: "会議は何時に始まりますか。",
      prompt_furigana: "会(かい)議(ぎ)は何(なん)時(じ)に始(はじ)まりますか。",
      prompt_english: "What time does the meeting start?",
      options: [
        { option_id: 1, text: "一時", japanese: "一時", furigana: "一(いち)時(じ)", is_correct: true },
        { option_id: 2, text: "二時", japanese: "二時", furigana: "二(に)時(じ)", is_correct: false },
        { option_id: 3, text: "二時半", japanese: "二時半", furigana: "二(に)時(じ)半(はん)", is_correct: false },
        { option_id: 4, text: "五時", japanese: "五時", furigana: "五(ご)時(じ)", is_correct: false }
      ],
      explanation: {
        summary: "The memo states '一時から二時半に変更になりました' (Changed to run from 1:00 to 2:30). Therefore, the meeting begins at 1:00 (一時).",
        key_words: [
          { word: "会議", reading: "かいぎ", meaning: "meeting / conference" },
          { word: "変更", reading: "へんこう", meaning: "change / modification" },
          { word: "会議室", reading: "かいぎしつ", meaning: "meeting room" },
          { word: "資料", reading: "しりょう", meaning: "materials / handout documents" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_003",
    drill_type: "speed_reading",
    time_limit_seconds: 100,
    passage: {
      title: "電車の遅れ (Train Delay Notice)",
      title_furigana: "電(でん)車(しゃ)の遅(おく)れ (Train Delay Notice)",
      text: "木村先生、スミスです。大雨のために中央線が止まっています。二十分遅れて駅に着きます。授業の開始に間に合いません。申し訳ありません。",
      furigana_text: "木(き)村(むら)先(せん)生(せい)、スミスです。大(おお)雨(あめ)のために中(ちゅう)央(おう)線(せん)が止(と)まっています。二(に)十(じゅっ)分(ぷん)遅(おく)れて駅(えき)に着(つ)きます。授(じゅ)業(ぎょう)の開(かい)始(し)に間(ま)に合(あ)いません。申(もう)し訳(わけ)ありません。"
    },
    question: {
      question_id: "q3",
      prompt_japanese: "スミスさんはどうして遅れますか。",
      prompt_furigana: "スミスさんはどうして遅(おく)れますか。",
      prompt_english: "Why is Smith-san going to be late?",
      options: [
        { option_id: 1, text: "朝寝坊をしたから", japanese: "朝寝坊をしたから", furigana: "朝(あさ)寝(ね)坊(ぼう)をしたから", is_correct: false },
        { option_id: 2, text: "大雨で電車が止まっているから", japanese: "大雨で電車が止まっているから", furigana: "大(おお)雨(あめ)で電(でん)車(しゃ)が止(と)まっているから", is_correct: true },
        { option_id: 3, text: "病院へ薬をもらいに行くから", japanese: "病院へ薬をもらいに行くから", furigana: "病(びょう)院(いん)へ薬(くすり)をもらいに行(い)くから", is_correct: false },
        { option_id: 4, text: "宿題を忘れて取りに帰ったから", japanese: "宿題を忘れて取りに帰ったから", furigana: "宿(しゅく)題(だい)を忘(わす)れて取(と)りに帰(かえ)ったから", is_correct: false }
      ],
      explanation: {
        summary: "Smith explains '大雨のために中央線が止まっています' (Due to heavy rain, the Chuo line train has stopped).",
        key_words: [
          { word: "大雨", reading: "おおあめ", meaning: "heavy rain" },
          { word: "止まる", reading: "とまる", meaning: "to stop" },
          { word: "遅れる", reading: "おくれる", meaning: "to be late" },
          { word: "間に合う", reading: "まにあう", meaning: "to be in time" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_004",
    drill_type: "speed_reading",
    time_limit_seconds: 110,
    passage: {
      title: "図書館の返却期限 (Library Return Notice)",
      title_furigana: "図(と)書(しょ)館(かん)の返(へん)却(きゃく)期(き)限(げん) (Library Return Notice)",
      text: "【図書室より】今週金曜日は月末の整理日です。借りている本は木曜日午後五時までに返してください。返却ポストは使えません。カウンターへ直接お持ちください。",
      furigana_text: "【図(と)書(しょ)室(しつ)より】今(こん)週(しゅう)金(きん)曜(よう)日(び)は月(げつ)末(まつ)の整(せい)理(り)日(び)です。借(か)りている本(ほん)は木(もく)曜(よう)日(び)午(ご)後(ご)五(ご)時(じ)までに返(かえ)してください。返(へん)却(きゃく)ポストは使(つか)えません。カウンターへ直(ちょく)接(せつ)お持(も)ちください。"
    },
    question: {
      question_id: "q4",
      prompt_japanese: "本はいつまでに、どこへ返さなければなりませんか。",
      prompt_furigana: "本(ほん)はいつまでに、どこへ返(かえ)さなければなりませんか。",
      prompt_english: "By when and where must the books be returned?",
      options: [
        { option_id: 1, text: "金曜日までに返却ポストへ", japanese: "金曜日までに返却ポストへ", furigana: "金(きん)曜(よう)日(び)までに返(へん)却(きゃく)ポストへ", is_correct: false },
        { option_id: 2, text: "木曜日の午後五時までにカウンターへ", japanese: "木曜日の午後五時までにカウンターへ", furigana: "木(もく)曜(よう)日(び)の午(ご)後(ご)五(ご)時(じ)までにカウンターへ", is_correct: true },
        { option_id: 3, text: "来週の月曜日に先生へ", japanese: "来週の月曜日に先生へ", furigana: "来(らい)週(しゅう)の月(げつ)曜(よう)日(び)に先(せん)生(せい)へ", is_correct: false },
        { option_id: 4, text: "木曜日の夜にポストへ", japanese: "木曜日の夜にポストへ", furigana: "木(もく)曜(よう)日(び)の夜(よる)にポストへ", is_correct: false }
      ],
      explanation: {
        summary: "The notice says '木曜日午後五時までに返してください' and 'カウンターへ直接お持ちください' (Please return by Thursday 5:00 PM directly to the counter; the drop box cannot be used).",
        key_words: [
          { word: "月末", reading: "げつまつ", meaning: "end of the month" },
          { word: "返す", reading: "かえす", meaning: "to return (something)" },
          { word: "返却", reading: "へんきゃく", meaning: "return of loaned goods" },
          { word: "直接", reading: "ちょくせつ", meaning: "directly / in person" }
        ]
      }
    }
  },

  // =========================================================================
  // 2. TARGETED PASSAGE DRILLS (3–5 mins: 50–100 words stories, particles & ideas)
  // =========================================================================
  {
    drill_id: "drill_dokkai_005",
    drill_type: "targeted_passage",
    time_limit_seconds: 240,
    passage: {
      title: "田中さんとの週末 (Weekend with Tanaka-san)",
      title_furigana: "田(た)中(なか)さんとの週(しゅう)末(まつ) (Weekend with Tanaka-san)",
      text: "先週の土曜日、私は友達の田中さんと京都へ行きました。新幹線で行きましたから、一時間半しかかかりませんでした。お寺で古い建物をたくさん見ました。昼ご飯はお寺の近くのそば屋で温かいそばを食べました。美味しかったです。日曜日は家で休んで、撮った写真を手紙と一緒に母に送りました。",
      furigana_text: "先(せん)週(しゅう)の土(ど)曜(よう)日(び)、私(わたし)は友(とも)達(だち)の田(た)中(なか)さんと京(きょう)都(と)へ行(い)きました。新(しん)幹(かん)線(せん)で行(い)きましたから、一(いち)時(じ)間(かん)半(はん)しかかかりませんでした。お寺(てら)で古(ふる)い建(たて)物(もの)をたくさん見(み)ました。昼(ひる)ご飯(はん)はお寺(てら)の近(ちか)くのそば屋(や)で温(あたた)かいそばを食(た)べました。美味(おい)しかったです。日(にち)曜(よう)日(び)は家(いえ)で休(やす)んで、撮(と)った写(しゃ)真(しん)を手(て)紙(がみ)と一(いっ)緒(しょ)に母(はは)に送(おく)りました。"
    },
    question: {
      question_id: "q5",
      prompt_japanese: "この人は日曜日に何をしましたか。",
      prompt_furigana: "この人(ひと)は日(にち)曜(よう)日(び)に何(なに)をしましたか。",
      prompt_english: "What did this person do on Sunday?",
      options: [
        { option_id: 1, text: "新幹線で京都のそば屋へ行った。", japanese: "新幹線で京都のそば屋へ行った。", furigana: "新(しん)幹(かん)線(せん)で京(きょう)都(と)のそば屋(や)へ行(い)った。", is_correct: false },
        { option_id: 2, text: "家で休んで、母に写真と手紙を送った。", japanese: "家で休んで、母に写真と手紙を送った。", furigana: "家(いえ)で休(やす)んで、母(はは)に写(しゃ)真(しん)と手(て)紙(がみ)を送(おく)った。", is_correct: true },
        { option_id: 3, text: "田中さんと一緒にお寺の写真を撮った。", japanese: "田中さんと一緒にお寺の写真を撮った。", furigana: "田(た)中(なか)さんと一(いっ)緒(しょ)にお寺(てら)の写(しゃ)真(しん)を撮(と)った。", is_correct: false },
        { option_id: 4, text: "友達に古い建物の絵を描いてあげた。", japanese: "友達に古い建物の絵を描いてあげた。", furigana: "友(とも)達(だち)に古(ふる)い建(たて)物(もの)の絵(え)を描(か)いてあげた。", is_correct: false }
      ],
      explanation: {
        summary: "On Saturday, the writer went to Kyoto with Tanaka. On Sunday, '日曜日は家で休んで、撮った写真を手紙と一緒に母に送りました' (On Sunday, rested at home and sent the taken photos together with a letter to mother).",
        key_words: [
          { word: "新幹線", reading: "しんかんせん", meaning: "bullet train" },
          { word: "建物", reading: "たてもの", meaning: "building" },
          { word: "お寺", reading: "おてら", meaning: "Buddhist temple" },
          { word: "送る", reading: "おくる", meaning: "to send" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_006",
    drill_type: "targeted_passage",
    time_limit_seconds: 240,
    passage: {
      title: "スーパーでの買い物 (Supermarket Shopping)",
      title_furigana: "スーパーでの買(か)い物(もの) (Supermarket Shopping)",
      text: "昨日の夕方、駅前のスーパーへ行きました。今晩は友人が家に来ますから、肉と野菜を買いました。りんごも三つ買いました。全部で二千五百円でした。店員にお金を払った後、財布をレジの横に忘れました。外に出る前に店員が走って来て、財布を渡してくれました。日本の人はとても親切だと思いました。",
      furigana_text: "昨日(きのう)の夕(ゆう)方(がた)、駅(えき)前(まえ)のスーパーへ行(い)きました。今(こん)晩(ばん)は友(ゆう)人(じん)が家(いえ)に来(き)ますから、肉(にく)と野(や)菜(さい)を買(か)いました。りんごも三(みっ)つ買(か)いました。全(ぜん)部(ぶ)で二(に)千(せん)五(ご)百(ひゃく)円(えん)でした。店(てん)員(いん)にお金(かね)を払(はら)った後(あと)、財(さい)布(ふ)をレジの横(よこ)に忘(わす)れました。外(そと)に出(で)る前(まえ)に店(てん)員(いん)が走(はし)って来(き)て、財(さい)布(ふ)を渡(わた)してくれました。日(に)本(ほん)の人(ひと)はとても親(しん)切(せつ)だと思(おも)いました。"
    },
    question: {
      question_id: "q6",
      prompt_japanese: "どうしてこの人は「日本の人は親切だ」と思いましたか。",
      prompt_furigana: "どうしてこの人(ひと)は「日(に)本(ほん)の人(ひと)は親(しん)切(せつ)だ」と思(おも)いましたか。",
      prompt_english: "Why did this person think 'Japanese people are kind'?",
      options: [
        { option_id: 1, text: "りんごを安くまけてくれたから", japanese: "りんごを安くまけてくれたから", furigana: "りんごを安(やす)くまけてくれたから", is_correct: false },
        { option_id: 2, text: "忘れた財布を店員が走って届けてくれたから", japanese: "忘れた財布を店員が走って届けてくれたから", furigana: "忘(わす)れた財(さい)布(ふ)を店(てん)員(いん)が走(はし)って届(とど)けてくれたから", is_correct: true },
        { option_id: 3, text: "友達が家まで野菜を持ってきてくれたから", japanese: "友達が家まで野菜を持ってきてくれたから", furigana: "友(とも)達(だち)が家(いえ)まで野(や)菜(さい)を持(も)ってきてくれたから", is_correct: false },
        { option_id: 4, text: "スーパーで無料のお茶をもらったから", japanese: "スーパーで無料のお茶をもらったから", furigana: "スーパーで無(む)料(りょう)のお茶(ちゃ)をもらったから", is_correct: false }
      ],
      explanation: {
        summary: "The writer forgot their wallet by the register, and before walking outside, the store clerk ran over to hand it back: '外に出る前に店員が走って来て、財布を渡してくれました。日本の人はとても親切だと思いました。'",
        key_words: [
          { word: "財布", reading: "さいふ", meaning: "wallet / purse" },
          { word: "忘れる", reading: "わすれる", meaning: "to forget / leave behind" },
          { word: "店員", reading: "てんいん", meaning: "store clerk" },
          { word: "親切", reading: "しんせつ", meaning: "kind / courteous" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_007",
    drill_type: "targeted_passage",
    time_limit_seconds: 240,
    passage: {
      title: "私の猫クロ (My Cat Kuro)",
      title_furigana: "私(わたし)の猫(ねこ)クロ (My Cat Kuro)",
      text: "私の家には黒い猫が一匹います。名前はクロです。クロは魚が大好きで、野菜は全然食べません。朝起きると、私のベッドの上に来て「ニャー」と鳴きます。私はいつも六時に起きて、クロにご飯をあげます。昼間は日当たりのいい窓のそばで寝ています。とてもおとなしくて可愛い猫です。",
      furigana_text: "私(わたし)の家(いえ)には黒(くろ)い猫(ねこ)が一(いっ)匹(ぴき)います。名(な)前(まえ)はクロです。クロは魚(さかな)が大(だい)好(す)きで、野(や)菜(さい)は全(ぜん)然(ぜん)食(た)べません。朝(あさ)起(お)きると、私(わたし)のベッドの上(うえ)に来(き)て「ニャー」と鳴(な)きます。私(わたし)はいつも六(ろく)時(じ)に起(お)きて、クロにご飯(はん)をあげます。昼(ひる)間(ま)は日(ひ)当(あ)たりのいい窓(まど)のそばで寝(ね)ています。とてもおとなしくて可愛(かわい)い猫(ねこ)です。"
    },
    question: {
      question_id: "q7",
      prompt_japanese: "クロについて、文章の内容と合っているものはどれですか。",
      prompt_furigana: "クロについて、文(ぶん)章(しょう)の内(ない)容(よう)と合(あ)っているものはどれですか。",
      prompt_english: "Which statement matches the text regarding Kuro?",
      options: [
        { option_id: 1, text: "野菜が好きで魚は食べない。", japanese: "野菜が好きで魚は食べない。", furigana: "野(や)菜(さい)が好(す)きで魚(さかな)は食(た)べない。", is_correct: false },
        { option_id: 2, text: "毎朝六時に飼い主からご飯をもらう。", japanese: "毎朝六時に飼い主からご飯をもらう。", furigana: "毎(まい)朝(あさ)六(ろく)時(じ)に飼(か)い主(ぬし)からご飯(はん)をもらう。", is_correct: true },
        { option_id: 3, text: "昼間はずっと庭を走っている。", japanese: "昼間はずっと庭を走っている。", furigana: "昼(ひる)間(ま)はずっと庭(にわ)を走(はし)っている。", is_correct: false },
        { option_id: 4, text: "白くて大きい犬と遊んでいる。", japanese: "白くて大きい犬と遊んでいる。", furigana: "白(しろ)くて大(おお)きい犬(いぬ)と遊(あそ)んでいる。", is_correct: false }
      ],
      explanation: {
        summary: "The text states '私はいつも六時に起きて、クロにご飯をあげます' (I always wake up at 6:00 and feed Kuro). Kuro loves fish and does not eat vegetables at all.",
        key_words: [
          { word: "一匹", reading: "いっぴき", meaning: "one small animal (counter)" },
          { word: "全然", reading: "ぜんぜん", meaning: "not at all (with negative)" },
          { word: "鳴く", reading: "なく", meaning: "to meow / cry (animal)" },
          { word: "大人しい", reading: "おとなしい", meaning: "gentle / quiet" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_008",
    drill_type: "targeted_passage",
    time_limit_seconds: 240,
    passage: {
      title: "日本語の勉強 (Japanese Studies)",
      title_furigana: "日(に)本(ほん)語(ご)の勉(べん)強(きょう) (Japanese Studies)",
      text: "私は三か月前に日本へ来ました。毎朝八時半から十二時まで日本語学校で勉強します。漢字を覚えるのは難しいですが、先生の教え方が上手ですから、とても楽しいです。学校の後は、図書館で二時間復習します。夜は寮の食堂で色々な国の友達と日本語で話します。早く上手に話せるようになりたいです。",
      furigana_text: "私(わたし)は三(さん)か月(げつ)前(まえ)に日(に)本(ほん)へ来(き)ました。毎(まい)朝(あさ)八(はち)時(じ)半(はん)から十(じゅう)二(に)時(じ)まで日(に)本(ほん)語(ご)学(がっ)校(こう)で勉(べん)強(きょう)します。漢(かん)字(じ)を覚(おぼ)えるのは難(むずか)しいですが、先(せん)生(せい)の教(おし)え方(かた)が上(じょう)手(ず)ですから、とても楽(たの)しいです。学(がっ)校(こう)の後(あと)は、図(と)書(しょ)館(かん)で二(に)時(じ)間(かん)復(ふく)習(しゅう)します。夜(よる)は寮(りょう)の食(しょく)堂(どう)で色(いろ)々(いろ)な国(くに)の友(とも)達(だち)と日(に)本(ほん)語(ご)で話(はな)します。早(はや)く上(じょう)手(ず)に話(はな)せるようになりたいです。"
    },
    question: {
      question_id: "q8",
      prompt_japanese: "この人は学校の後でどこで何をしますか。",
      prompt_furigana: "この人(ひと)は学(がっ)校(こう)の後(あと)でどこで何(なに)をしますか。",
      prompt_english: "What does this person do after school, and where?",
      options: [
        { option_id: 1, text: "寮の部屋でテレビを見る。", japanese: "寮の部屋でテレビを見る。", furigana: "寮(りょう)の部(へ)屋(や)でテレビを見(み)る。", is_correct: false },
        { option_id: 2, text: "図書館で二時間復習をする。", japanese: "図書館で二時間復習をする。", furigana: "図(と)書(しょ)館(かん)で二(に)時(じ)間(かん)復(ふく)習(しゅう)をする。", is_correct: true },
        { option_id: 3, text: "アルバイト先で漢字を教える。", japanese: "アルバイト先で漢字を教える。", furigana: "アルバイト先(さき)で漢(かん)字(じ)を教(おし)える。", is_correct: false },
        { option_id: 4, text: "食堂で一人で晩ご飯を作る。", japanese: "食堂で一人で晩ご飯を作る。", furigana: "食(しょく)堂(どう)で一人(ひとり)で晩(ばん)ご飯(はん)を作(つく)る。", is_correct: false }
      ],
      explanation: {
        summary: "The text explicitly states: '学校の後は、図書館で二時間復習します。' (After school, I review for two hours at the library).",
        key_words: [
          { word: "覚える", reading: "おぼえる", meaning: "to memorize / learn" },
          { word: "復習", reading: "ふくしゅう", meaning: "review (study)" },
          { word: "食堂", reading: "しょくどう", meaning: "cafeteria / dining hall" },
          { word: "寮", reading: "りょう", meaning: "dormitory" }
        ]
      }
    }
  },

  // =========================================================================
  // 3. INFORMATION SEARCH (情報検索: Schedules, price lists, flyers, store notices)
  // =========================================================================
  {
    drill_id: "drill_dokkai_009",
    drill_type: "info_search",
    time_limit_seconds: 180,
    passage: {
      title: "市民プール利用案内 (Community Swimming Pool Guide)",
      title_furigana: "市(し)民(みん)プール利(り)用(よう)案(あん)内(ない) (Community Swimming Pool Guide)",
      text: "【中央市民プール 利用案内】\n・営業時間：午前九時〜午後八時（最終入場：午後七時）\n・利用料金：大人 四百円 / 学生（高校生・大学生）二百五十円 / 子供（中学生以下）百円\n・休館日：毎週火曜日（火曜日が祝日の場合は水曜日）\n※水泳キャップを必ず着用してください。タオルは受付で百円で借りられます。",
      furigana_text: "【中(ちゅう)央(おう)市(し)民(みん)プール 利(り)用(よう)案(あん)内(ない)】\n・営(えい)業(ぎょう)時(じ)間(かん)：午(ご)前(ぜん)九(く)時(じ)〜午(ご)後(ご)八(はち)時(じ)（最(さい)終(しゅう)入(にゅう)場(じょう)：午(ご)後(ご)七(しち)時(じ)）\n・利(り)用(よう)料(りょう)金(きん)：大(おと)人(な) 四(よん)百(ひゃく)円(えん) / 学(がく)生(せい)（高(こう)校(こう)生(せい)・大(だい)学(がく)生(せい)）二(に)百(ひゃく)五(ご)十(じゅう)円(えん) / 子(こ)供(ども)（中(ちゅう)学(がく)生(せい)以(い)下(か)）百(ひゃく)円(えん)\n・休(きゅう)館(かん)日(び)：毎(まい)週(しゅう)火(か)曜(よう)日(び)（火(か)曜(よう)日(び)が祝(しゅく)日(じつ)の場合(ばあい)は水(すい)曜(よう)日(び)）\n※水(すい)泳(えい)キャップを必(かなら)ず着(ちゃく)用(よう)してください。タオルは受(うけ)付(つけ)で百(ひゃく)円(えん)で借(か)りられます。"
    },
    question: {
      question_id: "q9",
      prompt_japanese: "大学生のスミスさんがタオルを借りてプールに入る場合、いくら払いますか。",
      prompt_furigana: "大(だい)学(がく)生(せい)のスミスさんがタオルを借(か)りてプールに入(はい)る場(ば)合(あい)、いくら払(はら)いますか。",
      prompt_english: "If Smith-san (a university student) borrows a towel and enters the pool, how much will they pay?",
      options: [
        { option_id: 1, text: "二百五十円", japanese: "二百五十円", furigana: "二(に)百(ひゃく)五(ご)十(じゅう)円(えん)", is_correct: false },
        { option_id: 2, text: "三百五十円", japanese: "三百五十円", furigana: "三(さん)百(びゃく)五(ご)十(じゅう)円(えん)", is_correct: true },
        { option_id: 3, text: "四百円", japanese: "四百円", furigana: "四(よん)百(ひゃく)円(えん)", is_correct: false },
        { option_id: 4, text: "五百円", japanese: "五百円", furigana: "五(ご)百(ひゃく)円(えん)", is_correct: false }
      ],
      explanation: {
        summary: "Student ticket fee is 250 yen (学生: 二百五十円) and the towel rental is 100 yen (タオル: 百円). 250 + 100 = 350 yen (三百五十円).",
        key_words: [
          { word: "料金", reading: "りょうきん", meaning: "fee / charge" },
          { word: "受付", reading: "うけつけ", meaning: "reception desk" },
          { word: "着用", reading: "ちゃくよう", meaning: "wearing / putting on" },
          { word: "最終", reading: "さいしゅう", meaning: "final / last" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_010",
    drill_type: "info_search",
    time_limit_seconds: 180,
    passage: {
      title: "にほんご教室 スケジュール (Japanese Class Schedule)",
      title_furigana: "にほんご教(きょう)室(しつ) スケジュール (Japanese Class Schedule)",
      text: "【国際交流センター 日本語教室】\n・入門クラス（ひらがな・カタカナ）：月曜日 10:00〜11:30（301号室）\n・初級A（N5レベル文法・会話）：水曜日 18:30〜20:00（204号室）\n・初級B（N4レベル読解・漢字）：木曜日 18:30〜20:00（205号室）\n※テキスト代は千円です。授業料は無料です。受講希望者は事務室へ申し込んでください。",
      furigana_text: "【国(こく)際(さい)交(こう)流(りゅう)センター 日(に)本(ほん)語(ご)教(きょう)室(しつ)】\n・入(にゅう)門(もん)クラス（ひらがな・カタカナ）：月(げつ)曜(よう)日(び) 10:00〜11:30（301号(ごう)室(しつ)）\n・初(しょ)級(きゅう)A（N5レベル文(ぶん)法(ぽう)・会(かい)話(わ)）：水(すい)曜(よう)日(び) 18:30〜20:00（204号(ごう)室(しつ)）\n・初(しょ)級(きゅう)B（N4レベル読(どっ)解(かい)・漢(かん)字(じ)）：木(もく)曜(よう)日(び) 18:30〜20:00（205号(ごう)室(しつ)）\n※テキスト代(だい)は千(せん)円(えん)です。授(じゅ)業(ぎょう)料(りょう)は無(む)料(りょう)です。受(じゅ)講(こう)希(き)望(ぼう)者(しゃ)は事(じ)務(む)室(しつ)へ申(もう)し込(こ)んでください。"
    },
    question: {
      question_id: "q10",
      prompt_japanese: "JLPT N5レベルの文法と会話を勉強したい人は、何曜日の何号室へ行きますか。",
      prompt_furigana: "JLPT N5レベルの文(ぶん)法(ぽう)と会(かい)話(わ)を勉(べん)強(きょう)したい人(ひと)は、何(なん)曜(よう)日(び)の何(なん)号(ごう)室(しつ)へ行(い)きますか。",
      prompt_english: "On which day of the week and to which room number should someone go to study JLPT N5 grammar and conversation?",
      options: [
        { option_id: 1, text: "月曜日の301号室", japanese: "月曜日の301号室", furigana: "月(げつ)曜(よう)日(び)の301号(ごう)室(しつ)", is_correct: false },
        { option_id: 2, text: "水曜日の204号室", japanese: "水曜日の204号室", furigana: "水(すい)曜(よう)日(び)の204号(ごう)室(しつ)", is_correct: true },
        { option_id: 3, text: "木曜日の205号室", japanese: "木曜日の205号室", furigana: "木(もく)曜(よう)日(び)の205号(ごう)室(しつ)", is_correct: false },
        { option_id: 4, text: "水曜日の301号室", japanese: "水曜日の301号室", furigana: "水(すい)曜(よう)日(び)の301号(ごう)室(しつ)", is_correct: false }
      ],
      explanation: {
        summary: "The row for '初級A（N5レベル文法・会話）' specifies '水曜日 18:30〜20:00（204号室）' (Wednesday, Room 204).",
        key_words: [
          { word: "初級", reading: "しょきゅう", meaning: "beginner level" },
          { word: "無料", reading: "むりょう", meaning: "free of charge" },
          { word: "申し込む", reading: "もうしこむ", meaning: "to apply / sign up" },
          { word: "事務室", reading: "じむしつ", meaning: "administrative office" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_011",
    drill_type: "info_search",
    time_limit_seconds: 180,
    passage: {
      title: "駅前カフェ ランチメニュー (Station Cafe Lunch Menu)",
      title_furigana: "駅(えき)前(まえ)カフェ ランチメニュー (Station Cafe Lunch Menu)",
      text: "【サクラカフェ ランチタイム 11:30〜14:00】\n・Aセット：カレーライス＋サラダ 750円\n・Bセット：サンドイッチ＋スープ 700円\n・Cセット：パスタ＋パン＋サラダ 850円\n★すべてのセットに＋150円でコーヒーまたは紅茶を付けることができます。\n※ランチタイムはお代わり自由の水を提供しています。",
      furigana_text: "【サクラカフェ ランチタイム 11:30〜14:00】\n・Aセット：カレーライス＋サラダ 750円(えん)\n・Bセット：サンドイッチ＋スープ 700円(えん)\n・Cセット：パスタ＋パン＋サラダ 850円(えん)\n★すべてのセットに＋150円(えん)でコーヒーまたは紅(こう)茶(ちゃ)を付(つ)けることができます。\n※ランチタイムはお代(か)わり自(じ)由(ゆう)の水(みず)を提(てい)供(きょう)しています。"
    },
    question: {
      question_id: "q11",
      prompt_japanese: "Aセットに紅茶を付けて注文すると、代金はいくらになりますか。",
      prompt_furigana: "Aセットに紅(こう)茶(ちゃ)を付(つ)けて注(ちゅう)文(もん)すると、代(だい)金(きん)はいくらになりますか。",
      prompt_english: "If you order Set A with black tea, how much will the total be?",
      options: [
        { option_id: 1, text: "750円", japanese: "750円", furigana: "750円(えん)", is_correct: false },
        { option_id: 2, text: "850円", japanese: "850円", furigana: "850円(えん)", is_correct: false },
        { option_id: 3, text: "900円", japanese: "900円", furigana: "900円(えん)", is_correct: true },
        { option_id: 4, text: "1,000円", japanese: "1,000円", furigana: "1,000円(えん)", is_correct: false }
      ],
      explanation: {
        summary: "Set A is 750 yen (Aセット: 750円) and adding black tea costs +150 yen (紅茶: +150円). 750 + 150 = 900 yen (900円).",
        key_words: [
          { word: "紅茶", reading: "こうちゃ", meaning: "black tea" },
          { word: "注文", reading: "ちゅうもん", meaning: "order (food/goods)" },
          { word: "代金", reading: "だいきん", meaning: "bill / price / payment" },
          { word: "自由", reading: "じゆう", meaning: "free / unrestricted (refills)" }
        ]
      }
    }
  },
  {
    drill_id: "drill_dokkai_012",
    drill_type: "info_search",
    time_limit_seconds: 180,
    passage: {
      title: "美術館チケット案内 (Art Museum Ticket Notice)",
      title_furigana: "美(び)術(じゅつ)館(かん)チケット案(あん)内(ない) (Art Museum Ticket Notice)",
      text: "【東西美術館 企画展案内】\n開館時間：午前十時〜午後六時（金曜日は午後八時まで開館）\n休館日：月曜日（祝日の場合は開館、翌日火曜日休館）\n当日券：一般 1,200円 / 学生 800円 / 中学生以下 無料\n※十名以上の団体は一人につき200円引きになります。",
      furigana_text: "【東(とう)西(ざい)美(び)術(じゅつ)館(かん) 企(き)画(かく)展(てん)案(あん)内(ない)】\n開(かい)館(かん)時(じ)間(かん)：午(ご)前(ぜん)十(じゅう)時(じ)〜午(ご)後(ご)六(ろく)時(じ)（金(きん)曜(よう)日(び)は午(ご)後(ご)八(はち)時(じ)まで開(かい)館(かん)）\n休(きゅう)館(かん)日(び)：月(げつ)曜(よう)日(び)（祝(しゅく)日(じつ)の場合(ばあい)は開(かい)館(かん)、翌(よく)日(じつ)火(か)曜(よう)日(び)休(きゅう)館(かん)）\n当(とう)日(じつ)券(けん)：一(いっ)般(ぱん) 1,200円(えん) / 学(がく)生(せい) 800円(えん) / 中(ちゅう)学(がく)生(せい)以(い)下(か) 無(む)料(りょう)\n※十(じゅう)名(めい)以(い)上(じょう)の団(だん)体(たい)は一人(ひとり)につき200円(えん)引(び)きになります。"
    },
    question: {
      question_id: "q12",
      prompt_japanese: "美術館が夜八時まで開いているのは何曜日ですか。",
      prompt_furigana: "美(び)術(じゅつ)館(かん)が夜(よる)八(はち)時(じ)まで開(あ)いているのは何(なん)曜(よう)日(び)ですか。",
      prompt_english: "On what day of the week is the art museum open until 8:00 PM?",
      options: [
        { option_id: 1, text: "月曜日", japanese: "月曜日", furigana: "月(げつ)曜(よう)日(び)", is_correct: false },
        { option_id: 2, text: "火曜日", japanese: "火曜日", furigana: "火(か)曜(よう)日(び)", is_correct: false },
        { option_id: 3, text: "金曜日", japanese: "金曜日", furigana: "金(きん)曜(よう)日(び)", is_correct: true },
        { option_id: 4, text: "日曜日", japanese: "日曜日", furigana: "日(にち)曜(よう)日(び)", is_correct: false }
      ],
      explanation: {
        summary: "The notice says '金曜日は午後八時まで開館' (On Fridays open until 8:00 PM).",
        key_words: [
          { word: "美術館", reading: "びじゅつかん", meaning: "art museum" },
          { word: "企画展", reading: "きかくてん", meaning: "special exhibition" },
          { word: "翌日", reading: "よくじつ", meaning: "the following day" },
          { word: "団体", reading: "だんたい", meaning: "group / organization" }
        ]
      }
    }
  }
];
