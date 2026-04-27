import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "利用規約",
};

export default function TermsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-6 py-12 text-sm leading-relaxed text-lumiere-ink/85">
      <header className="flex flex-col gap-2">
        <span className="lumiere-divider">Terms</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">利用規約</h1>
      </header>

      <article className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">1. はじめに</h2>
          <p>
            本利用規約は、Lumière Tarot（以下「本サイト」）の利用条件を定めるものです。
            本サイトを利用された時点で、本規約および
            <a href="/privacy" className="text-lumiere-purple-700 underline">
              プライバシーポリシー
            </a>
            に同意したものとみなします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            2. 占い結果の取り扱い
          </h2>
          <p>
            本サイトの占い結果は娯楽目的で提供されるものであり、特定の事実・将来・行動の結果を保証するものではありません。
            医療・法律・投資・進路・人間関係など、人生に関わる重要な判断は、占い結果のみに基づかず、専門家への相談や信頼できる情報源と併せてご検討ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            3. AI による解釈の利用について
          </h2>
          <p className="mb-2">
            「AI で個別の解釈を読む」機能は、ユーザーの問いと引かれたカード情報を OpenAI の API に送信し、AI（大規模言語モデル）が生成した文章を表示するものです。生成される解釈は AI による出力であり、人間の鑑定士による鑑定ではありません。
          </p>
          <p>
            本機能を利用された際、入力されたテキストは第三者（OpenAI）の処理過程に含まれます。詳細は
            <a href="/privacy" className="text-lumiere-purple-700 underline">
              プライバシーポリシー
            </a>
            をご確認ください。氏名・連絡先・他者の個人情報など機微な情報は入力しないでください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">4. 禁止事項</h2>
          <p className="mb-2">本サイトの利用にあたり、以下の行為を禁止します。</p>
          <ul className="list-disc space-y-1 pl-5">
            <li>法令または公序良俗に違反する利用</li>
            <li>他者を誹謗中傷する内容、差別的・暴力的・性的に不適切な内容を質問として入力する行為</li>
            <li>AI の安全制約を回避する目的でのプロンプトインジェクション等の試行</li>
            <li>本サイトの運営や他のユーザーの利用を妨害する行為</li>
            <li>本サイトに対する不正アクセス、過度な負荷をかける行為、自動化スクリプトによる継続的な利用</li>
            <li>本サイトのコンテンツを無断で複製・改変・再配布する行為</li>
            <li>その他、運営者が不適切と判断する行為</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">5. 免責事項</h2>
          <p>
            本サイトの利用、または利用できなかったことによりユーザーに生じたいかなる損害についても、運営者は一切の責任を負わないものとします。
            本サイトは予告なくサービスの提供内容を変更・停止することがあります。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">6. 規約の変更</h2>
          <p>
            運営者は、必要に応じて本規約を変更することがあります。変更後の規約は本ページに掲載した時点で効力を生じるものとし、継続して本サイトをご利用された場合、変更後の規約に同意いただいたものとみなします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">
            7. 運営者・お問い合わせ
          </h2>
          <p>
            本サイトは個人運営の Web サービスです。本規約に関するお問い合わせ先は今後本ページに掲載予定です。
          </p>
        </section>

        <p className="text-xs text-lumiere-mute">
          最終更新日:{" "}
          <time dateTime="2026-04-27">2026-04-27</time>
        </p>
      </article>
    </div>
  );
}
