import { ALL_CARDS, type Card } from "@/lib/cards";

export type QuestionId = "q1" | "q2" | "q3";

export type QuestionOption = {
  value: string;
  label: string;
};

export type Question = {
  id: QuestionId;
  prompt: string;
  caption: string;
  options: QuestionOption[];
};

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    prompt: "今、心の中で一番気になっていることは？",
    caption: "深く考えず、最初に浮かんだものを選んでください。",
    options: [
      { value: "love", label: "恋愛のこと" },
      { value: "work", label: "仕事や勉強のこと" },
      { value: "future", label: "自分の未来" },
      { value: "anxiety", label: "なんとなく不安" },
    ],
  },
  {
    id: "q2",
    prompt: "自分を一言で表すなら？",
    caption: "「最近の自分」で構いません。",
    options: [
      { value: "active", label: "行動派" },
      { value: "careful", label: "慎重派" },
      { value: "intuitive", label: "直感派" },
      { value: "thinker", label: "思考派" },
    ],
  },
  {
    id: "q3",
    prompt: "今いちばん欲しいのは？",
    caption: "ひとつだけ選んでください。",
    options: [
      { value: "answer", label: "答え" },
      { value: "courage", label: "勇気" },
      { value: "comfort", label: "安心" },
      { value: "trigger", label: "きっかけ" },
    ],
  },
];

export type Answers = [string, string, string];

// Q1|Q2|Q3 → cardId (0-21)
const MAPPING: Record<string, number> = {
  // Q1=love（恋愛）
  "love|active|answer": 1,
  "love|active|courage": 7,
  "love|active|comfort": 19,
  "love|active|trigger": 0,
  "love|careful|answer": 5,
  "love|careful|courage": 8,
  "love|careful|comfort": 14,
  "love|careful|trigger": 10,
  "love|intuitive|answer": 2,
  "love|intuitive|courage": 6,
  "love|intuitive|comfort": 3,
  "love|intuitive|trigger": 15,
  "love|thinker|answer": 11,
  "love|thinker|courage": 4,
  "love|thinker|comfort": 17,
  "love|thinker|trigger": 13,
  // Q1=work（仕事）
  "work|active|answer": 1,
  "work|active|courage": 7,
  "work|active|comfort": 19,
  "work|active|trigger": 10,
  "work|careful|answer": 4,
  "work|careful|courage": 8,
  "work|careful|comfort": 14,
  "work|careful|trigger": 5,
  "work|intuitive|answer": 2,
  "work|intuitive|courage": 0,
  "work|intuitive|comfort": 17,
  "work|intuitive|trigger": 13,
  "work|thinker|answer": 11,
  "work|thinker|courage": 4,
  "work|thinker|comfort": 9,
  "work|thinker|trigger": 21,
  // Q1=future（自分の未来）
  "future|active|answer": 1,
  "future|active|courage": 7,
  "future|active|comfort": 19,
  "future|active|trigger": 0,
  "future|careful|answer": 9,
  "future|careful|courage": 8,
  "future|careful|comfort": 14,
  "future|careful|trigger": 21,
  "future|intuitive|answer": 2,
  "future|intuitive|courage": 17,
  "future|intuitive|comfort": 3,
  "future|intuitive|trigger": 10,
  "future|thinker|answer": 11,
  "future|thinker|courage": 4,
  "future|thinker|comfort": 5,
  "future|thinker|trigger": 20,
  // Q1=anxiety（なんとなく不安）
  "anxiety|active|answer": 18,
  "anxiety|active|courage": 16,
  "anxiety|active|comfort": 19,
  "anxiety|active|trigger": 13,
  "anxiety|careful|answer": 9,
  "anxiety|careful|courage": 8,
  "anxiety|careful|comfort": 17,
  "anxiety|careful|trigger": 12,
  "anxiety|intuitive|answer": 2,
  "anxiety|intuitive|courage": 7,
  "anxiety|intuitive|comfort": 14,
  "anxiety|intuitive|trigger": 20,
  "anxiety|thinker|answer": 18,
  "anxiety|thinker|courage": 16,
  "anxiety|thinker|comfort": 9,
  "anxiety|thinker|trigger": 15,
};

export function diagnoseCard(answers: Answers): Card {
  const key = answers.join("|");
  const id = MAPPING[key] ?? 0;
  return ALL_CARDS.find((c) => c.id === id) ?? ALL_CARDS[0];
}

// per-card な「あなたへのメッセージ」（診断結果ページで個別表示）
export const CARD_MESSAGES: Record<number, string> = {
  0: "今のあなたは、新しい一歩に背中を押されているところ。先のことを考えすぎず、好奇心のままに動いてみていい時期です。",
  1: "今のあなたは、自分の中の力を組み合わせて何かを生み出せるタイミング。思考と行動が噛み合いやすい、頼もしい時期です。",
  2: "今のあなたは、外の声よりも内側の感覚に答えを持っているタイミング。少し静かな時間を取ると、必要なものが見えてきます。",
  3: "今のあなたは、誰かに愛情を注ぎ、また受け取れる豊かな状態。自分自身を慈しむ姿勢が、周りにも伝わっていきます。",
  4: "今のあなたは、地に足のついた決断を下す時。長期的に守りたいものを軸にすると、迷いがほどけていきます。",
  5: "今のあなたは、信頼できる人や王道のやり方が味方になる時期。先人の知恵を借りることに迷いはいりません。",
  6: "今のあなたは、心が動く方を選ぶ勇気を試されているところ。理屈より、本当に望むものに従ってみてください。",
  7: "今のあなたは、迷いを断ち切って前進すべき局面。スピードが味方する時期です。",
  8: "今のあなたは、力でねじ伏せず優しさで受け止める強さを持っている人。穏やかな強さが状況を変えていきます。",
  9: "今のあなたは、ひとりの時間が答えを照らしてくれる時期。外の声を一旦置いて、自分の灯りを頼りに進んでみて。",
  10: "今のあなたは、流れが大きく変わるタイミング。来たチャンスは、完璧でなくてもまず掴んでみる時です。",
  11: "今のあなたは、事実をもとに筋を通すべき時。あなたの誠実さが、正しく評価されていきます。",
  12: "今のあなたは、あえて動かないことが答えになる時期。視点を変えると、見えなかったものが見えてきます。",
  13: "今のあなたは、ひとつの章を閉じて、新しい章へ進む節目にいます。終わりは、本来のあなたに戻る入口でもあります。",
  14: "今のあなたは、極端を避けてちょうどいいバランスを探る時。穏やかな時間が、味方します。",
  15: "今のあなたは、手放しにくいものほど、自分を縛っているのかもしれない時期。本当に必要か、問い直してみる勇気を。",
  16: "今のあなたは、突然の変化や気づきを通り抜けようとしているところ。崩れたあとに、本物だけが残ります。",
  17: "今のあなたは、未来に光が見える時期。理想を言葉にすると、現実が動き始めます。",
  18: "今のあなたは、見えない部分の大きい時期。直感を尊重しつつ、決断は急がないでいい時です。",
  19: "今のあなたは、明るく素直なエネルギーが満ちている状態。素直な気持ちを表に出すほど、うまくいきます。",
  20: "今のあなたは、過去を清算して新しい段階へ進む時。呼ばれた声に応える勇気が、扉を開けてくれます。",
  21: "今のあなたは、ひとつのサイクルが完成しようとしている時期。次の旅の準備を、心穏やかに始めてください。",
};

export function getCardMessage(cardId: number): string {
  return CARD_MESSAGES[cardId] ?? CARD_MESSAGES[0];
}
