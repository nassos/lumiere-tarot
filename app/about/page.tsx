import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "当サイトについて",
  description:
    "Lumière Tarot は、メジャーアルカナ22枚で恋愛のお悩みにやさしく寄り添うタロット占いサービスです。",
};

export default function AboutPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-6 py-12">
      <header className="flex flex-col gap-3">
        <span className="lumiere-divider">About</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">当サイトについて</h1>
      </header>

      <section className="flex flex-col gap-4 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 text-sm leading-relaxed text-lumiere-ink/85 shadow-card">
        <p>
          Lumière Tarot は、タロットのメジャーアルカナ22枚で気軽に占いを楽しめる Web サイトです。
          1枚引きで今日のヒントを得たり、過去・現在・未来の3枚スプレッドで自分のテーマを見つめ直したりできます。
        </p>
        <p>
          各カードの基本解釈に加えて、「AI で個別の解釈を読む」機能では、あなたの問いに合わせて AI（大規模言語モデル）がパーソナルな解釈を書き起こします。AI による出力であり、人間の鑑定士による鑑定ではありません。
        </p>
        <p>
          解釈はあくまで娯楽目的のものであり、占いの結果が将来や事実を保証するものではありません。
          重要な判断は、信頼できる方への相談や専門家の助言と組み合わせてご検討ください。
        </p>
        <p>いつ訪れても、心が少し軽くなるような場所にしたいと思っています。</p>
      </section>

      <section className="rounded-3xl border border-lumiere-lavender-100 bg-lumiere-card-feature p-6 text-sm text-lumiere-ink/75 shadow-card">
        <h2 className="mb-2 font-serif text-xl text-lumiere-ink">使い方</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>1枚引き: 今日の流れや一つの問いに、短いヒントが欲しいときに。</li>
          <li>3枚スプレッド: 一つのテーマを、過去・現在・未来の三方向から読みたいときに。</li>
          <li>
            AI で個別の解釈を読む: カードを引いたあとに表示されるボタンから、あなたの問いに沿った個別解釈を生成します。
          </li>
          <li>
            結果の共有: AI 解釈の生成後に表示される共有ボタンから、結果ページの URL を SNS にシェアしたり画像として保存したりできます。
          </li>
        </ul>
        <p className="mt-3 text-xs text-lumiere-mute">
          ※ 質問テキストには氏名や連絡先など機微な情報を入れないでください。詳しくは
          {" "}
          <a href="/privacy" className="text-lumiere-purple-700 underline">
            プライバシーポリシー
          </a>
          をご確認ください。
        </p>
      </section>
    </div>
  );
}
