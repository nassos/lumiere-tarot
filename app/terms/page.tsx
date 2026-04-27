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
            本サイトを利用する際は、本規約に同意したものとみなします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">2. 占い結果の取り扱い</h2>
          <p>
            本サイトの占い結果は娯楽目的で提供されるものであり、特定の事実・将来・行動の結果を保証するものではありません。
            重要な判断は専門家への相談や信頼できる情報源と併せてご検討ください。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">3. 免責事項</h2>
          <p>
            本サイトの利用、または利用できなかったことによりユーザーに生じたいかなる損害についても、
            運営者は一切の責任を負わないものとします。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">4. 規約の変更</h2>
          <p>
            運営者は、必要と判断した場合、ユーザーへの事前の通知なく本規約を変更できるものとします。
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
