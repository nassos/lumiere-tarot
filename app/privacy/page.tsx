import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-7 px-6 py-12 text-sm leading-relaxed text-lumiere-ink/85">
      <header className="flex flex-col gap-2">
        <span className="lumiere-divider">Privacy</span>
        <h1 className="font-serif text-4xl text-lumiere-ink">プライバシーポリシー</h1>
      </header>

      <article className="flex flex-col gap-6 rounded-3xl border border-lumiere-lavender-100 bg-white p-8 shadow-card">
        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">1. 取得する情報</h2>
          <p>
            現バージョン（MVP）では、ユーザー登録機能は提供していません。
            占いの入力内容（任意の質問テキスト）はサーバーへ送信されず、ブラウザ上でのみ処理されます。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">2. アクセス解析</h2>
          <p>
            今後、アクセス解析ツール（例: Google Analytics）を導入する場合があります。
            これらのツールは Cookie を使用してアクセス情報を収集することがありますが、
            個人を特定する目的では使用しません。
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-serif text-xl text-lumiere-ink">3. お問い合わせ</h2>
          <p>本ポリシーに関するお問い合わせは、運営者までご連絡ください。</p>
        </section>

        <p className="text-xs text-lumiere-mute">
          最終更新日:{" "}
          <time dateTime="2026-04-27">2026-04-27</time>
        </p>
      </article>
    </div>
  );
}
