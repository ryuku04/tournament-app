export const PATTERNS = [
  {
    id: "dinosaur",
    name: "きょうりゅう",
    icon: "🦕",
    characters: [
      { name: "ティラノサウルス", emoji: "🦖", color: "#e74c3c" },
      { name: "トリケラトプス", emoji: "🦕", color: "#27ae60" },
      { name: "ステゴサウルス", emoji: "🦎", color: "#2980b9" },
      { name: "プテラノドン", emoji: "🦅", color: "#f39c12" },
      { name: "ブラキオサウルス", emoji: "🦒", color: "#8e44ad" },
      { name: "ヴェロキラプトル", emoji: "🐊", color: "#16a085" },
      { name: "アンキロサウルス", emoji: "🐢", color: "#d35400" },
      { name: "スピノサウルス", emoji: "🐉", color: "#2c3e50" },
    ],
  },
  {
    id: "sea",
    name: "うみのいきもの",
    icon: "🐙",
    characters: [
      { name: "サメ", emoji: "🦈", color: "#636e72" },
      { name: "クジラ", emoji: "🐳", color: "#0984e3" },
      { name: "タコ", emoji: "🐙", color: "#d63031" },
      { name: "ウミガメ", emoji: "🐢", color: "#00b894" },
      { name: "イルカ", emoji: "🐬", color: "#74b9ff" },
      { name: "カニ", emoji: "🦀", color: "#e17055" },
      { name: "フグ", emoji: "🐡", color: "#fdcb6e" },
      { name: "クラゲ", emoji: "🪼", color: "#a29bfe" },
    ],
  },
  {
    id: "space",
    name: "うちゅう",
    icon: "🚀",
    characters: [
      { name: "ロケット", emoji: "🚀", color: "#e74c3c" },
      { name: "ユーフォー", emoji: "🛸", color: "#00b894" },
      { name: "おほしさま", emoji: "⭐", color: "#fdcb6e" },
      { name: "おつきさま", emoji: "🌙", color: "#636e72" },
      { name: "たいよう", emoji: "☀️", color: "#f39c12" },
      { name: "ちきゅう", emoji: "🌍", color: "#0984e3" },
      { name: "いんせき", emoji: "☄️", color: "#d63031" },
      { name: "うちゅうじん", emoji: "👽", color: "#6c5ce7" },
    ],
  },
  {
    id: "animal",
    name: "どうぶつ",
    icon: "🦁",
    characters: [
      { name: "ライオン", emoji: "🦁", color: "#f39c12" },
      { name: "ゾウ", emoji: "🐘", color: "#636e72" },
      { name: "パンダ", emoji: "🐼", color: "#2d3436" },
      { name: "キリン", emoji: "🦒", color: "#fdcb6e" },
      { name: "ゴリラ", emoji: "🦍", color: "#6c5ce7" },
      { name: "ペンギン", emoji: "🐧", color: "#0984e3" },
      { name: "ウサギ", emoji: "🐰", color: "#fd79a8" },
      { name: "ワシ", emoji: "🦅", color: "#e17055" },
    ],
  },
  {
    id: "bug",
    name: "むし",
    icon: "🦋",
    characters: [
      { name: "チョウチョ", emoji: "🦋", color: "#a29bfe" },
      { name: "ハチ", emoji: "🐝", color: "#fdcb6e" },
      { name: "テントウムシ", emoji: "🐞", color: "#e74c3c" },
      { name: "バッタ", emoji: "🦗", color: "#00b894" },
      { name: "アリ", emoji: "🐜", color: "#2d3436" },
      { name: "クモ", emoji: "🕷️", color: "#636e72" },
      { name: "サソリ", emoji: "🦂", color: "#d35400" },
      { name: "カブトムシ", emoji: "🪲", color: "#6c3483" },
    ],
  },
  {
    id: "food",
    name: "たべもの",
    icon: "🍕",
    characters: [
      { name: "ピザ", emoji: "🍕", color: "#e17055" },
      { name: "ハンバーガー", emoji: "🍔", color: "#fdcb6e" },
      { name: "おすし", emoji: "🍣", color: "#e74c3c" },
      { name: "ケーキ", emoji: "🍰", color: "#fd79a8" },
      { name: "ドーナツ", emoji: "🍩", color: "#d35400" },
      { name: "りんご", emoji: "🍎", color: "#00b894" },
      { name: "アイス", emoji: "🍦", color: "#74b9ff" },
      { name: "タコス", emoji: "🌮", color: "#f39c12" },
    ],
  },
  {
    id: "family",
    name: "かぞく",
    icon: "👪",
    characters: [
      { name: "パパ", emoji: "👨", color: "#0984e3" },
      { name: "ママ", emoji: "👩", color: "#fd79a8" },
      { name: "おにいちゃん", emoji: "👦", color: "#00b894" },
      { name: "おねえちゃん", emoji: "👧", color: "#a29bfe" },
      { name: "いもうと", emoji: "👶", color: "#e17055" },
      { name: "おばあちゃん", emoji: "🧓", color: "#fdcb6e" },
      { name: "じーじ", emoji: "👴", color: "#d35400" },
      { name: "ばーば", emoji: "👵", color: "#e74c3c" },
    ],
  },
];

export function generateCharacters(patternId) {
  const pattern = PATTERNS.find((p) => p.id === patternId) || PATTERNS[0];
  return pattern.characters.map((c, i) => ({
    id: i + 1,
    name: c.name,
    emoji: c.emoji,
    color: c.color,
    power: 50 + Math.floor(Math.random() * 51),
  }));
}

export function getPattern(patternId) {
  return PATTERNS.find((p) => p.id === patternId) || PATTERNS[0];
}
