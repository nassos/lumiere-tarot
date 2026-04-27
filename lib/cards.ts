export type Orientation = "upright" | "reversed";

export type Card = {
  id: number;
  name: string;
  nameJa: string;
  arcana: "major";
  keywordsJa: string[];
  upright: string;
  reversed: string;
  icon: string;
  image: string;
};

export const MAJOR_ARCANA: readonly Card[] = [
  {
    id: 0,
    name: "The Fool",
    nameJa: "愚者",
    arcana: "major",
    keywordsJa: ["始まり", "自由", "可能性"],
    upright:
      "新しい一歩を踏み出すタイミング。先のことより、まず動き出す勇気が答えを連れてきます。",
    reversed:
      "無計画な行動や軽率な判断への注意。立ち止まって、本当に進みたい方向を見直してみましょう。",
    icon: "🌸",
    image: "00-fool.jpg",
  },
  {
    id: 1,
    name: "The Magician",
    nameJa: "魔術師",
    arcana: "major",
    keywordsJa: ["創造", "意思", "実行力"],
    upright:
      "持っている力を組み合わせれば結果が出せる時。思考と行動が噛み合い、状況を動かせます。",
    reversed:
      "迷いや準備不足が見える時期。手元にある材料を整理し、目的を明確にしてから動きましょう。",
    icon: "✨",
    image: "01-magician.jpg",
  },
  {
    id: 2,
    name: "The High Priestess",
    nameJa: "女教皇",
    arcana: "major",
    keywordsJa: ["直感", "静けさ", "内省"],
    upright:
      "答えはすでにあなたの中にあります。情報を増やすより、静かに耳をすませる時。",
    reversed:
      "感情に振り回されて直感が鈍くなりがち。一度距離を取り、心の声を取り戻しましょう。",
    icon: "🌙",
    image: "02-high-priestess.jpg",
  },
  {
    id: 3,
    name: "The Empress",
    nameJa: "女帝",
    arcana: "major",
    keywordsJa: ["豊かさ", "育む", "創造性"],
    upright:
      "丁寧に育てれば実りの時期。人や物事に愛情を注ぐことが、巡って戻ってきます。",
    reversed:
      "頑張りすぎや過保護のサイン。自分自身のケアを後回しにしないでください。",
    icon: "🌹",
    image: "03-empress.jpg",
  },
  {
    id: 4,
    name: "The Emperor",
    nameJa: "皇帝",
    arcana: "major",
    keywordsJa: ["秩序", "責任", "決断"],
    upright:
      "ルールと構造があなたを支える時。決断に迷うなら、長期的に守りたいものを基準に。",
    reversed:
      "支配欲や頑なさが空回りしがち。柔らかさを取り戻すと、流れが変わります。",
    icon: "👑",
    image: "04-emperor.jpg",
  },
  {
    id: 5,
    name: "The Hierophant",
    nameJa: "教皇",
    arcana: "major",
    keywordsJa: ["学び", "伝統", "助言"],
    upright:
      "信頼できる人や王道のやり方が味方。先人の知恵を借りることに迷いはいりません。",
    reversed:
      "型にとらわれすぎていないか確認を。自分なりの道を選ぶ余地があります。",
    icon: "🗝️",
    image: "05-hierophant.jpg",
  },
  {
    id: 6,
    name: "The Lovers",
    nameJa: "恋人",
    arcana: "major",
    keywordsJa: ["選択", "調和", "絆"],
    upright:
      "心が動く方を選ぶ勇気が問われています。理屈より、本当に望むものへ。",
    reversed:
      "迷いやすれ違いが目立つ時期。価値観のズレを言葉にすると、関係が前進します。",
    icon: "💕",
    image: "06-lovers.jpg",
  },
  {
    id: 7,
    name: "The Chariot",
    nameJa: "戦車",
    arcana: "major",
    keywordsJa: ["前進", "勝利", "意志"],
    upright:
      "迷いを断ち切って前進を。スピードがあなたに味方する局面です。",
    reversed:
      "焦りや独走で空回り中かも。一度ハンドルを握り直し、行き先を確認しましょう。",
    icon: "🛡️",
    image: "07-chariot.jpg",
  },
  {
    id: 8,
    name: "Strength",
    nameJa: "力",
    arcana: "major",
    keywordsJa: ["勇気", "忍耐", "受容"],
    upright:
      "力でねじ伏せず、優しさで受け止める時。穏やかな強さが状況を変えます。",
    reversed:
      "自信のなさや焦りが顔を出している時。小さな成功体験を積んでいきましょう。",
    icon: "🦁",
    image: "08-strength.jpg",
  },
  {
    id: 9,
    name: "The Hermit",
    nameJa: "隠者",
    arcana: "major",
    keywordsJa: ["内省", "孤独", "探求"],
    upright:
      "一人の時間が答えを照らします。外の声を一旦置いて、自分の灯りを頼りに。",
    reversed:
      "閉じこもりすぎているサイン。信頼できる相手と話すと、視界が開けます。",
    icon: "🕯️",
    image: "09-hermit.jpg",
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameJa: "運命の輪",
    arcana: "major",
    keywordsJa: ["転機", "巡り合わせ", "変化"],
    upright:
      "流れが変わる時。来たチャンスは、完璧でなくてもまず掴んでみましょう。",
    reversed:
      "停滞や繰り返しを感じる時期。同じパターンに気づき、一つだけ手放すと動き出します。",
    icon: "🎡",
    image: "10-wheel-of-fortune.jpg",
  },
  {
    id: 11,
    name: "Justice",
    nameJa: "正義",
    arcana: "major",
    keywordsJa: ["公正", "判断", "責任"],
    upright:
      "事実をもとに筋を通すべき時。あなたの誠実さが正しく評価されます。",
    reversed:
      "感情と事実が混ざりがち。判断を急がず、一度書き出して整理を。",
    icon: "⚖️",
    image: "11-justice.jpg",
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameJa: "吊された男",
    arcana: "major",
    keywordsJa: ["視点転換", "受容", "停滞"],
    upright:
      "あえて動かないことが答え。視点を変えると、見えなかったものが見えてきます。",
    reversed:
      "我慢が長引いていませんか。手放すべきものを見極めるタイミングです。",
    icon: "⏳",
    image: "12-hanged-man.jpg",
  },
  {
    id: 13,
    name: "Death",
    nameJa: "死神",
    arcana: "major",
    keywordsJa: ["終わり", "再生", "変容"],
    upright:
      "終わりは新しい始まり。手放すことで、本来のあなたに戻れます。",
    reversed:
      "変化を恐れて踏みとどまっている時期。小さな一区切りから始めましょう。",
    icon: "🦋",
    image: "13-death.jpg",
  },
  {
    id: 14,
    name: "Temperance",
    nameJa: "節制",
    arcana: "major",
    keywordsJa: ["調和", "忍耐", "統合"],
    upright:
      "極端を避け、ちょうどいいバランスを探る時。穏やかな時間が味方します。",
    reversed:
      "無理や過剰がどこかに出ているサイン。リズムを整えてから動きましょう。",
    icon: "🌊",
    image: "14-temperance.jpg",
  },
  {
    id: 15,
    name: "The Devil",
    nameJa: "悪魔",
    arcana: "major",
    keywordsJa: ["執着", "誘惑", "依存"],
    upright:
      "手放しにくいものほど、自分を縛っているかもしれません。本当に必要か問い直しを。",
    reversed:
      "鎖が緩み、抜け出せる兆し。最初の一歩を、今日中に決めるとよさそうです。",
    icon: "🔥",
    image: "15-devil.jpg",
  },
  {
    id: 16,
    name: "The Tower",
    nameJa: "塔",
    arcana: "major",
    keywordsJa: ["崩壊", "気づき", "解放"],
    upright:
      "突然の変化や気づきがある時。崩れたところから本物だけが残ります。",
    reversed:
      "兆しを感じつつ放置している状態かも。早めに向き合うと衝撃を抑えられます。",
    icon: "⚡",
    image: "16-tower.jpg",
  },
  {
    id: 17,
    name: "The Star",
    nameJa: "星",
    arcana: "major",
    keywordsJa: ["希望", "癒し", "ビジョン"],
    upright:
      "未来に光が見える時。理想を言葉にすると、現実が動き始めます。",
    reversed:
      "自信や希望が薄れがち。今夜は早めに休み、明日の自分に託しましょう。",
    icon: "⭐",
    image: "17-star.jpg",
  },
  {
    id: 18,
    name: "The Moon",
    nameJa: "月",
    arcana: "major",
    keywordsJa: ["不安", "幻想", "潜在"],
    upright:
      "見えない部分が大きい時期。直感を尊重しつつ、決断は急がないで。",
    reversed:
      "霧が晴れる兆し。誤解や思い込みが解ければ、状況がはっきりします。",
    icon: "🌙",
    image: "18-moon.jpg",
  },
  {
    id: 19,
    name: "The Sun",
    nameJa: "太陽",
    arcana: "major",
    keywordsJa: ["成功", "活力", "純粋"],
    upright:
      "明るく素直なエネルギーが味方。素直な気持ちを表に出すほどうまくいきます。",
    reversed:
      "本来の輝きが少し曇り気味。期待値を一度下げ、できたことに目を向けて。",
    icon: "☀️",
    image: "19-sun.jpg",
  },
  {
    id: 20,
    name: "Judgement",
    nameJa: "審判",
    arcana: "major",
    keywordsJa: ["復活", "決断", "覚醒"],
    upright:
      "過去を清算し、新しい段階へ。呼ばれた声に応える時です。",
    reversed:
      "後悔や決めきれなさが残っているサイン。事実と感情を分けて受け止めましょう。",
    icon: "🎺",
    image: "20-judgement.jpg",
  },
  {
    id: 21,
    name: "The World",
    nameJa: "世界",
    arcana: "major",
    keywordsJa: ["完成", "達成", "統合"],
    upright:
      "一つのサイクルが完成する時。次の旅の準備を、心穏やかに始めましょう。",
    reversed:
      "ゴール目前で詰めが甘くなりがち。最後の一押しに丁寧さを忘れずに。",
    icon: "🌍",
    image: "21-world.jpg",
  },
];

export const ALL_CARDS: readonly Card[] = MAJOR_ARCANA;

export function findCard(id: number): Card | undefined {
  return ALL_CARDS.find((card) => card.id === id);
}

export function cardSlug(card: Card): string {
  return card.image.replace(/^\d+-/, "").replace(/\.jpg$/, "");
}

export function findCardBySlug(slug: string): Card | undefined {
  return ALL_CARDS.find((card) => cardSlug(card) === slug);
}

const ROMAN_NUMERALS = [
  "0", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI",
  "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX", "XXI",
] as const;

export function cardRoman(card: Card): string {
  return ROMAN_NUMERALS[card.id] ?? String(card.id);
}
