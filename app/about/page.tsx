import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "当サイトについて",
  description: "月夜の卓は、メジャーアルカナ22枚で気軽に楽しめるタロット占いサイトです。",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-widest text-mystic-violet">
          About
        </span>
        <h1 className="font-serif text-4xl text-mystic-gold">当サイトについて</h1>
      </header>

      <section className="flex flex-col gap-4 text-sm leading-relaxed text-white/85">
        <p>
          月夜の卓（つきよのたく）は、タロットのメジャーアルカナ22枚で気軽に占いを楽しめる Web サイトです。
          1枚引きで今日のヒントを得たり、過去・現在・未来の3枚スプレッドで自分のテーマを見つめ直したりできます。
        </p>
        <p>
          解釈はあくまで娯楽目的のものであり、占いの結果が将来や事実を保証するものではありません。
          重要な判断は、信頼できる方への相談や専門家の助言と組み合わせてご検討ください。
        </p>
        <p>
          いつ訪れても、心が少し軽くなるような場所にしたいと思っています。
        </p>
      </section>

      <section className="rounded-2xl border border-white/10 bg-midnight-900/60 p-6 text-sm text-white/75">
        <h2 className="mb-2 font-serif text-xl text-mystic-gold">使い方</h2>
        <ul className="list-disc pl-5">
          <li>1枚引き: 今日の流れや一つの問いに、短いヒントが欲しいときに。</li>
          <li>3枚スプレッド: 一つのテーマを、過去・現在・未来の三方向から読みたいときに。</li>
        </ul>
      </section>
    </div>
  );
}
