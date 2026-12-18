export const languages = {
  "zh-Hans": { name: "Mandarin", script: "Hanzi", spaced: false },
  ja: { name: "Japanese", script: "Kanji", spaced: false },
  es: { name: "Spanish", spaced: true },
  fr: { name: "French", spaced: true },
  de: { name: "German", spaced: true },
  it: { name: "Italian", spaced: true },
  nl: { name: "Dutch", spaced: true },
};

// Words and characters use [text, English meaning, reading, note].
// Phrases use [first word index, exclusive end index, English meaning, note].
export const scenes = [
  {
    id: "coffee",
    title: "At the café",
    alt: "Cups of coffee surrounded by green plants",
    translation: "I’d like a cup of coffee.",
    lessons: {
      "zh-Hans": {
        words: [["我", "I, me", "wǒ"], ["想", "would like to, want to", "xiǎng"], ["喝", "to drink", "hē"], ["一", "one", "yì"], ["杯", "cup, cupful", "bēi", "The measure word for drinks served in a cup or glass."], ["咖啡", "coffee", "kāfēi", "A loanword written with two characters chosen for their sounds."]],
        phrases: [[1, 3, "would like to drink"], [3, 6, "a cup of coffee", "The pattern is number + measure word + noun."]],
        characters: [["我", "I, me", "wǒ"], ["想", "to think, to want", "xiǎng"], ["喝", "to drink", "hē"], ["一", "one", "yī", "Here it is pronounced yì before bēi."], ["杯", "cup", "bēi"], ["咖", "kā in the word for coffee", "kā"], ["啡", "fēi in the word for coffee", "fēi"]],
        focus: 5,
      },
      ja: {
        words: [["コーヒー", "coffee", "kōhī"], ["を", "marks the direct object", "o"], ["一杯", "one cup or glass", "ippai"], ["ください", "please give me", "kudasai"]],
        phrases: [[0, 3, "one cup of coffee"], [2, 4, "one cup, please"]],
        characters: [["一", "one", "いち · ichi", "In 一杯, its sound combines with 杯 to make ippai."], ["杯", "cup, counter for cupfuls", "はい · hai", "In 一杯, read as part of ippai."]],
      },
      es: {
        words: [["Quisiera", "I’d like", "", "A polite form of querer, to want."], ["una", "a, one", "", "Feminine singular, matching taza."], ["taza", "cup"], ["de", "of"], ["café", "coffee"]],
        phrases: [[1, 3, "a cup"], [1, 5, "a cup of coffee"]], focus: 4,
      },
      fr: {
        words: [["Je", "I"], ["voudrais", "would like", "", "The conditional form of vouloir, to want."], ["une", "a, one"], ["tasse", "cup"], ["de", "of"], ["café", "coffee"]],
        phrases: [[0, 2, "I’d like"], [2, 6, "a cup of coffee"]], focus: 5,
      },
      de: {
        words: [["Ich", "I"], ["hätte", "would have", "", "A subjunctive form of haben, to have."], ["gern", "gladly, with pleasure"], ["eine", "a, one"], ["Tasse", "cup"], ["Kaffee", "coffee"]],
        phrases: [[0, 3, "I’d like", "Ich hätte gern is a polite way to order something."], [3, 6, "a cup of coffee"]], focus: 5,
      },
      it: {
        words: [["Vorrei", "I’d like", "", "The conditional form of volere, to want."], ["una", "a, one"], ["tazza", "cup"], ["di", "of"], ["caffè", "coffee"]],
        phrases: [[1, 3, "a cup"], [1, 5, "a cup of coffee"]], focus: 4,
      },
      nl: {
        words: [["Ik", "I"], ["wil", "want"], ["graag", "gladly, willingly"], ["een", "a, an"], ["kop", "cup"], ["koffie", "coffee"]],
        phrases: [[0, 3, "I’d like", "Graag softens the request."], [3, 6, "a cup of coffee"]], focus: 5,
      },
    },
  },
  {
    id: "noodles",
    title: "A bowl of ramen",
    alt: "A bowl of ramen with egg and vegetables",
    translation: "This ramen is delicious.",
    lessons: {
      "zh-Hans": {
        words: [["这", "this", "zhè"], ["碗", "bowl, bowlful", "wǎn"], ["拉面", "ramen, pulled noodles", "lāmiàn"], ["真", "really", "zhēn"], ["好吃", "delicious, tasty", "hǎochī"]],
        phrases: [[0, 3, "this bowl of ramen"], [3, 5, "really delicious"]],
        characters: [["这", "this", "zhè"], ["碗", "bowl", "wǎn"], ["拉", "to pull", "lā"], ["面", "noodles (in 拉面)", "miàn"], ["真", "real, really", "zhēn"], ["好", "good", "hǎo"], ["吃", "to eat", "chī"]],
        focus: 4,
      },
      ja: {
        words: [["この", "this (before a noun)", "kono"], ["ラーメン", "ramen", "rāmen"], ["は", "marks the topic", "wa"], ["美味しい", "delicious", "oishii"], ["です", "polite sentence ending", "desu"]],
        phrases: [[0, 2, "this ramen"], [3, 5, "is delicious"]],
        characters: [["美", "beauty", "び · bi", "In 美味しい, 美味 is read together as おい."], ["味", "taste, flavor", "あじ · aji", "In 美味しい, 美味 is read together as おい."]],
        focus: 3,
      },
      es: {
        words: [["Este", "this"], ["ramen", "ramen"], ["está", "is", "", "A form of estar used here to describe how the food tastes."], ["delicioso", "delicious"]],
        phrases: [[0, 2, "this ramen"], [2, 4, "is delicious"]], focus: 3,
      },
      fr: {
        words: [["Ce", "this"], ["ramen", "ramen"], ["est", "is"], ["délicieux", "delicious"]],
        phrases: [[0, 2, "this ramen"], [2, 4, "is delicious"]], focus: 3,
      },
      de: {
        words: [["Diese", "this"], ["Ramen", "ramen, ramen noodles"], ["sind", "are"], ["lecker", "delicious"]],
        phrases: [[0, 2, "these ramen noodles"], [2, 4, "are delicious", "Ramen refers to the noodles here, so the verb is plural."]], focus: 3,
      },
      it: {
        words: [["Questo", "this"], ["ramen", "ramen"], ["è", "is"], ["delizioso", "delicious"]],
        phrases: [[0, 2, "this ramen"], [2, 4, "is delicious"]], focus: 3,
      },
      nl: {
        words: [["Deze", "this"], ["ramen", "ramen"], ["is", "is"], ["heerlijk", "delicious, delightful"]],
        phrases: [[0, 2, "this ramen"], [2, 4, "is delicious"]], focus: 3,
      },
    },
  },
  {
    id: "rain",
    title: "A rainy day",
    alt: "A person with an umbrella on a rainy city street",
    translation: "It’s raining outside.",
    lessons: {
      "zh-Hans": {
        words: [["外面", "outside", "wàimian"], ["在", "marks an action in progress", "zài"], ["下雨", "to rain", "xiàyǔ"]],
        phrases: [[1, 3, "it’s raining", "在 before a verb shows the action is happening now."]],
        characters: [["外", "outside", "wài"], ["面", "side, surface", "miàn", "It is unstressed in 外面."], ["在", "at; in progress", "zài"], ["下", "down, to fall", "xià"], ["雨", "rain", "yǔ"]],
        focus: 2,
      },
      ja: {
        words: [["外", "outside", "soto"], ["で", "marks where something happens", "de"], ["雨", "rain", "ame"], ["が", "marks the subject", "ga"], ["降っています", "is falling", "futte imasu"]],
        phrases: [[0, 2, "outside"], [2, 5, "it’s raining", "Literally, rain is falling."]],
        characters: [["外", "outside", "そと · soto"], ["雨", "rain", "あめ · ame"], ["降", "to fall, come down", "ふ · fu", "Read fu in 降っています."]],
        focus: 4,
      },
      es: {
        words: [["Está", "is"], ["lloviendo", "raining"], ["fuera", "outside"]],
        phrases: [[0, 2, "it’s raining"]], focus: 1,
      },
      fr: {
        words: [["Il", "it", "", "A placeholder subject used with the weather verb pleuvoir."], ["pleut", "is raining"], ["dehors", "outside"]],
        phrases: [[0, 2, "it’s raining"]], focus: 1,
      },
      de: {
        words: [["Draußen", "outside"], ["regnet", "is raining"], ["es", "it"]],
        phrases: [[1, 3, "it’s raining", "The verb stays in second position after Draußen."]], focus: 1,
      },
      it: {
        words: [["Fuori", "outside"], ["sta", "is", "", "A form of stare used with the gerund to express an action in progress."], ["piovendo", "raining"]],
        phrases: [[1, 3, "it’s raining"]], focus: 2,
      },
      nl: {
        words: [["Het", "it"], ["regent", "is raining"], ["buiten", "outside"]],
        phrases: [[0, 2, "it’s raining"]], focus: 1,
      },
    },
  },
  {
    id: "cat",
    title: "A resting cat",
    alt: "An orange cat lying down with its eyes closed",
    translation: "The cat is lying down.",
    lessons: {
      "zh-Hans": {
        words: [["猫", "cat", "māo"], ["正", "right now", "zhèng"], ["躺", "to lie down", "tǎng"], ["着", "marks a continuing state", "zhe"]],
        phrases: [[1, 4, "is lying down right now"], [2, 4, "is lying down", "着 describes the state of staying in that position."]],
        characters: [["猫", "cat", "māo"], ["正", "right now, exactly", "zhèng"], ["躺", "to lie down", "tǎng"], ["着", "marks a continuing state", "zhe"]],
      },
      ja: {
        words: [["猫", "cat", "neko"], ["が", "marks the subject", "ga"], ["横", "side", "yoko"], ["に", "marks the resulting position here", "ni"], ["なっています", "is in the resulting state", "natte imasu"]],
        phrases: [[0, 2, "the cat (subject)"], [2, 5, "is lying down", "横になる means to lie down."]],
        characters: [["猫", "cat", "ねこ · neko"], ["横", "side, horizontal", "よこ · yoko"]],
      },
      es: {
        words: [["El", "the"], ["gato", "cat"], ["está", "is"], ["tumbado", "lying down"]],
        phrases: [[0, 2, "the cat"], [2, 4, "is lying down"]], focus: 1,
      },
      fr: {
        words: [["Le", "the"], ["chat", "cat"], ["est", "is"], ["allongé", "lying down, stretched out"]],
        phrases: [[0, 2, "the cat"], [2, 4, "is lying down"]], focus: 1,
      },
      de: {
        words: [["Die", "the"], ["Katze", "cat"], ["liegt", "is lying"], ["da", "there"]],
        phrases: [[0, 2, "the cat"], [2, 4, "is lying there"]], focus: 1,
      },
      it: {
        words: [["Il", "the"], ["gatto", "cat"], ["è", "is"], ["sdraiato", "lying down, stretched out"]],
        phrases: [[0, 2, "the cat"], [2, 4, "is lying down"]], focus: 1,
      },
      nl: {
        words: [["De", "the"], ["kat", "cat"], ["ligt", "is lying"], ["daar", "there"]],
        phrases: [[0, 2, "the cat"], [2, 4, "is lying there"]], focus: 1,
      },
    },
  },
];
